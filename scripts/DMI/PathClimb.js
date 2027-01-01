//path climbing: how a nation gets from its recruits to high levels in every path, with booster items and rituals that bring mages
(function( DMI, $, undefined ){

var PathClimb = DMI.PathClimb = DMI.PathClimb || {};

var Format = DMI.Format;
var Utils = DMI.Utils;
var modctx = DMI.modctx;
var modconstants = DMI.modconstants;

var PATHS = ['F','A','W','E','S','D','N','G','B'];
var CONSTRUCTION = 3, ARTIFACT = 9;
var TOP = 9; //highest level looked for

//only for choosing between ways: what research, blood slaves and waiting for the right random path are worth in gems
//empowering: gems for one more level of the mage's own (a new path costs 50), a turn each. at most so many levels in a path
function empowerGems(from, to) {
	for (var gems=0, n=from; n<to; n++) gems += n ? 15 * (n + 1) : 50;
	return gems;
}
//its gems count for a bit more, for the turns the mage spends and because nobody else profits
var EMPOWER_MOST = 4, EMPOWER_TURN = 3, EMPOWER_DEAR = 1.5;
var LOOK = 12, LOOK_FINAL = 600; //so many candidates get their real cost worked out, and for the levels shown
var RESEARCH = [0, 1, 3, 7, 13, 21, 32, 46, 64, 90];
var SLAVE = 0.5, WAIT = 10, WRONG_TERRAIN = 25;

function num(v) { return parseFloat(v) || 0; }
function requirements(o, keys) {
	return [[o[keys[0]], parseInt(o[keys[1]])], [o[keys[2]], parseInt(o[keys[3]])]].filter(function(r){ return r[0] && r[1] > 0; });
}
function readGems(text) {
	var gems = {};
	String(text || '').replace(/(\d+)([A-Z])/g, function(_, n, p){ gems[p] = (gems[p] || 0) + parseInt(n); });
	return gems;
}


//////////////////////////////////////////////////////////////////////////
// WHAT THERE IS TO WORK WITH
//////////////////////////////////////////////////////////////////////////

//slots an item takes up
var SLOTS = { '1-h wpn':['hand', 1], '2-h wpn':['hand', 2], missile:['bow', 1], shield:['hand', 1], helm:['head', 1], crown:['head', 1], armor:['body', 1], boots:['foot', 1], misc:['misc', 1] };
var SLOT_NAMES = ['hand', 'bow', 'head', 'body', 'foot', 'misc'];
function slotKey(u) { return SLOT_NAMES.map(function(s){ return parseInt(u[s]) || 0; }).join() + (parseInt(u.crownonly) ? 'c' : ''); }
function readSlots(key) {
	var n = key.split(',').map(function(v){ return parseInt(v); }), slots = { crownonly:/c$/.test(key) };
	SLOT_NAMES.forEach(function(s, i){ slots[s] = n[i]; });
	return slots;
}

//items that raise paths. they do nothing for a path somebody lacks, and a second copy adds nothing (both as the game does it)
function boosterActions(o, options) {
	var found = [];
	$.each(modctx.itemdata, function(_, i) {
		var level = parseInt(i.constlevel), slot = SLOTS[i.type];
		if (!i.boosters || !slot || !(level <= Math.min(options.research, ARTIFACT))) return;
		if (!options.uniqueitems && (level >= ARTIFACT || parseInt(i.unique))) return;
		if (i.restricteditem || i.onlymounted) return;
		if (i.restricted && !i.restricted.some(function(id){ return id == o.id; })) return;
		var reqs = requirements(i, ['mainpath', 'mainlevel', 'secondarypath', 'secondarylevel']);
		if (!reqs.length) return;
		var adds = {};
		PATHS.forEach(function(p){ if (parseInt(i[p]) > 0) adds[p] = parseInt(i[p]); });
		if (!Object.keys(adds).length) return;
		found.push({ key:'item '+i.id, kind:'forge', item:i, reqs:reqs, adds:adds, slot:slot[0], size:slot[1], crown:i.type == 'crown',
			gems:readGems(i.gemcost), school:CONSTRUCTION, level:level, national:!!i.restricted });
	});
	return found;
}

function hasMagic(magic) { return PATHS.some(function(p){ return magic.base[p]; }) || magic.randoms.some(function(r){ return /[^H]/.test(r.paths); }); }
function canCast(o, options, s) {
	return s.type == 'Ritual' && parseInt(s.school) >= 0 && parseInt(s.researchlevel) <= options.research && (!s.nations || !!s.nations[o.id]);
}

//troops have no use for their magic until somebody makes them commanders (Gift of Reason and the like).
//that is when the game gives them their random paths as well
var LEADER = 39, KILLS_CASTER = 91;
//who such a spell works on: bits of its effect
function worksOn(mask, u) {
	function bit(n) { return Math.floor(mask / n) % 2 == 1; }
	function is(key) { return parseInt(u[key]) > 0; }
	if (bit(131072) && (parseInt(u.mor) == 50 || u.mind)) return false;
	if (bit(16) && !is('magicbeing')) return false;
	if (bit(8) && !is('demon') && !is('undead')) return false;
	if (bit(524288) && is('undead')) return false;
	if (bit(268435456) && is('demon')) return false;
	if (bit(536870912) && is('inanimate')) return false;
	if (bit(32768) && !is('holy')) return false;
	if (bit(281474976710656) && !is('animal')) return false;
	return true;
}
function leaderSpells(o, options) {
	var found = [], water = livesInWater(o);
	$.each(modctx.spelldata, function(_, s) {
		if (!canCast(o, options, s)) return;
		var effect = DMI.MSpell.getEffect(s), reqs = requirements(s, ['path1', 'pathlevel1', 'path2', 'pathlevel2']);
		if (effect.effect_number != LEADER || !reqs.length) return;
		var mask = num(effect.modifiers_mask), wrong = water && !(Math.floor(mask / 8388608) % 2 || Math.floor(mask / 33554432) % 2);
		found.push({ spell:s, mask:mask, reqs:reqs, gems:readGems(s.gemcost), school:parseInt(s.school), level:parseInt(s.researchlevel), national:!!s.nations,
			kills:!!s.nextspell && s.nextspell.id == KILLS_CASTER, terrain:wrong ? 'only on land' : '' });
	});
	return found;
}
function gemCount(gems) { var n = 0; for (var p in gems) n += gems[p]; return n; }
//how many a spell brings at least
function howMany(count) {
	var n = parseInt(count) || 1;
	return Math.max(1, n > 1000 ? n - 1000 : n > 500 ? n - 500 : n);
}
//one for each unit: {key, members, ways: [each spell that makes it a commander, with each way to get the unit]}
function leaderActions(o, options, brings) {
	var spells = options.leaders ? leaderSpells(o, options) : [], byUnit = {}, found = [];
	if (!spells.length) return found;
	function add(u, magic, from, count, weight, where) {
		if (!hasMagic(magic) || (!options.uniqueunits && parseInt(u.unique))) return;
		var key = 'leader '+u.id, a = byUnit[key];
		$.each(spells, function(_, l) {
			if (!worksOn(l.mask, u)) return;
			if (!a) found.push(a = byUnit[key] = { key:key, kind:'leader', members:[{ unit:u, magic:magic, weight:1, slots:slotKey(u) }], ways:[] });
			var value = gemValue(l.gems) + (l.kills ? WAIT : 0);
			//again: once more for other random paths, and the gems of that
			a.ways.push($.extend({}, l, { key:key, kind:'leader', from:from, members:[{ unit:u, where:where }], value:value,
				again:value + (from.kind == 'recruit' ? WAIT : gemValue(from.gems) / count / weight), more:gemCount(l.gems) + gemCount(from.gems) / count / weight }));
		});
	}
	$.each(DMI.NationPage.recruits(o, false), function(_, r) {
		var magic = DMI.NationPage.magic(r.unit);
		add(r.unit, magic, { key:'unit '+r.unit.id, kind:'recruit', places:r.places, gems:{}, members:[{ unit:r.unit, magic:magic, weight:1 }] }, 1, 1);
	});
	$.each(brings, function(_, b) {
		$.each(b.members, function(_, m){ add(m.unit, m.magic, b, m.count, m.weight, m.where); });
	});
	return found;
}

//rituals that bring commanders with magic. and those that bring troops with magic: kind bring
function ritualActions(o, options) {
	var found = [], water = livesInWater(o);
	$.each(modctx.spelldata, function(_, s) {
		var level = parseInt(s.researchlevel), school = parseInt(s.school);
		if (!canCast(o, options, s)) return;
		var reqs = requirements(s, ['path1', 'pathlevel1', 'path2', 'pathlevel2']);
		if (!reqs.length) return;
		var members = [], troops = [];
		for (var spell = s, steps = 0; spell && steps < 10; spell = spell.nextspell, steps++) {
			$.each(spell.summons || [], function(_, m) {
				var list = m.cmdr ? members : troops;
				if (!m.unit || (!options.uniqueunits && parseInt(m.unit.unique)) || list.some(function(x){ return x.unit == m.unit; })) return;
				var magic = DMI.NationPage.magic(m.unit);
				if (!hasMagic(magic)) return;
				list.push({ unit:m.unit, magic:magic, weight:1 / (m.pool || 1), where:m.where, count:howMany(m.count), slots:slotKey(m.unit) });
			});
			if (spell.nextspell == spell) break;
		}
		var wrong = s.uwonly ? !water : water && !s.uwok;
		$.each([['cast', 'spell ', members], ['bring', 'troops ', troops]], function(_, k) {
			if (k[2].length) found.push({ key:k[1]+s.id, kind:k[0], spell:s, reqs:reqs, members:k[2], gems:readGems(s.gemcost), school:school, level:level,
				national:!!s.nations, terrain:wrong ? (s.uwonly ? 'only underwater' : 'only on land') : '' });
		});
	});
	return found;
}

//nations of the sea have their land recruits in the coast lists
function livesInWater(o) { return !!(o.coastcom || []).length; }

function recruitSources(o, options) {
	return DMI.NationPage.recruits(o, true).filter(function(r){ return options.uniqueunits || !parseInt(r.unit.unique); }).map(function(r) {
		var magic = DMI.NationPage.magic(r.unit);
		return { key:'unit '+r.unit.id, kind:'recruit', places:r.places, gems:{}, members:[{ unit:r.unit, magic:magic, weight:1, slots:slotKey(r.unit) }] };
	}).filter(function(r) {
		return hasMagic(r.members[0].magic);
	});
}


//////////////////////////////////////////////////////////////////////////
// PLANS
//
// a plan is a list of steps in the order they happen, each once: everything it takes to get something.
// step: {action, by (who does it: {source, right (those fit for it), items (worn), need (levels without them)}),
//        wants: [{need, chance}] the different random paths wanted of whoever comes along}
//////////////////////////////////////////////////////////////////////////

function gemValue(gems) {
	var n = 0;
	for (var p in gems) n += gems[p] * (p == 'B' ? SLAVE : 1);
	return n;
}
//somebody who has these levels also serves for lower ones
function covers(a, b) {
	return b.need.every(function(n){ return a.need.some(function(m){ return m[0] == n[0] && m[1] >= n[1]; }); });
}
function addWants(list, more) {
	more.forEach(function(w) {
		if (list.some(function(x){ return covers(x, w); })) return;
		list = list.filter(function(x){ return !covers(w, x); }).concat(w);
	});
	return list;
}
//a plan with further steps. what several parts need is only done once
function merge(plans) {
	var steps = [], byKey = {};
	plans.forEach(function(plan) {
		plan.forEach(function(s) {
			if (s.action.kind == 'empower') return addEmpower(steps, s);
			var had = byKey[s.action.key];
			if (had === undefined) {
				byKey[s.action.key] = steps.length;
				steps.push(s);
			} else {
				var old = steps[had];
				steps[had] = { action:old.action, by:old.by, wants:addWants(old.wants, s.wants) };
			}
		});
	});
	//somebody who came with the level already does not need it
	return steps.filter(function(s) {
		var a = s.action, got = a.kind == 'empower' && byKey[a.source.key];
		return !(got !== undefined && got !== false && steps[got].wants.some(function(w) {
			return covers(w, a) && w.need.some(function(n){ return n[0] == a.path && n[1] > a.from; });
		}));
	});
}
//the same level of the same mage is only paid once
function addEmpower(steps, s) {
	var a = s.action;
	for (var i=0; i<steps.length; i++) {
		var b = steps[i].action;
		if (b.kind != 'empower' || b.source != a.source || b.path != a.path || b.from != a.from) continue;
		if (covers(b, a)) return;
		if (covers(a, b)) { steps[i] = s; return; }
	}
	steps.push(s);
}
//how many times something is done if luck is average
function tries(s) { return s.wants.reduce(function(n, w){ return n + 1 / w.chance; }, 0); }
function score(plan) {
	var total = 0, research = {};
	plan.forEach(function(s) {
		var a = s.action;
		if (a.kind == 'recruit') total += WAIT * (tries(s) - 1);
		else if (a.kind == 'empower') total += a.value * EMPOWER_DEAR + EMPOWER_TURN;
		else {
			total += a.value + (a.again || a.value) * (tries(s) - 1) + (a.terrain ? WRONG_TERRAIN : 0) + 1;
			research[a.school] = Math.max(research[a.school] || 0, a.level);
		}
	});
	for (var school in research) total += RESEARCH[research[school]] || 0;
	return total;
}

//best plans for one nation: the cheapest wins, with empowering or without.
//{find: function(reqs) -> {plan, by, score} or null}
function solver(o, options) {
	var sources = recruitSources(o, options), rituals = ritualActions(o, options), brings = rituals.filter(function(a){ return a.kind == 'bring'; }),
		leaders = leaderActions(o, options, brings), needed = {};
	//troops only matter if they can become commanders
	$.each(leaders, function(_, l){ $.each(l.ways, function(_, w){ needed[w.from.key] = 1; }); });
	var actions = boosterActions(o, options).concat(rituals.filter(function(a){ return a.kind != 'bring' || needed[a.key]; }));
	//what is within reach so far: action key -> {plan, score}
	//pure: only what needs no empowering. that has its own list, since the cheapest plan may need it
	var plain = {}, known = plain, all = plain, chances = {}, tables = {}, pure = true, choices = CHOICES[0];
	function only(yes) { pure = yes; known = yes ? plain : all; }
	function within(key) { return known[key]; }
	$.each(actions, function(_, a) {
		a.value = gemValue(a.gems);
		if (a.kind == 'cast') sources.push(a);
	});
	sources = sources.concat(leaders);
	$.each(sources, function(_, s) {
		$.each(s.members, function(_, m){ m.key = m.unit.id; });
		if (s.kind == 'recruit') known[s.key] = { plan:[], score:0 };
	});

	function chance(m, reqs) {
		var key = m.key+' '+reqs.join();
		if (chances[key] === undefined) chances[key] = DMI.NationPage.chance(m.magic, reqs);
		return chances[key];
	}

	//what an item costs next to everything that has to be there first
	function ownCost(i) { return i.value + 1; }
	//cheapest boosters for each pair of bonuses, within the slots: [{a, b, sum, own, rest, items}]
	//sum: if the items share nothing. own: the items alone. rest: the most any of them needs to be there first.
	//the truth is between own + rest and sum, depending on who wears them: several are kept for each pair
	function boosterTable(slotkey, reqs) {
		var p = reqs[0][0], q = reqs[1] && reqs[1][0], maxa = reqs[0][1] - 1, maxb = q ? reqs[1][1] - 1 : 0;
		var key = [slotkey, p, maxa, q, maxb, pure].join();
		if (tables[key]) return tables[key];
		var slots = readSlots(slotkey), all = { '0,0':[{ a:0, b:0, sum:0, own:0, rest:0, items:[] }] };
		$.each(SLOT_NAMES, function(_, slot) {
			var usable = actions.filter(function(i) {
				return i.kind == 'forge' && i.slot == slot && i.size <= slots[slot] && within(i.key) && (i.adds[p] || (q && i.adds[q])) && !(slots.crownonly && slot == 'head' && !i.crown);
			});
			if (!usable.length) return;
			//by slots used, then by bonus
			var used = [all];
			for (var n=1; n<=slots[slot]; n++) used.push({});
			$.each(usable, function(_, i) {
				for (var n=slots[slot]-i.size; n>=0; n--) $.each(entries(used[n]), function(_, t) {
					var a = Math.min(maxa, t.a + (i.adds[p] || 0)), b = Math.min(maxb, t.b + (q && i.adds[q] || 0));
					if (a == t.a && b == t.b) return;
					keep(used[n+i.size], { a:a, b:b, sum:t.sum + known[i.key].score, own:t.own + ownCost(i), rest:Math.max(t.rest, known[i.key].score - ownCost(i)), items:t.items.concat(i) });
				});
			});
			var best = {};
			$.each(used, function(_, list) {
				$.each(entries(list), function(_, t){ keep(best, t); });
			});
			all = best;
		});
		return tables[key] = entries(all);
	}
	function entries(list) { return [].concat.apply([], Object.keys(list).map(function(k){ return list[k]; })); }
	function keep(list, t) {
		var k = t.a+','+t.b, had = list[k] || (list[k] = []), at = had.length;
		t.rank = t.sum + t.own + t.rest;
		while (at > 0 && had[at-1].rank > t.rank) at--;
		if (at >= choices) return;
		had.splice(at, 0, t);
		if (had.length > choices) had.pop();
	}
	function canWear(slotkey, items) {
		var slots = readSlots(slotkey);
		return items.every(function(i) {
			slots[i.slot] -= i.size;
			return slots[i.slot] >= 0 && !(slots.crownonly && i.slot == 'head' && !i.crown);
		});
	}

	//every way to share levels between somebody's own and empowering: [{need: own levels, gems, steps}]
	function empowering(levels) {
		var ways = [{ need:levels, cost:0, steps:[] }];
		if (!pure) $.each(levels, function(i, r) {
			$.each(ways.slice(), function(_, w) {
				for (var n=1; n<=Math.min(EMPOWER_MOST, r[1]); n++) {
					var need = w.need.slice(), gems = empowerGems(r[1] - n, r[1]);
					need[i] = [r[0], r[1] - n];
					ways.push({ need:need, cost:w.cost + gems * (r[0] == 'B' ? SLAVE : 1) * EMPOWER_DEAR + EMPOWER_TURN * n, steps:w.steps.concat({ path:r[0], from:r[1] - n, to:r[1], gems:gems }) });
				}
			});
		});
		$.each(ways, function(_, w){ w.need = w.need.filter(function(r){ return r[1] > 0; }); });
		return ways.sort(function(a, b){ return a.cost - b.cost; });
	}

	//goes through everybody who can meet the requirements, boosters and empowering included.
	//limit(): what a candidate must cost less than to be looked at
	//found gets least (cost if everything shared is shared) and most (if nothing is)
	//those: no others than these sources
	function search(reqs, limit, found, those) {
		var shares = {};
		$.each(sources, function(_, s) {
			if (those && !those[s.key]) return;
			var have = within(s.key);
			if (!have || have.score >= limit(s)) return;
			var tried = {}, made = {};
			$.each(have.plan, function(_, x){ made[x.action.key] = 1; });
			$.each(s.members, function(_, m) {
				if (tried[m.slots]) return;
				tried[m.slots] = 1;
				$.each(boosterTable(m.slots, reqs), function(_, t) {
					//what was made to get this far is there already
					var own = t.own;
					$.each(t.items, function(_, i){ if (made[i.key]) own -= ownCost(i); });
					if (have.score + own >= limit(s)) return;
					//without the path itself no booster works
					var levels = reqs.map(function(r, i){ return [r[0], Math.max(1, r[1] - (i ? t.b : t.a))]; }), key = levels.join();
					$.each(shares[key] || (shares[key] = empowering(levels)), function(_, w) {
						if (have.score + own + w.cost >= limit(s)) return false;
						var total = 0, right = [];
						$.each(s.members, function(_, x) {
							if (x.slots != m.slots && !canWear(x.slots, t.items)) return;
							var c = w.need.length ? chance(x, w.need) : 1;
							if (c) { total = either(total, x, c); right.push(x); }
						});
						total = Math.min(1, total);
						if (total < options.luck - 1e-9) return;
						var luck = (1 / total - 1) * (s.kind == 'recruit' ? WAIT : have.again || s.value);
						found({ low:have.score + own + w.cost + luck, least:Math.max(have.score + own + w.cost + luck, t.own + t.rest), most:have.score + t.sum + w.cost + luck, source:s, items:t.items, empower:w.steps, chance:total, need:w.need, right:right });
					});
				});
			});
		});
	}
	//the items somebody wears: each as it is made cheapest, or made by the one who wears them
	function craft(c, getting) {
		var plan = merge([getting].concat(c.items.map(function(i){ return known[i.key].plan; })));
		if (!c.items.length) return plan;
		var own = {}, worn = [], left = c.items.slice(), steps = [], cost = score(plan);
		c.need.forEach(function(n){ own[n[0]] = n[1]; });
		c.empower.forEach(function(e){ own[e.path] = e.to; });
		function able(i) {
			return i.reqs.every(function(r){ return own[r[0]] && worn.reduce(function(n, w){ return n + (w.adds[r[0]] || 0); }, own[r[0]]) >= r[1]; });
		}
		for (var again=true; again; ) {
			again = false;
			for (var n=0; n<left.length; n++) {
				var i = left[n];
				if (!able(i)) continue;
				var step = { action:i, wants:[{ need:[], chance:1 }], by:{ source:c.source, right:c.right, items:worn.slice(), empower:c.empower, reqs:i.reqs, need:c.need, chance:c.chance } };
				var rest = left.filter(function(x){ return x != i; });
				var other = merge([getting, steps.concat(step)].concat(rest.map(function(x){ return known[x.key].plan; }))), value = score(other);
				if (value > cost + 1e-6) continue;
				plan = other;
				cost = value;
				steps.push(step);
				worn.push(i);
				left = rest;
				again = true;
				break;
			}
		}
		return plan;
	}
	//the whole plan for somebody found
	function build(c, reqs) {
		var s = c.source, own = known[s.key].plan, want = [{ need:c.need, chance:c.chance }];
		var getting = s.kind == 'recruit' ? [{ action:s, wants:want }] : own.slice(0, -1).concat({ action:own[own.length-1].action, by:own[own.length-1].by, wants:want });
		$.each(c.empower, function(_, e) {
			for (var n=e.from; n<e.to; n++) {
				var gems = {};
				gems[e.path] = empowerGems(n, n + 1);
				getting = getting.concat({ wants:[{ need:[], chance:1 }], action:{ key:'empower '+[s.key, c.need.join(), e.path, n].join(' '), kind:'empower',
					source:s, right:c.right, need:c.need, path:e.path, from:n, to:n + 1, gems:gems, value:gemValue(gems) } });
			}
		});
		var plan = craft(c, getting);
		//the same mage is there with the level already: the way without that empowering is the one to show
		var idle = c.empower.some(function(e) {
			for (var n=e.from; n<e.to; n++) if (!plan.some(function(x){ var a = x.action; return a.kind == 'empower' && a.source == s && a.path == e.path && a.from == n; })) return true;
		});
		return { plan:plan, idle:idle, pure:isPure(plan), score:score(plan) + (idle ? 0.01 : 0), by:{ source:s, right:c.right, items:c.items, empower:c.empower, reqs:reqs, need:c.need, chance:c.chance } };
	}
	//chance of one or the other: of several that come together each has its own
	function either(total, m, c) { return m.weight < 1 ? total + m.weight * c : 1 - (1 - total) * (1 - c); }
	function isPure(plan) { return !plan.some(function(s){ return s.action.kind == 'empower'; }); }
	//cheapest somebody meeting the requirements
	function find(reqs, look) {
		only(!options.empower);
		return cheapest(reqs, look);
	}
	function unaided(reqs) {
		only(true);
		return cheapest(reqs);
	}
	//the real cost of those that look best. bound: what is no use unless it costs less
	function cheapest(reqs, look, bound) {
		//low: what it costs at the very least. least: what to expect
		var limit = bound || Infinity, list = [], safe = null, best = null, most = limit;
		search(reqs, function(){ return limit; }, function(c) {
			if ((look ? c.low : c.least) >= limit) return;
			list.push(c);
			if (c.most < limit) { limit = c.most; safe = c; }
		});
		function tryOut(c) {
			var way = build(c, reqs);
			if (way.score < most - 1e-6) { best = way; most = way.score; }
		}
		if (safe) tryOut(safe);
		list.sort(function(a, b){ return a.least - b.least; });
		for (var i=0; i<list.length && i<(look || LOOK) && (look || list[i].least < most - 1e-6); i++) {
			if (list[i] != safe && list[i].low < most - 1e-6) tryOut(list[i]);
		}
		return best;
	}
	//different ways for the same, by cost, with and without empowering. of one mage only the cheapest and clearly luckier ones
	//avoid: keys of what this is meant for, no way may need them
	function ways(reqs, avoid, most) {
		var best = find(reqs, LOOK_FINAL), found, last = [];
		only(true);
		found = gather(reqs, avoid, best);
		if (options.empower) {
			only(false);
			last = gather(reqs, avoid, best);
		}
		//some of both
		function byScore(a, b) { return a.score - b.score; }
		function led(w) { return w.by.source.kind == 'leader'; }
		var half = Math.ceil(most / 2), n = Math.max(half, most - last.length), leader = found.concat(last).filter(led).sort(byScore)[0];
		found = found.slice(0, n);
		found = found.concat(last.slice(0, most - found.length)).sort(byScore);
		//and always the best with a troop made commander
		if (leader && !found.some(led)) found = found.slice(0, most - 1).concat(leader).sort(byScore);
		return found;
	}
	//the same requirements met by somebody who is needed for the next level anyway.
	//best: the cheapest way without looking ahead. next: the plan to go on with
	function towards(reqs, best, next) {
		var those = {}, list = [], after = score(next.plan), chosen = best, least = Infinity;
		//a climb without empowering does not make detours for one that needs it
		var most = best.pure && !next.pure ? best.score + 5 : best.score * 1.3 + 20;
		function total(way) { return way.score + score(merge([way.plan, next.plan])) - after; }
		next.plan.forEach(function(s){ if (/^(recruit|cast|leader)$/.test(s.action.kind)) those[s.action.key] = 1; });
		only(!options.empower);
		search(reqs, function(){ return most; }, function(c){ list.push(c); }, those);
		list.sort(function(a, b){ return a.low - b.low; });
		least = total(best);
		list.slice(0, LOOK_FINAL).forEach(function(c) {
			if (c.low >= least - 1e-6) return;
			var way = build(c, reqs);
			if (way.idle || way.score > most) return;
			var sum = total(way);
			if (sum < least - 1e-6) { least = sum; chosen = way; }
		});
		return chosen;
	}
	//gems a way spends that are of no use for the next level
	function wasted(way, next) { return costs(merge([way.plan, next.plan])).average - next.average; }
	function gather(reqs, avoid, best) {
		var bySource = {}, least = Infinity, list = [];
		function add(way) {
			if (way.idle || way.pure != pure || way.plan.some(function(s){ return avoid.indexOf(s.action.key) != -1; })) return false;
			list.push($.extend(way, costs(way.plan)));
			return true;
		}
		search(reqs, function(){ return least * 6 + 400; }, function(c) {
			least = Math.min(least, c.most);
			(bySource[c.source.key] = bySource[c.source.key] || []).push(c);
		});
		$.each(bySource, function(_, all) {
			all.sort(function(a, b){ return a.least - b.least; });
			all = all.slice(0, LOOK).map(function(c){ return build(c, reqs); });
			all.sort(function(a, b){ return a.score - b.score; });
			var last = 0, n = 0;
			$.each(all, function(_, way) {
				if (n == 3 || (last && way.by.chance < Math.min(1, last * 1.5) - 1e-9) || !add(way)) return;
				last = Math.max(last, way.by.chance);
				n++;
			});
		});
		//the best of all belongs here, whatever was left out above
		if (best && !list.some(function(w){ return w.score <= best.score + 1e-6; })) add(best);
		return list.sort(function(a, b){ return a.score - b.score; });
	}

	//everybody within reach who can do it without items: [{source, right, chance}], recruits first, those with next to no chance last
	function makers(action) {
		var list = [];
		only(true);
		$.each(sources, function(_, s) {
			var have = within(s.key), total = 0, right = [];
			if (!have || have.plan.some(function(x){ return x.action.key == action.key; })) return;
			$.each(s.members, function(_, m) {
				var c = chance(m, action.reqs);
				if (c) { total = either(total, m, c); right.push(m); }
			});
			if (total) list.push({ source:s, right:right, chance:Math.min(1, total), recruit:s.kind == 'recruit', leader:s.kind == 'leader', score:have.score });
		});
		return list.sort(function(a, b){ return (a.chance < 0.05) - (b.chance < 0.05) || b.recruit - a.recruit || (a.recruit ? b.chance - a.chance : a.score - b.score); });
	}

	//every new item or mage can make others possible or cheaper: go on until nothing gets better
	var reached = {}, reachedBy = {}; //requirements -> cost of the best way so far, and that way
	climb();
	if (options.empower) {
		all = $.extend({}, plain);
		only(false);
		climb();
	}
	//the cheapest way to get a unit and make it a commander
	function promote(l, solved) {
		var list = [], had = known[l.key], better = false;
		$.each(l.ways, function(_, a) {
			var k = a.reqs.join(';'), way, got = a.from.kind == 'recruit' ? { plan:[{ action:a.from, wants:[{ need:[], chance:1 }] }], score:0 } : known[a.from.key];
			if (!got) return;
			if (solved[k] === undefined && (solved[k] = cheapest(a.reqs, 0, reached[k]))) {
				reached[k] = solved[k].score;
				reachedBy[k] = solved[k];
			}
			way = reachedBy[k];
			//a caster who dies takes the items and gems spent on them along: only somebody recruited for it
			if (!way || (a.kills && (way.by.source.kind != 'recruit' || way.by.items.length || way.by.empower.length))) return;
			list.push({ a:a, got:got, way:way, low:Math.max(got.score, way.score) + a.value, least:got.score + way.score + a.value });
		});
		list.sort(function(a, b){ return a.least - b.least; });
		$.each(list.slice(0, 4), function(_, x) {
			if (had && x.low >= had.score) return;
			var before = merge([x.got.plan, x.way.plan]);
			if (before.some(function(s){ return s.action.key == l.key; })) return;
			var plan = before.concat({ action:x.a, by:x.way.by, wants:[{ need:[], chance:1 }] }), value = score(plan);
			if (had && value >= had.score - 1e-6) return;
			had = known[l.key] = { plan:plan, score:value, again:x.a.again };
			better = true;
		});
		return better;
	}
	function climb() {
		for (var round=0, better=true; better && round<15; round++) {
			better = false;
			tables = {};
			var solved = {};
			$.each(actions, function(_, a) {
				var k = a.reqs.join(';'), way = solved[k] !== undefined ? solved[k] : (solved[k] = cheapest(a.reqs, 0, reached[k]));
				if (!way) return;
				reached[k] = way.score;
				reachedBy[k] = way;
				if (way.plan.some(function(s){ return s.action == a; })) return;
				var plan = way.plan.concat({ action:a, by:way.by, wants:[{ need:[], chance:1 }] }), value = score(plan);
				if (known[a.key] && value >= known[a.key].score - 1e-6) return;
				known[a.key] = { plan:plan, score:value };
				better = true;
			});
			$.each(leaders, function(_, l){ if (promote(l, solved)) better = true; });
		}
	}
	
	tables = {};
	choices = CHOICES[1];
	return { find:find, unaided:unaided, ways:ways, makers:makers, towards:towards, wasted:wasted };
}

//{gems: if every random path is right at once, average: gems with average luck, research: highest level by school}
function costs(plan) {
	var gems = {}, average = 0, research = {};
	plan.forEach(function(s) {
		var a = s.action;
		if (a.kind == 'recruit') return;
		for (var p in a.gems) {
			gems[p] = (gems[p] || 0) + a.gems[p] * s.wants.length;
			average += a.gems[p] * (a.again ? 1 : tries(s));
		}
		if (a.again) average += a.more * (tries(s) - 1);
		if (a.school !== undefined) research[a.school] = Math.max(research[a.school] || 0, a.level);
	});
	//luck: that every random path and random summon comes out right the first time
	var luck = plan.reduce(function(n, s){ return s.wants.reduce(function(n, w){ return n * w.chance; }, n); }, 1);
	return { gems:gems, average:average, research:research, luck:luck };
}

//sets of boosters kept for each bonus: while working out what is within reach, and for the levels shown
var CHOICES = [4, 8];
var DEFAULTS = { uniqueitems:false, uniqueunits:true, empower:true, leaders:true, research:9, luck:0.2 };
//[{path, rungs: [{from, level, plan, by, score, ..}]}], from: the lowest level that takes just as much
PathClimb.climb = function(o, options) {
	options = $.extend({}, DEFAULTS, options);
	var s = PathClimb.solver = solver(o, options);
	return PATHS.map(function(p) {
		var found = [], rungs = [];
		for (var level=1; level<=TOP; level++) {
			var way = s.find([[p, level]], LOOK_FINAL);
			if (!way) break;
			found.push(way);
		}
		//from the top down, so that every level leads to the next
		//one that spends on something the next level has no use for is skipped, if the next is not much dearer
		for (var n=found.length-1, next=null; n>=0; n--) {
			var way = next ? s.towards([[p, n + 1]], found[n], next) : found[n];
			$.extend(way, costs(way.plan));
			if (next && way.average && next.luck >= way.luck - 1e-9 && next.average <= way.average * 1.2 && next.average - way.average <= s.wasted(way, next)) found[n] = null;
			else found[n] = next = way;
		}
		found.forEach(function(way, n) {
			if (!way) return;
			way.level = n + 1;
			way.from = rungs.length ? rungs[rungs.length-1].level + 1 : 1;
			var below = rungs[rungs.length-1];
			//a higher level for no more gems and no more luck makes the lower one pointless
			if (below && (way.score <= below.score + 1e-6 || (below.average && way.average <= below.average + 1e-6 && way.luck >= below.luck - 1e-9))) way.from = rungs.pop().from;
			rungs.push(way);
		});
		//how far it goes without empowering
		var top = TOP;
		while (top && !s.unaided([[p, top]])) top--;
		return { path:p, rungs:rungs, top:top };
	});
}


//////////////////////////////////////////////////////////////////////////
// PAGE
//////////////////////////////////////////////////////////////////////////

function icons(p, level) { return '<span class="nv-path">'+Format.Paths(p)+level+'</span>'; }
function levels(reqs) { return reqs.map(function(r){ return icons(r[0], r[1]); }).join(''); }
function gemText(gems) {
	return PATHS.filter(function(p){ return gems[p]; }).map(function(p){ return '<span class="pc-gem">'+Format.Gems(gems[p]+p)+'</span>'; }).join(' ');
}
function percent(c) { return Math.round(c * 100)+'%'; }
function unitName(u) { return Utils.ref('unit '+u.id, u.name); }
function itemName(i) { return Utils.itemRef(i.item.id); }
function names(units) {
	var seen = {}; //several of a kind can have the same name
	return units.filter(function(m){ return seen[m.unit.name] ? false : seen[m.unit.name] = true; }).map(function(m){ return unitName(m.unit); }).join(' or ');
}

//some only come on the right terrain
function whereText(units) {
	return units.length && units[0].where && units.every(function(m){ return m.where == units[0].where; }) ? ' <span class="pc-tag">'+units[0].where+'</span>' : '';
}
//who does it, with which items
function byText(by) {
	return names(by.right)+(by.items.length ? ' <span class="pc-with">wearing</span> '+by.items.map(itemName).join(', ') : '')
		+(by.empower || []).map(function(e){ return ' <span class="pc-tag">empowered '+Format.Paths(e.path)+e.from+' &rarr; '+e.to+'</span>'; }).join('');
}
//random paths to wait for
function wantText(s) {
	var rare = s.wants.filter(function(w){ return w.chance < 1 - 1e-9; });
	return rare.map(function(w){ return '<span class="pc-luck" title="chance that one of them has these levels">'+levels(w.need)+percent(w.chance)+'</span>'; }).join(' ');
}
function stepText(s) {
	var a = s.action, tag = tags(a);
	if (a.kind == 'recruit') return '<b>Recruit</b> '+unitName(a.members[0].unit)+' '+(wantText(s) || levels(s.wants[0].need))
		+' <span class="nv-count">'+a.places.join(', ')+'</span>';
	if (a.kind == 'empower') return '<b>Empower</b> '+names(a.right)+' '+Format.Paths(a.path)+a.from+' &rarr; '+a.to+' '+gemText(a.gems);
	if (a.kind == 'forge') return '<b>Forge</b> '+itemName(a)+' '+gemText(a.gems)+' '+levels(a.reqs)+tag
		+'<span class="pc-by">'+byText(s.by)+' &middot; Construction '+a.level+'</span>';
	return '<b>Cast</b> '+Utils.spellRef(a.spell.id)+' '+gemText(a.gems)+' '+levels(a.reqs)+tag+' &rarr; '+names(a.members)+(a.kind == 'leader' ? ' becomes a commander' : '')+' '+wantText(s)
		+'<span class="pc-by">'+byText(s.by)+' &middot; '+SCHOOLS[a.school]+' '+a.level+'</span>';
}
var SCHOOLS = ['Conjuration', 'Alteration', 'Evocation', 'Construction', 'Enchantment', 'Thaumaturgy', 'Blood'];

function priceText(w) {
	var total = Object.keys(w.gems).reduce(function(n, p){ return n + w.gems[p]; }, 0);
	return '<span class="pc-cost">'+(total ? gemText(w.gems) : 'no gems')+(Math.round(w.average) > total ? ' <span class="nv-count" title="with average luck on random paths and random summons">~'+Math.round(w.average)+' on average</span>' : '')+'</span>'
		+'<span class="pc-chance" title="chance that every random path and random summon is right the first time">'+(w.luck > 1 - 1e-9 ? 'certain' : w.luck < 0.01 ? '&lt;1%' : percent(w.luck))+'</span>';
}

//how this way gets to somebody who was made a commander
function lastStep(w, s) { return w.plan.filter(function(x){ return x.action.key == s.key; })[0].action; }
//who summons and who crafts what this way takes
function makersText(w) {
	var s = w.by.source, parts = [];
	function add(a, text) {
		var step = w.plan.filter(function(x){ return x.action == a; })[0];
		if (step) parts.push('<span class="pc-made">'+text+' by '+byText(step.by)+' '+levels(a.reqs)+(a == s ? whereText(w.by.right) : '')+'</span>');
	}
	if (s.kind == 'cast') add(s, 'Summoned');
	if (s.kind == 'leader') {
		var made = lastStep(w, s);
		if (made.from.kind == 'bring') add(made.from, 'Summoned');
		add(made, 'Made commander with '+Utils.spellRef(made.spell.id));
	}
	w.by.items.forEach(function(i){ add(i, itemName(i)+' crafted'); });
	return parts.length ? '<span class="pc-by">'+parts.join('')+'</span>' : '';
}
//everybody who can do it as they come
var MAKERS = 6;
function canText(a, by) {
	var list = PathClimb.solver.makers(a), text = list.slice(0, MAKERS).map(function(m) {
		return names(m.right)+(m.chance < 1 - 1e-9 ? ' '+(m.chance < 0.01 ? '&lt;1%' : percent(m.chance)) : '')+(m.recruit ? '' : ' <span class="pc-with">('+(m.leader ? 'made commander' : 'summoned')+')</span>');
	}).join(', ')+(list.length > MAKERS ? ' and '+(list.length - MAKERS)+' more' : '');
	return '<span class="pc-by">'+(a.kind == 'forge' ? 'Can craft it: ' : 'Can cast it: ')+(text || (by ? byText(by)+', nobody without help' : 'nobody without help'))+'</span>';
}

//the tree. branches are only worked out when somebody opens them: [{reqs, avoid}]
var branches = [], MOST = 8;
//way: the one that is shown already
function branch(reqs, avoid, way) {
	branches.push({ reqs:reqs, avoid:avoid, way:way });
	return branches.length - 1;
}
//something to make or summon first: opens into the ways to do so
function leaf(html) { return '<li class="pc-leaf">'+html+'</li>'; }
function node(html, reqs, avoid) {
	return '<li><details class="pc-node" data-branch="'+branch(reqs, avoid)+'"><summary>'+html+'</summary><div class="pc-ways"></div></details></li>';
}
//one way: what it takes, and the same as a list of steps
function wayHtml(w, avoid, first) {
	var made = {};
	w.plan.forEach(function(x){ made[x.action.key] = x.by; });
	var s = w.by.source, own = { action:s, wants:[{ need:w.by.need, chance:w.by.chance }] }, h = '';
	if (s.kind == 'recruit') h += leaf('<b>Recruit</b> '+unitName(s.members[0].unit)+' '+(wantText(own) || levels(w.by.need))+' <span class="nv-count">'+s.places.join(', ')+'</span>');
	else if (s.kind == 'leader') {
		var a = lastStep(w, s), from = a.from;
		if (from.kind == 'recruit') h += leaf('<b>Recruit</b> '+unitName(from.members[0].unit)+' <span class="nv-count">'+from.places.join(', ')+'</span>');
		else h += node('<b>Cast</b> '+Utils.spellRef(from.spell.id)+' '+gemText(from.gems)+' '+levels(from.reqs)+tags(from)+' &rarr; '+names(a.members)+whereText(a.members)
			+' <span class="nv-count">'+SCHOOLS[from.school]+' '+from.level+'</span>'+canText(from, made[from.key]), from.reqs, avoid.concat(from.key, s.key));
		h += node('<b>Cast</b> '+Utils.spellRef(a.spell.id)+' '+gemText(a.gems)+' '+levels(a.reqs)+tags(a)+' &rarr; '+names(a.members)+' becomes a commander '+wantText(own)
			+' <span class="nv-count">'+SCHOOLS[a.school]+' '+a.level+'</span>'+canText(a, made[s.key]), a.reqs, avoid.concat(s.key));
	}
	else h += node('<b>Cast</b> '+Utils.spellRef(s.spell.id)+' '+gemText(s.gems)+' '+levels(s.reqs)+tags(s)+' &rarr; '+names(w.by.right)+whereText(w.by.right)+' '+wantText(own)
		+' <span class="nv-count">'+SCHOOLS[s.school]+' '+s.level+'</span>'+canText(s, made[s.key]), s.reqs, avoid.concat(s.key));
	(w.by.empower || []).forEach(function(e) {
		h += leaf('<b>Empower</b> '+Format.Paths(e.path)+e.from+' &rarr; '+e.to+' '+Format.Gems(e.gems+e.path)+' <span class="nv-count">'+(e.to - e.from)+(e.to - e.from == 1 ? ' turn' : ' turns')+'</span>');
	});
	w.by.items.forEach(function(i) {
		h += node('<b>Forge</b> '+itemName(i)+' '+gemText(i.gems)+' '+levels(i.reqs)+tags(i)+' <span class="nv-count">Construction '+i.level+'</span>'+canText(i, made[i.key]), i.reqs, avoid.concat(i.key));
	});
	var steps = inRow(w.plan), research = Object.keys(w.research).filter(function(s){ return w.research[s] > 0; }).map(function(s){ return SCHOOLS[s]+' '+w.research[s]; }).join(', ');
	return '<details class="pc-way"'+(first ? ' open="open"' : '')+'><summary><span class="pc-who">'+byText(w.by)+(first ? ' <span class="pc-best">best</span>' : '')+'</span>'+priceText(w)+'</summary>'
		+'<ul class="pc-tree">'+h+'</ul>'
		+(steps.length > 2 ? '<details class="pc-all"><summary>All '+steps.length+' steps in order</summary>'+(research ? '<p class="nv-count">Research: '+research+'</p>' : '')
			+'<ol>'+steps.map(function(s){ return '<li>'+stepText(s)+'</li>'; }).join('')+'</ol></details>' : '')+'</details>';
}
//levels empowered one after the other as one step
function inRow(plan) {
	var steps = [];
	plan.forEach(function(s) {
		var a = s.action, last = steps[steps.length-1], b = last && last.action;
		if (a.kind != 'empower' || !b || b.kind != 'empower' || b.source != a.source || b.path != a.path || b.to != a.from) return steps.push(s);
		var gems = {};
		gems[a.path] = b.gems[a.path] + a.gems[a.path];
		steps[steps.length-1] = $.extend({}, last, { action:$.extend({}, b, { to:a.to, gems:gems }) });
	});
	return steps;
}
function tags(a) {
	return (a.national ? ' <span class="pc-tag">national</span>' : '')+(a.terrain ? ' <span class="pc-tag">'+a.terrain+'</span>' : '')+(a.kills ? ' <span class="pc-tag">kills the caster</span>' : '')
		+((a.item && (parseInt(a.item.unique) || a.level >= ARTIFACT)) || (a.members && a.members.every(function(m){ return parseInt(m.unit.unique); })) ? ' <span class="pc-tag">unique</span>' : '');
}
//somebody opened a part of the tree: fill it in
PathClimb.grow = function(details) {
	var $d = $(details), b = branches[$d.data('branch')], $ways = $d.children('.pc-ways');
	if (!details.open || !b || $ways.children().length) return;
	var list = PathClimb.solver.ways(b.reqs, b.avoid, MOST);
	if (b.way) list = [b.way].concat(list.filter(function(w){ return byText(w.by) != byText(b.way.by); })).slice(0, MOST);
	$ways.html(list.length ? list.map(function(w, i){ return wayHtml(w, b.avoid, i == 0); }).join('') : '<p class="nv-no">No way that does not need this already.</p>');
}

function rungHtml(w, p) {
	return '<details class="pc-rung" data-branch="'+branch([[p, w.level]], [], w)+'"><summary><b class="pc-level">'+(w.from < w.level ? w.from+'-' : '')+w.level+'</b><span class="pc-who">'+byText(w.by)+makersText(w)+'</span>'
		+priceText(w)+'</summary><div class="pc-ways"></div></details>';
}

var chosen = $.extend({}, DEFAULTS);
function checkbox(name, title) { return '<label><input type="checkbox" data-climb="'+name+'"'+(chosen[name] ? ' checked="checked"' : '')+' /> '+title+'</label>'; }
function select(name, title, list) {
	return '<label>'+title+' <select data-climb="'+name+'">'+list.map(function(x) {
		return '<option value="'+x[0]+'"'+(chosen[name] == x[0] ? ' selected="selected"' : '')+'>'+x[1]+'</option>';
	}).join('')+'</select></label>';
}
//highest level that recruits alone reach, with items and summons, and with empowering
function reach(r) {
	var own = 0, most = 0;
	r.rungs.forEach(function(w) {
		if (w.plan.length == 1) own = w.level;
		most = w.level;
	});
	return { own:own, top:r.top, most:most };
}

PathClimb.render = function(o) {
	var paths = PathClimb.climb(o, chosen);
	branches = [];
	var h = '<div class="pc-options">'+select('luck', 'Random paths at least', [[0.1, '10% likely'], [0.2, '20% likely'], [0.5, '50% likely'], [1, 'certain']])
		+select('research', 'Research up to', [9,8,7,6,5,4,3,2,1].map(function(n){ return [n, 'level '+n]; }))
		+checkbox('uniqueitems', 'Unique items')+checkbox('uniqueunits', 'Unique units')+checkbox('empower', 'Empowerment')+checkbox('leaders', 'Troops made commanders')+'</div>';
	h += '<div class="pc-tiles">'+paths.map(function(r) {
		var n = reach(r);
		return '<a class="pc-tile'+(n.top ? '' : ' none')+'" data-goto="climb'+r.path+'" title="recruits alone: '+n.own+', with items and summons: '+n.top+(n.most > n.top ? ', with empowerment: '+n.most : '')+'">'+Format.Paths(r.path)+'<b>'+n.own+(n.top > n.own ? ' &rarr; '+n.top : '')+'</b></a>';
	}).join('')+'</div>';
	paths.forEach(function(r) {
		h += '<section class="pc-path" data-section="climb'+r.path+'"><h2>'+Format.Paths(r.path)+' '+modconstants.pathkeynames[r.path]+'</h2>'
			+(r.rungs.length ? '<div class="pc-heads"><span>Level</span><span>Mage</span><span class="pc-cost">Total gems</span><span class="pc-chance" title="that every random path and random summon is right the first time">Chance</span></div>'
				+r.rungs.map(function(w){ return rungHtml(w, r.path); }).join('') : '<p class="nv-no">No way in with these settings.</p>')+'</section>';
	});
	return h;
}
//a control was changed
PathClimb.option = function(input) {
	var name = $(input).data('climb');
	chosen[name] = input.type == 'checkbox' ? input.checked : parseFloat(input.value);
}

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));
