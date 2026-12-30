//IE workaround
if (!console) var console={ log:function(){} };

//interrupt navigation away from page
//$(window).bind('beforeunload', function(){ return ' '; });


//read options from querystring (ignore cookie)$('#showmodcmds:checked').prop('checked'
//DMI.Options['Show mod cmds'] = (location.search.indexOf('showids')!=-1 && location.search.indexOf('showmodcmds=1')!=-1);
DMI.Options['Ignore mods'] = (location.search.indexOf('showids=1')!=-1 && location.search.indexOf('ignoremods=1')!=-1);
DMI.Options['Load events'] = location.search.indexOf('loadEvents=0') == -1; //on unless turned off

//on page load
$(function() {
	console.log('D3MI VERSION: '+versionCode);

	//begin the loading process (loaddata.js)..
	DMI.continueLoading();
});

DMI.isFirefoxBrowser = function()
{
    return typeof InstallTrigger !== 'undefined';
};


//a missing sprite leaves a gap instead of a broken image. if only the attack sprite is missing, keep the first
document.addEventListener('load', function(e) {
	if (e.target.tagName == 'IMG') e.target.lastGoodSrc = e.target.src;
}, true);
document.addEventListener('error', function(e) {
	var img = e.target;
	if (img.tagName != 'IMG' || !/(images\/(sprites|items)|mods)\//.test(img.src)) return;
	if (img.lastGoodSrc && img.lastGoodSrc != img.src) img.src = img.lastGoodSrc;
	else img.style.display = 'none';
}, true);


//called from loaddata.js once all data is loaded
DMI.initGrids = function() {
	//data dump
	if (location.search.indexOf('dumpunitkeys') != -1) {
		var keys = null;
		var res = /dumpunitkeys=([^\&]*)/.exec(location.search);
		if (res)
			keys = res[1].split(/[,\t]/);

		$('#modtext').css({width:'100%', height:'100%', position:'absolute', top:0, left:0})
		.show().val( DMI.MUnit.dumpCSV(keys) ).focus().select();
		return;
	}

	//wire up toggle ids button
	function showOrHideIds() {
		if ($('#showids').saveState().is(':checked')) {
			//add style
			$( "<style>.hidden-block { display:block; } tr.hidden-row { display:table-row; } .hidden-inline {display:inline; }</style>" ).appendTo( "head" );

			if (DMI.isFirefoxBrowser()) {
				$(".grid-container").css({left:'430px'})
				$("div.static-overlay-container").css({width:'430px'})
			} else {
				$(".grid-container").css({left:'375px'})
				$("div.static-overlay-container").css({width:'375px'})
			}

			eachGrid(function(g){ g.showIds(1); });

			DMI.Options['Show ids'] = 1;
			PaneManager.option_drag_anywhere = 0;
		}
		else {
			$( "<style>.hidden-block, tr.hidden-row, .hidden-inline { display:none; }</style>" ).appendTo( "head" );

			if (DMI.isFirefoxBrowser()) {
				$(".grid-container").css({left:'350px'})
				$("div.static-overlay-container").css({width:'350px'})
			} else {
				$(".grid-container").css({left:'343px'})
				$("div.static-overlay-container").css({width:'343px'})
			}

			eachGrid(function(g){ g.showIds(0); });

			DMI.Options['Show ids'] = 0;
			PaneManager.option_drag_anywhere = 1;

			//clear advanced filters
			$("div.hidden-block div.panel input.clear-filters-btn").trigger('click');

			//go to valid page
			if ($("#wpn-page:visible, #armor-page:visible").length)
				$("#item-page-button").trigger('click');

		}
		showOrHideModdingInfo();
		showOrHideKeys();
		showOrHideModCmds();
		showOrHideDescriptions();
	}
	$('#showids').click( function(){setTimeout(showOrHideIds,0);} ); //asynchronous call as its a bit sluggish

	function showOrHideModdingInfo() {
		if ($('#showmoddinginfo').saveState().is(':checked') && DMI.Options['Show ids']) {
			//add style
			$( "<style>.modding-block { display:block; } tr.modding-row { display:table-row; } .modding-inline {display:inline; }</style>" ).appendTo( "head" );

			DMI.Options['Show modding info'] = 1;
		}
		else {
			$( "<style>.modding-block, tr.modding-row, .modding-inline { display:none; }</style>" ).appendTo( "head" );

			DMI.Options['Show modding info'] = 0;

			//clear advanced filters
			$("div.modding-block div.panel input.clear-filters-btn").trigger('click');
		}
	}
	$('#showmoddinginfo').click( function(){setTimeout(showOrHideModdingInfo,0);} ); //asynchronous call as its a bit sluggish


	function showOrHideKeys() {
		if ($('#showkeys').saveState().is(':checked') && DMI.Options['Show ids']) {
			//add style
			$( "<style>.internal-block { display:block; } tr.internal-row { display:table-row; } .internal-inline {display:inline; }</style>" ).appendTo( "head" );

			DMI.Options['Show internal keys'] = 1;
		}
		else {
			$( "<style>.internal-block, tr.internal-row, .internal-inline { display:none; }</style>" ).appendTo( "head" );

			DMI.Options['Show internal keys'] = 0;
		}
	}
	$('#showkeys').click( function(){setTimeout(showOrHideKeys,0);} );  //asynchronous call as its a bit sluggish


	function showOrHideModCmds() {
		if ($('#showmodcmds').saveState().is(':checked') && DMI.Options['Show ids']) {
			$('a.show-mod-commands').trigger('click');
			DMI.Options['Show mod cmds'] = 1;
		}
		else {
			$('a.hide-mod-commands').trigger('click');
			DMI.Options['Show mod cmds'] = 0;
		}
	}
	$('#showmodcmds').click( function(){setTimeout(showOrHideModCmds,0);} );  //asynchronous call as its a bit sluggish

	function showOrHideDescriptions() {
		if ($('#hidedescriptions').saveState().is(':checked')) {
			$( "<style>.overlay-descr { display:none !important; }</style>" ).appendTo( "head" );

			DMI.Options['Show descriptions'] = 0;
		}
		else {
			$( "<style>.overlay-descr { display:block !important; }</style>" ).appendTo( "head" );
			DMI.Options['Show descriptions'] = 1;
		}
	}
	$('#hidedescriptions').click( function(){setTimeout(showOrHideDescriptions,0);} );  //asynchronous call as its a bit sluggish


	//jquery plugin. no shit
	if (!$.fn.reverse) $.fn.reverse = [].reverse;

	//wire up global-clear-filters-btn
	$("#global-clear-filters-btn").click(function() {
		//we do it in reverse so the first input ends up focused
		$("input.clear-filters-btn:visible").reverse().trigger('click');
	});

	//wire up page selection buttons
	//grid creation is deferred

	DMI.initMobile();

	var grids = {};
	var pages = {
		item: DMI.MItem, spell: DMI.MSpell, unit: DMI.MUnit, site: DMI.MSite, merc: DMI.MMerc,
		event: DMI.MEvent, wpn: DMI.MWpn, armor: DMI.MArmor, nation: DMI.NationPage,
		pretender: DMI.PretenderPage
	};
	function eachGrid(fn) {
		for (var k in grids) fn(grids[k]);
	}
	$.each(pages, function(name, page) {
		$("#"+name+"-page-button").click(function(e){
			for (var k in grids) if (k != name) grids[k].hide();

			if (!grids[name])
				grids[name] = new page.CGrid();

			grids[name].show();
			$(".page-button").prop('disabled', false).removeClass('disabled');
			$("#"+name+"-page-button").prop('disabled', true).addClass('disabled');

			DMI.onPage(name);

			//focus search box
			$("div.filters-text."+name+"view input.search-box").focusForTyping();

			DMI.Utils.saveState();
		});
	});

	//the nation overview leads to the pretender page
	$(document).on('click', 'a.pretender-link', function() {
		$('#nation').val(String($(this).data('nation'))).trigger('change');
		$('#pretender-page-button').trigger('click');
	});
	//any nation card can open that nation's overview
	$(document).on('click', 'a.nation-overview-link', function() {
		$(this).closest('div.overlay.popup').find('.overlay-pin').trigger('click');
		PaneManager.closePopups();
		$('#nation').val(String($(this).data('nation'))).trigger('change');
		$('#nation').saveState();
		$('#nation-page-button').trigger('click');
	});

	DMI.onKeyDown = function(e){
		//console.log('keyCode: '+e.keyCode);

		//open first result on enter
		if (e.which == 13) {
			//on a phone that is the search key: put the keyboard away
			if (DMI.isNarrow()) { if (document.activeElement) document.activeElement.blur(); return; }
			eachGrid(function(g){ g.detachShowingDetails(); });
		}
		//remove last popup on escape
		//or clear filters if all closed
		else if (e.which == 27) {
			var highest = null, highestZIndex = -1;
			$('div.overlay.popup').each(function(){
				var zIndex = parseInt(this.style.zIndex);
				if (zIndex > highestZIndex) {
					highest = this;
					highestZIndex = zIndex;
				}
			});
			if (highest) {
				$(highest).find('.overlay-pin').trigger('click');
				$('input.search-box:visible').focusForTyping();
			}
			else {
				$('input#global-clear-filters-btn').trigger('click');
				$('input.search-box:visible').focusForTyping();
			}
		}
		//ctrl+left/right changes tab
		else if (e.ctrlKey && (e.which == 37 || e.which == 39)) {
			var $tabs = $('.page-button:visible');
			var next = $tabs.index($tabs.filter('.disabled')) + (e.which == 39 ? 1 : -1);
			$tabs.eq(next % $tabs.length).trigger('click');
		}
	}
	$('html').on('keydown', DMI.onKeyDown);

	//wire up unpin-all btn
	$("#global-unpin-all-btn").click(function(e) {
		//trigger click on every pin
		$('input.overlay-pin:visible').trigger('click');
		$('input.search-box:visible').focusForTyping();
	});
	//the bar for pinned cards, shown from two cards on
	$('#cards-tidy').click(PaneManager.tidy);
	$('#cards-close').click(function(){ $('#global-unpin-all-btn').trigger('click'); });
	PaneManager.onUpdate( function() {
		var n = $('div.overlay.popup').length;
		$('#cards-bar').prop('hidden', n < 2);
		$('#cards-close').text('Close all ('+n+')');
		PaneManager.placeBar();
	});
	//the list changes its width with the tab and the window
	document.addEventListener('dmi-layout', function(){ window.setTimeout(PaneManager.placeBar, 50); });
	//show or hide unpin all button on pane changes
	PaneManager.onUpdate( function() {
		if ($("input.overlay-pin:visible").length)
			$('#global-unpin-all-btn').show();
		else
			$('#global-unpin-all-btn').hide();
	});


	if (DMI.modctx.loadedmods.length)
		document.title = DMI.modctx.loadedmods.join(', ') + ' - ' + document.title;

	//display shared panels (hidden while loading)
	$("div.primary-panel").show();
	$("#advanced-options").show();

	//load state from cookie/url
	DMI.Utils.loadState();
	$('#nation').trigger('change');

	//process loaded state
	showOrHideIds();

	//save state to cookie on pane changes
	PaneManager.onUpdate(DMI.Utils.saveState);
}
