//namespace scope
(function( DMI, $, undefined ){

var Utils = DMI.Utils = DMI.Utils || {};
var Options = DMI.Options = DMI.Options || {};

Options['Show database keys'] = 0;
Options['Show ids'] = 0;
Options['Show popup refs'] = 1;
Options['Show internal keys'] = 1;
Options['Show descriptions'] = 1;

//loaded from query string
Options['Show mod cmds'] = null;
//loaded from query string
Options['Load events'] = null;

Options['Select mod columns'] = 4;


Utils.wikiLink = function(name, subname, cssclass) {
	if (subname)
		name += '_(' + subname + ')'

	name = (name || '').replace(/ /g, '_');

	var url = "https://illwiki.com/dom6/start?do=search&q="+encodeURIComponent(name.replace(/_/g, ' '));
	var linktext = '[wiki]';
	var cssclass = cssclass ? ' class="'+cssclass+'"' : '';
	var title = "search the Illwiki for this";

	return '<a href="'+url+'" title="'+title+'"'+cssclass+'>'+linktext+'</a>';
}
//strips non basic-alphanumeric chars (including spaces)
Utils.descrFilename = function(name) {
	return name.replace(/[^a-zA-Z1-9]/g,'')+'.txt';
}

//true if every word typed appears in the text, in any order. ignores accents and apostrophes
Utils.plainText = function(s) {
	return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2018\u2019"\u201c\u201d]/g, '');
}
Utils.matchesText = function(text, search) {
	text = Utils.plainText(text);
	var words = Utils.plainText(search).split(/\s+/);
	for (var i=0; i<words.length; i++) {
		if (text.indexOf(words[i]) == -1) return false;
	}
	return true;
}

//display error on page
Utils.error = function(msg) {
	$('#primary-details').prepend(
		$('<div class="errormsg">').html(msg)
	);
	return msg;
}
Utils.clearErrors = function() {
	$('#primary-details div.errormsg').remove();
}

//array utils
Utils.inArray = function(val, arr) {
	for (var i=0; i<arr.length; i++) {
		if (arr[i] == val) return true;
	}
	return false;
}
Utils.joinArray = function(val, arr) {
	for (var i=0; i<arr.length; i++) {
		if (arr[i] == val) return;
	}
	arr.push(val);
}

Utils.weedArray = function(weed, arr) {
	for (var i=arr.length-1; i>=0; i--) {
		if (arr[i] == weed) arr.splice(i,1);
	}
}

Utils.arrayDisect = function(arr, disectwith) {
	for (var weed, di=0; weed=disectwith[di]; di++) {
		for (var i=arr.length-1; i>=0; i--) {
			if (arr[i] == weed) arr.splice(i,1);
		}
	}
}
Utils.arrayIntersect = function(arr, intersectwith) {
	outerloop:
	for (var gem, di=0; gem=intersectwith[di]; di++) {
		for (var i=arr.length-1; i>=0; i--) {
			if (arr[i] == gem) continue outerloop;
		}
		arr.splice(i,1)
	}
}
Utils.arrayUnique = function(arr) {
	for (var i=arr.length-1; i>=1; i--) {
		var arri = arr[i];
		for (var j=i-1; j>=0; j--) {
			if (arr[j] == arri) {
				arr.splice(j,1)
				i--;
			}
		}
	}
}
Utils.objectKeys = function(obj) {
	var t = [];
	for (var k in obj)	t.push(k);
	return t;
}

//splits string to object keys
Utils.splitToLookup = function(str, delimiter) {
	var lookup = {};
	var arr = str.split(delimiter);
	for (var i=0; i<arr.length; i++) {
		if (arr[i]) lookup[arr[i]] = true;
	}
	return lookup;
}




Utils.paddedNum = function(v, len) {
	//mod ids can be longer than len: never cut them down to the id of something else
	var str = String(parseInt(v));
	while (str.length < len) str = '0'+str;
	return str;
}
//converts numerically listed keys to array [parent.basekey1, parent.basekey2, parent.basekey3]
//if maxnum is provided then it skips null values.. otherwise it quits on first null
Utils.keyListToTable = function(parent, basekey, maxnum) {
	var t = [], v;
	for (var i=1; (i<=maxnum) || !maxnum; i++) {
		if (v=parent[basekey+i]) {
			t.push( v );
			delete parent[basekey+i];
		}
		else if (!maxnum) break;
	}
	return t;
}

//merges values from one object onto another
Utils.merge = function(o, vals) {
	for (k in vals) o[k] = vals[k];
	return o;
}

// Utils.sum = function() {
// 	var nt=0;
// 	for (var i=0; i<arguments.length; i++)
// 		nt += parseFloat(arguments[i] || '0');
// 	return String(nt);
// }
Utils.sum = function(n1,n2,_) {
	if (_) throw('too many sum args');
	return String(parseFloat(n1 || '0') + parseFloat(n2 || '0'));
}
Utils.negative = function(v) {
	return String(- parseFloat(v || '0'));
}
Utils.mult = function(n1,n2,_) {
	if (_) throw('too many mult args');
	return String(parseFloat(n1 || '1') * parseFloat(n2 || '1'));
}
Utils.normalise = function(v) {
	if (parseFloat(v || '0') <= 0) return '0';
	return v;
}
Utils.roundup = function(v) {
	return String( Math.ceil(parseFloat(v || '0')));
}


Utils.is = function(v) { return v && v!='0'; }

//derives a class from a baseclass. declare constructor inline. supports prototype chaining. eg:
//  var Mybase = Class(function(myargs){
//      this.id = myarg;
//  })
//  var MyDerived = Class(MyBase, function(myargs){
//      this.superClass.apply(this, arguments); //apply superclass constructor
//  })
//  alert(   (new MyDerived('hello')).id   );
//heavy
Utils.Class = function(basecl, constr) {
	if (!constr) return basecl; //is baseclass. do nothing
	constr.prototype.constructor = constr;
	constr.prototype.prototype = basecl;
	constr.prototype.superClass = basecl;
	return constr;
}

//strips non basic-alphanumeric chars (including spaces)
Utils.descrFilename = function(name) {
	return name.replace(/[^a-zA-Z0-9\-]/g,'')+'.txt';
}

///////////////////////////////////////////////////////////////////////////
// render helpers
///////////////////////////////////////////////////////////////////////////

Utils.renderFlag = function(f){
	return '<span class="flag">'+f+'</span>';
}

//list of flags enclosed in parenthesis
Utils.renderFlags = function(arr, noparen){
	var _arr = (typeof(arr) == 'string')  ?  arguments  :  arr;

	for (var i=0, f, h; f= _arr[i]; i++) {
		h = (h ? h+', ' : noparen ? ' ' : ' (') + f[0].trim();
		if (f[1] != "none") {
			h += '<span class="internal-inline"> ['+f[1]+']</span>';
		}
	}
	return h ? h + (noparen ? '' : ')') : '';
}

//flags set from bits: {key: name}
Utils.flagNames = {};
Utils.addFlags = function(o, arr, ignorekeys){
	var _arr = (typeof(arr) == 'string')  ?  arguments  :  arr;

	for (var i=0, f, h; f= _arr[i]; i++) {
		o[f[1]] = 1;
		ignorekeys[f[1]] = 1;
		if (f[1] != 'none') Utils.flagNames[f[1]] = $.trim(f[0]);
	}
}


///////////////////////////////////////////////////////////////////////////
// display lists (eccentric stuff)
///////////////////////////////////////////////////////////////////////////

Utils.cutDisplayOrder = function(aliases, formats, arr) {
	var keyorder = [];
	for (var i=0; i<arr.length; i+=2) {
		var k = arr[i], dk = arr[i+1];
		if ((!dk) || typeof(k) != 'string' || typeof(dk) != 'string')
			throw 'Cockup: misformed displayorder near key: '+arr[i];

		keyorder.push(k);

		if (aliases[k])
			throw 'Cockup: duplicate displayorder key: '+arr[i];
		aliases[k] = dk;

		var fm = arr[i+2];
		if (fm && typeof(fm) != 'string') {
			formats[k] = fm;
			i++;
		}
	}
	return keyorder;
}

//display name of an entry in attribute_keys.csv, without its {mod command} suffix
Utils.attributeName = function(id) {
	var key = DMI.modctx.attribute_keys_lookup[id];
	var name = key ? $.trim(key.name.replace(/{(.*?)}|<|>/g, "")) : '';
	if (!name || name == 'Unknown Attribute')
		return 'Unknown Attribute (' + id + ')';
	return name;
}

Utils.renderDetailsRows = function(o, displayorder, aliases, formats, cssClass) {
	if (!cssClass) cssClass = '';
	var h='';
	for (var i=0; i<displayorder.length; i++) {
		var k = displayorder[i];
		var v = o[k];
		//if ((!v) || ignorekeys[k]) continue;
		if (!v) continue;

		if (formats[k] && typeof(formats[k])=='function')
			v = formats[k](v,o);
		else if ((k in formats) && formats[k][v])
			v = formats[k][v];

		var ak = aliases[k] || k;
		//if (DMI.Options['Show database keys'])
		ak+= '<span class="internal-inline"> ['+displayorder[i]+']</span>';

		if (v!='0') {
			var t = (o.titles && o.titles[k]) ?  (' title="'+o.titles[k]+'"') : '';
			h+=' <tr class="'+k+' '+cssClass+'" '+t+'> <th>'+ak+': </th> <td>'+v+'</td> </tr> ';
		}
	}
	return h;
}
Utils.renderDetailsRows2 = function(o, displayorder, aliases, formats, cssClass) {
	if (!cssClass) cssClass = '';
	var h='';
	for (var i=0; i<displayorder.length; i++) {
		var k = displayorder[i];
		var v = o[k];
		//if ((!v) || ignorekeys[k]) continue;
		if (!v) continue;

		if (formats[k] && typeof(formats[k])=='function')
			v = formats[k](v,o);
		else if ((k in formats) && formats[k][v])
			v = formats[k][v];

		var ak = aliases[k] || k;
		//if (DMI.Options['Show database keys'])
		//ak+= '<span class="internal-inline"> ['+displayorder[i]+']</span>';

		if (v!='0') {
			var t = (o.titles && o.titles[k]) ?  (' title="'+o.titles[k]+'"') : '';
			h+=' <tr class="'+k+' '+cssClass+'" '+t+'> <th>'+ak+': </th> <td>'+v+'</td> </tr> ';
			h+=' <tr> <th><span class="internal-inline"> ['+displayorder[i]+']</span></th> </tr> ';
		}
	}
	return h;
}


Utils.renderDetailsFlags = function(o, flagorder, aliases, formats, cssClass) {
	if (!cssClass) cssClass = '';
	var h='';
	var terms = [];
	for (var i=0;  i<flagorder.length; i++) {
		var k = flagorder[i];
		if (o[k] && o[k]!='0') {
			if (o[k]!='1') console.log('flag error: '+k+'='+o[k]);
			var ak = (aliases[k] || k).replace(/ /g,'-');
			//if (DMI.Options['Show database keys'])
			ak += '<span class="internal-inline"> ['+flagorder[i]+']</span>';

			terms.push('<span class="flag '+cssClass+'" title="'+flagorder[i]+'">'+ak+'</span>');
		}
	}
	if (terms.length)
		h+= ' <tr><td colspan="2"> (' + terms.join(', ') + ') </td><tr> ';

	return h;
}

//names for properties a page has no entry of its own for
//Utils.sharedLabels: units and items share most properties, so each can use the other's names
Utils.sharedLabels = [];
//mod commands no page has a name for: [name, value formatter]
function yes() { return 'yes'; }
Utils.extraLabels = {
	springshape:	['shape in spring', function(v){ return Utils.unitRef(v); }],
	summershape:	['shape in summer', function(v){ return Utils.unitRef(v); }],
	autumnshape:	['shape in autumn', function(v){ return Utils.unitRef(v); }],
	wintershape:	['shape in winter', function(v){ return Utils.unitRef(v); }],
	domshape:		['shape in own dominion', function(v){ return Utils.unitRef(v); }],
	notdomshape:	['shape outside own dominion', function(v){ return Utils.unitRef(v); }],
	springimmortal:	['immortal in spring', yes],
	notsacred:		['not sacred', yes],
	onlyatsite:		['only castable at', function(v){ return Utils.siteRef(v); }],
	onlymnr:		['only castable by', function(v){ return Utils.unitRef(v); }],
	notmnr:			['not castable by', function(v){ return Utils.unitRef(v); }],
	farsumcom:		['summons commander', function(v){ return Utils.unitRef(v); }],
	reqspellsinger:	['needs a spell singer', yes],
	reqplant:		['needs a plant caster', yes],
	nocastmindless:	['not castable by mindless', yes],
	portent:		['announcement'],
	wallunit:		['wall defender', function(v){ return Utils.unitRef(v); }],
	wallcom:		['wall commander', function(v){ return Utils.unitRef(v); }],
	uwwallcom:		['underwater wall commander', function(v){ return Utils.unitRef(v); }],
	wallmult:		['wall defenders'],
	nat:			['nation', function(v){ return Utils.nationRef(v); }],
	prot:			['protection']
};
//plumbing that means nothing to a reader
var hiddenStrangeKeys = { 'false':1, skip:1, xspr1:1, xspr2:1, humanoid:1, mountedhumanoid:1, itemdrawsize:1, strikesound:1, dt_normal:1 };

Utils.renderStrangeDetailsRows = function(o, ignorekeys, aliases, cssClass, useShared) {
	var named = [], strange = [], names = {}, formats = {};
	//populate lineorder (ensures no property is missed)
	for (var k in o) {
		if (ignorekeys[k] || aliases[k] || hiddenStrangeKeys[k]) continue;

		if (Utils.extraLabels[k]) {
			names[k] = Utils.extraLabels[k][0];
			if (Utils.extraLabels[k][1]) formats[k] = Utils.extraLabels[k][1];
		}
		for (var i=0; useShared && !names[k] && i<Utils.sharedLabels.length; i++) {
			var shared = Utils.sharedLabels[i];
			if (shared.aliases[k] && shared.aliases[k].charAt(0) != '#') {
				names[k] = shared.aliases[k];
				if (shared.formats[k]) formats[k] = shared.formats[k];
			}
		}
		(names[k] ? named : strange).push(k);
	}
	return Utils.renderDetailsRows(o, named, names, formats, cssClass.replace('strange', ''))
		+ Utils.renderDetailsRows(o, strange, aliases, {}, cssClass);
}

Utils.renderModded = function(o) {
	var h = '';
	var show = DMI.Options['Show mod cmds'];
	var modlines = o.modded.replace('ERROR:', '<span style="color:red;font-weight:bold;">ERROR:</span>');
	var counttxt = '';//'<span class="tiny">('+(modlines.split('<br />').length -1)+' lines)</span>';

	var codereveal 	= "$(this).hide().siblings('a.hide-mod-commands').css('display','block').parent('div,td').find('p.mod-cmds').show()";
	var codehide 	= "$(this).hide().siblings('a.show-mod-commands').css('display','block').parent('div,td').find('p.mod-cmds').hide()";


	h+='		<a class="show-mod-commands"title="show mod commands"			';
	h+='			style="display:'+(!show ? 'block' : 'none')+';"			';
	h+='			onclick="'+codereveal+'">';
	h+='				Modded<span class="internal-inline"> [modded]</span> ▷';//►';
	h+=		counttxt+'</a>';

	h+='		<a class="hide-mod-commands" title="show mod commands"			';
	h+='			style="display:'+(show ? 'block' : 'none')+';"			';
	h+='			onclick="'+codehide+'">';
	h+='				Modded<span class="internal-inline"> [modded]</span> ▼';//▽';
	h+=		'</a>';

	h+='		<p class="mod-cmds" style="margin:0px; padding:0px; display:'+(show ? 'block' : 'none')+';">';
	h+=			modlines
	h+='		</p>';

	return h;
}

////////////////////////////////////////////////////////////
// Some parsing functions
////////////////////////////////////////////////////////////

	Utils.getScale = function(o) {
		if (!isNaN(parseInt(o))) {
			switch(parseInt(o)) {
				case 0:
					return 'Turmoil';
				case 1:
					return 'Sloth';
				case 2:
					return 'Cold';
				case 3:
					return 'Death';
				case 4:
					return 'Misfortune';
				case 5:
					return 'Drain';
			}
		}
		return o;
	}

	//a scale by number or by the name of its bad side -> [bad side, good side]
	var SCALE_NAMES = ['turmoil', 'sloth', 'cold', 'death', 'misfortune', 'drain'];
	Utils.scaleSides = function(o) {
		var n = SCALE_NAMES.indexOf($.trim(String(o)).toLowerCase());
		if (n == -1) n = parseInt(o);
		return [Utils.getScale(n), Utils.getScaleInverted(n)];
	}
	//"Luck +1", from the side a positive value is for and its opposite
	Utils.scaleLimit = function(positive, negative) {
		return function(v) {
			v = parseInt(v);
			return DMI.Format.Scales(v < 0 ? negative : positive)+' +'+Math.abs(v);
		};
	}

	Utils.getScaleInverted = function(o) {
		if (!isNaN(parseInt(o))) {
			switch(parseInt(o)) {
				case 0:
					return 'Order';
				case 1:
					return 'Productivity';
				case 2:
					return 'Heat';
				case 3:
					return 'Growth';
				case 4:
					return 'Luck';
				case 5:
					return 'Magic';
			}
		}
		return o;
	}


////////////////////////////////////////////////////////////
// ref: link referencing a local data object
////////////////////////////////////////////////////////////

Utils.ref = PaneManager.refLink;

//make ref from object of type?
function objectRef(type, id, text, suffix) {
	var lookup = DMI.modctx[type+'lookup'] || {};

	if (typeof(id) == 'string') id = id.toLowerCase();
	var o = lookup[id]; if (!o) return id;

	if (typeof(text) != 'string') text = o.fullname || o.name || type+' '+o.id; //mods have events without a title
	if (suffix) text += suffix;

	var suffix = parseInt(o.id) ? '<span class="modding-inline refid">#'+o.id+'&nbsp;</span>' : '';
	return suffix + Utils.ref(type+' '+o.id, text);//+'<span class="modding-inline refid">&nbsp;'+o.id+'</span>';
}
Utils.parseObjectRefs = function(html) {
	return html.replace(/\[(\w+) ([^,\]]+),?\s*([^,\]]*),?([^,\]]*)\]/g, function(_,$1,$2,$3,$4){ return objectRef($1,$2,null,$4); });
}

//type specific functions
Utils.itemRef  = function(id, text) { return objectRef('item',  id, text); }
Utils.unitRef  = function(id, text) {
	var ref;
	if (parseInt(id) < 0) {
		ref = DMI.modctx.monster_tags_lookup[parseInt(id)];
		if (ref) {
			ref = ref.name;
		} else {
			ref = '';
			for (var oi=0, o;  o= DMI.modctx.unitdata[oi];  oi++) {
				if (o.montag) {
					if (-parseInt(id) == parseInt(o.montag)) {
						if (o.id == parseInt(o.id)) {
							ref = ref + objectRef('unit', o.id, text) + ', <br />';
						}
					}
				}
			}
		}
	} else {
		ref = objectRef('unit', id, text);
	}
	return ref;
}
Utils.spellRef = function(id, text) { return objectRef('spell', id, text); }
Utils.wpnRef   = function(id, text) { return objectRef('wpn',   id, text); }
Utils.armorRef = function(id, text) { return objectRef('armor', id, text); }
Utils.nationRef = function(id, text) { return objectRef('nation', id, text); }
Utils.siteRef = function(id, text) { return objectRef('site', id, text); }
Utils.eventRef = function(id, text) { return objectRef('event', id, text); }
Utils.afflictionRef = function(name) { return Utils.ref('affliction '+name, name); }
Utils.planesRef = function(name) { 
	return DMI.modctx.other_planes_lookup[parseInt(name)].name
}

Utils.unitOfTypeRef = function(id, utype) {
	var o = DMI.modctx.unitlookup[id];
	if (!o) return v;
	var suffix = '<span class="modding-inline refid">#'+o.id+'&nbsp;</span>';
	return suffix + Utils.ref(utype+' '+o.id, o.linkname);
}
Utils.rndMagicRef = function(id, text) {
	var o = DMI.modctx.unitlookup[id];
	if (!o) return v;
	return Utils.ref('rndmagic '+o.id, text);
}

//resolves ref and renders popup content
PaneManager.renderPane = function(ref, isPopup) {
	var args = ref.split(/ (.+)/);
	var o = null;
	switch(args[0]) {
		case 'item':  	o = DMI.modctx.itemlookup[args[1]]; break;
		case 'spell': 	o = DMI.modctx.spelllookup[args[1]]; break;
		case 'wpn': 	o = DMI.modctx.wpnlookup[args[1]]; break;
		case 'armor': 	o = DMI.modctx.armorlookup[args[1]]; break;
		case 'nation': 	o = DMI.modctx.nationlookup[args[1]]; break;
		case 'site': 	o = DMI.modctx.sitelookup[args[1]]; break;
		case 'merc': 	o = DMI.modctx.merclookup[args[1]]; break;
		case 'event': 	o = DMI.modctx.eventlookup[args[1]]; break;
		case 'chain': 	return DMI.EventChain.render(args[1]);
		case 'rewards': 	return DMI.EventRewards.render();
		case 'affliction': o = DMI.MAffliction.lookup[args[1]]; break;

		case 'rndmagic':
			o = DMI.modctx.unitlookup[args[1]];
			if (!o) { console.log(ref + ' not found'); return; }
			return DMI.MUnit.renderRandomMagic(o);

		//unit types
		// case 'unit':
		// case 'cmdr':
		// case 'commander':
		// case 'pretender':
		// case 'special':
		// case 'combat':
		// case 'assassin':
		// case 'infiltrator':

		//assume type unit
		default:
			//match "[unit type] [id]"
			var args2 = /^(.+?) (\d+)$/.exec(ref);
			if (args2) {
				if (o = DMI.modctx.getUnitOfType(DMI.modctx.unitlookup[args2[2]], args2[1]))
					break;
				args[1] = args2[2]; //fallback to default lookup on id
			}
			//get correct duplicate
			o = DMI.modctx.getExactUnit(args[1]);
			break;
	}
	if (!o) {
		console.log(ref + ' not found');
		return;
	}
	return o.renderOverlay(o, isPopup);
}


////////////////////////////////////////////////////////////
// functions to save app state in a query string
////////////////////////////////////////////////////////////

var _pqs = new ParsedQueryString();

var _sessionId = String(_pqs.params('session')) || 'default';// || (_pqs.params('mod') || []).join('_');

Utils.loadState = function() {
	var qs = location.search;

	if (!_pqs.param('page')) //not permalink.. load from cookie
		 qs = $.cookie('state_for_session_'+_sessionId);

	//console.log('loadState..'+qs);
	deSerializeState( qs || '' );
}
Utils.saveState = function() {
	var qs = serializeState();
	$.cookie('state_for_session_'+_sessionId, qs);

	var stateurl = location.href.split('?')[0] + qs;
	$('#permalink').attr('href', stateurl);
	$('#select-mods-link').attr('href', stateurl+'&selectmods=1');

	qs = serializeState(true);

	//link to page state without mods
	var ignoremodurl = location.href.split('?')[0] + qs;
	$('#ignoremodurl').attr('href', ignoremodurl);
}

function serializeState(ignoreMods) {
	var args = [], s;

	if (!ignoreMods) {
		// for (var i=0, m; m=_pqs.params('mod')[i]; i++)
		// 	args.push( 'mod='+m );
		for (var i=0, m; m=DMI.loaded_mod_files[i]; i++)
			args.push( 'mod='+m );

		//a bundled mod is named by embmod, which is what loads it when the link is opened
		var bundled = window.__EMB_SELECT_MOD;
		for (var i=0, m; m=DMI.loaded_local_mod_files[i]; i++) {
			if (m != bundled+'.dm') args.push( 'localmod='+m );
		}
		if (bundled) args.push( 'embmod='+encodeURIComponent(bundled) );
	}
	if (!DMI.Options['Load events']) args.push('loadEvents=0');

	if (s= $('div.page').filter(':visible').attr('id'))
		args.push( 'page='+ (s.replace('-page','')) );

	if (s= PaneManager.serializePanes())
		args.push( 'panes='+s );

	for (var k in g_controlState)
		if (k != 'loadEvents') args.push( k+'='+g_controlState[k] );

	return '?'+args.join('&');
}

//reload with some options changed ({name: value}, null removes) keeping page, search and filters
Utils.reloadWith = function(changes) {
	var args = serializeState().substr(1).split('&');
	args = args.filter(function(a){ return a && !(a.split('=')[0] in changes); });
	for (var k in changes) {
		if (changes[k] !== null) args.push(k+'='+encodeURIComponent(changes[k]));
	}
	if (window.__EMB_Q) { //standalone page carries its options in the hash
		window.location.hash = '#?'+args.join('&');
		window.location.reload();
	}
	else window.location.href = window.location.pathname+'?'+args.join('&');
}

var g_controlState = {};
function deSerializeState(qs) {
	var pqs = new ParsedQueryString(qs);

	//set input values
	g_controlState = {};
	for (var k in pqs._parameters) {
		if (k!='mod' && k!='page' && k!='panes') {

			var v = pqs._parameters[k];
			//set input value
			try {
				//get element
				var $el = $('#'+k);
				var tag = $el.prop('tagName');

				//exists?
				if ($el.length) {
					//set element value
					if (tag == 'INPUT' && $el.attr('type') == 'checkbox')
						$el.prop('checked', v);
					else if (tag == 'SELECT' && /^id/.test(v)) {
						$el.val(String(v).substr(2));
						if (!$el.val()) { //not in this mod
							$el.val('any nation');
							continue;
						}
					}
					else if (tag == 'SELECT')
						$el.prop('selectedIndex', v );
					else
						$el.val(v);

					g_controlState[k] = encodeURIComponent(v);
				}
			}
			catch(e) {console.log(e);}
		}
	}

	//open page
	var page = pqs.param('page') || 'item';
	var $btn = $('#'+page+'-page-button');
	if ($btn.length != 1)
		$btn = $('#item-page-button');
	$btn.trigger('click');

	//open panes
	var panes = pqs.param('panes');
	if (panes) PaneManager.deSerializePanes(panes);
}

//saves start of input element
$.fn.saveState = function() {
	this.each(function() {
		var $el = $(this);
		var tag = $el.prop('tagName');
		var type = $el.attr('type');

		if ($el.attr('id') && (tag == 'INPUT' || tag =='SELECT' || tag == 'TEXTAREA')) {
			//read state
			var key = $el.attr('id'), val = $el.val();

			//read checkbox value
			if (tag == 'INPUT' && type == 'checkbox')
				val = $el.prop('checked') ? 1 : null;

			//ignore default option
			if (tag =='SELECT' && $el.find('option.default').val() == val)
				val = null;

			//the list of nations depends on the mod, so a position in it means nothing elsewhere
			else if (key == 'nation')
				val = (!val || val == 'any nation') ? null : 'id'+val;

			else if (tag =='SELECT')
				val = $el.prop('selectedIndex');

			//ignore blank text
			if (tag =='INPUT' && type == 'text' && val == '')
				val = null;
			//ignore blank text
			if (tag =='TEXTAREA' && val == '')
				val = null;

			//update local state
			if (val == null)
				delete g_controlState[key];
			else
				g_controlState[key] = encodeURIComponent(val);
		}
	});

	//trigger full save
	Utils.saveState();

	return this;
}

////////////////////////////////////////////////////////////
// load dynamic content
//   arguments; url, jQuery selector
//   loaded html will replace contents
//   content is cached (not suitable for dynamic content)
//   asyncronous (even for cached content) so works for a container that does not quite extst yet.
////////////////////////////////////////////////////////////

var g_contentCache = {};
Utils.loadContent = function(url, domsel) {
	//enclosed declarations
	var url = url;
	var domsel = domsel;
	var h_interval = null;

	//called on success
	function onLoadContent(txt) {
		g_contentCache[url] = txt;
		$(domsel).html(txt).hide().slideDown();
	}

	//check cache
	if (g_contentCache[url])
		setTimeout(function(){ onLoadContent(g_contentCache[url]) }, 10); //target may not exist yet
	else
		$.get(url, onLoadContent, 'text');
}
Utils.loadContentWithHtml = function(url, html, domsel, domsel2) {
	//enclosed declarations
	var url = url;
	var domsel = domsel;
	var h_interval = null;

	//called on success
	function onLoadContent(txt) {
		g_contentCache[url] = txt;
		$(domsel).html(txt).hide().slideDown();
		$(domsel2).html(html).hide().slideDown();
	}

	//check cache
	if (g_contentCache[url])
		setTimeout(function(){ onLoadContent(g_contentCache[url]) }, 10); //target may not exist yet
	else
		$.get(url, onLoadContent, 'text');
}
//mirrors loadContent visually but for known html (rather than a url to load)
//also asyncronous
Utils.insertContent = function(html, domsel) {
	setTimeout(function(){ $(domsel).html(html).hide().slideDown() }, 10);	//target may not exist yet
}

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));

