//nation overview: everything one nation can recruit, cast and forge, on a single page
(function( DMI, $, undefined ){

var NationPage = DMI.NationPage = DMI.NationPage || {};

var Format = DMI.Format;
var Utils = DMI.Utils;
var modctx = DMI.modctx;
var modconstants = DMI.modconstants;

var PATHS = ['F','A','W','E','S','D','N','G','B','H'];


//////////////////////////////////////////////////////////////////////////
// LOGIC
//////////////////////////////////////////////////////////////////////////

//lists of a nation: [commanders, units, type name used in the units page, where]
var RECRUIT_LISTS = [
	['commanders', 'units', '', 'Any fort'],
	['capcommanders', 'capunits', 'cap only', 'Capital'],
	['foreigncommanders', 'foreignunits', 'foreign', 'Foreign'],
	['forestcom', 'forestrec', 'forest', 'Forest'],
	['mountaincom', 'mountainrec', 'mountain', 'Mountain'],
	['swampcom', 'swamprec', 'swamp', 'Swamp'],
	['wastecom', 'wasterec', 'waste', 'Waste'],
	['cavecom', 'caverec', 'cave', 'Cave'],
	['plainscom', 'plainsrec', 'plains', 'Plains'],
	['coastcom', 'coastrec', 'coast', 'Coast'],
	['landcom', 'landunit', 'land', 'Land'],
	['uwcom', 'uwunit', 'u-water', 'Underwater'],
	['futurecapcommanders', 'futurecapunits', 'future cap only', 'Later site']
];

//units are cloned for each way of getting them: find the one belonging to this nation
function nationUnit(o, ref, type) {
	var u = modctx.unitlookup[ref];
	if (!u) return null;
	var dupes = u.dupes || [u];
	for (var i=0; i<dupes.length; i++) {
		if (dupes[i].typechar == type && dupes[i].nations && dupes[i].nations[o.id]) return dupes[i];
	}
	return u;
}

//{unit, places} for everything in one side of the recruitment lists, each unit once
function recruits(o, commanders) {
	var found = [], byid = {};
	$.each(RECRUIT_LISTS, function(_, row) {
		var list = commanders ? row[0] : row[1];
		var type = commanders ? (row[2] ? 'cmdr ('+row[2]+')' : 'commander') : (row[2] ? 'unit ('+row[2]+')' : 'unit');
		$.each(o[list] || [], function(_, ref) {
			var u = ref && nationUnit(o, ref, type);
			if (!u || u.name == 'Empty') return;
			var id = Math.floor(u.id);
			if (!byid[id]) found.push( byid[id] = { unit:u, places:[] } );
			var exact = (o.recruitplaces || {})[list+' '+id] || [row[3]];
			$.each(exact, function(_, place) {
				if (byid[id].places.indexOf(place) == -1) byid[id].places.push(place);
			});
		});
	});
	return found;
}

NationPage.recruits = recruits;

//magic of a unit: base levels, and random picks [{paths, levels, chance}]
NationPage.magic = function(u) {
	var m = { base:{}, randoms:[] };
	$.each(PATHS, function(_, p) {
		var level = parseInt(u[p]);
		if (level > 0) m.base[p] = level;
	});
	$.each(u.randompaths || [], function(_, r) {
		var levels = parseInt(r.levels), chance = parseInt(r.chance);
		if (r.paths && levels > 0 && chance > 0) m.randoms.push({ paths:r.paths, levels:levels, chance:chance });
	});
	//a certain pick with a single option is as good as a base level
	m.randoms = m.randoms.filter(function(r) {
		if (r.chance < 100 || r.paths.length > 1) return true;
		m.base[r.paths] = (m.base[r.paths] || 0) + r.levels;
		return false;
	});
	return m;
}
function hasPath(m, test) {
	for (var p in m.base) if (test(p)) return true;
	return m.randoms.some(function(r){ return r.paths.split('').some(test); });
}
function isMage(m)   { return hasPath(m, function(p){ return p != 'H'; }); }
function isPriest(m) { return hasPath(m, function(p){ return p == 'H'; }); }

//highest level with every random pick going to this path
function maxLevel(m, p) {
	return m.randoms.reduce(function(n, r){ return n + (r.paths.indexOf(p) != -1 ? r.levels : 0); }, m.base[p] || 0);
}

//chance (0 to 1) that someone with this magic meets requirements [[path, level], ..]
//every random pick is rolled on its own, and lands on any of its paths equally often
NationPage.chance = function(m, reqs) {
	var start = reqs.map(function(r){ return Math.max(0, r[1] - (m.base[r[0]] || 0)); });
	var states = {}; //levels still missing -> chance
	states[start.join()] = 1;
	$.each(m.randoms, function(_, r) {
		var next = {}, each = Math.min(r.chance, 100) / 100 / r.paths.length;
		$.each(states, function(key, chance) {
			var gap = key.split(','), rest = 1;
			$.each(reqs, function(k, req) {
				if (gap[k] == 0 || r.paths.indexOf(req[0]) == -1) return;
				var after = gap.slice();
				after[k] = Math.max(0, gap[k] - r.levels);
				next[after.join()] = (next[after.join()] || 0) + chance * each;
				rest -= each;
			});
			if (rest > 1e-9) next[key] = (next[key] || 0) + chance * rest;
		});
		states = next;
	});
	return states[reqs.map(function(){ return 0; }).join()] || 0;
}
function certain(chance) { return chance > 1 - 1e-9; }

//most likely caster among [{unit, magic}] : {unit, chance} or null
function bestCaster(casters, reqs) {
	var best = null;
	for (var i=0; i<casters.length; i++) {
		var chance = NationPage.chance(casters[i].magic, reqs);
		if (chance && (!best || chance > best.chance + 1e-9)) best = { unit:casters[i].unit, chance:chance };
		if (certain(chance)) break;
	}
	return best;
}

//levels these casters can have in a path, highest first, each with whoever is most likely to have it: [{level, unit, chance}]
//ends at the highest level that is certain
function pathLevels(casters, p) {
	var found = [], top = casters.reduce(function(n, c){ return Math.max(n, maxLevel(c.magic, p)); }, 0);
	for (var level=top; level>0; level--) {
		var best = bestCaster(casters, [[p, level]]), above = found[found.length-1];
		//a pick worth several levels skips the ones between
		if (!best || (above && best.chance < above.chance + 1e-9)) continue;
		best.level = level;
		found.push(best);
		if (certain(best.chance)) break;
	}
	return found;
}

function requirements(path1, level1, path2, level2) {
	var reqs = [];
	if (path1 && parseInt(level1) > 0) reqs.push([path1, parseInt(level1)]);
	if (path2 && parseInt(level2) > 0) reqs.push([path2, parseInt(level2)]);
	return reqs;
}

function troopKind(u) {
	if (u.holy == '1') return 'sacred';
	if (parseInt(u.mountmnr) > 0 || parseInt(u.mounted) > 0) return 'mounted';
	var ranged = (u.weapons || []).some(function(w){ return w.wpnclass == 'missile' && !(parseInt(w.ammo) <= 2); });
	return ranged ? 'ranged' : 'infantry';
}

function num(v) { return parseFloat(v) || 0; }
function byCost(a, b) { return num(b.unit.goldcost) - num(a.unit.goldcost) || (a.unit.name < b.unit.name ? -1 : 1); }

//the whole overview as plain data
//what a spell brings in a roundabout way. summons: gets .events (creatures from the events of an enchantment),
//.forms (what somebody turns into) and .kinds (only a kind is known, "Random Animal")
function lessDirect(o, summons, row, spell) {
	var effect = DMI.MSpell.getEffect(spell), kind = parseInt(effect.effect_number), what = parseInt(effect.raw_argument);
	function entry(list, u, name) {
		var r = list.filter(function(r){ return u ? r.unit == u : r.name == name; })[0];
		if (!r) list.push(r = { unit:u, name:name || u.name, magic:u ? NationPage.magic(u) : {}, from:[] });
		var f = r.from.filter(function(f){ return f.row == row; })[0];
		if (!f) r.from.push(f = { row:row, amounts:[], owners:[] });
		return f;
	}
	function units(v) {
		v = typeof(v) == 'string' && isNaN(parseInt(v)) ? v.toLowerCase() : parseInt(v);
		return (v < 0 ? DMI.MSpell.group(v) || [] : [v]).map(function(id){ return modctx.unitlookup[id]; })
			.filter(function(u, i, all){ return u && all.indexOf(u) == i; });
	}
	function kindName(v) { return (modctx.monster_tags_lookup[parseInt(v)] || {}).name; }
	function add(list, value, change) {
		var us = units(value);
		$.each(us, function(_, u){ change(entry(list, u), us.length); });
		if (!us.length && parseInt(value) < 0 && kindName(value)) change(entry(summons.kinds, null, kindName(value)), 1);
	}

	//130: the caster, 167: the caster as a lich, 54: somebody else
	if (kind == 130 || kind == 167 || kind == 54) add(summons.forms, what, function(f, pool) {
		f.pool = pool;
		f.note = kind == 54 ? 'what the target becomes' : 'what the caster becomes';
	});
	else if (kind == 44) entry(summons.kinds, null, 'Random creature').note = 'what the caster becomes';
	else if (kind == 68) entry(summons.kinds, null, 'Random animals').count = DMI.MSpell.spellBonus(spell.effects_count, row.spell.pathlevel1);
	else if (/^(1|21|31|37|38|43|50|119|126)$/.test(kind) && what < 0 && !units(what).length && kindName(what))
		entry(summons.kinds, null, kindName(what)).count = DMI.MSpell.spellBonus(spell.effects_count, row.spell.pathlevel1);
	else if (kind >= 81 && kind <= 85 && modctx.eventdata) $.each(DMI.EventChain.eventsOf(what), function(_, e) {
		var owner = parseInt(e.nation), text = '';
		if (e.nationench !== undefined || owner == o.id) text = '';
		else if (owner == -1) text = 'for a random enemy';
		else if (owner >= 0 && owner < 5) text = 'as independents';
		else if (owner > 0) text = 'for '+Utils.nationRef(owner);
		else text = 'for the owner of the province';
		$.each(e, function(key, v) {
			var m = /^(?:(com|2com|4com|5com|stealthcom|assassin)|(1|\d+d\d+)units?)$/.exec(key);
			if (!m) return;
			var many = m[1] ? { com:'commander', stealthcom:'hidden commander', assassin:'assassin' }[m[1]] || parseInt(m[1])+' commanders' : m[2];
			$.each([].concat(v), function(_, value) {
				add(summons.events, value, function(f, pool) {
					f.chain = 'ench'+what;
					f.pool = pool;
					if (f.amounts.indexOf(many) == -1) f.amounts.push(many);
					if (text && f.owners.indexOf(text) == -1) f.owners.push(text);
					if (e.tempunits == '1') f.passing = true;
				});
			});
		});
	});
}

NationPage.gather = function(o) {
	var d = { nation:o, mages:[], priests:[], leaders:[], troops:{ sacred:[], ranged:[], mounted:[], infantry:[] } };

	$.each(recruits(o, true), function(_, r) {
		r.magic = NationPage.magic(r.unit);
		(isMage(r.magic) ? d.mages : isPriest(r.magic) ? d.priests : d.leaders).push(r);
	});
	$.each(recruits(o, false), function(_, r) {
		d.troops[troopKind(r.unit)].push(r);
	});
	$.each([d.mages, d.priests, d.leaders, d.troops.sacred, d.troops.ranged, d.troops.mounted, d.troops.infantry], function(_, list) {
		list.sort(byCost);
	});
	d.casters = d.mages.concat(d.priests);

	d.heroes = [];
	$.each([['heroes', 'hero (unique)', 'Unique'], ['multiheroes', 'hero (multi)', 'Multiple']], function(_, row) {
		$.each(o[row[0]] || [], function(_, ref) {
			var u = ref && nationUnit(o, ref, row[1]);
			if (u && !d.heroes.some(function(h){ return h.unit == u; }))
				d.heroes.push({ unit:u, places:[row[2]], magic:NationPage.magic(u) });
		});
	});

	//everything national spells bring, each once with all the spells that do: from: [{row, count}]
	function addSummon(u, row, summon) {
		var list = summon.cmdr ? d.summons.commanders : d.summons.units;
		var r = list.filter(function(r){ return r.unit == u; })[0];
		if (!r) list.push(r = { unit:u, magic:NationPage.magic(u), from:[] });
		var count = DMI.MSpell.spellBonus(summon.count, row.spell.pathlevel1);
		if (!r.from.some(function(f){ return f.row == row; })) r.from.push({ row:row, count:count, pool:summon.pool, note:summon.where });
	}
	//spells, with who can cast them and what they bring
	d.rituals = []; d.combat = []; d.otherspells = []; d.summoned = []; d.summons = { commanders:[], units:[], events:[], forms:[], kinds:[] };
	var seen = {};
	$.each(o.spells || [], function(_, s) {
		if (!s || seen[s.id]) return;
		seen[s.id] = 1;
		var reqs = requirements(s.path1, s.pathlevel1, s.path2, s.pathlevel2);
		var row = { spell:s, reqs:reqs, summons:[], caster:bestCaster(d.casters, reqs) };
		var researchable = s.school !== undefined && parseInt(s.school) >= 0;
		for (var spell = s, steps = 0; spell && steps < 10; spell = spell.nextspell, steps++) {
			$.each(spell.summonsunits || [], function(_, u) {
				if (!u || row.summons.indexOf(u) != -1) return;
				row.summons.push(u);
			});
			if (researchable) $.each(spell.summons || [], function(_, summon) {
				//Iron Boars are for Marverni only
				if (!(summon.unit.id == 1808 && s.id == 859 && o.id != 12)) addSummon(summon.unit, row, summon);
			});
			if (spell.nextspell == spell) break;
		}
		if (!researchable) d.otherspells.push(row);
		else {
			(s.type == 'Ritual' ? d.rituals : d.combat).push(row);
		}
	});
	$.each([d.rituals, d.combat, d.otherspells], function(_, list) {
		list.sort(function(a, b) {
			return num(a.spell.school) - num(b.spell.school) || num(a.spell.researchlevel) - num(b.spell.researchlevel);
		});
	});

	$.each(d.rituals.concat(d.combat), function(_, row) {
		for (var spell = row.spell, steps = 0; spell && steps < 10; spell = spell.nextspell, steps++) {
			lessDirect(o, d.summons, row, spell);
			if (spell.nextspell == spell) break;
		}
	});

	d.summoned = d.summons.commanders.filter(function(r){ return isMage(r.magic); });
	$.each(d.summons, function(_, list) {
		$.each(list, function(_, r){ r.from.sort(function(a, b){ return num(a.row.spell.researchlevel) - num(b.row.spell.researchlevel); }); });
		list.sort(function(a, b) {
			return num(a.from[0].row.spell.researchlevel) - num(b.from[0].row.spell.researchlevel) || ((a.name || a.unit.name) < (b.name || b.unit.name) ? -1 : 1);
		});
	});

	d.items = [];
	$.each(modctx.itemdata, function(_, i) {
		if (!i.restricted || !i.restricted.some(function(id){ return id == o.id; })) return;
		var reqs = requirements(i.mainpath, i.mainlevel, i.secondarypath, i.secondarylevel);
		d.items.push({ item:i, reqs:reqs, caster:bestCaster(d.casters, reqs) });
	});
	d.items.sort(function(a, b){ return num(a.item.constlevel) - num(b.item.constlevel) || (a.item.name < b.item.name ? -1 : 1); });

	//levels within reach in each path
	d.paths = [];
	$.each(PATHS, function(_, p) {
		var row = { path:p, recruits:pathLevels(d.casters, p), summons:pathLevels(d.summoned, p) };
		if (row.recruits.length || row.summons.length) d.paths.push(row);
	});

	d.pretenders = [];
	$.each(o.pretenders || [], function(_, ref) {
		var u = ref && nationUnit(o, ref, 'Pretender');
		//a further part of a trinity comes with the first one
		if (!u || u.typechar != 'Pretender' || !num(u.startdom) || u.trinitylead && u.trinitylead !== u || d.pretenders.some(function(p){ return p.unit == u; })) return;
		var discount = (u.cheapgod40 || []).indexOf(o) != -1 ? 40 : (u.cheapgod20 || []).indexOf(o) != -1 ? 20 : 0;
		d.pretenders.push({ unit:u, discount:discount });
	});
	d.pretenders.sort(function(a, b){ return b.discount - a.discount || (a.unit.name < b.unit.name ? -1 : 1); });

	function siteList(refs) {
		var list = [];
		$.each(refs || [], function(_, ref) {
			var s = ref && modctx.sitelookup[ref];
			if (s && list.indexOf(s) == -1) list.push(s);
		});
		return list;
	}
	d.sites = siteList(o.sites);
	d.latersites = siteList((o.futuresites || []).concat(o.futuresite || []));
	d.influence = influence(d);
	d.events = nationEvents(o);
	return d;
}

//what a unit does to the province it is in: [property, value -> text]
function attracts(suffix) { return function(v){ return 'attracts '+Utils.unitRef(v)+' by dominion'+suffix; }; }
function spreads(scale) { return function(){ return 'spreads '+Format.Scales(scale); }; }
var INFLUENCE = [
	['domsummon', function(v, u) {
		var rate = /\/(\d+)/.exec(u.n_domsummon || '');
		return attracts(rate ? ' (rate 1/'+rate[1]+')' : '')(v);
	}],
	['domsummon2', attracts(' (rate 1/2)')], ['domsummon20', attracts(' (rate 1/20)')], ['raredomsummon', attracts(' (8% chance)')],
	['popkill', function(v){ return 'kills '+v+' people a month'; }],
	['incunrest', function(v){ return plus(num(v))+' unrest a month'; }],
	['spreaddom', function(v){ return 'spreads dominion ('+v+')'; }],
	['heretic', function(v){ return 'lowers dominion (heretic '+v+')'; }],
	['inquisitor', function(){ return 'inquisitor, better against enemy dominion'; }],
	['incscale', function(v){ return 'spreads '+Format.Scales(Utils.getScale(v)); }, true],
	['decscale', function(v){ return 'spreads '+Format.Scales(Utils.getScaleInverted(v)); }, true],
	['spreadchaos', spreads('Turmoil')], ['spreadorder', spreads('Order')], ['spreaddeath', spreads('Death')], ['spreadgrowth', spreads('Growth')],
	['turmoilsummon', function(v){ return 'draws '+Utils.unitRef(v)+' under '+Format.Scales('Turmoil'); }],
	['coldsummon', function(v){ return 'draws '+Utils.unitRef(v)+' under '+Format.Scales('Cold'); }]
];
function influence(d) {
	var found = [], seen = {};
	function look(list, source) {
		$.each(list, function(_, r) {
			var u = r.unit || r, id = Math.floor(u.id);
			if (seen[id]) return;
			seen[id] = 1;
			var effects = [];
			$.each(INFLUENCE, function(_, i) {
				var v = u[i[0]];
				if (v === undefined || v === null || v === '' || (v == '0' && !i[2])) return;
				effects.push(i[1](v, u));
			});
			if (effects.length) found.push({ unit:u, source:source, effects:effects });
		});
	}
	var t = d.troops;
	look(d.casters.concat(d.leaders, t.sacred, t.infantry, t.ranged, t.mounted), 'Recruit');
	look(d.heroes, 'Hero');
	$.each(d.rituals, function(_, r){ look(r.summons, 'National ritual'); });
	return found;
}

//base game events are only in the tables when "Load Events" is on: read them once for this page
var baseEvents = null;
function allEvents() {
	if (DMI.Options['Load events']) return modctx.eventdata;
	if (!baseEvents) {
		baseEvents = DMI.baseEventRows().filter(function(e){ return /fornation /.test(e.requirements || ''); });
		$.each(baseEvents, function(_, e){ DMI.MEvent.readColumns(e); });
	}
	return baseEvents.concat(modctx.unloadedevents);
}
var EVENT_NOISE = DMI.MEvent.NOISE;
var DOMINION_KEYS = /^req_(domchance|mydominion|dominion|maxdominion|domowner|enchdom)$/;
function nationEvents(o) {
	var found = { dominion:[], other:[] }, seen = {};
	$.each(allEvents(), function(_, e) {
		if ([].concat(e.req_fornation || []).map(Number).indexOf(Number(o.id)) == -1) return;
		var all = DMI.MEvent.describe(e);
		function keep(k){ return !EVENT_NOISE.test(k[0]); }
		var row = { text:String(e.description || e.name || '').replace(/##landname##/g, 'the province').replace(/##(full)?godname##/g, 'your god'), conditions:all.conditions.filter(keep), effects:all.effects.filter(keep) };
		if (all.conditions.some(function(c){ return c[0] == 'req_pregame'; })) return;
		var key = JSON.stringify(row);
		if (seen[key]) return;
		seen[key] = 1;
		(all.conditions.some(function(c){ return DOMINION_KEYS.test(c[0]); }) ? found.dominion : found.other).push(row);
	});
	return found;
}

//national mechanics by topic: [attribute in the base game, mod command, name, value -> text (nothing: leave out), explanation]
//meanings follow the official modding manual; attributes nobody has explained are left out rather than guessed
function yes() { return ''; }
function signed(v) { return Format.Signed(v); }
function percent(v) { return Format.Signed(v)+'%'; }
function gold(v) { return v+' gold'; }
function plus(n) { return (n > 0 ? '+' : '')+Math.round(n*100)/100; }

var MECHANICS = [
	['Dominion effects', [
		[35, 'domkill', 'Kills population', function(v){ return num(v)/10+'% per candle each month'; },
			function(v){ return 'That is '+num(v)/2+'% a month at dominion 5 and '+num(v)+'% at dominion 10.'; }],
		[37, 'domunrest', 'Changes unrest', function(v){ return plus(num(v)/10)+' per candle each month'; },
			function(v){ return num(v) < 0 ? 'Its dominion calms provinces.' : 'Its dominion makes provinces restless.'; }],
		[36, 'autoundead', 'The dead rise by themselves', yes, 'Undead appear in its dominion without any priest.'],
		[42, 'domwar', 'Dominion conflict bonus', signed, function(v){ return num(v) < 0 ? 'Worse at pushing back enemy dominion.' : 'Better at pushing back enemy dominion.'; }],
		[403, 'hidedom', 'Hides who owns its provinces', yes, 'Others need a scout in the province to see the owner.'],
		[137, null, 'Scries its own dominion', yes, 'Accurate military reports from every province in its dominion.'],
		[363, 'domdeathsense', 'Senses corpses', yes, 'Shows the number of unburied dead in its dominion.'],
		[43, 'golemhp', 'Inanimate units get more hit points', function(v){ return percent(v)+' per candle'; }],
		[324, null, 'Living units in its own dominion', signed, 'Listed in the game data as a dominion modifier for living units.'],
		[381, 'domsail', 'Dark vessels', yes, 'Commanders can cross seas between provinces in its dominion.'],
		[null, 'spreadcold', 'Spreads cold scales', signed],
		[null, 'spreadheat', 'Spreads heat scales', signed],
		[null, 'spreadchaos', 'Spreads turmoil scales', signed],
		[null, 'spreadlazy', 'Spreads sloth scales', signed],
		[null, 'spreaddeath', 'Spreads death scales', signed]
	]],
	['Spreading dominion', [
		[703, 'dyingdom', 'Dying dominion', yes, 'Temples do not spread it unless blood is sacrificed or a priest preaches there.'],
		[704, 'sacrificedom', 'Blood sacrifice', yes, 'Priests can sacrifice blood slaves to raise dominion.'],
		[169, 'nopreach', 'Priests cannot preach', yes],
		[660, 'syncretism', 'Converts enemy temples', yes, 'Priests take over conquered temples instead of razing them.']
	]],
	['Scales', [
		[705, 'idealcold', 'Preferred temperature', function(v){ return num(v) ? Format.Scales(num(v) > 0 ? 'Cold ' : 'Heat ')+Math.abs(num(v)) : null; }],
		[640, 'moreorder', 'Order scale limit', signed],
		[641, 'moreprod', 'Production scale limit', signed],
		[642, 'moreheat', 'Heat scale limit', signed],
		[643, 'moregrowth', 'Growth scale limit', signed],
		[644, 'moreluck', 'Luck scale limit', signed],
		[645, 'moremagic', 'Magic scale limit', signed],
		[null, 'defchaos', 'Default turmoil scale', signed],
		[null, 'defsloth', 'Default sloth scale', signed],
		[493, 'defdeath', 'Default death scale', signed],
		[null, 'defmisfortune', 'Default misfortune scale', signed],
		[null, 'defdrain', 'Default drain scale', signed],
		[170, 'nodeathsupply', 'Death scales do not reduce supplies', yes],
		[359, 'halfdeathinc', 'Death and growth change income half as much', yes],
		[360, 'halfdeathpop', 'Death and growth change population half as much', yes],
		[309, null, 'Half the income loss from wrong temperature', yes],
		[null, 'homeheatscaleres', 'Heat deaths reduced in the capital', function(v){ return v+' scale steps'; }],
		[null, 'homecoldscaleres', 'Cold deaths reduced in the capital', function(v){ return v+' scale steps'; }],
		[null, 'fortheatscaleres', 'Heat deaths reduced in forts', function(v){ return v+' scale steps'; }],
		[null, 'fortcoldscaleres', 'Cold deaths reduced in forts', function(v){ return v+' scale steps'; }]
	]],
	['Pretender and bless', [
		[498, 'minprison', 'Pretender must be at least', function(v){ return {'1':'dormant', '2':'imprisoned'}[v] || null; }],
		[null, 'maxprison', 'Pretender can be at most', function(v){ return {'0':'awake', '1':'dormant'}[v] || null; }, null, true],
		[361, 'noundeadgods', 'No undead pretenders', yes],
		[386, null, 'Extra divine titles at the start', signed],
		[null, 'recallgod', 'Calls its god back faster', signed, 'Added to the priest level of everyone performing Call God.'],
		[null, 'godrebirth', 'God keeps its magic when called back from death', yes],
		[329, 'blessbonus', 'Bless points', signed],
		[null, 'fireblessbonus', 'Fire bless points', signed],
		[null, 'airblessbonus', 'Air bless points', signed],
		[null, 'waterblessbonus', 'Water bless points', signed],
		[null, 'earthblessbonus', 'Earth bless points', signed],
		[null, 'astralblessbonus', 'Astral bless points', signed],
		[null, 'deathblessbonus', 'Death bless points', signed],
		[null, 'natureblessbonus', 'Nature bless points', signed],
		[null, 'glamourblessbonus', 'Glamour bless points', signed],
		[null, 'bloodblessbonus', 'Blood bless points', signed]
	]],
	['Priests and temples', [
		[371, null, 'Priest level needed for a prophet', function(v){ return v; }],
		[427, 'templeholypoints', 'Holy points per temple', signed, 'Lets it recruit more sacred units.'],
		[308, 'templegems', 'Temples give gems', function(v){ return Format.Gems(modconstants[16][v] || '') || null; }, 'Limited by the current dominion strength.', true],
		[313, 'guardspirit', 'Guardian spirits', function(v){ return num(v) < 0 ? '' : Utils.unitRef(v); }, 'Priests may be joined by one in battle.'],
		[694, 'priestreanim', 'All priests can reanimate the dead', yes],
		[695, 'undeadreanim', 'Undead priests can reanimate the dead', yes],
		[null, 'zombiereanim', 'Reanimates soulless and longdead', yes],
		[698, 'horsereanim', 'Reanimates longdead horsemen', yes, 'Holy 3 or higher.'],
		[699, 'wightreanim', 'Reanimates lictors', yes, 'Holy 4 or higher.'],
		[696, 'manikinreanim', 'Reanimates manikins and carrion beasts', yes],
		[697, 'tombwyrmreanim', 'Reanimates tomb wyrms and C\'tissian dead', yes],
		[700, 'supayareanim', 'Reanimates supayas', yes],
		[701, 'greekreanim', 'Reanimates spectral Greek dead', yes],
		[702, 'ghostreanim', 'Reanimates ghosts', yes]
	]],
	['Economy and building', [
		[358, 'nationinc', 'Income', percent],
		[null, 'tradecoast', 'Income in coastal forts', percent],
		[264, 'seatrace', 'Traces income across seas', yes],
		[136, 'castleprod', 'Resources in forts', percent],
		[311, 'caveinc', 'Income in cave forts', percent],
		[312, 'caveres', 'Resources in cave forts', percent],
		[372, 'caverecpt', 'Recruitment points in cave forts', percent],
		[271, 'merccost', 'Mercenary cost', percent],
		[352, 'fortcost', 'Fort cost', percent],
		[378, 'fortunrest', 'Forts cause unrest', function(v){ return '1 to '+v+' each month'; }, 'An open ended roll, so it can go higher.'],
		[133, 'templecost', 'Temple cost', gold, 'Normally 600.'],
		[134, 'labcost', 'Laboratory cost', gold, 'Normally 600.'],
		[388, 'foresttemplecost', 'Temple cost in forests', gold],
		[387, 'forestlabcost', 'Laboratory cost in forests', gold],
		[null, 'mounttemplecost', 'Temple cost in highlands', gold],
		[null, 'mountlabcost', 'Laboratory cost in highlands', gold],
		[null, 'swamptemplecost', 'Temple cost in swamps', gold],
		[null, 'swamplabcost', 'Laboratory cost in swamps', gold],
		[null, 'wastetemplecost', 'Temple cost in wastes', gold],
		[393, 'wastelabcost', 'Laboratory cost in wastes', gold],
		[null, 'cavetemplecost', 'Temple cost in caves', gold],
		[null, 'cavelabcost', 'Laboratory cost in caves', gold],
		[275, 'uwbuild', 'Can build underwater forts', yes]
	]],
	['Start and defence', [
		[321, 'killcappop', 'Capital population at the start', function(v){ return plus(-num(v))+'%'; }],
		[293, 'uwnation', 'Underwater nation', yes],
		[185, 'coastnation', 'Starts on a coast', yes],
		[380, 'islandnation', 'Starts on an island if possible', yes],
		[274, 'cavenation', 'Prefers a cave start', yes],
		[379, 'riverstart', 'Can start by a river', yes],
		[370, 'badindpd', 'No national province defence in forts outside the capital', yes],
		[290, null, 'Province defence is not limited by population', yes]
	]]
];

//dominion effects the base game has no attribute for, from its own nation summaries: [name, effect]
var DOMINION_NOTES = {
	'1 Therodos': 'Summons spectral troops, more under Death scales. Forts keep the last of the population alive.',
	'1 Oceania': 'Coastal provinces get +2 Turmoil, all other provinces +1 Order.',
	'2 Oceania': 'Coastal provinces get +1 Turmoil, all other provinces +1 Order.',
	'1 Lanka': 'Blood hunts give more slaves under Turmoil and fewer under Order.',
	'2 C\'tis': 'Turns land into swamp, raises its own income, lowers income for everyone else and diseases units that are not cold-blooded.',
	'3 C\'tis': 'Temples inside its dominion spawn longdead, more in strong dominion.',
	'2 Asphodel': 'The unburied dead rise as manikins and carrion beasts, more in forests, with temples and under Growth. Magic scales give better ones.',
	'3 Lemuria': 'Summons ghosts and shadows.',
	'3 R\'lyeh': 'Creates dreamers, madmen and Void Beings, and drives everyone but Void Beings and the pretender insane.'
};

//what a mod set, else what the base game says
function nationValue(o, attribute, key) {
	if (key && o[key] !== undefined && !$.isArray(o[key])) return o[key];
	if (!attribute || o.clearednation) return undefined;
	for (var i=0, a; a= modctx.attributes_by_nation[i]; i++) {
		if (a.attribute == attribute && parseInt(a.nation_number) == o.id) return a.raw_value;
	}
}


//////////////////////////////////////////////////////////////////////////
// RENDERING
//////////////////////////////////////////////////////////////////////////

function unitRef(u, text) { return Utils.ref('unit '+u.id, text || u.name); }

function sprite(url) { return '<img class="nv-sprite" loading="lazy" alt="" src="'+url+'" />'; }

function unitSprite(u) {
	DMI.MUnit.prepareForRender(u);
	return sprite(u.sprite.url1);
}

function pathLevel(p, level) { return '<span class="nv-path">'+Format.Paths(p)+level+'</span>'; }

function magicText(m) {
	var h = '';
	$.each(PATHS, function(_, p) {
		if (m.base[p]) h += pathLevel(p, m.base[p]);
	});
	$.each(m.randoms, function(_, r) {
		h += '<span class="nv-random" title="'+r.chance+'% chance of +'+r.levels+' in one of these paths">+'
			+r.levels+' '+Format.Paths(r.paths)+(r.chance < 100 ? ' '+r.chance+'%' : '')+'</span>';
	});
	return h;
}
function reqText(reqs) {
	return reqs.map(function(r){ return pathLevel(r[0], r[1]); }).join('');
}
function chanceText(chance) {
	var n = chance * 100;
	if (certain(chance)) return 'always';
	if (n < 0.1) return '&lt;0.1%';
	if (n > 99) return '&gt;99%';
	return (n < 10 ? Math.round(n*10)/10 : Math.round(n))+'%';
}
function casterText(row) {
	if (!row.reqs.length) return '';
	if (!row.caster) return '<span class="nv-no" title="needs a booster, an empowerment or a summoned mage">no recruit</span>';
	return unitRef(row.caster.unit) + (certain(row.caster.chance) ? '' : ' <span class="nv-luck" title="chance that one has the right random paths">'+chanceText(row.caster.chance)+'</span>');
}
function placesText(places) {
	//a long list of fort types becomes one badge, with the list on hover
	var forts = places.filter(function(p){ return / fort$/.test(p) && p != 'Any fort'; });
	var folded = '';
	if (forts.length > 3) {
		places = places.filter(function(p){ return forts.indexOf(p) == -1; });
		folded = ' <span class="nv-place" title="'+forts.join(', ')+'">'+forts.length+' fort types</span>';
	}
	return places.map(function(p){
		return '<span class="nv-place'+(p == 'Capital' ? ' cap' : '')+'">'+p+'</span>';
	}).join(' ') + folded;
}
function sacred(u) { return u.holy == '1' ? ' '+Format.AbilityIcon('holy', 'sacred') : ''; }

//columns: [heading, css class, function(row) -> html]
function table(columns, rows) {
	var h = '<table class="nv-table"><thead><tr>';
	$.each(columns, function(_, c){ h += '<th class="'+c[1]+'">'+c[0]+'</th>'; });
	h += '</tr></thead><tbody>';
	$.each(rows, function(_, r) {
		h += '<tr>';
		$.each(columns, function(_, c) {
			var v = c[2](r);
			h += '<td class="'+c[1]+'">'+(v === undefined || v === null || v === false ? '' : v)+'</td>';
		});
		h += '</tr>';
	});
	return h + '</tbody></table>';
}

function stat(title, key) { return [title, 'num', function(r){ return r.unit[key]; }]; }

//a mounted unit: its own size, then its mount's
var COL_SIZE = ['Size', 'num', function(r) {
	var mount = num(r.unit.mountmnr) && modctx.unitlookup[r.unit.mountmnr];
	return mount ? '<span title="rider '+r.unit.size+', '+mount.name+' '+mount.size+'">'+r.unit.size+' ('+mount.size+')</span>' : r.unit.size;
}];
var COL_SPRITE	= ['', 'pic', function(r){ return unitSprite(r.unit); }];
var COL_NAME	= ['Name', 'name', function(r){ return unitRef(r.unit) + sacred(r.unit); }];
var COL_PLACE	= ['Where', 'where', function(r){ return placesText(r.places); }];
var COL_COST	= [stat('Gold', 'goldcost'), ['Res', 'num', function(r){ return r.unit.rcostsort || r.unit.recruitres; }]];
var COL_POINTS	= ['<span title="commander points">CP</span>', 'num', function(r) {
	return DMI.MUnit.commanderPoints(r.unit);
}];
var COL_MAGIC	= ['Magic', 'magic', function(r){ return magicText(r.magic); }];

var ABILITIES = [
	['spy', 'spy'], ['assassin', 'assassin'], ['seduce', 'seduction'], ['stealthy', 'stealthy'],
	['flying', 'flying'], ['amphibian', 'amphibious'], ['aquatic', 'aquatic'], ['adept_research', 'adept researcher'], ['inept_research', 'inept researcher'],
	['inspirational', 'inspirational'], ['taskmaster', 'taskmaster'], ['autohealer', 'healer'], ['forgebonus', 'forge bonus'],
	['siegebonus', 'siege bonus'], ['patrolbonus', 'patrol bonus'], ['gemprod', 'makes gems']
];
var COL_ABILITIES = ['Abilities', 'notes', function(r) {
	return ABILITIES.filter(function(a) {
		var v = r.unit[a[0]];
		return v !== undefined && v !== null && v !== '' && (v != '0' || a[0] == 'stealthy');
	}).map(function(a){ return a[1]; }).join(', ');
}];
var COL_LEADER = ['Leads', 'num', function(r) {
	var u = r.unit, extra = [];
	if (num(u.undeadleader)) extra.push('undead '+u.undeadleader);
	if (num(u.magicleader)) extra.push('magic beings '+u.magicleader);
	return '<span title="'+extra.join(', ')+'">'+num(u.leader)+(extra.length ? '*' : '')+'</span>';
}];
var COL_RESEARCH = ['Research', 'num', function(r){ return (/R(-?\d+)/.exec(r.unit.mpath || '') || [])[1]; }];
var COL_WEAPONS = ['Weapons', 'notes', function(r) {
	return (r.unit.weapons || []).map(function(w){ return Utils.wpnRef(w.id); }).join(', ');
}];

var COMMANDER_COLUMNS = [COL_SPRITE, COL_NAME, COL_PLACE].concat(COL_COST, [COL_POINTS, COL_SIZE, COL_LEADER, COL_ABILITIES]);
var CASTER_COLUMNS = [COL_SPRITE, COL_NAME, COL_PLACE].concat(COL_COST, [COL_POINTS, COL_SIZE, COL_MAGIC, COL_RESEARCH, COL_LEADER, COL_ABILITIES]);
var HERO_COLUMNS = [
	COL_SPRITE,
	['Name', 'name', function(r){ return unitRef(r.unit, r.unit.fullname) + sacred(r.unit); }],
	['Kind', 'where', COL_PLACE[2]],
	COL_SIZE, COL_MAGIC, COL_LEADER, COL_ABILITIES
];
var COL_STATS = [COL_SIZE, stat('HP', 'hp'), stat('Prot', 'prot'), stat('MR', 'mr'), stat('Mor', 'mor'), stat('Att', 'att'), stat('Def', 'def'), stat('Move', 'mapmove')];
var TROOP_COLUMNS = [COL_SPRITE, COL_NAME, COL_PLACE].concat(COL_COST, COL_STATS, [COL_WEAPONS]);
//the spells that bring it: how many, research, paths and gems
var COL_SUMMONED = ['Summoned with', 'from', function(r) {
	//mods make versions of a spell for other paths: one line with all their paths
	var lines = [];
	$.each(r.from, function(_, f) {
		var key = [f.row.spell.name, f.row.spell.research, f.row.spell.gemcost, f.count, f.pool, f.note, f.owners, f.amounts].join('|');
		var line = lines.filter(function(l){ return l.key == key; })[0], reqs = reqText(f.row.reqs);
		if (!line) lines.push(line = { key:key, f:f, reqs:[] });
		if (line.reqs.indexOf(reqs) == -1) line.reqs.push(reqs);
	});
	var shown = lines.map(function(line) {
		var f = line.f, s = f.row.spell, cost = s.gemcost ? Format.Gems(String(s.gemcost)) : '';
		return '<div class="nv-from">'+Utils.spellRef(s.id)+(f.count && !/^[01]$/.test(f.count) ? ' <b title="how many it brings">&times; '+f.count+'</b>' : '')
			+(f.amounts && f.amounts.length ? ' <b title="how many an event brings">'+f.amounts.slice(0, 4).join(', ')+(f.amounts.length > 4 ? ' &hellip;' : '')+'</b>' : '')
			+(f.pool > 1 ? ' <i title="which one comes is random">'+(f.count === undefined || /^[01]$/.test(f.count) ? 'one of ' : 'mix of ')+f.pool+'</i>' : '')
			+'<span class="nv-how">'+s.research+(s.type == 'Ritual' ? '' : ', in battle')+' '+line.reqs.slice(0, 4).join(' or ')+(line.reqs.length > 4 ? ' or '+(line.reqs.length - 4)+' other paths' : '')+(cost ? ' <span class="nv-cost" title="gem cost">'+cost+'</span>' : '')+'</span>'
			+(f.chain ? '<span class="nv-how"><a class="ec-open" data-chain="'+f.chain+'">see the events</a>'+(f.passing ? ', temporary' : '')+(f.owners.length ? ', '+f.owners.join(' or ') : '')+'</span>' : '')
			+(f.note ? '<span class="nv-how">'+f.note+'</span>' : '')+'</div>';
	});
	return shown.length > 5 ? shown.slice(0, 4).join('')+'<details><summary>'+(shown.length - 4)+' more spells</summary>'+shown.slice(4).join('')+'</details>' : shown.join('');
}];
var SUMMONED_COMMANDER_COLUMNS = [COL_SPRITE, COL_NAME, COL_SUMMONED, COL_MAGIC].concat(COL_STATS, [COL_LEADER, COL_ABILITIES]);
var SUMMONED_UNIT_COLUMNS = [COL_SPRITE, COL_NAME, COL_SUMMONED].concat(COL_STATS, [COL_WEAPONS, COL_ABILITIES]);
var EVENT_UNIT_COLUMNS = [COL_SPRITE, COL_NAME, COL_SUMMONED, COL_MAGIC].concat(COL_STATS, [COL_WEAPONS, COL_ABILITIES]);
var FORM_COLUMNS = [COL_SPRITE, COL_NAME, ['Spell', 'from', COL_SUMMONED[2]], COL_MAGIC].concat(COL_STATS, [COL_ABILITIES]);
var KIND_COLUMNS = [['Kind', 'name', function(r){ return r.name; }], COL_SUMMONED];
var SPELL_COLUMNS = [
	['Spell', 'name', function(r){ return Utils.spellRef(r.spell.id); }],
	['Research', 'where', function(r){ return r.spell.research; }],
	['Paths', 'magic', function(r){ return reqText(r.reqs); }],
	['Gems', 'num', function(r) {
		return r.spell.gemcost ? Format.Gems(String(r.spell.gemcost)) : '';
	}],
	['Cast by', 'notes', casterText],
	['Summons', 'notes', function(r) {
		return r.summons.slice(0, 6).map(function(u){ return '<span class="nv-summon">'+unitSprite(u)+unitRef(u)+'</span>'; }).join(' ')
			+ (r.summons.length > 6 ? ' and '+(r.summons.length-6)+' more' : '');
	}]
];
function forgeable(i) { return i.constlevel <= 9; }
var ITEM_COLUMNS = [
	['', 'pic', function(r){ return sprite(r.item.sprite); }],
	['Item', 'name', function(r){ return Utils.ref('item '+r.item.id, r.item.name); }],
	['Type', 'where', function(r){ return r.item.type; }],
	['Level', 'where', function(r){ return forgeable(r.item) ? 'Construction '+r.item.constlevel : 'not forgeable'; }],
	['Paths', 'magic', function(r){ return reqText(r.reqs); }],
	['Cost', 'num', function(r){ return forgeable(r.item) && r.reqs.length ? Format.Gems(r.item.gemcost) : ''; }],
	['Boosts', 'magic', function(r){ return Format.Booster(r.item.boosters); }],
	['Forged by', 'notes', function(r){ return forgeable(r.item) ? casterText(r) : ''; }]
];

function pathTable(d) {
	function none(text) { return '<span class="nv-no">'+text+'</span>'; }
	function levels(list) {
		return list.map(function(l) {
			return '<span class="nv-level"><b>'+l.level+'</b><span class="nv-chance">'+chanceText(l.chance)+'</span><span>'+unitRef(l.unit)+'</span></span>';
		}).join('');
	}
	function sure(l) { return certain(l.chance); }
	return table([
		['Path', 'magic', function(r){ return Format.Paths(r.path)+' '+(r.path == 'H' ? 'Holy' : modconstants.pathkeynames[r.path]); }],
		['Always', 'notes', function(r) {
			return r.recruits.filter(sure).map(function(l){ return '<b>'+l.level+'</b> '+unitRef(l.unit); }).join('') || none('none');
		}],
		['With random paths', 'notes', function(r) {
			return levels(r.recruits.filter(function(l){ return !sure(l); })) || none(r.recruits.length ? 'no higher' : 'none');
		}],
		['National summons', 'notes', function(r){ return levels(r.summons) || none('none'); }]
	], d.paths) + '<p class="nv-note">Percentages are the chance that a single commander has at least that level. Each level names whoever is most likely to have it.</p>';
}

function siteInfluence(s) {
	var effects = [];
	$.each([].concat(s.scales || []), function(_, v){ if (v) effects.push('raises '+Format.Scales(String(v).replace('(', ' ('))); });
	if (num(s.unr)) effects.push(plus(num(s.unr))+' unrest a month');
	if (num(s.domspread)) effects.push('spreads dominion ('+s.domspread+')');
	if (num(s.domconflict)) effects.push('dominion conflict bonus '+plus(num(s.domconflict)));
	return effects;
}
//the lines about dominion in a mod's own summary of the nation
function modDominion(o) {
	//the parser joins the lines of a summary: stop at the next heading
	var m = /\bDominion(?: effects?)?:\s*([\s\S]+?)(?=\s*(?:<|\n|\b(?:Forts|Nation|Mechanics|Syncretism|Special|Race|Military|Priests):)|\s*$)/.exec(o.summary || '');
	return m ? [plain(m[1])] : [];
}
function mechanicsHtml(o, d) {
	var h = '';
	$.each(MECHANICS, function(n, topic) {
		var items = '';
		$.each(topic[1], function(_, t) {
			var v = nationValue(o, t[0], t[1]);
			if (v === undefined || v === null || v === '' || (v == '0' && !t[5])) return;
			var text = t[3](v);
			if (text === null || text === undefined) return;
			var why = typeof(t[4]) == 'function' ? t[4](v) : t[4];
			items += '<li>'+(topic[0] == 'Scales' || / scales?\b/.test(t[2]) ? Format.Scales(t[2]) : t[2])+(text !== '' ? ': <b>'+text+'</b>' : '')+(why ? '<span class="nv-why">'+why+'</span>' : '')+'</li>';
		});
		if (n == 0) {
			var notes = modDominion(o);
			var base = DOMINION_NOTES[o.era+' '+o.name];
			if (!notes.length && base && !o.clearednation) notes.push(base);
			items = notes.map(function(t){ return '<li>'+t+'</li>'; }).join('') + items;
			$.each(d.sites, function(_, s) {
				var effects = siteInfluence(s);
				if (effects.length) items += '<li>'+Utils.siteRef(s.id)+': <b>'+effects.join(', ')+'</b></li>';
			});
		}
		if (items) h += '<div class="nv-topic"><h4>'+topic[0]+'</h4><ul>'+items+'</ul></div>';
	});
	h = h && '<div class="nv-topics">'+h+'</div>';
	if (d.influence.length) h += '<h4>Units that affect their province or dominion <span class="nv-count">'+d.influence.length+'</span></h4>'+table(INFLUENCE_COLUMNS, d.influence);
	return h;
}
var INFLUENCE_COLUMNS = [
	COL_SPRITE, COL_NAME,
	['From', 'where', function(r){ return r.source; }],
	['Effect', 'notes', function(r){ return r.effects.join(', '); }]
];

function eventFacts(list) {
	return list.map(function(f) {
		var value = $.trim(f[2].replace(/<br ?\/?>/g, ''));
		//"swamp: must be swamp", "land or sea: land": the value says it all
		var label = value && (f[1] == 'land or sea' || / scale$|^scales$/.test(f[1]) || value.indexOf(f[1]+' ') == 0 || / (be|have) /.test(value)) ? '' : f[1]+' ';
		return '<span class="nv-fact">'+label+(value ? '<b>'+value+'</b>' : '')+'</span>';
	}).join('');
}
var EVENT_COLUMNS = [
	['Event', 'story', function(r){ return plain(r.text); }],
	['Effect', 'facts', function(r){ return eventFacts(r.effects); }],
	['Conditions', 'facts', function(r){ return eventFacts(r.conditions); }]
];

function startHtml(o) {
	function squad(uattr, ukey, nattr, nkey) {
		var ref = nationValue(o, uattr, ukey), n = nattr ? nationValue(o, nattr, nkey) : 1, u = ref && modctx.unitlookup[ref];
		if (!u || !num(n)) return '';
		return (nattr ? n+' × ' : '') + unitRef(u);
	}
	function line(title, parts) {
		parts = parts.filter(function(p){ return p; });
		return parts.length ? '<li>'+title+': '+parts.join(', ')+'</li>' : '';
	}
	var h = line('Starting army', [
		squad(90, 'startcom'), squad(97, 'startscout'), squad(91, 'startunittype1', 92, 'startunitnbrs1'),
		squad(93, 'startunittype2', 94, 'startunitnbrs2'), squad(95, null, 96, null)
	]);
	var pd = line('Province defence', [
		squad(74, 'defcom1'), squad(76, 'defunit1', 80, 'defmult1'), squad(77, 'defunit1b', 81, 'defmult1b'),
		squad(84, 'defunit1c', 85, 'defmult1c'), squad(86, 'defunit1d', 87, 'defmult1d')
	]) + line('Added from 20 defence', [
		squad(75, 'defcom2'), squad(78, 'defunit2', 82, 'defmult2'), squad(79, 'defunit2b', 83, 'defmult2b')
	]);
	return (h || pd) && '<ul class="nv-start">'+h+pd+'</ul>'+(pd ? '<p class="nv-note">Province defence numbers are per 10 points.</p>' : '');
}

function sitesHtml(sites) {
	return '<ul class="nv-sites">'+sites.map(function(s) {
		var gems = '';
		$.each(PATHS, function(_, p){ if (num(s[p]) > 0) gems += '+'+num(s[p])+p; });
		var units = [];
		$.each([s.hcom, s.commanders, s.com, s.hmon, s.units, s.mon], function(_, list) {
			$.each(list || [], function(_, ref) {
				var u = ref && modctx.unitlookup[ref];
				if (u && units.indexOf(u) == -1) units.push(u);
			});
		});
		return '<li>'+Utils.siteRef(s.id)+(gems ? ' '+Format.Gems(gems) : '')
			+(units.length ? '<span class="nv-siteunits">'+units.map(function(u){ return unitRef(u); }).join(', ')+'</span>' : '')+'</li>';
	}).join('')+'</ul>';
}

//mod text as plain paragraphs
function plain(s) {
	return $('<i>').text(String(s).replace(/<br ?\/?>|<\/?p>/g, '\n')).html().replace(/\s*\n\s*/g, '<br />');
}

function godTile(p) {
	return '<span class="nv-god">'+unitSprite(p.unit)+'<span>'+unitRef(p.unit)
		+(p.discount ? '<br /><b>'+p.discount+' points cheaper</b>' : '')+godScales(p.unit)+'</span></span>';
}
//how a pretender changes the scales: what it may choose, what it spreads
function godScales(u) {
	var found = [];
	$.each(LIMITS, function(key, sides) {
		var v = num(u[key]);
		if (v) found.push(Format.Scales(sides[v < 0 ? 1 : 0])+' limit +'+Math.abs(v));
	});
	$.each(INFLUENCE, function(_, i) {
		if (!/^(incscale|decscale|spread(chaos|order|death|growth))$/.test(i[0])) return;
		var v = u[i[0]];
		if (v !== undefined && v !== null && v !== '' && (v != '0' || i[2])) found.push(i[1](v, u));
	});
	return found.length ? '<span class="nv-god-scales">'+found.join('<br />')+'</span>' : '';
}
var LIMITS = { moreorder:['Order', 'Turmoil'], moreprod:['Productivity', 'Sloth'], moreheat:['Heat', 'Cold'], moregrowth:['Growth', 'Death'], moreluck:['Luck', 'Misfortune'], moremagic:['Magic', 'Drain'] };

//parts of a nation's page: [key, title]
var TABS = [['overview', 'Overview'], ['climb', 'Path climbing']];
function headHtml(o, tab) {
	return '<div class="nv-head">'+DMI.MNation.flag(o)+'<h1>'+o.name+'</h1><p class="nv-epithet">'+(o.epithet || '')+'</p>'
		+'<p class="nv-facts">'+(modconstants.eranames[o.era] || '')+(o.gems ? ' &middot; capital income '+Format.Gems(o.gems) : '')+'</p></div>'
		+'<div class="nv-tabs" role="tablist">'+TABS.map(function(t) {
			return '<button type="button" role="tab" data-tab="'+t[0]+'" aria-selected="'+(t[0] == tab)+'">'+t[1]+'</button>';
		}).join('')+'</div>';
}
NationPage.render = function(o, tab) {
	if (tab == 'climb') return headHtml(o, tab)+DMI.PathClimb.render(o);
	var d = NationPage.gather(o), t = d.troops;
	var sections = [];
	function section(id, title, count, html, closed) {
		if (html) sections.push({ id:id, title:title, count:count, html:html, closed:closed });
	}
	function list(rows, columns) { return rows.length ? table(columns, rows) : ''; }
	function group(title, rows, columns) {
		return rows.length ? '<h4>'+title+' <span class="nv-count">'+rows.length+'</span></h4>'+table(columns, rows) : '';
	}

	var ntroops = t.sacred.length + t.ranged.length + t.mounted.length + t.infantry.length;
	section('mechanics', 'Dominion and mechanics', 0, mechanicsHtml(o, d));
	section('paths', 'Magic access', 0, d.paths.length ? pathTable(d) : '');
	section('mages', 'Mages', d.mages.length, list(d.mages, CASTER_COLUMNS));
	section('priests', 'Priests', d.priests.length, list(d.priests, CASTER_COLUMNS));
	section('commanders', 'Commanders and scouts', d.leaders.length, list(d.leaders, COMMANDER_COLUMNS));
	section('troops', 'Troops', ntroops,
		group('Sacred', t.sacred, TROOP_COLUMNS) + group('Infantry', t.infantry, TROOP_COLUMNS)
		+ group('Ranged', t.ranged, TROOP_COLUMNS) + group('Mounted', t.mounted, TROOP_COLUMNS));
	section('heroes', 'Heroes', d.heroes.length, list(d.heroes, HERO_COLUMNS));
	section('summons', 'National summons', d.summons.commanders.length + d.summons.units.length + d.summons.events.length + d.summons.forms.length + d.summons.kinds.length,
		group('Commanders', d.summons.commanders, SUMMONED_COMMANDER_COLUMNS) + group('Units', d.summons.units, SUMMONED_UNIT_COLUMNS)
		+ group('Through events', d.summons.events, EVENT_UNIT_COLUMNS) + group('Transformations', d.summons.forms, FORM_COLUMNS) + group('Only the kind is known', d.summons.kinds, KIND_COLUMNS));
	section('spells', 'National spells', d.rituals.length + d.combat.length + d.otherspells.length,
		group('Rituals', d.rituals, SPELL_COLUMNS) + group('Combat spells', d.combat, SPELL_COLUMNS) + group('Not researchable', d.otherspells, SPELL_COLUMNS));
	section('items', 'National items', d.items.length, list(d.items, ITEM_COLUMNS));
	section('sites', 'Sites', d.sites.length + d.latersites.length, (d.sites.length ? '<h4>At the start</h4>'+sitesHtml(d.sites) : '')
		+ (d.latersites.length ? '<h4>Also listed for this nation</h4>'+sitesHtml(d.latersites) : ''));
	section('start', 'Starting army and defence', 0, startHtml(o));
	var ev = d.events, nevents = ev.dominion.length + ev.other.length;
	section('events', 'National events', nevents, nevents ? group('Tied to dominion', ev.dominion, EVENT_COLUMNS) + group('Other', ev.other, EVENT_COLUMNS)
		+ '<p class="nv-note">Only events reserved for this nation. Some conditions of base game events are not known and are not shown.</p>' : '', true);
	section('pretenders', 'Pretenders', d.pretenders.length, (d.pretenders.length ? '<p><a class="pretender-link" data-nation="'+o.id+'">Design a pretender for this nation</a></p>' : '')+[4, 3, 2, 1].map(function(dom) {
		//grouped like the game's own selection screen (anything above 4 goes with 4)
		var gods = d.pretenders.filter(function(p){ return Math.min(4, num(p.unit.startdom)) == dom; });
		return gods.length ? '<h4>Dominion '+dom+(dom == 4 && gods.some(function(p){ return num(p.unit.startdom) > 4; }) ? ' and up' : '')
			+' <span class="nv-count">'+gods.length+'</span></h4><div class="nv-gods">'+gods.map(godTile).join('')+'</div>' : '';
	}).join(''), true);

	var h = headHtml(o, 'overview');

	h += '<nav class="nv-nav">'+sections.map(function(s) {
		return '<a data-goto="'+s.id+'">'+s.title+(s.count ? ' <span class="nv-count">'+s.count+'</span>' : '')+'</a>';
	}).join('')+'</nav>';

	if (o.summary && o.summary != '1') h += '<p class="nv-text">'+plain(o.summary)+'</p>';
	if (!ntroops) h += '<p class="nv-note">No recruitable troops are listed for this nation. Its armies come from spells, sites or other means.</p>';
	if (o.descr && o.descr != '1') h += '<details class="nv-descr"><summary>Description</summary><p class="nv-text">'+plain(o.descr)+'</p></details>';

	$.each(sections, function(_, s) {
		h += '<details class="nv-section" data-section="'+s.id+'"'+(s.closed ? '' : ' open="open"')+'><summary>'+s.title
			+(s.count ? ' <span class="nv-count">'+s.count+'</span>' : '')+'</summary><div class="nv-scroll">'+s.html+'</div></details>';
	});
	return h;
}

//no nation chosen: list them, with the paths their recruits reach
var strengths = {};
//levels that fewer than 1 in 5 of the right commander have say little about a nation
var LIKELY = 0.2;
function likelyLevel(m, p) {
	var level = maxLevel(m, p);
	while (level > 0 && NationPage.chance(m, [[p, level]]) < LIKELY - 1e-9) level--;
	return level;
}
//[{path, level: highest that is likely enough, extra: average levels of all its casters together}]
NationPage.strengths = function(o) {
	if (!strengths[o.id]) {
		var best = {}, total = {};
		$.each(recruits(o, true), function(_, r) {
			var m = NationPage.magic(r.unit);
			$.each(PATHS, function(_, p) {
				best[p] = Math.max(best[p] || 0, likelyLevel(m, p));
				total[p] = (total[p] || 0) + (m.base[p] || 0);
				$.each(m.randoms, function(_, r){ if (r.paths.indexOf(p) != -1) total[p] += r.levels * r.chance / 100 / r.paths.length; });
			});
		});
		strengths[o.id] = PATHS.filter(function(p){ return best[p]; }).map(function(p){ return { path:p, level:best[p], extra:total[p] }; });
	}
	return strengths[o.id];
}
function nationPaths(o) { return NationPage.strengths(o).map(function(s){ return pathLevel(s.path, s.level); }).join(''); }
NationPage.renderPicker = function(era) {
	var h = '';
	for (var e=1; e<=3; e++) {
		if (era && modconstants.eracodes[e] != era) continue;
		var nations = modctx.nationdata.filter(function(o){ return o.era == e; });
		if (!nations.length) continue;
		h += '<h2>'+modconstants.eranames[e]+' <span class="nv-count">'+nations.length+'</span></h2><div class="nv-tiles">'
			+nations.map(function(o) {
				return '<button type="button" class="nv-tile" data-nation="'+o.id+'"'+DMI.CardTheme.nation(o)+'>'+DMI.MNation.flag(o)+'<b>'+o.name+'</b><span class="nv-epithet">'+(o.epithet || '')
					+'</span><span class="nv-tilepaths">'+nationPaths(o)+'</span></button>';
			}).join('')+'</div>';
	}
	return '<div class="nv-head"><h1>Choose a nation</h1></div>'+h;
}


//////////////////////////////////////////////////////////////////////////
// PAGE (same interface as the grid pages)
//////////////////////////////////////////////////////////////////////////

//the last nations looked at: [[id, name]]. ids mean other nations in other mods, so the name must fit too
var RECENT = 'dmi-recent-nations';
function recentNations() {
	try { return JSON.parse(window.localStorage.getItem(RECENT)) || []; } catch (e) { return []; }
}
function rememberNation(o) {
	var list = [[o.id, o.name]].concat(recentNations().filter(function(r){ return !(r[0] == o.id && r[1] == o.name); })).slice(0, 12);
	try { window.localStorage.setItem(RECENT, JSON.stringify(list)); } catch (e) {}
}

NationPage.nationValue = nationValue;

//hovering a name shows its card in the side panel, like the other pages
NationPage.hoverCards = function($view, $card, isVisible) {
	var hovered = null, timer = null;
	$view.on('mouseenter', 'a.ref', function() {
		var ref = $(this).find('input').val();
		window.clearTimeout(timer);
		timer = window.setTimeout(function() {
			if (ref == hovered) return;
			hovered = ref;
			var html = PaneManager.renderPane(ref);
			if (html) DMI.CardTheme.paint($card.empty().append(html).show());
		}, 60);
	})
	.on('mouseleave', 'a.ref', function(){ window.clearTimeout(timer); })
	.attachRefClickEvents();
	function detach() {
		if (isVisible() && hovered && !PaneManager.getOpenPanes(hovered).focusAndHighlight().length)
			PaneManager.openPane(hovered);
	}
	$card.attachRefMouseEvents().attachRefClickEvents().dblclick(detach);
	return { detach:detach, clear:function(){ hovered = null; $card.hide().empty(); } };
}

NationPage.CGrid = Utils.Class(function() {
	var domsel = '#nation-page', domselp = 'div.panel.nationview';
	var $view = $(domsel+' .nation-view'), $card = $(domsel+' .fixed-overlay');
	var visible = false, shown = null, tab = 'overview';
	var cards = NationPage.hoverCards($view, $card, function(){ return visible; });

	function update() {
		if (!visible) return;
		var value = $('#nation').val(), o = modctx.nationlookup[value];
		if (o && !o.eracode) o = null;
		var era = /^[EML]A$/.test(value || '') ? value : null;

		$(domselp+' input.clear-filters-btn').toggle(!!(o || era));
		$('#global-clear-filters-btn').hide();
		$('#count-results').html(o ? '' : modctx.nationdata.filter(function(n){ return n.eracode && (!era || n.eracode == era); }).length+' nations');

		var key = o ? 'nation '+o.id+' '+tab : 'era '+era;
		if (key == shown) return;
		shown = key;
		if (o) rememberNation(o);
		cards.clear();
		$view.html(o ? NationPage.render(o, tab) : NationPage.renderPicker(era))
			.append($('<p class="nv-credit">').html($('#page-tail .credit').html())).scrollTop(0);
		$view.attr('data-magic', o ? (/"(.+)"/.exec(DMI.CardTheme.nation(o)) || [])[1] || null : null);
		DMI.CardTheme.paint($view.add($view.find('.nv-tile')));
	}
	function choose(value) { $('#nation').val(value).trigger('change'); }

	$('#nation').bind('change', function() {
		if (!visible) return;
		$(this).saveState();
		window.setTimeout(update, 0);
	});
	$(domselp+' input.clear-filters-btn').click(function(){ if (visible) choose('any nation'); });

	//recently viewed nations on top of the opened list, until something is typed
	$('#nation').on('select2:open', function() {
		$('.nation-recent').remove();
		if (!visible) return;
		var now = $(this).val(), list = recentNations().map(function(r) {
			var o = modctx.nationlookup[r[0]];
			return o && o.name == r[1] && o.eracode && String(o.id) != now ? o : null;
		}).filter(Boolean).slice(0, 5);
		if (!list.length) return;
		var $recent = $('<div class="nation-recent"><h5>Recently viewed</h5></div>');
		$.each(list, function(_, o) {
			$('<button type="button" data-nation="'+o.id+'">').attr('title', o.name+(o.epithet ? ', '+o.epithet : ''))
				.append(DMI.MNation.flag(o), $('<span>').text(o.name), $('<i>').text(o.eracode)).appendTo($recent);
		});
		$recent.insertBefore('.select2-container--open .select2-results');
	});
	$(document).on('click', '.nation-recent button', function() {
		var id = String($(this).data('nation'));
		$('#nation').select2('close');
		choose(id);
	}).on('input', '.select2-search__field', function(){ $('.nation-recent').toggle(!this.value); });

	$view.on('click', '.nv-tile', function(){ choose(String($(this).data('nation'))); })
	.on('click', '.nv-tabs button', function() {
		tab = $(this).data('tab');
		update();
	})
	.on('change', '[data-climb]', function() {
		DMI.PathClimb.option(this);
		shown = null;
		var name = $(this).data('climb'), top = $view.scrollTop();
		update();
		$view.scrollTop(top).find('[data-climb="'+name+'"]').focus();
	})
	.on('click', '.nv-nav a, .pc-tile', function() {
		var $s = $view.find('[data-section="'+$(this).data('goto')+'"]').prop('open', true);
		$view.scrollTop($view.scrollTop() + $s.offset().top - $view.offset().top - ($view.find('.nv-nav').outerHeight() || 0) - 4);
	});

	//opening a <details> does not bubble
	$view[0].addEventListener('toggle', function(e){ if (e.target.hasAttribute('data-branch')) DMI.PathClimb.grow(e.target); }, true);

	this.show = function() {
		if (visible) return;
		visible = true;
		$(domsel).show();
		$(domsel+' div.primary-overlay').append($('#primary-details'));
		$(domselp).show();
		update();
	}
	this.hide = function() {
		if (!visible) return;
		visible = false;
		$(domsel+', '+domselp).hide();
	}
	this.showIds = function() {}
	this.detachShowingDetails = cards.detach;
});

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));
