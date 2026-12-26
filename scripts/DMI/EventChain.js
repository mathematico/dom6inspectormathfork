//what leads to what: events set a numbered code on a province, other events wait for that code.
//or they put a magic site in the province, or reveal it, and other events need that site.
//or they wait for an enchantment, which starts with the spell that casts it.
//all events connected that way are a chain, shown as a tree of steps
(function( DMI, $, undefined ){

var EventChain = DMI.EventChain = {};
var Utils = DMI.Utils, modctx = DMI.modctx;

var WAITS = { req_code:'', req_anycode:'anywhere in the world', req_nearbycode:'in or next to the province', req_nearowncode:'in or next to the province, in your lands' };
var NEEDS_SITE = { req_site:'', req_foundsite:'once the site is found', req_hiddensite:'while the site is hidden', req_nearbysite:'in or next to the province' };
var ADDS_SITE = ['addsite', 'newsite', 'hiddensite', 'maybeaddsite', 'maybehiddensite'];
var NEEDS_ENCH = { req_ench:'', req_myench:'for its owner', req_friendlyench:'for its owner and allies', req_hostileench:'for its owner\'s enemies', req_enchdom:'in its owner\'s dominion', req_enchtarget:'where it was cast', req_enchnearby:'in or next to where it was cast' };
var SMALL = 40; //chains up to this size start unfolded
var graph = null;

function codes(v) { return (!v ? [] : v.push ? v : [v]).map(function(n){ return parseInt(n); }).filter(function(n){ return n; }); }

function values(v) { return v === undefined || v === null || v === '' ? [] : [].concat(v); }
//the site in brackets at the end of the message
function namedSite(o) {
	var names = (o.description || '').match(/\[[^\]]*\]/g);
	return names && modctx.sitelookup[$.trim(names[names.length-1].slice(1, -1)).toLowerCase()];
}
//a site by number (-1: the one in brackets) or name
function siteOf(o, v) {
	var n = parseInt(v);
	return n == -1 ? namedSite(o) : modctx.sitelookup[isNaN(n) ? $.trim(String(v)).toLowerCase() : n];
}

//////////////////////////////////////////////////////////////////////////
// GRAPH
//////////////////////////////////////////////////////////////////////////

function build() {
	var waiting = new Map(), needing = new Map(), next = new Map(), group = new Map(), events = modctx.eventdata;
	graph = { next:next, chains:[], chainOf:new Map(), enchantments:new Map() };

	function rootOf(x) {
		while (group.get(x) !== x) { group.set(x, group.get(group.get(x))); x = group.get(x); }
		return x;
	}
	function join(a, b) {
		if (!group.has(a)) group.set(a, a);
		if (!group.has(b)) group.set(b, b);
		group.set(rootOf(b), rootOf(a));
	}

	$.each(events, function(_, o) {
		$.each(WAITS, function(key, how) {
			$.each(codes(o[key]), function(_, n) {
				if (!waiting.has(n)) waiting.set(n, []);
				var list = waiting.get(n);
				if (!list.length || list[list.length-1].event != o) list.push({ event:o, how:how });
			});
		});
	});
	$.each(events, function(_, o) {
		$.each(NEEDS_SITE, function(key, how) {
			//0: the site must not be there
			if (!values(o[key]).some(function(v){ return v != '0'; })) return;
			var site = namedSite(o);
			if (!site) return;
			if (!needing.has(site)) needing.set(site, []);
			needing.get(site).push({ event:o, how:how, found:key == 'req_foundsite' });
		});
	});
	//an enchantment stands in the graph like an event that leads to all that need it
	$.each(events, function(_, o) {
		var needs = {};
		$.each(NEEDS_ENCH, function(key, how) {
			$.each(codes(o[key]), function(_, n){ (needs[n] = needs[n] || []).push(how); });
		});
		$.each(needs, function(n, how) {
			var e = graph.enchantments.get('ench'+n);
			if (!e) {
				e = DMI.MEvent.enchantment(n);
				e.id = 'ench'+n;
				e.ench = parseInt(n);
				e.description = e.name;
				graph.enchantments.set(e.id, e);
				next.set(e, [{ key:'ench '+n, ench:e.ench, events:[] }]);
			}
			next.get(e)[0].events.push({ event:o, how:how.filter(function(h){ return h; }).join(', ') });
			join(e, o);
		});
	});
	//next: the steps an event leads to
	$.each(events, function(i, o) {
		var steps = [];
		$.each(codes(o.code), function(_, n) {
			if (waiting.has(n)) steps.push({ key:'code '+n, events:waiting.get(n) });
		});
		$.each(['delay', 'delay25', 'delay50'], function(_, key) {
			//a delay is for the event listed after this one
			if (o[key] !== undefined && events[i+1]) steps.push({ key:key+' '+o.id, turns:parseInt(o[key]), chance:key.slice(5), events:[{ event:events[i+1], how:'' }] });
		});
		//the event itself may need the site too: not a step to somewhere
		function siteStep(kind, site, wanted) {
			var list = (needing.get(site) || []).filter(wanted);
			if (list.some(function(e){ return e.event != o; }) && !steps.some(function(s){ return s.site == site; }))
				steps.push({ key:kind+' '+site.id, site:site, revealed:kind == 'reveal', events:list });
		}
		$.each(ADDS_SITE, function(_, key) {
			$.each(values(o[key]), function(_, v) {
				var site = siteOf(o, v);
				if (site) siteStep('site', site, function(){ return true; });
			});
		});
		if (o.revealsite && namedSite(o)) siteStep('reveal', namedSite(o), function(e){ return e.found; });
		if (!steps.length) return;
		next.set(o, steps);
		$.each(steps, function(_, s){ $.each(s.events, function(_, e){ join(o, e.event); }); });
	});

	var members = new Map();
	$.each(Array.from(graph.enchantments.values()).concat(events), function(_, o) {
		if (!group.has(o)) return;
		var r = rootOf(o);
		if (!members.has(r)) members.set(r, []);
		members.get(r).push(o);
	});
	members.forEach(function(list) {
		if (list.length < 2) return;
		var chain = { events:list, count:list.filter(function(o){ return !o.ench; }).length };
		graph.chains.push(chain);
		$.each(list, function(_, o){ graph.chainOf.set(o, chain); });
	});
}
function chainOf(o) {
	if (!graph) build();
	return graph.chainOf.get(o);
}
//how many events are connected to this one, itself included
EventChain.size = function(o) { var c = chainOf(o); return c ? c.count : 0; }
//an event, or an enchantment ("ench12")
function lookup(id) {
	if (!graph) build();
	return modctx.eventlookup[id] || graph.enchantments.get(id);
}

//every step hangs under one event, the closest to a start. chain.tops: the events nothing leads to
function arrange(chain) {
	if (chain.tops) return;
	var led = new Set(), seen = new Set(), queue = [];
	chain.tops = [];
	chain.owner = {}; //step key -> the event it hangs under
	chain.home = new Map(); //event -> the step it is listed in
	$.each(chain.events, function(_, o) {
		$.each(graph.next.get(o) || [], function(_, s){ $.each(s.events, function(_, e){ if (e.event != o) led.add(e.event); }); });
	});
	function start(o) { chain.tops.push(o); seen.add(o); queue.push(o); walk(); }
	function walk() {
		while (queue.length) {
			var o = queue.shift();
			$.each(graph.next.get(o) || [], function(_, s) {
				if (chain.owner[s.key]) return;
				chain.owner[s.key] = o;
				$.each(s.events, function(_, e) {
					if (seen.has(e.event)) return;
					seen.add(e.event);
					chain.home.set(e.event, s.key);
					queue.push(e.event);
				});
			});
		}
	}
	var tops = chain.events.filter(function(o){ return !led.has(o); });
	//all starts at once, so that steps end up as near to one as they can
	$.each(tops, function(_, o){ chain.tops.push(o); seen.add(o); queue.push(o); });
	walk();
	//what is left goes round in circles
	$.each(chain.events, function(_, o){ if (!seen.has(o)) start(o); });
}

//////////////////////////////////////////////////////////////////////////
// RENDERING
//////////////////////////////////////////////////////////////////////////

var WORDS = { landname:'the province', godname:'the god', targname:'the commander', fullgodname:'the god', godname2:'the god' };
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
function text(o, max) {
	var s = (o.description || o.name || '').replace(/\s*\[[^\]]*\]\s*$/, '').replace(/##(\w+?)##/g, function(_, w){ return WORDS[w.toLowerCase()] || '('+w+')'; });
	s = $.trim(s.replace(/^"/, ''));
	if (!s) s = 'event '+o.id+' (no message)';
	s = s.charAt(0).toUpperCase() + s.slice(1);
	return esc(s.length > max ? s.slice(0, max).replace(/\s+\S*$/, '')+' …' : s);
}
var QUIET = /^(linked\w+|req_(code|anycode|nearbycode|nearowncode|notanycode|story|unique|targorder|pop0ok|voidok|indepok|foundsite|hiddensite|nearbysite))$/;

//"luck scale: Luck 2": the value says it all
var SAYS_ALL = /^(req_(luck|unluck|order|chaos|heat|cold|death|growth|prod|lazy|magic|unmagic|land|capital|coast|mountain|forest|farm|swamp|waste|cave)|(inc|dec)scale[23]?)$/;
function fact(c) {
	var value = $.trim(c[2].replace(/<br ?\/?>/g, ''));
	return SAYS_ALL.test(c[0]) ? value : c[1]+(value ? ': '+value : '');
}

//the enchantment and the spells that cast it
function renderEnchantment(chain, o, steps) {
	var spells = o.spells.filter(function(s, i){ return o.spells.indexOf(s) == i; });
	return '<div class="ec-event ench'+(o == chain.focus ? ' focus' : '')+'" data-event="'+o.id+'"><div class="ec-box"><div class="ec-text">Enchantment: <b>'+esc(o.name)+'</b></div><div class="ec-facts">'
		+(spells.length ? 'cast with '+spells.slice(0, 4).map(function(s){ return Utils.spellRef(s.id)+(s.research ? ' ('+s.research+')' : ''); }).join(', ')+(spells.length > 4 ? ' and '+(spells.length-4)+' more' : '') : 'no spell that casts it is listed')
		+'</div></div>'+renderNext(chain, o, steps)+'</div>';
}
function renderNext(chain, o, steps) {
	return (graph.next.get(o) || []).map(function(s) {
		if (chain.owner[s.key] == o && !steps[s.key].done) return renderStep(chain, s, steps);
		return '<div class="ec-jump-line">&rarr; <a class="ec-jump" data-step="'+steps[s.key].n+'">leads to step '+steps[s.key].n+'</a></div>';
	}).join('');
}

function renderEvent(chain, o, how, steps, step) {
	if (o.ench) return renderEnchantment(chain, o, steps);
	var about = DMI.MEvent.describe(o), rarity = (DMI.MEvent.propLabels.formats.rarity || {})[o.rarity];
	var conditions = about.conditions.filter(function(c){ return !QUIET.test(c[0]) && !(step && step.site && c[0] == 'req_site')
			&& !(step && step.ench && NEEDS_ENCH[c[0]] !== undefined && codes(o[c[0]]).every(function(n){ return n == step.ench; })); });
	var h = '<div class="ec-event'+(/good/.test(rarity) ? ' good' : /bad/.test(rarity) ? ' bad' : '')+(o == chain.focus ? ' focus' : '')+'" data-event="'+o.id+'">';
	h += '<div class="ec-box"><div class="ec-text">'+Utils.ref('event '+o.id, text(o, 150))+'</div><div class="ec-facts">';
	var facts = [];
	if (rarity) facts.push('<b>'+rarity+'</b>');
	if (how) facts.push(how);
	$.each(conditions.slice(0, 3), function(_, c){ facts.push(fact(c)); });
	if (conditions.length > 3) facts.push('+'+(conditions.length-3)+' more');
	h += facts.join(' &middot; ')+'</div>';
	//what it does
	var effects = about.effects.filter(function(e){ return !DMI.MEvent.NOISE.test(e[0]); });
	if (effects.length) h += '<div class="ec-effects">'+effects.slice(0, 4).map(fact).concat(effects.length > 4 ? '+'+(effects.length-4)+' more' : []).join(' &middot; ')+'</div>';
	if (o.resetcode || String(o.code) == '0') h += '<div class="ec-end">ends here</div>';
	h += '</div>';

	return h+renderNext(chain, o, steps)+'</div>';
}
function renderStep(chain, s, steps) {
	var step = steps[s.key], n = s.events.length;
	step.done = true;
	var title = s.turns !== undefined ? (s.turns ? 'after '+s.turns+(s.turns == 1 ? ' turn' : ' turns') : 'right after')+(s.chance ? ', give or take '+s.chance+'%' : '')
		: (s.ench ? 'while it is active, ' : s.site ? 'with '+Utils.siteRef(s.site.id)+(s.revealed ? ' found' : ' in the province')+', ' : 'then ')+(n == 1 ? (s.site || s.ench ? 'this can happen' : '') : (s.ench ? 'any of ' : 'one of ')+n);
	return '<details class="ec-step" data-step="'+step.n+'"'+(step.open ? ' open' : '')+'><summary><span class="ec-n">step '+step.n+'</span> '+title+'</summary>'
		+s.events.map(function(e) {
			if (chain.home.get(e.event) != s.key) //listed somewhere else in the tree
				return '<div class="ec-event again"><div class="ec-box"><a class="ec-jump" data-to="'+e.event.id+'">'+text(e.event, 80)+'</a> <span class="ec-facts">(shown elsewhere)</span></div></div>';
			return renderEvent(chain, e.event, e.how, steps, s);
		}).join('')+'</details>';
}

function header(title) {
	return '<div class="event-chain overlay-contents"><div class="overlay-header"><div class="h2replace">'+title+'</div></div>'
		+'<div class="overlay-main"><input class="overlay-pin" type="image" src="images/PinPageTrns.png" title="unpin" />';
}

//the tree of the chain an event is in. "all": the list of chains
EventChain.render = function(id) {
	if (!graph) build();
	if (id == 'all') return renderList();
	var focus = lookup(id), chain = focus && chainOf(focus);
	if (!chain) return;
	arrange(chain);
	chain.focus = focus;

	//number the steps, and unfold the way to the event asked for
	var steps = {}, n = 0;
	(function number(list) {
		$.each(list, function(_, o) {
			$.each(graph.next.get(o) || [], function(_, s) {
				if (chain.owner[s.key] != o || steps[s.key]) return;
				steps[s.key] = { n:++n, open:chain.events.length <= SMALL };
				number(s.events.map(function(e){ return e.event; }).filter(function(e){ return chain.home.get(e) == s.key; }));
			});
		});
	})(chain.tops);
	for (var o = focus, key; key = chain.home.get(o); o = chain.owner[key]) steps[key].open = true;
	$.each(graph.next.get(focus) || [], function(_, s){ steps[s.key].open = true; });

	return header('Event chain')
		+'<p class="ec-note">'+(chain.count == 1 ? '1 event. ' : chain.count+' connected events. ')+(chain.tops.length == 1 ? 'The one at the top starts it' : 'It can start in '+chain.tops.length+' ways')
		+(chain.events.length > SMALL ? '. Tap a step to unfold it.' : '.')+(chain.events.some(function(o){ return (graph.next.get(o) || []).some(function(s){ return s.site; }); }) ? ' Steps that need a site can also happen by themselves where that site already exists.' : '')
		+' <a class="ec-open" data-chain="all">All chains</a></p>'
		+chain.tops.map(function(o){ return renderEvent(chain, o, '', steps); }).join('')+'</div></div>';
}
function renderList() {
	var chains = graph.chains.slice();
	$.each(chains, function(_, c){ arrange(c); });
	chains.sort(function(a, b){ return b.count - a.count; });
	return header('All event chains')+'<p class="ec-note">'+chains.length+' chains, the longest first. Each is shown by an event it can start with.</p>'
		+chains.map(function(c) {
			var top = c.tops.filter(function(o){ return o.description; })[0] || c.tops[0];
			return '<a class="ec-open ec-row" data-chain="'+top.id+'"><span>'+(top.ench ? 'Enchantment: ' : '')+text(top, 110)+'</span><b>'+c.count+'</b></a>';
		}).join('')+'</div></div>';
}
//for the card of an event
EventChain.button = function(o) {
	var n = EventChain.size(o);
	return n ? '<p><button type="button" class="ec-open" data-chain="'+o.id+'">'+(n == 1 ? 'Show what this event needs' : 'Show event chain ('+n+' events)')+'</button></p>' : '';
}
//the events an enchantment brings, and those that follow from them by a code or a delay
EventChain.eventsOf = function(number) {
	if (!graph) build();
	var e = graph.enchantments.get('ench'+parseInt(number)), found = [];
	function walk(o) {
		$.each(graph.next.get(o) || [], function(_, s) {
			if (s.site) return;
			$.each(s.events, function(_, n) {
				if (found.indexOf(n.event) != -1) return;
				found.push(n.event);
				walk(n.event);
			});
		});
	}
	if (e) walk(e);
	return found;
}
//for the card of a spell: the events its enchantment brings
EventChain.spellButton = function(s) {
	if (!graph) build();
	var h = '';
	graph.enchantments.forEach(function(e) {
		var n = graph.next.get(e)[0].events.length;
		if (!h && e.spells.indexOf(s) != -1) h = '<p><button type="button" class="ec-open" data-chain="'+e.id+'">Show its '+(n == 1 ? 'event' : n+' events')+'</button></p>';
	});
	return h;
}

function show($pane, $event) {
	if (!$event.length) return;
	$event.parents('details').prop('open', true);
	$event[0].scrollIntoView({ block:'center' });
}
EventChain.open = function(id) {
	var ref = 'chain '+id, $open = PaneManager.getOpenPanes(ref);
	if ($open.length) return $open.trigger('mousedown');
	PaneManager.openPane(ref, { top:20, left:Math.max(10, Math.min(360, $(window).width()-780)) });
	var $pane = PaneManager.getOpenPanes(ref);
	var o = lookup(id), chain = o && chainOf(o);
	if (chain && !chain.tops.includes(o)) show($pane, $pane.find('.ec-event.focus > .ec-box'));
}
$(document).on('click', '.ec-open', function(e) {
	e.preventDefault();
	EventChain.open($(this).data('chain'));
}).on('click', '.ec-jump', function() {
	var $pane = $(this).closest('.overlay'), step = $(this).data('step');
	var $to = step ? $pane.find('details[data-step="'+step+'"]').prop('open', true) : $pane.find('.ec-event[data-event="'+$(this).data('to')+'"] > .ec-box');
	show($pane, step ? $to.children('summary') : $to);
	$to.addClass('ec-flash');
	window.setTimeout(function(){ $to.removeClass('ec-flash'); }, 1500);
});

}( window.DMI = window.DMI || {}, jQuery ));
