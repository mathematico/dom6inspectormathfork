//what random events bring on average with given scales: gold, gems, items, lasting income and attacks, from the loaded events.
//the rolls and the gem amounts are as in the event code of Dominions6.exe, version 6.35
(function( DMI, $, undefined ){

var EventRewards = DMI.EventRewards = {};
var Utils = DMI.Utils, modctx = DMI.modctx;

//key, good side, other side, requirement for each side
var SCALES = [
	['luck', 'Luck', 'Misfortune', 'unluck'], ['order', 'Order', 'Turmoil', 'chaos'], ['prod', 'Productivity', 'Sloth', 'lazy'],
	['growth', 'Growth', 'Death', 'death'], ['magic', 'Magic', 'Drain', 'unmagic'], ['heat', 'Heat', 'Cold', 'cold']
];
var PROVINCES = 300;   //made-up provinces the events are tried on
var TOP = 8;
var UNREST = 20;       //unrest in the rows for provinces that have it. rebellions need 10
var setup = { luck:0, order:0, prod:0, growth:0, magic:0, heat:0, provinces:15, pd:10, turn:20, era:2, rare:0, undersea:0 };
var events = null;

function num(v) { return parseInt(v) || 0; }
function list(v) { return v === undefined || v === null || v === '' ? [] : [].concat(v); }
function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

//////////////////////////////////////////////////////////////////////////
// HOW MANY EVENTS, AND HOW MANY OF THEM GOOD
//////////////////////////////////////////////////////////////////////////

//four rolls a turn, each with its own chance. returns the average number of events
EventRewards.count = function(s) {
	var rules = modctx.eventrules, bonus = rules.luckevents * Math.abs(s.luck) - rules.turmoilevents * s.order;
	return [15, 3*s.provinces + 2, 2*s.provinces + 2, s.provinces + 2].reduce(function(sum, base, i) {
		var chance = Math.min(Math.max(3, base + bonus), 5 * s.turn, 100);
		if (s.rare) chance = Math.floor(chance / 2);
		if (i == 3) chance = Math.floor(chance / 2);
		return sum + chance / 100;
	}, 0);
}
EventRewards.goodShare = function(s) { return clamp(50 + modctx.eventrules.misfortune * s.luck, 0, 100) / 100; }

//////////////////////////////////////////////////////////////////////////
// WHICH EVENTS CAN COME
//////////////////////////////////////////////////////////////////////////

//always the same provinces, so that only the scales change the result
function makeProvinces(land) {
	var seed = 12345, all = [];
	function roll() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
	function chance(p) { return roll() < p ? 1 : 0; }
	for (var i=0; i<PROVINCES; i++) {
		var p = { land:land }, terrain = roll();
		p.capital = chance(1/15);
		p.cave = terrain < 0.08 ? 1 : 0;
		$.each(['forest', 'mountain', 'farm', 'swamp', 'waste'], function(n, name) {
			p[name] = p.land && terrain >= 0.08 + n*0.12 && terrain < 0.20 + n*0.12 ? 1 : 0;
		});
		p.coast = chance(0.3);
		p.freshwater = p.land && chance(0.3);
		p.fort = p.capital || chance(0.2);
		p.lab = p.capital || chance(0.2);
		p.temple = p.capital || chance(0.3);
		p.commander = p.fort || chance(0.4);
		p.researcher = p.lab && chance(0.7);
		p.claimedthrone = chance(0.05);
		p.pop = p.capital ? 3000 : 200 + Math.floor(roll() * 1300); //in tens, as the events count it
		p.dominion = p.capital ? 8 : 1 + Math.floor(roll() * 7);
		p.unrest = chance(0.7) ? 0 : Math.floor(roll() * 40);
		p.troops = p.fort ? Math.floor(roll() * 60) : chance(0.5) * Math.floor(roll() * 40);
		p.season = Math.floor(roll() * 4);
		p.freesites = Math.floor(roll() * 4);
		all.push(p);
	}
	return all;
}
var onLand = makeProvinces(1), underwater = makeProvinces(0);

var YES_NO = ['land', 'capital', 'cave', 'forest', 'mountain', 'farm', 'swamp', 'waste', 'coast', 'freshwater', 'fort', 'lab', 'temple', 'commander', 'researcher', 'claimedthrone'];
var AT_LEAST = { minpop:'pop', dominion:'dominion', minunrest:'unrest', mindef:'pd', mintroops:'troops', freesites:'freesites' };
var AT_MOST = { maxpop:'pop', maxdominion:'dominion', maxunrest:'unrest', maxdef:'pd', maxtroops:'troops' };
//these hardly ever stand in the way
var IGNORED = /^(pop0ok|indepok|unique|permonth|notnation|notfornation|notforally|nomnr|nomonster|nositenbr|noench|notcode|notanycode|notpoptype)$/;

//splits an event's needs into tests of the scales, the game and the province. null: it needs something special
function readNeeds(o) {
	var r = { scales:[], province:[], chance:1, turn:0, maxturn:Infinity, eras:[], notEras:[] };
	for (var key in o) {
		if (key.indexOf('req_') != 0) continue;
		var name = key.slice(4), values = list(o[key]);
		for (var i=0; i<values.length; i++) {
			var v = num(values[i]);
			var scale = SCALES.filter(function(s){ return s[0] == name || s[3] == name; })[0];
			if (scale) r.scales.push([scale[0], scale[0] == name ? 1 : -1, v]);
			else if (name == 'rare' || name == '9600' || name == 'luckrare') r.chance *= v / 100; //9600: as the base game's events have it
			else if (name == 'turn') r.turn = Math.max(r.turn, v);
			else if (name == 'maxturn') r.maxturn = Math.min(r.maxturn, v);
			else if (name == 'era') r.eras.push(v);
			else if (name == 'noera') r.notEras.push(v);
			else if (YES_NO.indexOf(name) != -1) r.province.push(['is', name, v ? 1 : 0]);
			else if (AT_LEAST[name]) r.province.push(['min', AT_LEAST[name], v]);
			else if (AT_MOST[name]) r.province.push(['max', AT_MOST[name], v]);
			else if (name == 'gem') r.province.push(['is', 'lab', 1]);
			else if (name == 'season') r.province.push(['is', 'season', v]);
			else if (name == 'noseason') r.province.push(['not', 'season', v]);
			else if (name == 'mydominion') { if (!v) return null; r.province.push(['min', 'dominion', v]); }
			else if (/^(code|story|siege|nearbysite|foundsite|hiddensite|site)$/.test(name)) { if (v || /site/.test(name)) return null; }
			else if (!IGNORED.test(name)) return null;
		}
	}
	return r;
}

//gem entries that give each of several types, as named in the base game's events and numbered in mods
var MANY = { Elemental:4, Sorcery:4, All:8, 51:4, 52:4, 53:8, 56:8 };
function isBlood(kind) { return String(kind) == 'B' || String(kind) == '8'; }
var DICE = /^_?(?:force)?(\d+)d(\d+)vis$/;
//does it bring units that fight for your province? they are independents unless the event names a nation, -2 being you.
//a nation counts for the units after it, so units listed before the first one are independents too.
//units that come with a stealthy commander join them in hiding
function isAttack(o) {
	if (list(o.stealthcom).length) return false;
	var nations = list(o.nation), yours = nations.length && nations.every(function(n){ return num(n) == -2; });
	for (var key in o) {
		if (key == 'nation' && yours) return false;
		if (/^_?(\d*com|1unit|\d+d\d+units)$/.test(key) && list(o[key]).length) return true;
	}
	return false;
}
function readRewards(o) {
	var r = { gold:0, lost:0, gems:0, gemsLost:0, items:0, income:0, attacks:0, rebellions:0 };
	//in a rebellion the province is lost at once
	if (num(o.revolt) > 0) r.rebellions = 1;
	else if (isAttack(o)) r.attacks = 1;
	$.each(list(o.gold), function(_, v){ v = num(v); if (v > 0) r.gold += v; else r.lost -= v; });
	$.each(list(o.landgold), function(_, v){ r.income += num(v); });
	r.items = list(o.magicitem).length;
	for (var key in o) {
		var dice = DICE.exec(key);
		if (dice) $.each(list(o[key]), function(_, kind) {
			var types = MANY[kind];
			//for several types at once every die counts one less
			if (types) r.gems += types * dice[1] * (dice[2] - 1) / 2;
			else if (!isBlood(kind)) r.gems += dice[1] * (+dice[2] + 1) / 2;
		});
	}
	$.each(list(o.allvis), function(_, n){ r.gems += 8 * num(n); });
	$.each({ gemloss:3, gemlosslarge:4, gemlosssmall:2, gemloss1d6:1 }, function(key, n) {
		$.each(list(o[key]), function(_, kind){ if (!isBlood(kind)) r.gemsLost += (MANY[kind] || 1) * n * 3.5; });
	});
	return r;
}

//does the event only come some turns after the one before it? 6E00, 6F00, 7000 and 8900: as the base game's events have them
function isFollowUp(id) {
	var before = modctx.eventlookup[id-1] || {}, second = modctx.eventlookup[id-2] || {};
	return ['delay', 'delay25', 'delay50', '6E00', '6F00', '7000'].some(function(key){ return list(before[key]).length; })
		|| list(second.delayskip).length > 0 || list(second['8900']).length > 0;
}

function readEvents() {
	events = [];
	$.each(modctx.eventdata, function(_, o) {
		var rarity = num(o.rarity);
		if (Math.abs(rarity) != 1 && Math.abs(rarity) != 2 || isFollowUp(o.id)) return;
		var needs = readNeeds(o);
		if (needs) events.push({ event:o, good:rarity < 0, common:Math.abs(rarity) == 1, needs:needs, gives:readRewards(o) });
	});
}
function fitsGame(e, s) {
	var n = e.needs;
	return s.turn >= n.turn && s.turn <= n.maxturn && n.notEras.indexOf(s.era) == -1 && n.eras.every(function(era){ return era == s.era; })
		&& n.scales.every(function(t){ return s[t[0]] * t[1] >= t[2]; });
}
function fitsProvince(e, p, s) {
	for (var i=0, t; t = e.needs.province[i]; i++) {
		var v = t[1] == 'pd' || t[1] == 'unrest' && s.unrest !== undefined ? s[t[1]] : p[t[1]];
		if (t[0] == 'is' ? v != t[2] : t[0] == 'not' ? v == t[2] : t[0] == 'min' ? v < t[2] : v > t[2]) return false;
	}
	return true;
}

//the averages for one turn: {events, good, bad, gold, lost, ..., list: [event, times a turn]}
EventRewards.average = function(s) {
	if (!events) readEvents();
	var provinces = s.undersea ? underwater : onLand, count = EventRewards.count(s), share = EventRewards.goodShare(s), uncommon = modctx.eventrules.eventisrare / 100;
	var r = { events:count, good:count*share, bad:count*(1-share), gold:0, lost:0, gems:0, gemsLost:0, items:0, income:0, attacks:0, rebellions:0, list:[] };
	$.each([true, false], function(_, good) {
		var side = events.filter(function(e){ return e.good == good && fitsGame(e, s); });
		var odds = side.map(function(){ return 0; }), amount = good ? r.good : r.bad;
		$.each(provinces, function(_, p) {
			var total = { true:0, false:0 }, can = [];
			$.each(side, function(i, e) {
				if (!fitsProvince(e, p, s)) return;
				can.push(i);
				total[e.common] += e.needs.chance;
			});
			$.each(can, function(_, i) {
				//the kind is rolled first: if nothing of that kind fits, nothing happens
				var e = side[i], part = e.common ? 1 - uncommon : uncommon;
				if (total[e.common]) odds[i] += part * e.needs.chance / total[e.common] / provinces.length;
			});
		});
		$.each(side, function(i, e) {
			var times = odds[i] * amount;
			if (!times) return;
			r.list.push({ e:e, times:times });
			for (var key in e.gives) r[key] += times * e.gives[key];
		});
	});
	return r;
}

//////////////////////////////////////////////////////////////////////////
// DISPLAY
//////////////////////////////////////////////////////////////////////////

function fixed(n, digits) { return (Math.abs(n) < Math.pow(10, -digits) / 2 ? 0 : n).toFixed(digits).replace('-', '&minus;'); }
function signed(n, digits) { var t = fixed(n, digits); return /^&minus;/.test(t) || !/[1-9]/.test(t) ? t : '+'+t; }
function scaleName(s, v) { return v ? (v > 0 ? s[1] : s[2])+' '+Math.abs(v) : s[1]+' / '+s[2]+' 0'; }

//the game pays 50% to 149% of the amount an event lists, except for amounts up to 2
function goldRange(amounts) {
	function total(percent) {
		return list(amounts).reduce(function(sum, v) { v = num(v); return sum + (Math.abs(v) > 2 ? Math.trunc((v * percent + 50) / 100) : v); }, 0);
	}
	var least = total(50), most = total(149);
	return signed(least, 0)+(most != least ? ' to '+signed(most, 0) : '');
}

//the province defence from which on an event can't happen, or 0
function stoppedBy(e) {
	var most = e.needs.province.filter(function(t){ return t[0] == 'max' && t[1] == 'pd'; }).map(function(t){ return t[2] + 1; });
	return most.length ? Math.min.apply(null, most) : 0;
}
function isHostile(e) { return e.gives.attacks || e.gives.rebellions; }
function every(times) { return times >= 0.0005 ? fixed(1 / times, 0)+' turns' : 'hardly ever'; }

//table rows: attacks and rebellions with each amount of province defence that makes a difference
function defenceRows(s) {
	var from = { 0:1 }, rows = [], places = s.undersea ? underwater : onLand;
	//those that could come with the right province defence
	var possible = events.filter(function(e) {
		var most = $.extend({}, s, { pd:stoppedBy(e) ? stoppedBy(e) - 1 : 125 });
		return isHostile(e) && !e.good && fitsGame(e, s) && places.some(function(p){ return fitsProvince(e, p, most); });
	});
	$.each(possible, function(_, e) {
		$.each(e.needs.province, function(_, t){ if (t[1] == 'pd') from[t[0] == 'max' ? t[2] + 1 : t[2]] = 1; });
	});
	$.each(Object.keys(from).map(Number).sort(function(a, b){ return a - b; }), function(_, pd) {
		var o = EventRewards.average($.extend({}, s, { pd:pd })), last = rows[rows.length-1];
		var stopped = possible.filter(function(e){ return stoppedBy(e) && pd >= stoppedBy(e); }).length;
		//steps that stop no event and change nothing worth showing become one row
		if (last && last.stopped == stopped && fixed(last.attacks, 3) == fixed(o.attacks, 3) && fixed(last.rebellions, 3) == fixed(o.rebellions, 3)) return;
		rows.push({ pd:pd, stopped:stopped, attacks:o.attacks, rebellions:o.rebellions });
	});
	return rows.map(function(row, i) {
		var next = rows[i+1], now = s.pd >= row.pd && (!next || s.pd < next.pd);
		return '<tr'+(now ? ' class="er-now"' : '')+'><td>'+(!next ? row.pd+' or more' : next.pd - 1 > row.pd ? row.pd+' to '+(next.pd - 1) : row.pd)+'</td><td>'+row.stopped+' of '+possible.length+'</td><td>'
			+fixed(row.attacks, 3)+'</td><td>'+every(row.attacks)+'</td><td>'+fixed(row.rebellions, 3)+'</td></tr>';
	}).join('');
}

//attacks and rebellions, by province defence and by event
function attacks(r) {
	var h = '<h4>Attacks with other province defence</h4><table class="er-table"><tr><th>Province defence</th><th>Events stopped</th><th>Attacks a turn</th><th>Once every</th><th>Rebellions a turn</th></tr>'
		+defenceRows(setup)
		+'<tr class="er-part"><td colspan="5">If all your provinces have '+UNREST+' unrest</td></tr>'
		+defenceRows($.extend({}, setup, { unrest:UNREST }))+'</table>';

	var top = r.list.filter(function(x){ return isHostile(x.e); }).sort(function(a, b){ return b.times - a.times; }).slice(0, TOP);
	if (top.length) h += '<h4>Most likely attacks</h4><table class="er-table"><tr><th>Event</th><th>Stopped by defence of</th><th>Once every</th></tr>'+top.map(function(x) {
		return '<tr><td>'+Utils.eventRef(x.e.event.id)+(x.e.gives.rebellions ? ' (rebellion)' : '')+'</td><td>'+(stoppedBy(x.e) || '&ndash;')+'</td><td>'+every(x.times)+'</td></tr>';
	}).join('')+'</table>';
	return h;
}

function results() {
	var r = EventRewards.average(setup);
	function tile(value, label, note) { return '<div class="er-tile"><b>'+value+'</b><span>'+label+'</span><small>'+note+'</small></div>'; }
	var h = '<div class="er-tiles">'
		+tile(fixed(r.events, 2), 'events a turn', fixed(r.good, 2)+' good, '+fixed(r.bad, 2)+' bad')
		+tile(signed(r.gold - r.lost, 0), 'gold a turn', signed(r.gold, 0)+' found, '+signed(-r.lost, 0)+' lost')
		+tile(signed(r.gems, 1), 'gems a turn', 'not counting losses, up to '+fixed(r.gemsLost, 1))
		+tile(fixed(r.items, 2), 'magic items a turn', r.items >= 0.005 ? 'one every '+fixed(1 / r.items, 0)+' turns' : 'hardly ever')
		+tile(signed(r.income, 1), 'lasting income', 'gold a month, added each turn')
		+tile(fixed(r.attacks + r.rebellions, 2), 'attacks a turn', r.attacks + r.rebellions >= 0.0005 ? 'one every '+every(r.attacks + r.rebellions) : 'hardly ever')
		+'</div>';

	h += '<h4>The same with other luck</h4><table class="er-table"><tr><th>Scale</th><th>Events</th><th>Good</th><th>Gold</th><th>Gems</th><th>Items</th><th>Income</th><th>Attacks</th></tr>';
	for (var luck=5; luck>=-5; luck--) {
		var o = EventRewards.average($.extend({}, setup, { luck:luck }));
		h += '<tr'+(luck == setup.luck ? ' class="er-now"' : '')+'><td>'+(luck ? scaleName(SCALES[0], luck) : 'Neutral')+'</td><td>'+fixed(o.events, 2)+'</td><td>'+Math.round(100 * EventRewards.goodShare({ luck:luck }))+'%</td><td>'
			+signed(o.gold - o.lost, 0)+'</td><td>'+signed(o.gems, 1)+'</td><td>'+fixed(o.items, 2)+'</td><td>'+signed(o.income, 1)+'</td><td>'+fixed(o.attacks + o.rebellions, 2)+'</td></tr>';
	}
	h += '</table>';

	var top = r.list.filter(function(x){ return x.e.gives.gold != x.e.gives.lost; })
		.sort(function(a, b){ return Math.abs(b.times * (b.e.gives.gold - b.e.gives.lost)) - Math.abs(a.times * (a.e.gives.gold - a.e.gives.lost)); }).slice(0, TOP);
	if (top.length) h += '<h4>Events that move the most gold</h4><table class="er-table"><tr><th>Event</th><th>Gold</th><th>Once every</th></tr>'+top.map(function(x) {
		return '<tr><td>'+Utils.eventRef(x.e.event.id)+'</td><td>'+goldRange(x.e.event.gold)+'</td><td>'+fixed(1 / x.times, 0)+' turns</td></tr>';
	}).join('')+'</table>';
	return h+attacks(r);
}

EventRewards.render = function() {
	events = null;
	var h = '<div class="event-chain event-rewards overlay-contents"><div class="overlay-header"><div class="h2replace">Average event rewards</div></div>'
		+'<div class="overlay-main"><input class="overlay-pin" type="image" src="images/PinPageTrns.png" title="unpin" />';
	if (!modctx.eventdata.length) return h+'<p>Events are not loaded. Tick "Load Events" on the Event tab first.</p></div></div>';

	h += '<div class="er-inputs">'+SCALES.map(function(s) {
		return '<label><span class="er-name">'+scaleName(s, setup[s[0]])+'</span><input type="range" min="-5" max="5" step="1" data-er="'+s[0]+'" value="'+setup[s[0]]+'" aria-label="'+s[1]+' or '+s[2]+'" /></label>';
	}).join('')+'</div><div class="er-inputs er-game">'
		+'<label>Provinces <input type="number" min="1" max="200" data-er="provinces" value="'+setup.provinces+'" /></label>'
		+'<label>Province defence <input type="number" min="0" max="125" data-er="pd" value="'+setup.pd+'" /></label>'
		+'<label>Turn <input type="number" min="1" max="500" data-er="turn" value="'+setup.turn+'" /></label>'
		+'<label>Era <select data-er="era">'+['Early', 'Middle', 'Late'].map(function(name, i){ return '<option value="'+(i+1)+'"'+(setup.era == i+1 ? ' selected' : '')+'>'+name+'</option>'; }).join('')+'</select></label>'
		+'<label>Random events <select data-er="rare"><option value="0">common</option><option value="1"'+(setup.rare ? ' selected' : '')+'>rare</option></select></label>'
		+['Land', 'Underwater'].map(function(name, i){ return '<label><input type="radio" name="er-where" data-er="undersea" value="'+i+'"'+(setup.undersea == i ? ' checked' : '')+' /> '+name+'</label>'; }).join('')+'</div>';
	return h+'<div class="er-results">'+results()+'</div></div></div>';
}
EventRewards.open = function() {
	var $open = PaneManager.getOpenPanes('rewards all');
	if ($open.length) return $open.trigger('mousedown');
	PaneManager.openPane('rewards all', { top:20, left:Math.max(10, Math.min(360, $(window).width()-780)) });
}

$(document).on('click', '.er-open', EventRewards.open)
.on('input change', '[data-er]', function(e) {
	var key = $(this).attr('data-er'), v = parseInt(this.value), $pane = $(this).closest('.event-rewards');
	if (isNaN(v)) return; //still typing
	if (this.type == 'number') v = clamp(v, +this.min, +this.max);
	if (e.type == 'change') this.value = v;
	if (setup[key] === v) return;
	setup[key] = v;
	$.each(SCALES, function(_, s){ if (s[0] == key) $pane.find('[data-er='+key+']').prev().text(scaleName(s, v)); });
	$pane.find('.er-results').html(results());
}).on('keydown', '[data-er]', function(e) {
	if (e.which != 27) e.stopPropagation();
});

}( window.DMI = window.DMI || {}, jQuery ));
