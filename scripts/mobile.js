//phones and narrow windows (styles in mobile.css): filters behind a button, cards as sheets, and a back button that closes them
(function( DMI, $, undefined ){

var touch = window.matchMedia('(pointer: coarse)');
var root = document.documentElement;

//the class is set by theme.js
function isNarrow() { return root.classList.contains('narrow'); }
DMI.isNarrow = isNarrow;

//typing can start right away, unless that pops up an on-screen keyboard
$.fn.focusForTyping = function() {
	if (!isNarrow() && !touch.matches) this.focus();
	return this;
}

function cards() { return $('div.overlay.popup'); }
function page() { return root.getAttribute('data-page'); }
function nationShown() {
	return /^(nation|pretender)$/.test(page()) && !!(DMI.modctx.nationlookup || {})[$('#nation').val()] && !/^[EML]A$/.test($('#nation').val());
}
function filtersOpen() { return root.classList.contains('filters-open'); }


//////////////////////////////////////////////////////////////////////////
// BACK BUTTON: closes the newest card, then the filters, then the nation
//////////////////////////////////////////////////////////////////////////

var depth = 0, ignore = 0, closing = false;
function layers() { return cards().length + (filtersOpen() ? 1 : 0) + (nationShown() ? 1 : 0); }

function closeTop() {
	var top = cards().get().sort(function(a, b){ return b.style.zIndex - a.style.zIndex; })[0];
	if (top) $(top).find('.overlay-pin').first().trigger('click');
	else if (filtersOpen()) toggleFilters(false);
	else if (nationShown()) $('#nation').val('any nation').trigger('change');
}
//keep one step of history for each thing that is open
function sync() {
	root.classList.toggle('cards-open', cards().length > 0);
	if (closing || !isNarrow()) return;
	var n = layers();
	if (n > depth) for (; depth < n; depth++) window.history.pushState({ dmiLayers:depth+1 }, '');
	else if (n < depth) {
		ignore++;
		window.history.go(n - depth);
		depth = n;
	}
}
window.addEventListener('popstate', function(e) {
	if (ignore) { ignore--; return; }
	var target = (e.state && e.state.dmiLayers) || 0;
	closing = true;
	for (var i = layers(); i > target; i--) closeTop();
	closing = false;
	depth = target;
	sync();
});


//////////////////////////////////////////////////////////////////////////
// LAYOUT
//////////////////////////////////////////////////////////////////////////

//the list starts below the top bar, whatever height that has
function layout() {
	var bar = document.getElementById('primary-details');
	if (isNarrow() && !filtersOpen() && bar.offsetHeight) root.style.setProperty('--top', bar.offsetHeight+'px');
	document.dispatchEvent(new Event('dmi-layout')); //lists fit themselves again, see CGrid.js
}

function hints() {
	$('input.search-box').each(function(){ this.placeholder = isNarrow() ? this.getAttribute('data-hint') : ''; });
}

function toggleFilters(open) {
	root.classList.toggle('filters-open', open);
	$('#filters-toggle').text(open ? 'Done' : 'Filters').attr('aria-expanded', String(open));
	if (!open) $('#primary-details').scrollTop(0);
	markFilters();
	sync();
	layout();
}
//a dot on the button when filters other than the search text are set
function markFilters() {
	var set = $('#primary-filters .panel.'+page()+'view').not('.filters-text').find('.clear-filters-btn')
		.filter(function(){ return this.style.display && this.style.display != 'none'; }).length;
	$('#filters-toggle').toggleClass('active', set > 0);
}

//called once the page has loaded its data
DMI.initMobile = function() {
	root.classList.add('loaded');
	$('#filters-toggle').click(function(){ toggleFilters(!filtersOpen()); });
	$('#sheet-backdrop').click(function() {
		closing = true;
		cards().find('.overlay-pin').trigger('click');
		closing = false;
		sync();
	});
	$('#primary-filters').on('change click keyup', function(){ window.setTimeout(markFilters, 50); });
	$('#nation').on('change', function(){ window.setTimeout(sync, 10); });
	$('#settings form').append($('<p class="settings-credit">').html($('#page-tail .credit').html()));
	PaneManager.onUpdate(sync);

	//the words before the box are hidden there: put them inside
	$('input.search-box').each(function() {
		var label = $.trim($(this).parent().contents().filter(function(){ return this.nodeType == 3; }).text()).replace(/:$/, '');
		this.setAttribute('data-hint', label.charAt(0).toUpperCase()+label.slice(1).toLowerCase());
	});
	hints();

	if (window.ResizeObserver) new ResizeObserver(layout).observe(document.getElementById('primary-details'));
	$(window).on('resize', layout);
	//leaving the narrow layout: nothing of it stays open
	var changed = function(){ if (!isNarrow() && filtersOpen()) toggleFilters(false); depth = isNarrow() ? depth : 0; hints(); layout(); };
	document.addEventListener('dmi-narrow', changed);
}
//called when a tab opens
DMI.onPage = function(name) {
	root.setAttribute('data-page', name);
	if (filtersOpen()) toggleFilters(false);
	markFilters();
	layout();
	sync();
}

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));
