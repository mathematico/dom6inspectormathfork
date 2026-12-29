//namespace into private scope
(function( DMI, $, undefined ){

//namespace children
var Utils = DMI.Utils = DMI.Utils || {};
var Render = DMI.Render = DMI.Render || {};


function idFormatter(_,__, value) {
	return Math.round(value);
}

const isUserUsingMobile = () => {

	// User agent string method
	let isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

	// Screen resolution method
	if (!isMobile) {
   		let screenWidth = window.screen.width;
    	let screenHeight = window.screen.height;
    	isMobile = (screenWidth < 768 || screenHeight < 768);
	}

	// Touch events method
	if (!isMobile) {
        isMobile = ('ontouchstart' in window);
	}

	if (!isMobile) {
        try{ document.createEvent("TouchEvent"); isMobile = true; }
        catch(e) { isMobile = false; }
	}

	// CSS media queries method
	if (!isMobile) {
    	let bodyElement = document.getElementsByTagName('body')[0];
    	isMobile = window.getComputedStyle(bodyElement).getPropertyValue('content').indexOf('mobile') !== -1;
	}

	return isMobile;
}


//base class for grid page
DMI.CGrid = Utils.Class(function( domname, data, columns, options) {

	////////////////////////////////////////////////////////////////////////////
	// constructor arguments
	////////////////////////////////////////////////////////////////////////////
	this.data = data;
	this.options = {
		//defaults
		editable: false,
		enableAddRow: false,
		enableCellNavigation: true,
		enableColumnReorder: false,
		forceFitColumns: true
	};
	if (options)
		for (k in options) this.options[k] = options[k];

	//full wrapper for this page
	this.domsel = "#"+domname+"-page";

	//panels visible for this page (including controls that overlap with other pages)
	this.domselp = "div.panel."+domname+"view";


	////////////////////////////////////////////////////////////////////////////
	// public interface
	////////////////////////////////////////////////////////////////////////////
	this.doSearch = function() {
		window.clearTimeout(h_runsearchfilters);
		h_runsearchfilters = window.setTimeout(filterAndUpdate, 10);
	}

	this.hide = function() {
		if (!isVisible) return;
		isVisible = false;

		lastScrollPos = $(this.domsel+' div.slick-viewport').scrollTop();

		$(this.domsel).hide();
		$(this.domselp).hide();
	}
	this.show = function() {
		if (isVisible) return;
		isVisible = true;

		//show this page
		$(this.domsel).show();

		//move shared overlay onto this page
		$(this.domsel+' div.primary-overlay').append($('#primary-details'));

		//show relevant panels on shared overlay
		$(this.domselp).show();

		//scroll to last position (before being hidden)
		if (lastScrollPos)
			$(this.domsel+' div.slick-viewport').scrollTop(lastScrollPos);

		fitRows();
		applyColumns();

		//slap
		this.grid.resizeCanvas();

		//update views
		setGridInfo();

		//fix clear filters btn
		checkGlobalClearFilters();
	}

	//columns left out on a narrow screen (the card has them)
	var LESS = { unit:['sorttype', 'rcostsort', 'sacredsort'], item:['gemcost', 'boosterssort'], spell:['type', 'fatiguecost'], site:['rarirt', 'scalesheader'] };
	var NARROW_WIDTHS = { name:135, nation:70, goldcost:46, listed_mpath:112, constlevel:62, type:56, research:80, mpath:70, gemcost:48, level:44, rarity:74, chain:48, minpaysort:58, eramask:40 };
	var fittedTo = 'wide'; //the narrow layout sets its widths again for every window size
	var baseColumns = columns.slice(), extraColumns = [], baseWidth = null, extraWidth = 0;

	columns.forEach(function(c){ c.wideWidth = c.width; }); //the grid stretches them, also on a phone

	//swap the columns shown (keeps the id column, if on). does nothing if already right
	this.setColumns = function(wanted) {
		baseColumns = wanted;
		applyColumns();
	}
	//columns after the usual ones. the table gets wider to fit them
	this.setExtraColumns = function(extra) {
		extraColumns = extra;
		applyColumns();
	}
	//as wide as its columns want, but the added ones don't push it off the window
	function fitTable() {
		if (DMI.isNarrow()) return; //full width, see mobile.css
		var $table = $(that.domsel+' .grid-container');
		if (baseWidth === null) baseWidth = parseInt($table[0].style.width) || $table.width();
		var room = $(window).width() - (parseInt($table.css('left')) || 0) - 60; //the settings button is in the corner
		$table.css('width', Math.max(baseWidth, Math.min(baseWidth + extraWidth, room)));
	}
	function applyColumns() {
		var current = that.grid.getColumns(), ids = current.filter(function(c){ return c.id == 'id'; });
		var extra = extraColumns.filter(function(e){ return !baseColumns.some(function(b){ return b.field == e.field; }); });
		var less = [];
		if (DMI.isNarrow()) {
			less = LESS[domname] || [];
			extra = extra.slice(0, 2);
			if (extra.length) less = less.concat('nation');
		}
		var next = ids.concat(baseColumns.filter(function(c){ return c.id != 'id' && less.indexOf(c.id) == -1; }), extra), key = function(c){ return c.id; };
		var size = DMI.isNarrow() ? $(window).width() : 'wide';
		if (size == fittedTo && current.map(key).join() == next.map(key).join()) return;
		if (size == 'wide' && fittedTo != 'wide') next.forEach(function(c){ if (c.wideWidth) c.width = c.wideWidth; });
		fittedTo = size;

		if (DMI.isNarrow()) next = next.map(function(c) {
			var w = NARROW_WIDTHS[c.id];
			return w ? $.extend({}, c, { width:w, minWidth:c.id == 'name' ? 90 : w - 8 }) : $.extend({}, c);
		});

		extraWidth = extra.reduce(function(w, e){ return w + e.width; }, 0);
		fitTable();

		var sorted = that.grid.getSortColumns();
		that.grid.setColumns(next);
		that.grid.setSortColumns(sorted.filter(function(s){ return next.some(function(n){ return n.id == s.columnId; }); }));
		that.grid.resizeCanvas();
	}

	this.showIds = function(on) {
		var columns = that.grid.getColumns();
		if (on && columns[0].id != 'id') {
			columns.unshift({ id: "id", width: 40, name: "id", field: "id", sortable: true, cssClass: "numeric", formatter: idFormatter });
			that.grid.setColumns(columns);
		}
		else if (!on && columns[0].id == 'id') {
			columns.shift();
			that.grid.setColumns(columns);
		}
	}

	////////////////////////////////////////////////////////////////////////////
	// create grid
	////////////////////////////////////////////////////////////////////////////
	this.dataView = new Slick.Data.DataView({ inlineFilters: true });
	DMI.CardTheme.markRows(this.dataView, domname);
	this.grid = new Slick.Grid(this.domsel+' .grid-container', this.dataView, columns, this.options);


	////////////////////////////////////////////////////////////////////////////
	// PRIVATE
	////////////////////////////////////////////////////////////////////////////

	// closure scope
	var that = this;

	//taller rows on a phone, with room for a finger (heights are in mobile.css)
	function fitRows() {
		var height = DMI.isNarrow() ? 38 : 25;
		if (that.grid.getOptions().rowHeight == height) return;
		that.grid.setOptions({ rowHeight:height });
		that.grid.invalidate();
	}
	//the window changed (mobile.js)
	document.addEventListener('dmi-layout', function() {
		if (!isVisible) return;
		fitRows();
		applyColumns();
		that.grid.resizeCanvas();
	});

	var h_runsearchfilters = null;

	var lastScrollPos = null;
	var isVisible = false;


	//wire up model events to drive the grid (slickgrid magic)
	this.dataView.onRowCountChanged.subscribe(function (e, args) {
		that.grid.updateRowCount();
		that.grid.render();
	});
	this.dataView.onRowsChanged.subscribe(function (e, args) {
		that.grid.invalidateRows(args.rows);
		that.grid.render();
	});


	////////////////////////////////////////////////////////////////////////////
	// filter buttons
	////////////////////////////////////////////////////////////////////////////

	//sets visibility of clear-filter button (call in context of an input)
	function checkGlobalClearFilters() {
		if ($("input.clear-filters-btn:visible").length) {
			$("#global-clear-filters-btn").show();
		}
		else
			$("#global-clear-filters-btn").hide();
	}
	function checkClearFilters() {
		$panel = $(this).parents('.panel');
		if ($panel.find(" input[type=text]:[value^='']").length
			|| $panel.find(" textarea:[value^='']").length
			|| $panel.find(" input[type=checkbox]:checked").length
			|| $panel.find(" input[type=number]:[value!='9']").length
			|| ($panel.find(" option:not(.default):selected").length && !($panel.find(" select.nation").length))
			|| ($panel.find(":selected")[0] && $panel.find(":selected")[0].text != "any nation" && $panel.find(" select.nation").length)
		)
			$panel.find("input.clear-filters-btn").show();
		else
			$panel.find("input.clear-filters-btn").hide();

		checkGlobalClearFilters();
	}

	//call on each panel now
	$(that.domselp+" .clear-filters-btn").each( checkClearFilters );

	//wire up filter controls
	$(that.domselp+" input[type=text], "+that.domselp+" textarea").bind('change keyup input', 	function(e) {
		//skip if unchanged (to support other key commands)
		if ($(this).val() == $(this).prop("lastval"))
			return;

		$(this).prop("lastval", $(this).val());

		//normal stuff..
		that.doSearch();
		$(this).saveState();
		checkClearFilters.call(this);
	});
	$(that.domselp+" input[type=checkbox]").bind('change click', 	function(e) { that.doSearch(); $(this).saveState(); checkClearFilters.call(this); });
	//- and + around each path level, instead of the browser's own arrows
	$(that.domselp+" input.level-path").each(function() {
		var $input = $(this).wrap('<span class="level-row">');
		$.each([[-1, '\u2212', 'lower '], [1, '+', 'raise ']], function(_, b) {
			var $step = $('<button type="button" class="level-step">').text(b[1]).attr('aria-label', b[2]+$input.attr('name')+' level').click(function() {
				var now = parseInt($input.val(), 10), to = Math.max(0, Math.min((isNaN(now) ? 9 : now) + b[0], 9));
				if (to !== now) $input.val(to).trigger('change');
			});
			if (b[0] < 0) $step.insertBefore($input); else $step.insertAfter($input);
		});
	});
	$(that.domselp+" input[type=number]").bind('change click', 	function(e) { that.doSearch(); $(this).saveState(); checkClearFilters.call(this); });
	$(that.domselp+" select").bind('change', 			function(e) { that.doSearch(); $(this).saveState(); checkClearFilters.call(this); });
	$(that.domselp+" input.clear-filters-btn").click(function(e) {
		$panel = $(this).parents('.panel');
		//clear inputs and select default options
		$panel.find(" input[type=text]").val('').prop('lastval', '').saveState();
		$panel.find(" textarea").val('').saveState();
		$panel.find(" input.level-path").val('9').saveState();
		$panel.find(" input[type=checkbox]:checked:not(#loadEvents)").prop("checked", false).saveState();
		$panel.find(" option.default").attr('selected', true).parent().saveState();
		$panel.find('#nation').val('any nation').trigger('change');
		$(this).hide();

		checkGlobalClearFilters();
		that.doSearch();

		$panel.find(" input[type=text]").first().focusForTyping();
	});
	$(that.domselp+" input.zero-levels-btn").click(function(e) {
		$panel = $(this).parents('.panel');

		$(that.domselp+" input.level-path").val('0').saveState();

		checkClearFilters.call(this);
		checkGlobalClearFilters();
		that.doSearch();

		$panel.find(" input[type=text]").first().focusForTyping();
	});
	//grid navigation
	$(that.domselp+' input[type=text],'+that.domselp+' textarea').keydown(function(e){
		if (e.ctrlKey && e.which == 38) { //up
			if (rowShowing === null) return;

			staticOverlayDetails(rowShowing - 1);
			that.grid.scrollRowIntoView(rowShowing);
			e.preventDefault();
		}
		else if (e.ctrlKey && e.which == 40) { //down
			if (rowShowing === null) return;

			staticOverlayDetails(rowShowing + 1);
			that.grid.scrollRowIntoView(rowShowing);
			e.preventDefault();
		}
	});
	$(that.domselp+' input[type=text]').keydown(function(e){
		// if (e.which == 43 || e.which == 61) {
		if (e.which == 107) { //keypad +
			var n = parseInt($(this).val()) || 0;
			$(this).val(n+1);
			e.preventDefault();
		}
		// else if (e.which == 45) {
		else if (e.which == 109) { //keypad -
			var n = parseInt($(this).val()) || 0;
			$(this).val(n-1);
			e.preventDefault();
		}
	});

	////////////////////////////////////////////////////////////////////////////
	// overlays
	////////////////////////////////////////////////////////////////////////////

	var $canvas = $(that.grid.getCanvasNode());
	var $highlightedRow = $(undefined);
	var detailsShowing = null;
	var rowShowing = null;


	var c_handle = null;
	//mouseover event on grid changes static overlay
	this.grid.onMouseEnter.subscribe( function (e) {
		PaneManager.closePopups();//clear any fucked up overlays hanging a

		e.currentTarget.style.cursor = 'pointer';

		var rc = that.grid.getCellFromEvent(e);

		window.clearTimeout(c_handle);
		c_handle = window.setTimeout(function(){staticOverlayDetails(rc.row);}, 30);
	});

	this.grid.onActiveCellChanged.subscribe( function (e) {
		var activeCell = that.grid.getActiveCell();
		if (activeCell) staticOverlayDetails(activeCell.row);	//none when the selection was cleared
	});

	function hideStaticOverlayDetails(rown) {
		rowShowing = detailsShowing = null;
		$(that.domsel+' .fixed-overlay').hide();
	}
	function staticOverlayDetails(rown) {
		var o = that.grid.getData().getItem(rown);
		if (!o) return;

		//highlight grid row
		$highlightedRow.removeClass("active");
		$highlightedRow = $(that.grid.getCellNode(rown, 0)).closest(".slick-row").addClass("active");

		if (detailsShowing != o) {
			$(that.domsel+' .fixed-overlay').empty().append( o.renderOverlay(o) );
			DMI.CardTheme.paint(that.domsel+' .fixed-overlay');
		}
		rowShowing = rown;
		detailsShowing = o;
		$(that.domsel+' .fixed-overlay').show();
	}

	//click event on grid opens new overlay
	this.grid.onClick.subscribe( function (e) {
		var rc = that.grid.getCellFromEvent(e);
		var o = that.grid.getData().getItem(rc.row);

		if (PaneManager.getOpenPanes(domname+' '+o.id).focusAndHighlight().length)
			return;

		if (isUserUsingMobile() && !DMI.isNarrow())
		{
			// The viewport is less than 768 pixels wide
		} else {
			PaneManager.openPane( domname+' '+o.id );
		}
	});
	
	

	//open fixed overlay contents in a floating overlay
	this.detachShowingDetails = function() {
		if (isVisible && detailsShowing) {
			if (PaneManager.getOpenPanes(domname+' '+detailsShowing.id).focusAndHighlight().length)
				return;

			PaneManager.openPane( domname+' '+detailsShowing.id );
		}
	}

	//ref events on fixed overlay
	$(that.domsel+' div.fixed-overlay').attachRefMouseEvents().attachRefClickEvents()
	.dblclick(function() {
		that.detachShowingDetails();
	});

	this.grid.onKeyDown.subscribe(DMI.onKeyDown);

	////////////////////////////////////////////////////////////////////////////
	// grid sort
	////////////////////////////////////////////////////////////////////////////

	var currentSortCmp = null;
	this.grid.onSort.subscribe(function (e, args) {
		if (that.preSort)
			that.preSort(e, args);

		// declarations for closure
		var field = args.sortCol.field;
		var sortValue = args.sortCol.sortValue || function(row) { return row[field] || defaultVal; };
		var defaultVal = args.sortCol.sortCmp == 'text'?'':0;
		var sign = args.sortAsc ? 1 : -1;
		var prevSortCmp = currentSortCmp || that.defaultSortCmp;

		// store closure in global
		currentSortCmp = function (dataRow1, dataRow2) {

			var value1 = sortValue(dataRow1), value2 = sortValue(dataRow2);

			//if equal then sort in previous scope (recurring)
			if (value1 == value2 && prevSortCmp)
				return prevSortCmp(dataRow1, dataRow2);

			return (value1 == value2 ? 0 : (value1 > value2 ? 1 : -1)) * sign;
		};
		that.grid.resetActiveCell();
		that.dataView.sort(currentSortCmp);

		that.grid.invalidate();
		that.grid.render();

	});


	////////////////////////////////////////////////////////////////////////////
	// grid filters
	////////////////////////////////////////////////////////////////////////////

	this.props = DMI.PropSearch.attach(this, domname, data);

	this.getPropertyMatchArgs = function() {
		var search = that.props && that.props.search;
		return search && search.list.length ? search : null;
	}

	function filterAndUpdate() {
		var args = that.getSearchArgs(that.domsel);
		that.dataView.setFilterArgs(args);

		//the clicked row will hold something else
		that.grid.resetActiveCell();

		//do it
		that.dataView.refresh();

		//redraw every row: the grid's idea of which rows are on screen can lag behind
		//scrolling, which used to leave rows from the previous search in place
		that.grid.invalidate();

		//display first result
		var result0 = that.grid.getData().getItem(0);
		if (result0)
			staticOverlayDetails(0);
		else
			hideStaticOverlayDetails();

		//display count
		setGridInfo();
	}

	function setGridInfo() {
		if (!isVisible) return;
		var n = that.dataView.getLength();
		$('#count-results').html( n + (n==1 ? ' result' : ' results'));
	}


	$(window).resize(function() {
		if (extraWidth) fitTable();
		that.grid.resizeCanvas();
	});

	////////////////////////////////////////////////////////////////////////////
	// final public init
	////////////////////////////////////////////////////////////////////////////
	//required in subclass:
	//  this.getSearchArgs
	//  this.searchFilter

	//optional in subclass:
	//  this.preSort
	//  this.onDisplay

	this.init = function() {

		//populate grid
		this.dataView.beginUpdate();
		this.dataView.setItems(this.data);
		this.dataView.setFilter(this.searchFilter);
		this.dataView.setFilterArgs(this.getSearchArgs(this.domsel));
		this.dataView.endUpdate();
		setGridInfo();

		if (this.props) this.setExtraColumns(this.props.columns());

		//simulate click to order by first column
		$(this.initialSortTrigger || this.domsel+" div.slick-header-column:first").trigger('click');

		//display first item
		setTimeout( function(){staticOverlayDetails(0)}, 0);

		//show items
		if (DMI.Options['Show ids'])
			this.showIds(1);

		//set textinput lastval properties
		$(that.domselp+" input[type=text], "+that.domselp+" textarea").each(function() {
			$(this).prop("lastval", $(this).val());
		});
	}
});

//match property name to regexp (also matches child ids)
DMI.matchProperty = function(o, key, comparitor, match) {
	var val = o[key];
	if (!val) {
		key = DMI.propertyAliases[key];
		val = o[key];

		if (!val)
			return;
	}
	if (typeof(val) == 'string' || typeof(val) == 'number') {
		if (comparitor(val, match)) return true;
	}
	else if ($.isArray(val)) {
		if(key === 'randompaths' && val.length){
			var foundPath = false;
			val.forEach(function(v){
				if (comparitor(v.paths, match)){
					foundPath=true;
				};
			});
			if(foundPath) return true;
		}
		for (var o, i=0; o=val[i]; i++) {
			if (o && comparitor(o, match)) return true;
			if (o.id && comparitor(o.id, match)) return true;
			if (o.name && comparitor(o.name, match)) return true;
		}
	}
	else if (typeof(val) == 'object') {
		var o = val;
		if (o.id && comparitor(o.id, match)) return true;
		if (o.name && comparitor(o.name, match)) return true;
	}

	return false;
}

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));


