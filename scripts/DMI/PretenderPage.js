//pretender design: what each of a nation's pretenders costs with the wanted magic, dominion and scales, and which blesses that gives.
//the idea comes from zollqir's calculator for the base game, https://zollqir.github.io/pretenders-dom6/
(function( DMI, $, undefined ){

var PretenderPage = DMI.PretenderPage = DMI.PretenderPage || {};

var Format = DMI.Format;
var Utils = DMI.Utils;
var NationPage = DMI.NationPage;
var modctx = DMI.modctx;
var modconstants = DMI.modconstants;

var PATHS = 'FAWESDNGB'.split('');
var PATH_NAMES = { F:'fire', A:'air', W:'water', E:'earth', S:'astral', D:'death', N:'nature', G:'glamour', B:'blood' };
//key, good side, other side, nation attribute of the limit
var SCALES = [
	['order', 'Order', 'Turmoil', 640], ['prod', 'Productivity', 'Sloth', 641], ['heat', 'Heat', 'Cold', 642],
	['growth', 'Growth', 'Death', 643], ['luck', 'Luck', 'Misfortune', 644], ['magic', 'Magic', 'Drain', 645]
];
var WAKE = [['Awake', 0], ['Dormant', 150], ['Imprisoned', 350]];
var POINTS = 450, PER_SCALE = 40, TOP = 10;
//how often the same bless can be taken, for those that can be repeated
var REPEATS = 5;

function num(v) { return parseInt(v) || 0; }
function esc(text) { return $('<i>').text(text).html().replace(/"/g, '&quot;'); }
function signed(n) { return (n > 0 ? '+' : n < 0 ? '&minus;' : '')+Math.abs(n); }
function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }


//////////////////////////////////////////////////////////////////////////
// RULES
//////////////////////////////////////////////////////////////////////////

function steps(n) { return n * (n + 1) / 2; }

//from the level the pretender has to the wanted one: 8, 16, 24... a new path starts with the pretender's own price
function pathCost(u, base, level) {
	if (level <= base) return 0;
	if (base) return 8 * steps(level - base);
	return num(u.pathcost || 10) + 8 * (steps(level) - 1);
}
function dominionCost(start, level) { return level <= start ? 0 : 7 * steps(level - start); }

//a nation's own limits, starting scales, bless points and sleep
function nationRules(o) {
	var value = NationPage.nationValue, r = { limit:{}, start:{}, wake:[0, 2] };
	$.each(SCALES, function(_, s) {
		r.limit[s[0]] = num(value(o, s[3], 'more'+s[0]));
		r.start[s[0]] = 0;
	});
	r.start.heat = -num(value(o, 705, 'idealcold'));
	r.start.order = -num(o.defchaos);
	r.start.prod = -num(o.defsloth);
	r.start.luck = -num(o.defmisfortune);
	r.start.magic = -num(o.defdrain);
	r.start.growth = num(value(o, 324)) || -num(value(o, 493, 'defdeath'));
	r.bless = num(value(o, 329, 'blessbonus'));
	r.pathbless = {};
	$.each(PATH_NAMES, function(p, name) { if (num(o[name+'blessbonus'])) r.pathbless[p] = num(o[name+'blessbonus']); });
	r.wake[0] = num(value(o, 498, 'minprison'));
	if (o.maxprison !== undefined) r.wake[1] = num(o.maxprison);
	var banned = (o.disbless || []).map(String);
	r.blesses = modctx.blessdata.filter(function(b){ return banned.indexOf(b.name.toLowerCase()) == -1; });
	return r;
}

//lowest and highest value of a scale. a pretender adds to its nation unless both push the same way
function scaleRange(rules, god, key) {
	var n = rules.limit[key], g = god ? num(god.unit['more'+key]) : 0;
	var shift = n * g > 0 ? n : n + g;
	return [clamp(shift - 2, -5, 5), clamp(shift + 2, -5, 5)];
}
//with no pretender chosen: whatever one of them allows
function anyRange(rules, gods, key) {
	var all = [null].concat(gods).map(function(g){ return scaleRange(rules, g, key); });
	return [Math.min.apply(null, all.map(function(r){ return r[0]; })), Math.max.apply(null, all.map(function(r){ return r[1]; }))];
}
function rangeFor(view, key) {
	var god = view.god();
	return god ? scaleRange(view.rules, god, key) : anyRange(view.rules, view.gods, key);
}
//heat pays for every step away from the temperature the nation likes, to either side
function scalePoints(rules, scales) {
	var sum = 0;
	$.each(SCALES, function(_, s) {
		var step = scales[s[0]] - rules.start[s[0]];
		sum += s[0] == 'heat' ? Math.abs(step) * PER_SCALE : -step * PER_SCALE;
	});
	return sum;
}

//when a pretender may wake up: its own limits and those of the nation
function wakeRange(rules, god) {
	var lo = rules.wake[0], hi = rules.wake[1];
	if (god) {
		lo = Math.max(lo, num(god.unit.minprison));
		if (num(god.unit.maxprison)) hi = Math.min(hi, num(god.unit.maxprison) - 1);
	}
	return [lo, Math.max(lo, hi)];
}

function level(design, god, p) { return Math.max(num(design.paths[p]), god ? num(god.base[p]) : 0); }
function dominion(design, god) { return Math.max(design.dominion, god ? god.start : 1); }

//a nation's bonus for one path counts once the pretender has that path, and then pays for any bless
function blessPoints(rules, design, god) {
	return PATHS.reduce(function(sum, p) {
		var n = level(design, god, p);
		return n ? sum + n - 1 + num((rules.pathbless || {})[p]) : sum;
	}, rules.bless);
}

//everything one pretender costs in this design
function price(rules, design, god) {
	var r = { magic:0, points:POINTS + WAKE[design.wake][1] + scalePoints(rules, design.scales) };
	//magic and dominion have no price until it is known who learns them
	if (god) $.each(PATHS, function(_, p){ r.magic += pathCost(god.unit, num(god.base[p]), num(design.paths[p])); });
	r.dominion = god ? dominionCost(god.start, design.dominion) : 0;
	r.god = god ? god.cost - god.discount : 0;
	r.left = r.points - r.god - r.magic - r.dominion;
	r.bless = blessPoints(rules, design, god);
	r.why = [];
	if (god) {
		var wake = wakeRange(rules, god);
		if (design.wake < wake[0]) r.why.push('at least '+WAKE[wake[0]][0].toLowerCase());
		if (design.wake > wake[1]) r.why.push(wake[1] ? 'at most dormant' : 'only awake');
		$.each(SCALES, function(_, s) {
			var range = scaleRange(rules, god, s[0]), v = design.scales[s[0]];
			if (v < range[0] || v > range[1]) r.why.push(s[v > 0 ? 1 : 2]+' up to '+Math.max(0, v > 0 ? range[1] : -range[0]));
		});
	}
	return r;
}

function blessMissing(design, god, needs) {
	var missing = [];
	$.each(needs.paths, function(p, n){ if (level(design, god, p) < n) missing.push(p); });
	$.each(needs.scales, function(key, n) {
		var v = design.scales[key];
		if (n > 0 ? v < n : v > n) missing.push(key);
	});
	return missing;
}

//the pretenders of a nation, ready for the sums
function godsOf(o) {
	return NationPage.gather(o).pretenders.map(function(p) {
		var cost = DMI.pretenderCost(p.unit);
		return { id:Math.floor(p.unit.id), unit:p.unit, base:NationPage.magic(p.unit).base, start:num(p.unit.startdom), cost:cost.cost, sure:cost.sure, discount:p.discount };
	});
}

//what all chosen blesses need together
function blessTotal(rules, design) {
	var total = { paths:{}, points:0 };
	$.each(rules.blesses, function(_, b) {
		var n = design.blesses[b.id];
		if (!n) return;
		var needs = DMI.blessNeeds(b);
		total.points += needs.points * n;
		$.each(needs.paths, function(p, v){ total.paths[p] = Math.max(total.paths[p] || 0, v); });
	});
	return total;
}

//the cheapest levels that carry the chosen blesses on this pretender: { F:4, N:4 }, or null if it cannot.
//goes path by path, keeping the lowest price for every number of bless points so far
function cheapestPaths(rules, god, total) {
	var bonus = rules.pathbless, need = total.points - rules.bless;
	//points that a path can take away are added on both sides, so that the count never falls
	$.each(PATHS, function(_, p){ need += Math.max(0, -num(bonus[p])); });
	need = Math.max(0, need);
	var best = [{ cost:0, paths:{} }];
	$.each(PATHS, function(_, p) {
		var base = num(god.base[p]), least = Math.max(base, num(total.paths[p])), lift = Math.max(0, -num(bonus[p])), next = [];
		for (var points=0; points<best.length; points++) {
			if (!best[points]) continue;
			for (var n=least; n<=TOP; n++) {
				var got = Math.min(need, points + lift + (n ? n - 1 + num(bonus[p]) : 0)), cost = best[points].cost + pathCost(god.unit, base, n);
				if (next[got] && next[got].cost <= cost) continue;
				var paths = $.extend({}, best[points].paths);
				if (n > base) paths[p] = n;
				next[got] = { cost:cost, paths:paths };
			}
		}
		best = next;
	});
	return best[need] ? best[need].paths : null;
}


//////////////////////////////////////////////////////////////////////////
// BUILD CODES
// the whole design as one big number written in letters and digits. every part is a digit
// with its own base, so nothing is wasted. new parts need a new CODE_VERSION
//////////////////////////////////////////////////////////////////////////

var LETTERS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
var CODE_VERSION = 0, VERSIONS = 8, CHECK = 997, MODS = 1000, NATIONS = 1000, MONSTERS = 20000, BLESS_IDS = 1000, MOST_BLESSES = 100;

//mods count as the same in every version
function modFamily(names) {
	return names.map(function(n){ return n.toLowerCase().replace(/[\s_]*[v(]*\d.*$/, '').replace(/[^a-z]+/g, ' ').trim(); }).join('+');
}
function modMark(family) {
	if (!family) return 0;
	var n = 7;
	for (var i=0; i<family.length; i++) n = (n * 31 + family.charCodeAt(i)) % 1000003;
	return 1 + n % (MODS - 1);
}
var KNOWN_MODS = ['', 'Dominions Enhanced', 'Hellenika'];
function modName(mark) {
	var name = KNOWN_MODS.filter(function(n){ return modMark(modFamily(n ? [n] : [])) == mark; })[0];
	return name === '' ? 'without mods' : 'with '+(name || 'another mod');
}

function encodeBuild(nation, design, god) {
	var digits = [];
	function put(value, base) { digits.push([value, base]); }
	put(CODE_VERSION, VERSIONS);
	put(modMark(modFamily(modctx.loadedmods)), MODS);
	put(num(nation.id), NATIONS);
	put(god ? god.id : 0, MONSTERS);
	put(design.wake, WAKE.length);
	put(dominion(design, god) - 1, TOP);
	$.each(SCALES, function(_, s){ put(design.scales[s[0]] + 5, 11); });
	//only the paths that were raised
	var raised = PATHS.map(function(p){ var n = level(design, god, p); return n > (god ? num(god.base[p]) : 0) ? n : 0; });
	$.each(raised, function(_, n){ put(n ? 1 : 0, 2); });
	$.each(raised, function(_, n){ if (n) put(n - 1, TOP); });
	//highest number first: each next one is lower
	var ids = Object.keys(design.blesses).map(Number).filter(function(id){ return design.blesses[id]; }).sort(function(a, b){ return b - a; }), below = BLESS_IDS;
	put(ids.length, MOST_BLESSES);
	$.each(ids, function(_, id) {
		put(id, below);
		put(design.blesses[id] - 1, REPEATS);
		below = id;
	});

	var n = BigInt(0), text = '', base = BigInt(LETTERS.length);
	digits.reverse().forEach(function(d){ n = n * BigInt(d[1]) + BigInt(d[0]); });
	n = n * BigInt(CHECK) + n % BigInt(CHECK);
	for (; n > 0; n /= base) text = LETTERS.charAt(Number(n % base)) + text;
	return text;
}

//{ nation, god, wake, ... } or { error }
function decodeBuild(text) {
	text = String(text).trim();
	if (!text) return { error:'Paste a build code first.' };
	var broken = { error:'This is not a complete build code.' }, n = BigInt(0);
	if (!/^[0-9A-Za-z]{8,400}$/.test(text)) return broken;
	for (var i=0; i<text.length; i++) n = n * BigInt(LETTERS.length) + BigInt(LETTERS.indexOf(text.charAt(i)));
	function take(base) { var v = Number(n % BigInt(base)); n /= BigInt(base); return v; }
	var check = take(CHECK);
	if (Number(n % BigInt(CHECK)) != check) return broken;
	if (take(VERSIONS) != CODE_VERSION) return { error:'This code was made by a newer version of this page. Reload the page and try again.' };
	var mark = take(MODS), b = { nation:take(NATIONS), god:take(MONSTERS) || null, wake:take(WAKE.length), dominion:take(TOP) + 1, scales:{}, paths:{}, blesses:{} };
	if (mark != modMark(modFamily(modctx.loadedmods))) return { error:'This build was made '+modName(mark)+'. Switch to that at the top, then try again.' };
	$.each(SCALES, function(_, s){ b.scales[s[0]] = take(11) - 5; });
	var raised = PATHS.filter(function(){ return take(2); });
	$.each(raised, function(_, p){ b.paths[p] = take(TOP) + 1; });
	for (var left = take(MOST_BLESSES), below = BLESS_IDS; left > 0; left--) {
		if (below < 2) return broken;
		var id = take(below);
		if (!id) return broken;
		b.blesses[id] = take(REPEATS) + 1;
		below = id;
	}
	return n == 0 ? b : broken;
}

PretenderPage.rules = { encode:encodeBuild, decode:decodeBuild, nation:nationRules, gods:godsOf, price:price, range:scaleRange, total:blessTotal, cheapest:cheapestPaths };


//////////////////////////////////////////////////////////////////////////
// PAGE
//////////////////////////////////////////////////////////////////////////

function newDesign(rules) {
	var d = { god:null, wake:rules.wake[0], dominion:1, paths:{}, scales:{}, blesses:{} };
	$.each(SCALES, function(_, s) {
		var range = scaleRange(rules, null, s[0]);
		d.scales[s[0]] = clamp(rules.start[s[0]], range[0], range[1]);
	});
	return d;
}

function scaleName(key, v) {
	var s = SCALES.filter(function(s){ return s[0] == key; })[0];
	return v ? Format.Scales(s[v > 0 ? 1 : 2])+' '+Math.abs(v) : s[1]+' / '+s[2];
}
function pathText(paths) {
	return PATHS.filter(function(p){ return paths[p]; }).map(function(p){ return '<span class="nv-path">'+Format.Paths(p)+paths[p]+'</span>'; }).join('');
}
function button(action, arg, text, title, off, cls) {
	return '<button type="button" class="pc-btn'+(cls ? ' '+cls : '')+'" data-do="'+action+'" data-arg="'+arg+'" title="'+title+'" aria-label="'+title+'"'+(off ? ' disabled' : '')+'>'+text+'</button>';
}
function stepper(kind, key, label, name, value, lo, hi, note, shown) {
	return '<div class="pc-step"><span class="pc-label">'+label+'</span>'
		+button(kind, key+' -1', '&minus;', 'Lower '+name, value <= lo)+'<b class="pc-value">'+(shown || value)+'</b>'+button(kind, key+' 1', '+', 'Raise '+name, value >= hi)
		+'<span class="pc-note">'+note+'</span></div>';
}

//the design as this pretender would carry it: with the button on, everyone gets its own cheapest paths
function designFor(view, god) {
	if (!view.auto) return view.design;
	var paths = cheapestPaths(view.rules, god, blessTotal(view.rules, view.design));
	return paths && $.extend({}, view.design, { paths:paths });
}
function priceFor(view, god) {
	if (god.cost === undefined) return null;
	var d = designFor(view, god), p = price(view.rules, d || view.design, god);
	p.levels = {};
	$.each(PATHS, function(_, path){ p.levels[path] = level(d || view.design, god, path); });
	if (!d) p.why.push('needs a path above '+TOP);
	return p;
}
function chassisOf(god) { return god.start; }

//after a change with the button on: the cheapest pretender again, unless one was chosen by hand
function solve(view) {
	if (!view.auto) return;
	if (!blessTotal(view.rules, view.design).points) { view.auto = null; return; }
	if (view.auto == 'all') {
		var best = null, left = 0;
		$.each(view.gods, function(_, g) {
			if (view.chassis && chassisOf(g) != view.chassis) return;
			var p = priceFor(view, g);
			if (!p || p.why.length || best && p.left <= left) return;
			best = g;
			left = p.left;
		});
		view.design.god = best ? best.id : null;
	}
	var god = view.god(), d = god && designFor(view, god);
	if (d) view.design.paths = d.paths;
}

//a bless that needs two paths is listed under its main one
function blessTab(needs) {
	for (var p in needs.paths) return p;
	return 'other';
}

function render(o, view) {
	var rules = view.rules, d = view.design, god = view.god(), now = price(rules, d, god);
	var picked = rules.blesses.filter(function(b){ return d.blesses[b.id]; });
	var used = 0, unmet = [];
	$.each(picked, function(_, b) {
		var needs = DMI.blessNeeds(b);
		used += needs.points * d.blesses[b.id];
		if (blessMissing(d, god, needs).length) unmet.push(b.name);
	});
	var unknown = god && god.cost === undefined;

	var h = '<div class="nv-head">'+DMI.MNation.flag(o)+'<h1>'+o.name+'</h1><p class="nv-epithet">'+(o.epithet || '')+'</p><p class="nv-facts">'
		+(modconstants.eranames[o.era] || '')+' &middot; <a class="nation-overview-link" data-nation="'+o.id+'">Nation overview</a></p></div>';

	//always in sight
	h += '<div class="pc-sum"><span class="pc-total'+(now.left < 0 ? ' pc-bad' : '')+'"><b>'+(unknown ? '?' : signed(now.left).replace('+', ''))+'</b> design points '+(god ? 'left' : 'before the pretender')+'</span>'
		+'<span class="pc-total'+(used > now.bless ? ' pc-bad' : '')+'"><b>'+used+' / '+now.bless+'</b> bless points</span>'
		+'<span class="pc-chosen">'+(god ? sprite(god.unit)+Utils.ref('unit '+god.unit.id, god.unit.name)+' '+button('god', '', 'Clear', 'Choose no pretender') : 'No pretender chosen')+'</span>'
		+button('auto', '', 'Find cheapest pretender', picked.length ? 'The pretender and paths that carry these blesses for the fewest points' : 'Choose some blesses first', !picked.length, view.auto == 'all' ? 'pc-on' : '')
		+button('reset', '', 'Start over', 'Clear this design')+'</div>';
	var warn = (god ? now.why : []).map(function(w){ return god.unit.name+': '+w; });
	if (view.auto && !god) warn.push('No pretender can carry these blesses with these scales and this imprisonment.');
	if (unmet.length) warn.push('Not met yet: '+esc(unmet.join(', ')));
	if (god && !god.sure) warn.push(unknown ? 'The game works out the cost of '+god.unit.name+' itself and it is not known here.' : 'The game works out the cost of '+god.unit.name+' itself. '+god.cost+' is a best guess.');
	if (warn.length) h += '<p class="pc-warn">'+warn.join('<br />')+'</p>';
	h += '<p class="pc-math">'+[POINTS+' to start'].concat(
		d.wake ? '+'+WAKE[d.wake][1]+' '+WAKE[d.wake][0].toLowerCase() : [],
		scalePoints(rules, d.scales) ? signed(scalePoints(rules, d.scales))+' scales' : [],
		god && !unknown ? signed(-god.cost)+' '+god.unit.name : [], god && god.discount ? '+'+god.discount+' cheaper for this nation' : [],
		now.magic ? signed(-now.magic)+' magic' : [], now.dominion ? signed(-now.dominion)+' dominion' : []).join(' &nbsp; ')+'</p>';

	h += '<div class="pc-top"><div class="pc-boxes"><section class="pc-box"><h4>Magic</h4>'+PATHS.map(function(p) {
		var base = god ? num(god.base[p]) : 0, v = level(d, god, p);
		var next = god ? pathCost(god.unit, base, v + 1) - pathCost(god.unit, base, v) : 0;
		return stepper('path', p, Format.Paths(p)+PATH_NAMES[p]+(rules.pathbless[p] ? ' <span class="nv-count" title="Counts once the pretender has this path">'+signed(rules.pathbless[p])+' bless</span>' : ''), PATH_NAMES[p], v, base, TOP, god && v < TOP ? 'next '+next : '');
	}).join('')+'</section>';

	h += '<section class="pc-box pc-scales"><h4>Scales</h4>'+SCALES.map(function(s) {
		var v = d.scales[s[0]], range = rangeFor(view, s[0]);
		return stepper('scale', s[0], scaleName(s[0], v), s[1], v, range[0], range[1], '', signed(v));
	}).join('')+(rules.start.heat ? '<p class="nv-note">This nation likes '+scaleName('heat', rules.start.heat)+'</p>' : '');

	var dom = dominion(d, god), start = god ? god.start : 1, wake = wakeRange(rules, god);
	h += '<h4>Dominion</h4>'+stepper('dominion', 'd', 'Strength'+(god && dom < TOP ? ' <span class="nv-count">next '+(dominionCost(start, dom + 1) - dominionCost(start, dom))+'</span>' : ''), 'dominion', dom, start, TOP, '')
		+'<h4>Imprisonment</h4><div class="pc-wake">'+WAKE.map(function(w, i) {
			return button('wake', i, w[0]+(w[1] ? ' +'+w[1] : ''), w[0], i < wake[0] || i > wake[1], d.wake == i ? 'pc-on' : '');
		}).join('')+'</div></section>'+buildsBox(encodeBuild(o, d, god), view.note)+'</div></div>';
	view.note = null;

	//blesses
	h += '<h2>Blesses <span class="nv-count">'+used+' of '+now.bless+' points used</span> '+button('fold', '', folded ? 'Show list' : 'Hide list', folded ? 'Show the blesses to choose from' : 'Hide the blesses to choose from')+'</h2>'
		+(modctx.blessunknown ? '<p class="pc-warn">The mod changes '+modctx.blessunknown+' blesses by number; those changes are not shown.</p>' : '')+(folded ? '' : '<div class="pc-filter">'
		+button('open', '', 'Only what I can take', 'Hide blesses whose needs are not met or that cost too much', false, view.open ? 'pc-on' : '')+'</div>');
	//the chosen ones stay listed whichever path is open
	h += '<div class="pc-mine">'+(picked.length ? picked.map(function(b) {
		var n = d.blesses[b.id];
		return '<span class="pc-chip">'+pathText(DMI.blessNeeds(b).paths)+esc(b.name)+(n > 1 ? ' <b>x'+n+'</b>' : '')+button('bless', b.id+' -1', '&minus;', 'Remove '+esc(b.name))
			+(b.multi ? button('bless', b.id+' 1', '+', n >= REPEATS ? 'At most '+REPEATS+' times' : 'Add '+esc(b.name), n >= REPEATS) : '')+'</span>';
	}).join('') : '<span class="nv-note">No bless chosen yet.</span>')+'</div>';
	if (!folded) {
		var list = rules.blesses.map(function(b) {
			var needs = DMI.blessNeeds(b), n = d.blesses[b.id] || 0;
			return { bless:b, needs:needs, n:n, tab:blessTab(needs), met:!blessMissing(d, god, needs).length, room:used + needs.points <= now.bless };
		}).filter(function(r){ return !view.open || r.n || r.met && r.room; });
		//one tab for each path, as in the game
		var tabs = PATHS.concat('other').filter(function(p){ return rules.blesses.some(function(b){ return blessTab(DMI.blessNeeds(b)) == p; }); });
		var tab = view.tab == 'all' || $.inArray(view.tab, tabs) >= 0 ? view.tab : tabs[0];
		h += '<div class="pc-filter pc-tabs">'+tabs.map(function(p) {
			var here = list.filter(function(r){ return r.tab == p; }), mine = here.filter(function(r){ return r.n; }).length, name = PATH_NAMES[p] || p;
			return button('tab', p, (PATH_NAMES[p] ? Format.Paths(p) : '')+'<span class="pc-tabname">'+name+'</span>'+(mine ? ' <b class="pc-badge">'+mine+'</b>' : ''),
				name+': '+here.length+' blesses'+(mine ? ', '+mine+' chosen' : ''), false, (tab == p ? 'pc-on' : '')+(here.length ? '' : ' pc-none'));
		}).join('')+button('tab', 'all', 'All', 'Every bless in one list', false, tab == 'all' ? 'pc-on' : '')+'</div>';
		list = list.filter(function(r){ return tab == 'all' || r.tab == tab; });
		h += list.length ? '<div class="nv-scroll"><table class="nv-table pc-blesses"><thead><tr><th class="pc-take"></th><th class="magic">Needs</th><th class="num">Points</th><th class="name">Bless</th><th>Effect</th></tr></thead><tbody>'+list.map(function(r) {
			var b = r.bless, scales = $.map(r.needs.scales, function(v, key){ return v ? '<span class="nv-path">'+scaleName(key, v)+'</span>' : ''; }).join('');
			var take = (r.n ? button('bless', b.id+' -1', '&minus;', 'Remove '+esc(b.name))+' <b>'+r.n+'</b> ' : '')
				+(!r.n || b.multi ? button('bless', b.id+' 1', r.n ? '+' : 'Add', r.n >= REPEATS ? 'At most '+REPEATS+' times' : 'Add '+esc(b.name), r.n >= REPEATS) : '');
			return '<tr class="'+(r.n ? 'pc-picked' : '')+(!r.met || !r.n && !r.room ? ' pc-off' : '')+'"><td class="pc-take">'+take+'</td><td class="magic">'+pathText(r.needs.paths)+scales+'</td><td class="num">'+r.needs.points+'</td><td class="name">'+esc(b.name)
				+(b.modded ? ' <span class="nv-count" title="Changed by the mod">mod</span>' : '')+'</td><td>'+esc(b.effect || '')+(b.incarnate ? '<span class="nv-why">Incarnate</span>' : '')+'</td></tr>';
		}).join('')+'</tbody></table></div>' : '<p class="nv-note">'+(tab == 'all' ? 'No bless fits yet.' : 'No bless here fits yet.')+'</p>';
	}

	//pretenders
	var chassis = {};
	var rows = view.gods.map(function(g) {
		var c = chassisOf(g);
		chassis[c] = (chassis[c] || 0) + 1;
		return { god:g, chassis:c, price:priceFor(view, g) };
	});
	var count = rows.length;
	rows = rows.filter(function(r){ return (!view.chassis || r.chassis == view.chassis) && (!view.fits || r.price && r.price.left >= 0 && !r.price.why.length); });
	rows.sort(function(a, b) {
		if (!a.price || !b.price) return (a.price ? 0 : 1) - (b.price ? 0 : 1);
		return (a.price.why.length ? 1 : 0) - (b.price.why.length ? 1 : 0) || b.price.left - a.price.left || (a.god.unit.name < b.god.unit.name ? -1 : 1);
	});
	h += '<h2>Pretenders <span class="nv-count">'+rows.length+(rows.length < count ? ' of '+count : '')+'</span></h2><div class="pc-filter">'
		+button('chassis', '', 'All', 'All pretenders', false, view.chassis ? '' : 'pc-on')
		+Object.keys(chassis).sort(function(a, b){ return b - a; }).map(function(c){ return button('chassis', c, 'Dom '+c+' ('+chassis[c]+')', 'Only starting dominion strength '+c, false, view.chassis == c ? 'pc-on' : ''); }).join('')
		+button('fits', '', 'Only what I can afford', 'Hide the ones this design is too expensive for', false, view.fits ? 'pc-on' : '')+'</div>';
	h += rows.length ? '<div class="nv-scroll"><table class="nv-table pc-gods"><thead><tr><th class="pc-take"></th><th class="pic"></th><th class="name">Name</th><th class="num" title="Design points left with this pretender">Left</th><th class="num" title="Design points of the pretender itself">Cost</th><th class="num" title="Price of a path it does not have yet">New path</th>'
		+'<th class="num" title="Starting dominion strength">Dom</th><th class="magic">'+(view.auto ? 'Cheapest paths' : 'Magic')+'</th><th class="num" title="Bless points of this design">Bless</th><th class="notes">Scales</th></tr></thead><tbody>'
		+rows.map(function(r) {
			var g = r.god, p = r.price, on = god == g;
			return '<tr class="'+(on ? 'pc-picked' : '')+(!p || p.left < 0 || p.why.length ? ' pc-off' : '')+'"><td class="pc-take">'+(on ? '<b>Chosen</b>' : button('god', g.id, 'Choose', 'Choose '+esc(g.unit.name)))+'</td><td class="pic">'+sprite(g.unit)+'</td><td class="name">'+Utils.ref('unit '+g.unit.id, g.unit.name)
				+(p && p.why.length ? '<span class="nv-why">'+p.why.join(', ')+'</span>' : '')+'</td><td class="num"><b>'+(p ? signed(p.left).replace('+', '') : '?')+'</b></td><td class="num"'+(g.discount ? ' title="'+g.discount+' cheaper for this nation"' : '')+'>'
				+(p ? (g.discount ? '<b>'+(g.cost - g.discount)+'</b>' : g.cost)+(g.sure ? '' : '?') : '?')+'</td><td class="num">'+num(g.unit.pathcost)+'</td><td class="num">'+g.start+'</td><td class="magic">'+pathText(p && view.auto ? p.levels : g.base)
				+'</td><td class="num">'+(p ? p.bless : blessPoints(rules, d, g))+'</td><td class="notes">'+limits(g.unit)+'</td></tr>';
		}).join('')+'</tbody></table></div>' : '<p class="nv-note">Nothing fits.</p>';

	return h + '<p class="nv-note">Based on the <a href="https://zollqir.github.io/pretenders-dom6/" target="_blank" rel="noopener">pretender calculator by zollqir</a></p>';
}
//copy, open and keep builds. without a code there is no nation yet: nothing to copy or save
function buildsBox(code, note) {
	var list = savedBuilds();
	return '<section class="pc-box pc-builds"><h4>Builds</h4><div class="pc-code"><input type="text" class="pc-codetext" aria-label="Build code" spellcheck="false" autocomplete="off" placeholder="Paste a build code" value="'+code+'" />'
		+(code ? '<button type="button" class="pc-btn pc-copy">Copy</button>' : '')+'<button type="button" class="pc-btn pc-import" title="Open the build of the code in the box">Import</button></div>'
		+(code ? '<div class="pc-code"><input type="text" class="pc-name" aria-label="Name of the build" maxlength="'+LONGEST_NAME+'" autocomplete="off" placeholder="Name (optional)" value="'+esc(nameDraft)+'" />'
			+'<button type="button" class="pc-btn pc-save">'+saveLabel(list)+'</button></div>' : '')
		+'<p class="pc-codenote" role="status">'+esc(note || '')+'</p>'
		+(list.length ? '<h4>Saved <span class="nv-count">'+list.length+' of '+MOST_SAVED+'</span></h4><ul class="pc-saved">'+list.map(savedLine).join('')+'</ul>' : '')+'</section>';
}
function savedLine(b, i) {
	//pictures only for the mod in use: the numbers mean something else in another one
	var d = decodeBuild(b.code), o = !d.error && modctx.nationlookup[d.nation], u = !d.error && d.god && modctx.unitlookup[d.god];
	return '<li><span class="pc-savedpic">'+(o && o.eracode ? DMI.MNation.flag(o) : '')+'</span><span class="pc-savedpic">'+(u ? sprite(u) : '')+'</span><span class="pc-savedtext"><b>'+esc(b.name)+'</b><span class="nv-why">'
		+esc([b.nation, b.god || 'no pretender'].concat((b.mod || '') != modLabel() ? b.mod || 'no mod' : []).join(', '))+'</span></span>'
		+'<button type="button" class="pc-btn pc-load" data-index="'+i+'" title="Open '+esc(b.name)+'">Load</button><button type="button" class="pc-btn pc-delete" data-index="'+i+'" title="Delete '+esc(b.name)+'">Delete</button></li>';
}
function saveLabel(list) { return savedAs(list, nameDraft.trim()) >= 0 ? 'Replace' : 'Save'; }

//builds the visitor keeps, in this browser only: [{ name, code, nation, god, mod }], newest first
var SAVED = 'dmi-builds', MOST_SAVED = 20, LONGEST_NAME = 40;
var nameDraft = '';

function savedBuilds() {
	try {
		return (JSON.parse(window.localStorage.getItem(SAVED)) || []).filter(function(b){ return b && typeof b.code == 'string' && typeof b.name == 'string'; });
	} catch (e) { return []; }
}
function storeBuilds(list) {
	try { window.localStorage.setItem(SAVED, JSON.stringify(list)); return true; } catch (e) { return false; }
}
function savedAs(list, name) {
	for (var i=0; i<list.length; i++) if (list[i].name.toLowerCase() == name.toLowerCase()) return i;
	return -1;
}
//mod names without their version
function modLabel() { return modctx.loadedmods.map(function(n){ return n.replace(/[\s_]*[v(]*\d.*$/, ''); }).join(', '); }
//without a name: the pretender or the nation, numbered when taken
function freeName(list, wanted) {
	for (var n=1, name=wanted; savedAs(list, name) >= 0; ) name = wanted+' '+(++n);
	return name;
}
function sprite(u) {
	DMI.MUnit.prepareForRender(u);
	return '<img class="nv-sprite" loading="lazy" alt="" src="'+u.sprite.url1+'" />';
}
function limits(u) {
	return SCALES.map(function(s) {
		var v = num(u['more'+s[0]]);
		return v ? '<span class="nv-path">'+scaleName(s[0], v)+'</span>' : '';
	}).join('').replace(/<\/span>([A-Z]\w+) (\d)/g, '</span>$1 +$2');
}

//the list of blesses is hidden for all nations at once
var folded = false;

//one design for each nation, kept while the page is open
var views = {};
function viewOf(o) {
	if (views[o.id]) return views[o.id];
	var v = views[o.id] = { auto:null, rules:nationRules(o), gods:godsOf(o), chassis:null, fits:false, open:false, tab:null };
	v.design = newDesign(v.rules);
	v.god = function(){ return v.gods.filter(function(g){ return g.id === v.design.god; })[0] || null; };
	return v;
}
//keeps the scales and the arrival inside what the chosen pretender allows
function tidy(v) {
	var god = v.god(), d = v.design, wake = wakeRange(v.rules, god);
	if (god) $.each(SCALES, function(_, s) {
		var range = scaleRange(v.rules, god, s[0]);
		d.scales[s[0]] = clamp(d.scales[s[0]], range[0], range[1]);
	});
	d.wake = clamp(d.wake, wake[0], wake[1]);
}

//replaces the design of the nation in the code. returns that nation, or what is wrong
function importBuild(text) {
	var b = decodeBuild(text);
	if (b.error) return b;
	var o = modctx.nationlookup[b.nation];
	if (!o || !o.eracode) return { error:'The nation of this build is not in this version of the mod.' };
	var v = viewOf(o), d = v.design = newDesign(v.rules), lost = [];
	v.auto = null;
	d.god = b.god;
	if (b.god && !v.god()) { d.god = null; lost.push('its pretender'); }
	d.wake = b.wake;
	d.dominion = b.dominion;
	d.paths = b.paths;
	$.each(SCALES, function(_, s) {
		var range = rangeFor(v, s[0]);
		d.scales[s[0]] = clamp(b.scales[s[0]], range[0], range[1]);
		if (d.scales[s[0]] != b.scales[s[0]] && lost.indexOf('some scales') == -1) lost.push('some scales');
	});
	$.each(b.blesses, function(id, n) {
		var bless = v.rules.blesses.filter(function(x){ return x.id == id; })[0];
		if (bless) d.blesses[id] = bless.multi ? n : 1;
		else if (lost.indexOf('some blesses') == -1) lost.push('some blesses');
	});
	tidy(v);
	v.note = lost.length ? 'Imported, but '+lost.join(' and ')+' cannot be used here.' : 'Imported.';
	return { nation:o };
}

var ACTIONS = {
	path: function(v, p, by) { v.auto = null; v.design.paths[p] = clamp(level(v.design, v.god(), p) + num(by), 0, TOP); },
	dominion: function(v, _, by) { v.design.dominion = clamp(dominion(v.design, v.god()) + num(by), 1, TOP); },
	scale: function(v, key, by) { var range = rangeFor(v, key); v.design.scales[key] = clamp(v.design.scales[key] + num(by), range[0], range[1]); },
	wake: function(v, i) { v.design.wake = num(i); },
	god: function(v, id) { v.design.god = id ? num(id) : null; if (v.auto) v.auto = id ? 'god' : null; tidy(v); },
	auto: function(v) { v.auto = v.auto == 'all' ? null : 'all'; },
	reset: function(v) { v.auto = null; v.design = newDesign(v.rules); },
	chassis: function(v, c) { v.chassis = c || null; },
	fits: function(v) { v.fits = !v.fits; },
	open: function(v) { v.open = !v.open; },
	tab: function(v, p) { v.tab = p; },
	fold: function() { folded = !folded; },
	bless: function(v, id, by) {
		var d = v.design, god = v.god();
		d.blesses[id] = clamp((d.blesses[id] || 0) + num(by), 0, REPEATS);
		if (by < 0) return;
		var needs = DMI.blessNeeds(modctx.blessdata.filter(function(b){ return b.id == id; })[0]);
		$.each(needs.paths, function(p, n){ if (level(d, god, p) < n) d.paths[p] = Math.min(TOP, n); });
		$.each(needs.scales, function(key, n) {
			var range = rangeFor(v, key);
			if (n > 0 ? d.scales[key] < n : d.scales[key] > n) d.scales[key] = clamp(n, range[0], range[1]);
		});
	}
};

PretenderPage.CGrid = Utils.Class(function() {
	var domsel = '#pretender-page', domselp = 'div.panel.pretenderview';
	var $view = $(domsel+' .nation-view'), $card = $(domsel+' .fixed-overlay');
	var visible = false, shown = null;
	var cards = NationPage.hoverCards($view, $card, function(){ return visible; });

	function nation() {
		var o = modctx.nationlookup[$('#nation').val()];
		return o && o.eracode ? o : null;
	}
	function draw(o) {
		$view.html(render(o, viewOf(o))).append($('<p class="nv-credit">').html($('#page-tail .credit').html()));
		$view.attr('data-magic', (/"(.+)"/.exec(DMI.CardTheme.nation(o)) || [])[1] || null);
		DMI.CardTheme.paint($view);
	}
	//the same page again, without moving it
	function redraw() {
		var top = $view.scrollTop(), down = $view.find('.pc-saved').scrollTop(), o = nation();
		if (o) draw(o);
		else {
			shown = null;
			update();
		}
		$view.scrollTop(top).find('.pc-saved').scrollTop(down);
	}
	function say(text) { $view.find('.pc-codenote').text(text); }
	function open(code) {
		var r = importBuild(code), now = nation();
		if (r.error) return say(r.error);
		if (now && now.id == r.nation.id) draw(r.nation);
		else $('#nation').val(String(r.nation.id)).trigger('change');
	}
	function update() {
		if (!visible) return;
		var value = $('#nation').val(), o = nation(), era = /^[EML]A$/.test(value || '') ? value : null;
		$(domselp+' input.clear-filters-btn').toggle(!!(o || era));
		$('#global-clear-filters-btn').hide();
		$('#count-results').html(o ? '' : 'Choose a nation');
		var key = o ? 'nation '+o.id : 'era '+era;
		if (key == shown) return;
		shown = key;
		cards.clear();
		if (o) draw(o);
		else {
			$view.html(NationPage.renderPicker(era)).attr('data-magic', null).find('.nv-head').after(buildsBox('', ''));
			DMI.CardTheme.paint($view.add($view.find('.nv-tile')));
		}
		$view.scrollTop(0);
	}

	$('#nation').bind('change', function() {
		if (!visible) return;
		$(this).saveState();
		window.setTimeout(update, 0);
	});
	$(domselp+' input.clear-filters-btn').click(function(){ if (visible) $('#nation').val('any nation').trigger('change'); });
	$view.on('click', '.nv-tile', function(){ $('#nation').val(String($(this).data('nation'))).trigger('change'); })
	.on('focus', '.pc-codetext', function(){ this.select(); })
	//typing here is not a shortcut for the page
	.on('keydown', '.pc-codetext', function(e) {
		e.stopPropagation();
		if (e.which == 13) $view.find('.pc-import').click();
	})
	.on('input', '.pc-name', function() {
		nameDraft = this.value;
		$view.find('.pc-save').text(saveLabel(savedBuilds()));
	})
	.on('keydown', '.pc-name', function(e) {
		e.stopPropagation();
		if (e.which == 13) $view.find('.pc-save').click();
	})
	.on('click', '.pc-save', function() {
		var o = nation(), v = viewOf(o), god = v.god(), list = savedBuilds(), name = nameDraft.trim(), at = name ? savedAs(list, name) : -1;
		if (at < 0 && list.length >= MOST_SAVED) return say('You have '+MOST_SAVED+' saved builds. Delete one first.');
		if (!name) name = freeName(list, god ? god.unit.name : o.name);
		var build = { name:name, code:encodeBuild(o, v.design, god), nation:modconstants.eracodes[o.era]+' '+o.name, god:god ? god.unit.name : '', mod:modLabel() };
		if (at < 0) list.unshift(build);
		else list[at] = build;
		if (!storeBuilds(list)) return say('This browser does not allow saving. Copy the code instead.');
		nameDraft = '';
		redraw();
		say((at < 0 ? 'Saved as ' : 'Replaced ')+name+'.');
	})
	.on('click', '.pc-load', function(){ var b = savedBuilds()[$(this).attr('data-index')]; if (b) open(b.code); else redraw(); })
	.on('click', '.pc-delete', function() {
		var list = savedBuilds(), i = num($(this).attr('data-index')), gone = list.splice(i, 1)[0];
		if (!gone || !storeBuilds(list)) return redraw();
		redraw();
		say('Deleted '+gone.name+'. ');
		$('<button type="button" class="pc-btn">Undo</button>').appendTo($view.find('.pc-codenote')).click(function() {
			var now = savedBuilds();
			if (now.length >= MOST_SAVED) return;
			now.splice(i, 0, gone);
			storeBuilds(now);
			redraw();
		});
	})
	.on('click', '.pc-copy', function() {
		var $b = $(this), box = $view.find('.pc-codetext')[0], code = encodeBuild(nation(), viewOf(nation()).design, viewOf(nation()).god());
		function done(ok) {
			if (!ok) return say('Press Ctrl+C to copy.');
			$b.text('Copied');
			window.setTimeout(function(){ $b.text('Copy'); }, 1500);
		}
		//what was typed in the box does not count
		box.value = code;
		function old() {
			box.focus();
			box.select();
			var ok = false;
			try { ok = document.execCommand('copy'); } catch (e) {}
			done(ok);
		}
		if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(function(){ done(true); }, old);
		else old();
	})
	.on('click', '.pc-import', function() {
		open($view.find('.pc-codetext').val());
	})
	.on('click', '.pc-btn[data-do]', function() {
		var o = nation(), key = $(this).attr('data-do'), arg = $(this).attr('data-arg'), args = arg.split(' ');
		if (!o) return;
		ACTIONS[key](viewOf(o), args[0], args[1]);
		solve(viewOf(o));
		//the same row stays under the pointer, the same button keeps the focus
		var part = $(this).closest('.pc-mine').length ? '.pc-mine .pc-btn' : '.pc-btn:not(.pc-mine .pc-btn)';
		var same = function() {
			var find = function(arg){ return $view.find(part).filter(function(){ return $(this).attr('data-do') == key && $(this).attr('data-arg') == arg; }).first(); };
			var $b = find(arg);
			return $b.length || key != 'bless' ? $b : find(args[0]+' 1');
		};
		var top = $view.scrollTop(), at = $(this).offset().top;
		draw(o);
		$view.scrollTop(top);
		var $b = same();
		if ($b.length && key != 'god') $view.scrollTop(top + $b.offset().top - at);
		if ($b.length) $b[0].focus({ preventScroll:true });
	});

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
