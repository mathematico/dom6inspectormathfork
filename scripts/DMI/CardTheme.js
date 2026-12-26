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

//units: sure levels first, then what random picks could add
CardTheme.unit = function(o) {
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
	return attr(known.concat(maybe));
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
