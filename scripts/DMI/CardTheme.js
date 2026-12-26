//auto theme: colours each card by its strongest magic paths, instead of the element chosen for the page
(function( DMI, $, undefined ){

var CardTheme = DMI.CardTheme = DMI.CardTheme || {};

var ELEMENTS = { F:'fire', A:'air', W:'water', E:'earth', S:'astral', D:'death', N:'nature', G:'glamour', B:'blood', H:'holy' };
var CARDS = '.overlay, .nation-view, .nv-tile';

//strongest first. ties keep the order they are listed in
function strongest(list) {
	return list.filter(function(x){ return ELEMENTS[x.path] && x.level > 0; }).map(function(x, i){ return $.extend({ i:i }, x); })
		.sort(function(a, b) {
			return b.level - a.level || (b.extra || 0) - (a.extra || 0) || a.i - b.i;
		});
}
//the main and second element, as an html attribute for the card
//holy counts only when it is 2 levels above the best magic path, or there is no magic
function attr(list) {
	var magic = list.filter(function(x){ return x.path != 'H'; }), holy = list.filter(function(x){ return x.path == 'H'; });
	if (magic.length) list = holy.length && holy[0].level >= magic[0].level + 2 ? holy.concat(magic) : magic;
	if (!list.length) return '';
	return ' data-magic="'+ELEMENTS[list[0].path]+' '+ELEMENTS[(list[1] || list[0]).path]+'"';
}
//"F3W2" or "F3 W2 ". a path without a number counts as level 1
function parse(mpath) {
	var list = [];
	String(mpath || '').replace(/([A-Z])(\d*)/g, function(_, path, level){ list.push({ path:path, level:level === '' ? 1 : parseInt(level) }); });
	return list;
}

//items and spells: the paths they need
CardTheme.required = function(o) { return attr(strongest(parse(o.mpath))); }

//other forms of a unit: these name the form by its number, the rest go to a neighbour in the unit list
var SHAPES = ['firstshape', 'secondshape', 'shapechange', 'secondtmpshape', 'battleshape', 'worldshape', 'landshape', 'watershape',
	'forestshape', 'plainshape', 'homeshape', 'foreignshape', 'domshape', 'notdomshape', 'springshape', 'summershape', 'autumnshape', 'wintershape'];
var formsBefore = null;
function formsAfter(u) {
	var id = parseInt(u.id), ids = SHAPES.map(function(key){ return parseInt(u[key]); });
	if (parseInt(u.shrinkhp) > 0) ids.push(id + 1);
	if (parseInt(u.growhp) > 0) ids.push(id - 1);
	if (parseInt(u.xpshape) > 0) ids.push(parseInt(u.xpshapemon) || id + 1);
	return ids.map(function(n){ return n > 0 && DMI.modctx.unitlookup[n]; }).filter(function(f){ return f && f !== u; });
}
//what test() finds on the closest other form. only forms this one came from or can turn into, however many steps
//away: two units that merely turn into the same thing have nothing to do with each other
function fromForms(o, test) {
	if (!formsBefore) {
		formsBefore = new Map();
		$.each(DMI.modctx.unitdata, function(_, u) {
			$.each(formsAfter(u), function(_, f){ formsBefore.has(f) ? formsBefore.get(f).push(u) : formsBefore.set(f, [u]); });
		});
	}
	var ways = [function(u){ return formsBefore.get(u) || []; }, formsAfter].map(function(next){ return { next:next, edge:[o], seen:new Set([o]) }; });
	while (ways[0].edge.length || ways[1].edge.length) {
		for (var i=0; i<2; i++) {
			var way = ways[i], edge = [];
			for (var k=0; k<way.edge.length; k++) {
				var forms = way.next(way.edge[k]);
				for (var n=0; n<forms.length; n++) {
					if (way.seen.has(forms[n])) continue;
					way.seen.add(forms[n]);
					var found = test(forms[n]);
					if (found) return found;
					edge.push(forms[n]);
				}
			}
			way.edge = edge;
		}
	}
}

//the path of the gems a unit is summoned with. with spells of several paths: spells open to every nation and
//spells for this very unit count more, then the cheapest wins. spells without gems matter only when no other brings it
function summonPath(o, paidOnly) {
	//the type is something else when a nation can also recruit the unit, or pick it as a pretender
	var spells = !/\(Summon\)/.test(o.typechar || '') ? [] : (o.summonedby || []).filter(function(s, i, all){ return ELEMENTS[s.path1] && s.path1 != 'H' && all.indexOf(s) == i; });
	var paid = spells.filter(function(s){ return parseInt(s.gemcost) > 0; });
	var score = {}, cheapest = {};
	$.each(paid.length || paidOnly ? paid : spells, function(_, s) {
		var kinds = (s.summonsunits || []).filter(function(u, i, all){ return all.indexOf(u) == i; }).length || 1;
		score[s.path1] = (score[s.path1] || 0) + (s.nations ? 0.25 : 1) / kinds;
		cheapest[s.path1] = Math.min(cheapest[s.path1] || Infinity, parseInt(s.gemcost) || 0);
	});
	return Object.keys(score).sort(function(a, b){ return score[b] - score[a] || cheapest[a] - cheapest[b]; })[0];
}

//summoned units: the gems first, then their own magic. a form without a colour of its own takes that of the closest other form
CardTheme.unit = function(o) {
	var free = /^$|^Commander$|\(Summon\)/.test(o.typechar || ''); //nobody recruits it
	var gem = summonPath(o, true), own = unitColours(o, gem || summonPath(o));
	var summoned = !gem && free && (fromForms(o, function(u){ return summonPath(u, true) && u; })
		|| !summonPath(o) && fromForms(o, function(u){ return summonPath(u) && u; }));
	if (summoned) return unitColours(unitColours(o) ? o : summoned, summonPath(summoned));
	return own || fromForms(o, function(u){ return unitColours(u, summonPath(u)); }) || '';
}
//sure levels first, then what random picks could add
function unitColours(o, gem) {
	var sure = {}, paths = Object.keys(ELEMENTS);
	$.each(parse(o.mpath), function(_, x){ sure[x.path] = x.level; });
	var randoms = DMI.NationPage.magic(o).randoms;
	var list = paths.map(function(p) {
		var extra = randoms.reduce(function(n, r){ return n + (r.paths.indexOf(p) != -1 ? r.levels * r.chance / 100 : 0); }, 0);
		return { path:p, level:sure[p] || 0, extra:extra };
	});
	var known = strongest(list);
	var maybe = strongest(list.filter(function(x){ return !sure[x.path] && x.extra; }).map(function(x){ return { path:x.path, level:x.extra }; }));
	//many equally likely paths say nothing about the unit
	if (maybe.length > 2 && maybe[0].level == maybe[2].level) maybe = [];
	//a priest who only might have magic is still a priest
	if (known.length == 1 && known[0].path == 'H') maybe = maybe.filter(function(x){ return x.level >= 0.5; });
	var own = known.concat(maybe);
	if (!gem) return attr(own);
	var second = own.filter(function(x){ return x.path != gem && x.path != 'H'; })[0];
	return ' data-magic="'+ELEMENTS[gem]+' '+ELEMENTS[second ? second.path : gem]+'"';
}

//nations: every one has priests, so holy never counts next to magic
CardTheme.nation = function(o) {
	var list = DMI.NationPage.strengths(o), magic = list.filter(function(x){ return x.path != 'H'; });
	if (list.length) return attr(strongest(magic.length ? magic : list));
	//no casters to recruit: go by gem income, like "+5D"
	var gems = [];
	String(o.gems || '').replace(/(\d+)([A-Z])/g, function(_, n, path){ gems.push({ path:path, level:parseInt(n) }); });
	return attr(strongest(gems));
}

//list rows: classes with the same two elements, like "el-fire el2-air". the borders show only with the auto theme on
var ROWS = { item:CardTheme.required, spell:CardTheme.required, unit:CardTheme.unit };
CardTheme.markRows = function(dataView, page) {
	if (!ROWS[page]) return;
	var known = new Map();
	dataView.getItemMetadata = function(row) {
		var o = dataView.getItem(row);
		if (!o) return null;
		if (!known.has(o)) {
			var m = /"(\w+) (\w+)"/.exec(ROWS[page](o));
			known.set(o, m ? { cssClasses:'el-'+m[1]+' el2-'+m[2] } : null);
		}
		return known.get(o);
	}
}

//give a card the colours of what it shows
CardTheme.paint = function(card) {
	var on = document.documentElement.getAttribute('data-cards') == 'on';
	$(card).each(function() {
		var $magic = $(this).is('[data-magic]') ? $(this) : $(this).children('[data-magic]').first();
		var magic = on && ($magic.attr('data-magic') || '').split(' ');
		if (magic && magic[0]) $(this).attr({ 'data-theme':magic[0], 'data-accent':magic[1] });
		else $(this).removeAttr('data-theme data-accent');
	});
}
document.addEventListener('dmi-cards', function(){ CardTheme.paint(CARDS); });

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));
