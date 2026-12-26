//namespace scope
(function( DMI, $, undefined ){

var MEvent = DMI.MEvent = DMI.MEvent || {};

var Format = DMI.Format;
var Utils = DMI.Utils;

var modctx = DMI.modctx;
var modconstants = DMI.modconstants;


//////////////////////////////////////////////////////////////////////////
// PREPARE DATA
//////////////////////////////////////////////////////////////////////////

MEvent.initEvent = function(o) {
	o.description = "";
};

//spread the requirements and effects columns over properties of their own
MEvent.readColumns = function(o) {
		if (o.requirements) {
			var reqs = o.requirements.split('|');
			for (var reqnum=0, req; req = reqs[reqnum];  reqnum++) {
				var nameval = req.split(' ');
				if (nameval[0].indexOf('0x') == -1) {
					if (o['req_'+nameval[0]]) {
						if (o['req_'+nameval[0]].push) {
							o['req_'+nameval[0]].push(nameval[1]);
						} else {
							var oldval = o['req_'+nameval[0]];
							o['req_'+nameval[0]] = [];
							o['req_'+nameval[0]].push(oldval);
							o['req_'+nameval[0]].push(nameval[1]);
						}
					} else {
						o['req_'+nameval[0]] = nameval[1];
					}
				}
			}
		}
		if (o.effects) {
			var effs = o.effects.split('|');
			for (var effnum=0, eff; eff = effs[effnum]; effnum++) {
				var nameval = eff.split(' ');
				if (nameval[0] != 'id') {
					if (nameval[0].indexOf('0x') == -1) {
						if (o[nameval[0]]) {
							if (o[nameval[0]].push) {
								o[nameval[0]].push(nameval[1]);
							} else {
								var oldval = o[nameval[0]];
								o[nameval[0]] = [];
								o[nameval[0]].push(oldval);
								o[nameval[0]].push(nameval[1]);
							}
						} else {
							o[nameval[0]] = nameval[1];
						}
					}
				} else {
					o.eff_id = nameval[1];
				}
			}
		}
}
MEvent.prepareData_PreMod = function() {
	for (var oi=0, o;  o= modctx.eventdata[oi];  oi++) MEvent.readColumns(o);
}

//////////////////////////////////////////////////////////////////////////
// LINKS: which events mention a unit, a site or an event code.
// one pass over the events, looked up from then on (comparing everything with every event took seconds)
//////////////////////////////////////////////////////////////////////////
var index = null;
function list(v) { return !v ? [] : v.push ? v : [v]; }
//the event codes in a value, without 0
function codes(v) { return list(v).map(function(n){ return parseInt(n); }).filter(function(n){ return n; }); }

function buildIndex() {
	index = { monster:new Map(), site:new Map(), newsite:new Map(), code:new Map(), req_code:new Map() };
	function add(kind, key, o) {
		var found = index[kind].get(key);
		if (!found) index[kind].set(key, found = []);
		if (found[found.length-1] != o) found.push(o);
	}
	$.each(modctx.eventdata, function(_, o) {
		$.each(list(o.req_monster), function(_, id){ add('monster', String(id), o); });

		//the description names the site in brackets, or else it goes by number
		var name = (/\[(.*?)\]/.exec(o.description || '') || [])[1];
		$.each({ site:[o.req_site, o.req_foundsite, o.req_hiddensite, o.req_nearbysite], newsite:[o.newsite] }, function(kind, values) {
			values = values.filter(function(v){ return v; });
			if (name !== undefined) { if (values.length) add(kind, '['+name, o); }
			else $.each(values, function(_, v){ add(kind, String(v), o); });
		});

		$.each(codes(o.code), function(_, n){ add('code', n, o); });
		$.each(codes(o.req_code), function(_, n){ add('req_code', n, o); });
	});
}
function eventsWith(kind, wanted) {
	if (!index) buildIndex();
	var found = [];
	$.each(wanted, function(_, n){ $.each(index[kind].get(n) || [], function(_, o){ found.push(parseInt(o.id)); }); });
	return found;
}
//ids of the events about a unit ('monster') or a site ('site', 'newsite'), in order. null if none
MEvent.mentions = function(kind, id, name) {
	var found = eventsWith(kind, name === undefined ? [String(id)] : [String(id), '['+name]);
	return found.length ? found : null;
}

MEvent.prepareData_PostMod = function() {
	for (var oi=0, o;  o= modctx.eventdata[oi];  oi++) {

		o.renderOverlay = MEvent.renderOverlay;
		o.matchProperty = MEvent.matchProperty;

		//convert to numbers (for column ordering)
		//doesn't seem to cause any further problems..
		o.id = parseInt(o.id);
		o.searchable = o.description.toLowerCase();

		//0 is "no code"
		var needs = codes(o.req_code), sets = codes(o.code), clears = codes(o.resetcode).slice(0, 1);
		if (o.req_code) o.linkedReqCodes = eventsWith('code', needs);
		if (o.code && o.code != 0) o.linkedCodes = eventsWith('req_code', sets);
		if (o.resetcode && o.resetcode != 0) o.linkedResetCodes = eventsWith('req_code', clears);
	}
	$.each(modctx.eventdata, function(_, o){ o.chain = DMI.EventChain.size(o) || ''; });
}

//////////////////////////////////////////////////////////////////////////
// DEFINE GRID
//////////////////////////////////////////////////////////////////////////
function formatRarity(_,__,v){ return formats.rarity[v] || v; }

MEvent.CGrid = Utils.Class( DMI.CGrid, function() {
	//grid columns
	var columns = [
	    { id: "description",     width: 230, name: "Description", field: "description", sortable: true },
		{ id: "rarity",     width: 58, name: "Rarity", field: "rarity", sortable: true, formatter: formatRarity },
		{ id: "chain",     width: 24, name: "Chain", field: "chain", sortable: true, cssClass: "numeric", toolTip: "how many events are connected to this one" },
	];

	this.superClass.call(this, 'event', modctx.eventdata, columns); //superconstructor

	$(this.domsel+' .grid-container').css('width', 600);//set table width

	//in closure scope
	var that = this;

	//reads search boxes
	this.getSearchArgs = function() {
		var args = {properties: this.getPropertyMatchArgs(),
			str: $(that.domselp+" input.search-box").val().toLowerCase().trim(),
		};

		return args;
	}
	//apply search
	this.searchFilter =  function(o, args) {
		//type in id to ignore filters
		if (args.str && args.str == String(o.id)) return true;

		//search string
		if (args.str && !DMI.Utils.matchesText(o.searchable, args.str))
			return false;

		//properties
		if (args.properties && !DMI.PropSearch.matches(o, args.properties))
			return false;
		return true;
	}

	//call filters and update  display
	//asyncronous to make sure all filter inputs are correctly initialised
	setTimeout(function() {
		that.init();
	},0);
});
MEvent.matchProperty = function(o, key, comp, val) {
	if (DMI.matchProperty(o, key, comp, val))
		return true;
}
MEvent.formatEventGems = function(v,o,str) {
	if (v.indexOf('Elemental') != -1) {
		v = 'FAWE';
	} else if (v.indexOf('Sorcery') != -1) {
		v = 'SDNB';
	} else if (v.indexOf('All') != -1) {
		return 'All' + str;
	} else if (v.indexOf('Random') != -1) {
		return 'Random' + str;
	} else if (!isNaN(parseInt(v))) {
		return Format.Gems(modconstants[16][v]) + str;
	}
	return Format.Gems(v) + str;
}
MEvent.formatMagicEquip = function(v, o) {
	var ret = 'Unknown';
	switch(parseInt(v)) {
	case 0: ret = 'const lvl 0'; break;
	case 1: ret = 'const lvl 0-2'; break;
	case 2: ret = 'const lvl 0-4'; break;
	case 3: ret = 'const lvl 0-6'; break;
	case 4: ret = 'const lvl 4-6'; break;
	case 9:
		var itemname = o.description.match(/\[(.*?)\]/);
		if (itemname && itemname[0].length > 0) {
			ret = Utils.itemRef(itemname[1]);
		}
		break;
	}
	if (ret == 'Unknown') { // if looking up by const level fails, just look up by ID
		var temp = Utils.itemRef(parseInt(v))
		if (temp)
			ret = temp;
	}
	return ret;
}
MEvent.formatNewSite = function(v,o) {
	if (v.push) return v.map(function(one){ return MEvent.formatNewSite(one, o); }).join(', <br />');
	var ret = 'Unknown';
	switch(parseInt(v)) {
	case -1:
		var sitename = o.description.match(/\[(.*?)\]/);
		ret = Utils.siteRef(sitename[1]);
		break;
	default:
		return Utils.siteRef( refId(v, "site") );
	}
	return ret;
}
MEvent.formatReqSite = function(v,o) {
	var ret = 'Unknown';
	var sitename = o.description.match(/\[(.*?)\]/);

	if (sitename) {
		switch(parseInt(v)) {
			case 0:
				ret = Utils.siteRef(sitename[1]) + ' (Not present)';
				break;
			case 1:
				ret =  Utils.siteRef(sitename[1]) + ' (Present)';
				break;
			default:
				return Utils.siteRef(sitename[1]);
		}
	}
	return ret;
}
MEvent.formatMagicPath = function(v,o) {
	var ret = 'Unknown';
	switch(parseInt(v)) {
	case 0: ret = 'Fire'; break;
	case 1: ret = 'Air'; break;
	case 2: ret = 'Water'; break;
	case 3: ret = 'Earth'; break;
	case 4: ret = 'Astral'; break;
	case 5: ret = 'Death'; break;
	case 6: ret = 'Nature'; break;
	case 7: ret = 'Glamour'; break;
	case 8: ret = 'Blood'; break;
	case 9: ret = 'Holy'; break;
	}
	return ret;
}
MEvent.formatTargOrder = function(v,o) {
	var ret = v;
	switch(parseInt(v)) {
	case 0: ret = 'Defend'; break;
	case 2: ret = 'Sneak'; break;
	case 3: ret = 'Patrol'; break;
	case 4: ret = 'Research'; break;
	case 6: ret = 'Preach'; break;
	case 7: ret = 'Site search'; break;
	case 8: ret = 'Blood hunt'; break;
	case 14: ret = 'Call God'; break;
	case 18: ret = 'Build lab'; break;
	case 19: ret = 'Build temple'; break;
	case 20: ret = 'Build fort'; break;
	case 44: ret = 'Demolish fort'; break;
	case 45: ret = 'Demolish lab'; break;
	case 50: ret = 'Enter site'; break;
	case 52: ret = 'Void Summon'; break;
	}
	return ret;
}
MEvent.formatGainaff = function(v,o) {
	var masks_dict = modctx.afflictions_lookup;
	return bitfields.bitfieldValues(String(v), masks_dict).join(' + ') || 'not known';
}
	//an enchantment by number: {name, spells: the ones that cast it}
	var casters = null;
	MEvent.enchantment = function(n) {
		if (!casters) {
			casters = {};
			$.each(modctx.spelldata, function(_, s) {
				var kind = parseInt(s.effect_number);
				if (!(kind >= 81 && kind <= 86)) return;
				var number = parseInt(DMI.MSpell.getEffect(s).raw_argument);
				if (number > 0) (casters[number] = casters[number] || []).push(s);
			});
		}
		var known = modctx.enchantments_lookup[parseInt(n)], spells = casters[parseInt(n)] || [];
		//one a mod added goes by the name of its spell
		return { name:known && !/unknown/i.test(known.name) ? known.name : spells.length ? spells[0].name : 'enchantment #'+n, spells:spells };
	}
	MEvent.formatReqSpell = function(v,o) {
		return $.map([].concat(v), function(n) {
			var e = MEvent.enchantment(n);
			return e.spells.length ? Utils.spellRef(e.spells[0].id, e.name) : e.name;
		}).join(', ');
	}
	MEvent.formatYesNo = function(v,o) {
		switch(parseInt(v)) {
			case 0: return 'no';
			case 1: return 'yes';
		}
		return 'error';
	}
	MEvent.formatAlwaysNever = function(v,o) {
		switch(parseInt(v)) {
			case 0: return 'never';
			case 1: return 'always';
		}
		return 'error';
	}

MEvent.gainaffArr = function(v,o) {
	if (v.push) {
		//create array of refs
		var tokens = [];
		for (var i=0, uid; uid= v[i];  i++)
			tokens.push( MEvent.formatGainaff( uid, o ) );

		//comma separated & one per line
		return tokens.join(', <br />');
	} else {
		return MEvent.formatGainaff( v, o );
	}
}
function afflictionName(v) {
	var known = modctx.afflictions_lookup[v];
	return DMI.MAffliction.lookupByNumber(v) || (known && known.name || known && known.bit_name) || 'affliction '+v;
}
//mods may name a monster or site instead of giving its number
function refId(v, type) {
	if (/^\s*-?\d+\s*$/.test(v)) return parseInt(v);
	var o = modctx[type+'lookup'][$.trim(String(v).toLowerCase())];
	return o ? o.id : v;
}
MEvent.monsterArr = function(v,o,str) {
	if (v.push) {
		//create array of refs
		var tokens = [];
		for (var i=0, uid; uid= v[i];  i++)
			tokens.push( Utils.unitRef( refId(uid, "unit") ) + (str ? str : ''));

		//comma separated & one per line
		return tokens.join(', <br />');
	} else {
		return Utils.unitRef( refId(v, "unit") ) + (str ? str : '');
	}
}
MEvent.nationArr = function(v,o) {
	if (v.push) {
		//create array of refs
		var tokens = [];
		for (var i=0, uid; uid= v[i];  i++)
			tokens.push( Utils.nationRef( parseInt(uid) ) );

		//comma separated & one per line
		return tokens.join(', <br />');
	} else {
		return Utils.nationRef(parseInt(v));
	}
}
MEvent.magicPathArr = function(v,o) {
	if (v.push) {
		//create array of refs
		var tokens = [];
		for (var i=0, uid; uid= v[i];  i++)
			tokens.push( MEvent.formatMagicPath( parseInt(uid)) );

		//comma separated & one per line
		return tokens.join(', <br />');
	} else {
		return MEvent.formatMagicPath(parseInt(v));
	}
}
MEvent.seasonArr = function(v,o) {
	if (v.push) {
		//create array of refs
		var tokens = [];
		for (var i=0, uid; uid= v[i];  i++) {
			switch(parseInt(uid)) {
			case 0: ret = tokens.push('spring'); break;
			case 1: ret = tokens.push('summer'); break;
			case 2: ret = tokens.push('fall'); break;
			case 3: ret = tokens.push('winter'); break;
			}

		}
		//comma separated & one per line
		return tokens.join(', <br />');
	} else {
		switch(parseInt(v)) {
		case 0: ret = 'spring'; break;
		case 1: ret = 'summer'; break;
		case 2: ret = 'fall'; break;
		case 3: ret = 'winter'; break;
		}
	}
	return ret;
}
MEvent.gemArr = function(v, o, str) {
	if (v.push) {
		//create array of refs
		var tokens = [];
		for (var i=0, uid; uid= v[i];  i++)
			tokens.push( MEvent.formatEventGems(uid, o, str) );

		//comma separated & one per line
		return tokens.join(', <br />');
	} else {
		return MEvent.formatEventGems(v, o, str);
	}
}
MEvent.magicEquipArr = function(v, o) {
	if (v.push) {
		//create array of refs
		var tokens = [];
		for (var i=0, uid; uid= v[i];  i++)
			tokens.push( MEvent.formatMagicEquip(uid, o) );

		//comma separated & one per line
		return tokens.join(', <br />');
	} else {
		return MEvent.formatMagicEquip(v, o);
	}
}
MEvent.itemArr = function(v,o) {
	if (v.push) {
		//create array of refs
		var tokens = [];
		for (var i=0, uid; uid= v[i];  i++)
			tokens.push( Utils.itemRef( refId(uid, "item") ) );

		//comma separated & one per line
		return tokens.join(', <br />');
	} else {
		return Utils.itemRef( refId(v, "item") );
	}
}
MEvent.bitfieldValues = function(bitfield, masks_dict) {
	var newValues=[];
	if (!bitfield) {
		return newValues;
	}
	var values = bitfields.bitfieldValues(bitfield, masks_dict);
	for (var value in values) {
		var flag = "none";
		value = values[value];
		newValues.push([value, flag]);
	}
	return newValues;
}

function list_events(arr) {
	//create array of refs
	var tokens = [];
	for (var i=0, uid; uid= arr[i];  i++)
		tokens.push( Utils.eventRef( arr[i] ) );

	//comma separated & one per line
	return tokens.join(', <br />');
}

//the least a scale must be. a negative value lets the opposite scale go that far (event manual)
function scaleNeeded(scale, opposite) {
	return function(v) {
		v = parseInt(v);
		if (v > 0) return Format.Scales(scale)+' '+v+(v < 3 ? ' or more' : '');
		return v < 0 ? 'no worse than '+Format.Scales(opposite)+' '+(-v) : 'neutral or '+Format.Scales(scale);
	};
}
//a scale changed by some steps, as a gain for the side it moves to
function scaleChange(direction, steps) {
	return function(v) {
		var total = {};
		$.each([].concat(v), function(_, s) {
			var side = Utils.scaleSides(s)[direction == 'inc' ? 0 : 1];
			total[side] = (total[side] || 0) + steps;
		});
		return $.map(total, function(n, side){ return Format.Scales(side)+' +'+n; }).join(', ');
	};
}
function withUnit(one, many, extra) {
	return function(v){ return v+' '+(v == 1 ? one : many)+(extra || ''); };
}

//////////////////////////////////////////////////////////////////////////
// OVERLAY RENDERING
//////////////////////////////////////////////////////////////////////////

//population types, from the table in the modding manual
var POPTYPES = {
	'25':'Barbarians', '26':'Horse Tribe', '27':'Militia, Archers, Heavy Infantry', '28':'Militia, Archers, Heavy Infantry',
	'29':'Militia, Archers, Heavy Infantry', '30':'Militia, Longbow, Knight', '31':'Tritons', '32':'Light Infantry, Heavy Infantry, Crossbow',
	'33':'Light Infantry, Heavy Infantry, Crossbow', '34':'Raptors', '35':'Slingers', '36':'Lizards',
	'37':'Woodsmen', '38':'Hoburg', '39':'Militia, Archers, Light Infantry', '40':'Amazon, Crystal',
	'41':'Amazon, Garnet', '42':'Amazon, Jade', '43':'Amazon, Onyx', '44':'Troglodytes',
	'45':'Tritons, Shark Knights', '46':'Amber Clan Tritons', '47':'Crossbow, Heavy Cavalry', '48':'Militia, Light Infantry, Heavy Infantry',
	'49':'Militia, Light Infantry, Heavy Infantry', '50':'Militia, Light Infantry, Heavy Infantry', '51':'Militia, Light Cavalry, Heavy Cavalry', '52':'Militia, Light Cavalry, Heavy Cavalry',
	'53':'Militia, Light Cavalry, Heavy Cavalry', '54':'Heavy Infantry, Heavy Cavalry', '55':'Heavy Infantry, Heavy Cavalry', '56':'Heavy Infantry, Heavy Cavalry',
	'57':'Shamblers', '58':'Light Infantry, Heavy Infantry, Crossbow', '59':'Militia, Light Infantry, Archers', '60':'Militia, Light Infantry, Archers',
	'61':'Vaettir, Trolls', '62':'Tribals, Deer', '63':'Tritons', '64':'Tritons',
	'65':'Ichtyids', '66':'Vaettir', '67':'Vaettir, Dwarven Smith', '68':'Slingers, Heavy Infantry, Elephants',
	'69':'Asmeg', '70':'Vaettir, Svartalf', '71':'Trolls', '72':'Mermen',
	'73':'Tritons, Triton Knights', '74':'Light Infantry, Light Cavalry, Cataphracts', '75':'Hoburg, LA', '76':'Hoburg, EA',
	'77':'Atavi Apes', '78':'Tribals, Wolf', '79':'Tribals, Bear', '80':'Tribals, Lion',
	'81':'Pale Ones', '82':'Tribals, Jaguar', '83':'Tribals, Toad', '84':'Cavemen',
	'85':'Kappa', '86':'Bakemono', '87':'Bakemono', '88':'Ko-Oni',
	'89':'Fir Bolg', '90':'Turtle Tribe Tritons', '91':'Shark Tribe Tritons', '92':'Shark Tribe, Shark Riders',
	'93':'Zotz', '94':'Lava-born', '95':'Ichtyids with Shaman', '96':'Bone Tribe',
	'97':'Merrow', '98':'Kulullu', '99':'Bronze Hoplites', '100':'Bronze Heavy Infantry',
	'101':'Bronze Heavy Cavalry, Heavy Infantry', '102':'Bronze Heavy Spear', '103':'Cynocephalians', '104':'Bekrydes',
	'105':'Wet Ones', '106':'Nexus'
};
function popType(v) {
	return $.map([].concat(v), function(n){ return (POPTYPES[n] || 'unnamed')+' ('+n+')'; }).join(', ');
}

var aliases = {};
var formats = {};
var displayorder = DMI.Utils.cutDisplayOrder(aliases, formats,
[
//	dbase key	displayed key		function/dict to format value
	'rarity', 'rarity', {'0': 'always', '1': 'common bad', '2': 'uncommon bad', '5': 'always', '-1': 'common good', '-2': 'uncommon good',
	                     '10': 'always global', '11': 'common global', '12': 'uncommon global', '13': 'always immediate global',
	                     //not in the manual: named after the only events that have them
	                     '14': 'special (arena)', '15': 'special (seasonal, global)' },
]);
	var requirementkeys = DMI.Utils.cutDisplayOrder(aliases, formats,
[
//	dbase key	displayed key		function/dict to format value
	'req_story',	'story', MEvent.formatYesNo,
	'req_mydominion',	'owner\'s dominion', MEvent.formatYesNo,
	'req_minpop',	'minimum pop', function(v){ return v*10; },
	'req_temple',	'temple', MEvent.formatYesNo,
	'req_lab',	'lab', MEvent.formatYesNo,
	'req_fort',	'fort', MEvent.formatYesNo,
	'req_commander',	'commander', MEvent.formatYesNo,
	'req_capital',	'capital', {'0': 'never in capitals', '1': 'only in capitals'},
	'req_claimedthrone',	'claimed throne', {'0': 'must not be claimed', '1': 'must be claimed'},
	'req_unclaimedthrone', 'unclaimed throne', MEvent.formatYesNo,
	'req_unclaimedthronesite', 'unclaimed throne present', MEvent.formatYesNo,
	'req_researcher',	'researcher present', function(v){ return ' '; },
	'req_humanoidres',	'humanoid researcher', function(v){ return ' '; },
	'req_dominion',	'dominion',
	'req_maxdominion',	'max dominion',
	'req_domowner',	'dominion owner', Utils.nationRef,
	'req_land',	'land or sea', {'0': 'sea', '1': 'land'},
	'req_coast',	'coastal', {'0': 'cannot be coast', '1': 'must be coast'},
	'req_mountain', 'mountain', {'0': 'cannot be mountain', '1': 'must be mountain'},
	'req_forest', 'forest', {'0': 'cannot be forest', '1': 'must be forest'},
	'req_farm', 'farm', {'0': 'cannot be farm', '1': 'must be farm'},
	'req_swamp', 'swamp', {'0': 'cannot be swamp', '1': 'must be swamp'},
	'req_waste', 'waste', {'0': 'cannot be waste', '1': 'must be waste'},
	'req_cave', 'cave', {'0': 'cannot be cave', '1': 'must be cave'},
	'req_freshwater',	'land or sea', {'0': 'cannot have fresh water', '1': 'must have fresh water'},
	'req_gem', 'gem in lab', {'0': 'Fire', '1': 'Air', '2': 'Water', '3': 'Earth', '4': 'Astral', '5': 'Death', '6': 'Nature', '7': 'Blood slave'},
	'req_monster',	'monster present', MEvent.monsterArr,
	'req_nomonster',	'monster not present', MEvent.monsterArr,
	'req_worlditem', 'item in world', Utils.itemRef,
	'req_noworlditem', 'item not in world', Utils.itemRef,
	'req_nomnr', 'does not exist', MEvent.monsterArr,
	'req_norealmnr', 'does not exist', MEvent.monsterArr,
	'req_mnr', 'exists', MEvent.monsterArr,
	'req_mnrbs', 'base shape exists', MEvent.monsterArr,
	'req_monsterbs', 'base shape present', MEvent.monsterArr,
	'req_2monsters', 'two monsters present', MEvent.monsterArr,
	'req_5monsters', 'five monsters present', MEvent.monsterArr,
	'req_nation', 'nation in play', MEvent.nationArr,
	'req_fornation', 'for nation', MEvent.nationArr,
	'req_notnation', 'not nation', MEvent.nationArr,
	'req_notfornation',	'not nation', MEvent.nationArr,
	'req_notforally', 'not nation', MEvent.nationArr,
	'req_maxunrest',	'maximum unrest',
	'req_minunrest',	'minimum unrest',
	'req_pop0ok',	'population', function(v){ return 'may be none'; },
	'req_maxtroops',	'maximum troops',
	'req_mintroops',	'minimum troops',
	'req_maxdef',	'maximum defence',
	'req_mindef',	'minimum defence',
	'req_poptype',	'population type', popType,
	'req_notpoptype',	'not population type', popType,
	'req_turn',	'minimum turn',
	'req_playerturn', 'minimum turn (player nations)',
	'req_maxturn',	'maximum turn',
	'req_cataclysmturn', 'turn relative to cataclysm',
	'req_season',	'only happens in', MEvent.seasonArr,
	'req_noseason',	'cannot happen in', MEvent.seasonArr,
	'req_luck',	'luck scale', scaleNeeded('Luck', 'Misfortune'),
	'req_unluck',	'misfortune scale', scaleNeeded('Misfortune', 'Luck'),
	'req_order',	'order scale', scaleNeeded('Order', 'Turmoil'),
	'req_chaos',	'turmoil scale', scaleNeeded('Turmoil', 'Order'),
	'req_heat',	'heat scale', scaleNeeded('Heat', 'Cold'),
	'req_cold',	'cold scale', scaleNeeded('Cold', 'Heat'),
	'req_death',	'death scale', scaleNeeded('Death', 'Growth'),
	'req_growth',	'growth scale', scaleNeeded('Growth', 'Death'),
	'req_prod',	'production scale', scaleNeeded('Productivity', 'Sloth'),
	'req_lazy',	'sloth scale', scaleNeeded('Sloth', 'Productivity'),
	'req_magic',	'magic scale', scaleNeeded('Magic', 'Drain'),
	'req_unmagic',	'drain scale', scaleNeeded('Drain', 'Magic'),

	'req_pathfire', 'fire mage level',
	'req_pathair', 'air mage level',
	'req_pathwater', 'water mage level',
	'req_pathearth', 'earth mage level',
	'req_pathastral', 'astral mage level',
	'req_pathdeath', 'death mage level',
	'req_pathnature', 'nature mage level',
	'req_pathblood', 'blood mage level',
	'req_pathholy', 'holy mage level',
	'req_pathglamour', 'glamour mage level',
	'req_nopathwater', 'no water mage at level',
	'req_nopathholy', 'no holy mage at level',

	'req_targpath1', 'level 1+ mage', MEvent.magicPathArr,
	'req_targpath2', 'level 2+ mage', MEvent.magicPathArr,
	'req_targpath3', 'level 3+ mage', MEvent.magicPathArr,
	'req_targpath4', 'level 4+ mage', MEvent.magicPathArr,
	'req_orpathearth', 'earth or higher path',
	'req_orpathglamour', 'glamour or higher path',
	'req_targnopath1', 'level 0 mage', MEvent.magicPathArr,
	'req_targnopath2', 'level 0-1 mage', MEvent.magicPathArr,
	'req_targnopath3', 'level 0-2 mage', MEvent.magicPathArr,
	'req_targnopath4', 'level 0-3 mage', MEvent.magicPathArr,
	'req_targnoaff', 'target', function(v) { return 'cannot have '+afflictionName(v)},
	'req_targaff', 'target', function(v) { return 'must have '+afflictionName(v)},
	'req_targnomnr', 'target', function(v) { return 'cannot be '+Utils.unitRef(v)},
	'req_targnorealmnr', 'target', function(v) { return 'cannot be '+Utils.unitRef(v)},
	'req_targmnr', 'target monster', MEvent.monsterArr,
	'req_targrealmnr', 'target monster', MEvent.monsterArr,
	'req_foundsite', 'found site', MEvent.formatReqSite,
	'req_hiddensite', 'hidden site', MEvent.formatReqSite,
	'req_site', 'site', MEvent.formatReqSite,
	'req_nearbysite', 'nearby site', MEvent.formatReqSite,

	'req_era',	'era', {'1': 'early', '2': 'mid', '3': 'late'},
	'req_noera',	'not era', {'1': 'early', '2': 'mid', '3': 'late'},
	'req_rare',	'chance', Format.Percent,
	'req_luckrare', 'luck-adjusted chance', Format.Percent,
	'req_dominionrare', 'dominion-adjusted chance', Format.Percent,
	'req_worldunitrare', 'world-unit-adjusted chance', Format.Percent,
	'req_turnrare', 'chance', function(v){ return v+'%, and 1% more each turn'; },
	'req_freesites', 'free sites available',
	'req_unique', 'max per game',
	'req_fullowner', 'full province owner',
	'req_preach', 'preaching', Format.Percent,
	'req_domchance',	'chance per candle', Format.Percent,

	'req_targorder', 'target order', MEvent.formatTargOrder,

	'req_targitem', 'item', MEvent.itemArr,
	'req_targnoitem', 'no item', MEvent.itemArr,

	'req_ench', 'enchantment active', MEvent.formatReqSpell,
	'req_noench', 'enchantment inactive', MEvent.formatReqSpell,
	'req_myench', 'own enchantment', MEvent.formatReqSpell,
	'req_friendlyench', 'friendly enchantment', MEvent.formatReqSpell,
	'req_hostileench', 'enemy enchantment', MEvent.formatReqSpell,
	'req_enchdom', 'enchant in own dominion', MEvent.formatReqSpell,
	'req_permonth', 'max per month',
	'req_indepok', 'independents', {'0': 'does not happen to them', '1': 'can happen to them'},

	'req_owncapital', 'happens in owner\'s capital', MEvent.formatAlwaysNever,
	'req_nositenbr', 'no site', Utils.siteRef,

	'req_nearbycode', 'nearby event code', Utils.eventRef,
	'req_notcode', 'event code not set',
	'req_notanycode', 'event code absent everywhere',

	'req_maxpop', 'maximum population', function(v){ return v*10; },
	'req_targgod',	'target', {'0': 'cannot be god', '1': 'must be god'},
	'req_targprophet',	'target', {'0': 'cannot be prophet', '1': 'must be prophet'},
	'req_targhumanoid',	'target', {'0': 'cannot have hands', '1': 'must have hands'},
	'req_targmale',	'target', {'0': 'must be female', '1': 'must be male'},
	'req_targsneaking', 'target', {'0': 'must not be sneaking', '1': 'must be sneaking'},
	'req_targimmobile',	'target', {'0': 'must not be immobile', '1': 'must be immobile'},
	'req_targmindless',	'target', {'0': 'must not be mindless', '1': 'must be mindless'},
	'req_targsight',	'target', {'0': 'cannot have sight', '1': 'must have sight'},
	'req_targanimal',	'target', {'0': 'must not be animal', '1': 'must be animal'},
	'req_targundead', 'target', {'0': 'must not be undead', '1': 'must be undead'},
	'req_targdemon', 'target', {'0': 'must not be demon', '1': 'must be demon'},
	'req_targfreeitemslot', 'target', function(v) { return 'must have a free item slot'; },
	'req_targmanygems',	'target', function(v) { return 'must have >d20 '+MEvent.magicPathArr(v)+' gems';},
	'req_targhorrormark',	'target ', function(v) { return 'must have horror mark '+v},
	'req_targowner',	'target', function(v) { return 'owned by ' + Utils.nationRef(v); },
	'req_targnotowner',	'target', function(v) { return 'not owned by ' + Utils.nationRef(v); },
	'req_targforeignok', 'target', { '0': 'must be owned by province owner', '1': 'may be owned by nation other than province owner'},
	'req_targminsize', 'target', function(v) { return 'must be size '+v+' or larger'; },
	'req_targmaxsize', 'target', function(v) { return 'must be size '+v+' or smaller'; },
	'req_targinsane', 'target', {'0': 'must not be insane', '1': 'must be insane'},
	'req_targnoorder', 'target', {
		'0': 'must not be defending',
		'2': 'must not be sneaking',
		'3': 'must not be patrolling',
		'4': 'must not be researching',
		'6': 'must not be preaching',
		'7': 'must not be site searching',
		'8': 'must not be blood hunting',
		'14': 'must not be calling God',
		'17': 'must not be summoning allies',
		'18': 'must not be building lab',
		'19': 'must not be building temple',
		'20': 'must not be building fort',
		'44': 'must not be demolishing fort',
		'45': 'must not be demolishing lab',
		'50': 'must not be entering site (except scry)',
		'52': 'must not be void summoning',
		'100': 'must not be investigating',
		'101': 'must not be continuing',
		'102': 'must not be accepting',
		'103': 'must not be declining',
		'105': 'must not be attacking',
		'106': 'must not be performing diplomacy',
		'107': 'must not be performing subterfuge',
		'108': 'must not be doing magic'
		},
	'req_targminmorale', 'target', function(v) { return 'cannot have morale < '+v;},
	'req_targmaxmorale', 'target', function(v) { return 'cannot have morale > '+v;},
	'req_targally', 'target', function(v) { return 'owned by ' + Utils.nationRef(v) +' or their ally'; },
	'req_targnotally', 'target', function(v) { return 'not owned by ' + Utils.nationRef(v) +' or their ally'; },
	'req_targseductions', 'target', function(v) { return v +' successful seductions'; },
	'req_targminkills', 'target', function(v) { return 'kill count >= ' + v; },
	'req_targmaxkills', 'target', function(v) { return 'kill count <= ' + v; },

	'req_ai', 'nation', {'0': 'must not be ai', '1': 'must be ai'},
	'req_default', 'internal default-event guard',
	'req_unitrecruit', 'recruitable unit', MEvent.monsterArr,
	'req_godalive', 'pretender awake and alive', MEvent.formatYesNo,
	'req_arenadone', 'arena', {'0': 'did not happen this turn', '1': 'happened this turn'},
	'req_crystal', 'terrain', {'0': 'must not be crystal cave', '1': 'must be crystal cave'},
	'req_deadmnr', 'must be dead', Utils.unitRef,
	'req_deep', 'terrain', {'0': 'must not be deep sea', '1': 'must be deep sea'},
	'req_drip', 'terrain', {'0': 'must not cave drip', '1': 'must cave drip'},
	'req_enchnearby', 'nearby enchantment', MEvent.formatReqSpell,
	'req_enchtarget', 'local enchantment', MEvent.formatReqSpell,
	'req_forestcave', 'terrain', {'0': 'must not be forest cave', '1': 'must forest cave'},
	'req_fortid', 'required fort', {
		'1': 'Palisades',
		'2': 'Fortress (standard era 1)',
		'3': 'Castle (standard era 2)',
		'4': 'Citadel (standard era 3)',
		'5': 'Rock Walls',
		'6': 'Fortress (underwater era 1)',
		'7': 'Castle (underwater era 2-3)',
		'8': 'Castle of Bronze and Crystal',
		'9': 'Fort of Kelp and Coral',
		'10': 'Bramble Fort',
		'11': 'City Palisades',
		'12': 'Walled City',
		'13': 'Fortified City',
		'14': 'Great Walled City',
		'15': 'Giant Palisades',
		'16': 'Giant Fortress',
		'17': 'Giant Castle',
		'18': 'Giant Citadel',
		'19': 'Grand Citadel',
		'20': 'Ice Walls',
		'21': 'Ice Fortress',
		'22': 'Ice Castle',
		'23': 'Ice Citadel',
		'24': 'Wizard\'s Tower',
		'25': 'Citadel of Power',
		'26': 'Half Melted Fort',
		'27': 'Fortified village',
		'28': 'Wooden Fort',
		'29': 'Crystal Citadel'
		},
	'req_godawake', 'event owner\'s god', { '0': 'must not be awake', '1':'must be awake'},
	'req_pretawake', 'event owner\'s god', { '0': 'must not be awake', '1':'must be awake'},
	'req_godismnr', 'event owner\'s god', function(v) { return 'must be '+(v.map(Utils.unitRef).join(' or '));},
	'req_godisnotmnr', 'event owner\'s god', function(v) { return 'must not be '+Utils.unitRef(v);},
	'req_pretismnr', 'event owner\'s god', function(v) { return 'must be '+(v.map(Utils.unitRef).join(' or '));},
	'req_gorge', 'terrain', { '0': 'must not be gorge sea', '1':'must be gorge sea'},
	'req_kelp', 'terrain', { '0': 'must not be kelp sea', '1':'must be kelp sea'},
	'req_maxcorpses', 'max corpses',
	'req_mincorpses', 'min corpses',
	'req_maxglobals', 'max active globals',
	'req_minglobals', 'min active globals',
	'req_minresearch', 'min research', function(v,o) { return o['req_school'] ? modctx.school_lookup[v] + ' ' + o['req_school'] : modctx.school_lookup[v]},
	'req_month', 'month',
	'req_nativesoil', 'native soil',
	'req_nearbycapital', 'nearby capital',
	'req_nearbythrone', 'nearby throne',
	'req_nonation', 'not in game', Utils.nationRef,
	'req_nopathglamour', 'no glamour mage',function(v) { return 'level >= '+v},
	'req_pathgems', 'must have at least', function(v,o) { return MEvent.gemArr(o['req_path'], o, ' x '+v);},
	'req_plane', 'location', function(v) { v = parseInt(v); if (v >=1) return 'other map planes'; if (v === 0) return 'default plane (demiurgia)'; if(v === -1) return 'cave plane'; if (v === -2) return 'nexus plane';},
	'req_realmnr', 'exists', MEvent.monsterArr,
	'req_void', 'location', { '0' : 'cannot be nexus', '1': 'must be nexus'},
	'req_voidok', 'location', { '0' : 'cannot be nexus', '1': 'can be nexus'},
	'linkedReqCodes', 'triggering events', list_events,
]);
var effectkeys = DMI.Utils.cutDisplayOrder(aliases, formats,
[
//	dbase key	displayed key		function/dict to format value
	'incdom',	'increase dominion',
	'decscale',	'scales', scaleChange('dec', 1),
	'decscale2',	'scales', scaleChange('dec', 2),
	'decscale3',	'scales', scaleChange('dec', 3),
	'incscale',	'scales', scaleChange('inc', 1),
	'incscale2',	'scales', scaleChange('inc', 2),
	'incscale3',	'scales', scaleChange('inc', 3),
	'worlddecscale',	'scales everywhere', scaleChange('dec', 1),
	'worlddecscale2',	'scales everywhere', scaleChange('dec', 2),
	'worlddecscale3',	'scales everywhere', scaleChange('dec', 3),
	'worldincscale',	'scales everywhere', scaleChange('inc', 1),
	'worldincscale2',	'scales everywhere', scaleChange('inc', 2),
	'worldincscale3',	'scales everywhere', scaleChange('inc', 3),
	'worldunrest', 'world unrest',
	'worlddisease', 'world disease', Format.Percent,
	'worldcurse', 'world curse', Format.Percent,
	'worldmark', 'world horror mark', Format.Percent,
	'worldheal', 'world heal', Format.Percent,
	'worlddarkness',	'world darkness', function(v){ return ' '; },
	'worldstorm', 'world storm', function(v){ return ' '; },
	'worldage',	'world ages',
	'worldincdom',	'world increase dom',
	'worldritrebate', 'world ritual rebate', {'0': 'Conjuration',
		'1': 'Alteration',
		'2': 'Evocation',
		'3': 'Construction',
		'4': 'Enchantment',
		'5': 'Thaumaturgy',
		'6': 'Blood',
		'7': 'Divine'},
	'gold',	'gold', Format.Signed,
	'forceexactgold',	'gold', Format.Signed,
	'forcegold',	'gold', Format.Signed,
	'defence',	'defence', Format.Signed,
	'landgold',	'province income', Format.Signed,
	'landprod',	'province resources', Format.Signed,
	'taxboost',	'province tax', Format.Percent,
	'nation',	'owning nation', {'-1': 'random enemy', '-2': 'province owner'},
	'magicitem', 'magic item', MEvent.magicEquipArr,
	'unrest',	'unrest', Format.Signed,
	'lab', 'lab', {'0': 'lab destroyed', '1': 'new lab'},
	'temple', 'temple', {'0': 'temple destroyed', '1': 'temple gained'},
	'fort',	'fort',
	'addsite', 'new site', MEvent.formatNewSite,
	'newsite', 'new site', MEvent.formatNewSite,
	'kill',	'kill pop', Format.Percent,
	'killpop', 'kill population', function(v){ return v*10; },
	'sinkprovince', 'sink province', MEvent.formatYesNo,
	'incpop',	'increase pop',
	'emigration',	'pop emigration', Format.Percent,
	'curse',	'curse units', Format.Percent,
	'disease',	'disease units', Format.Percent,
	'strikeunits',	'unit damage',
	'addequip', 'add equipment', MEvent.magicEquipArr,
	'eff_id', 'event identifier',
	'newdom',	'new province dominion',
	'revolt',	'province revolts', function(v){ return ' '; },
	'researchaff',	'researcher affliction',
	'visitors',	'bogus and company',
	'linger',	'turns to linger',
	'revealprov',	'province revealed', function(v){ return ' '; },
	'revealsite',	'site revealed', function(v){ return ' '; },
	'banished', 'banished', {'-11': 'The Void', '-12': 'Inferno', '-13': 'Kokytos'},
	'order', 'order',
	'notext',	'message', function(v){ return 'none'; },
	'pathboost', 'path boost', MEvent.magicPathArr,
	'gainaff', 'gain affliction', MEvent.gainaffArr,
	'healaff', 'heal affliction', MEvent.gainaffArr,

	'1d3vis',	'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 1d3'); },
	'1d6vis',	'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 1d6'); },
	'2d4vis',	'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 2d4'); },
	'2d6vis',	'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 2d6'); },
	'3d6vis',	'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 3d6'); },
	'4d6vis',	'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 4d6'); },
	'force1d3vis', 'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 1d3'); },
	'force1d6vis', 'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 1d6'); },
	'force2d4vis', 'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 2d4'); },
	'force2d6vis', 'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 2d6'); },
	'force3d6vis', 'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 3d6'); },
	'force4d6vis', 'gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 4d6'); },
	'gemloss',	'lose gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 3d6'); },
	'gemlosslarge',	'lose gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 4d6'); },
	'gemlosssmall',	'lose gems',	function(v,o){ return MEvent.gemArr(v, o, ' x 2d6'); },
	'gemloss1d6', 'lose gems', function(v,o){ return MEvent.gemArr(v, o, ' x 1d6'); },
	'allvis', 'gems', function(v){ return v+' of every type'; },

	'killmon',	'kill unit', MEvent.monsterArr,
	'killcom',	'kill commander', MEvent.monsterArr,
	'fireboost',	'boost fire', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },
	'airboost',		'boost air', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v); },
	'waterboost',	'boost water', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },
	'earthboost',	'boost earth', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },
	'astralboost',	'boost astral', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },
	'deathboost',	'boost death', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },
	'natureboost',	'boost nature', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },
	'bloodboost',	'boost blood', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },
	'holyboost',	'boost holy', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },
	'glamourboost',	'boost glamour', function(v,o){ return v == 1 ? '1' : Utils.unitRef(v);  },

	'stealthcom',	'stealthy commander', MEvent.monsterArr,
	'assassin',	'assassin', MEvent.monsterArr,
	'assassinationbattle', 'reserved assassination marker',
	'bodyguard', 'bodyguard', MEvent.monsterArr,

	'com',	'commander', 	MEvent.monsterArr,
	'2com',	'commander', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 2'); },
	'4com',	'commander', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 4'); },
	'5com',	'commander', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 5'); },

	'1unit',	'unit', 	function(v,o){ return MEvent.monsterArr(v, o); },
	'1d3units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 1d3'); },
	'1d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 1d6'); },
	'2d3units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 2d3'); },
	'2d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 2d6'); },
	'3d3units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 3d3'); },
	'3d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 3d6'); },
	'4d3units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 4d3'); },
	'4d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 4d6'); },
	'5d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 5d6'); },
	'6d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 6d6'); },
	'7d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 7d6'); },
	'8d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 8d6'); },
	'9d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 9d6'); },
	'10d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 10d6'); },
	'11d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 11d6'); },
	'12d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 12d6'); },
	'13d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 13d6'); },
	'14d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 14d6'); },
	'15d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 15d6'); },
	'16d6units',	'units', 	function(v,o){ return MEvent.monsterArr(v, o, ' x 16d6'); },
	'20d6units', 'units', function(v,o){ return MEvent.monsterArr(v, o, ' x 20d6'); },

	'linkedCodes', 'triggered events', list_events,
	'linkedResetCodes', 'reset events', list_events,

	'nolog', 'province history', {'0': 'listed', '1': 'not listed'},
	'transform', 'transform to unit', MEvent.monsterArr,

	'tempunits', 'units', {'0': 'permanent', '1': 'temporary'},

	'hiddensite', 'hidden site', MEvent.formatNewSite,
	'maybeaddsite', 'possible new site', MEvent.formatNewSite,
	'maybehiddensite', 'possible hidden site', MEvent.formatNewSite,
	'removesite', 'remove site', MEvent.formatNewSite,

	'gainmark', 'gain horror mark',
	'globslots', 'global enchantment slots', Format.Signed,

	'flagland', 'event flag', {'0': 'remove', '1': 'add'},

	'nationench', 'units owned by controller of', MEvent.formatReqSpell,

	'addascension', 'required ascension points', Format.Signed,
	'addgeo', 'add terrain', function (v,o) { return Utils.renderFlags(MEvent.bitfieldValues(v, modctx.map_terrain_types_lookup), 1)},
	'addkills', 'add kill count',
	'addseductions', 'add seduction count',
	'arena', 'start arena death match', function (v,o) { return ''; },
	'arena2', 'start people\'s arena death match', function (v,o) { return ''; },
	'assfollower1', 'assassin follower 1', Utils.unitRef,
	'assfollower1d3', 'assassin follower 1d3', Utils.unitRef,
	'assfollower2', 'assassin follower 2', Utils.unitRef,
	'assfollower3', 'assassin follower 3', Utils.unitRef,
	'assowner', 'assassins owned by', Utils.nationRef,
	'assownerench', 'assassins from enchantment', MEvent.formatReqSpell,
	'claimthrone', 'claim throne', function (v,o) { return ''; },
	'delay', 'next event in', withUnit('turn', 'turns'),
	'delay25', 'next event in', withUnit('turn', 'turns', ', give or take 25%'),
	'delay50', 'next event in', withUnit('turn', 'turns', ', give or take 50%'),
	'delayskip', 'delayed-event skip chance', Format.Percent,
	'codedelay', 'delay event code',
	'resetcodedelay', 'reset delayed event code',
	'resetcodedelay2', 'reset delayed event code 2',
	'purgecalendar', 'purge calendar events',
	'purgedelayed', 'purge delayed events',
	'dispglobals', 'global enchantment strength', function (v,o) { return 'reduced by '+v; },
	'forcetransform', 'transform target into', Utils.unitRef,
	'inccorpses', 'corpses', Format.Signed,
	'remgeo', 'remove terrain', function (v,o) { return Utils.renderFlags(MEvent.bitfieldValues(v, modctx.map_terrain_types_lookup), 1)},
	'kill2d6mon', 'kill', function(v,o){ return MEvent.monsterArr(v, o, ' x 2d6'); },
	'killtarg', 'kill target', function (v,o) { return ''; },
	'minascension', 'required ascension points', function (v,o) { return '>= '+v; },
	'poison', 'poison target',
	'cleartarg', 'clear event target', MEvent.formatYesNo,
	'extramsg', 'extra message to nation', Utils.nationRef,
	'eventnation', 'reserved nation marker', Utils.nationRef,
	'nextchance', 'chance for next effect', Format.Percent,
	'code2', 'event code 2',
	'resolvearena1', 'resolve arena 1',
	'resolvearena2', 'resolve arena 2',
	'setpoptype', 'set population type to', popType,
	'setxp', 'set experience',
	]);
var flagorder = DMI.Utils.cutDisplayOrder(aliases, formats,
[
//	dbase key	displayed key		function/dict to format value
]);
var hiddenkeys = DMI.Utils.cutDisplayOrder(aliases, formats,
[
	'id', 		'event id'
]);
var modderkeys = Utils.cutDisplayOrder(aliases, formats,
[
]);
var ignorekeys = {
	modded:1,
	requirements:1,
	effects:1,
	description:1,
	code:1,
	resetcode:1,
	req_code:1,
	req_notcode:1,
	req_path:1,
	req_school:1,

	//common fields
	name:1,descr:1,
	searchable:1, renderOverlay:1, matchProperty:1, chain:1
};
//conditions and effects that only matter to the event engine
MEvent.NOISE = /^(req_(fornation|voidok|pop0ok|indepok|code|anycode|notanycode|nearbycode|nearowncode|story|pregame|targ\w*)|nation|nolog|notext|header|order|code2?|resetcode|delay\w*|linked\w*|eff_id|tempunits|extramsg)$/;
MEvent.propLabels = { names: aliases, formats: formats, ignore: ignorekeys };

//{conditions, effects}: lists of [key, label, value as html]
MEvent.describe = function(o) {
	function list(keys) {
		var found = [];
		$.each(keys, function(_, k) {
			var v = o[k];
			if (!v) return;
			if (typeof(formats[k]) == 'function') v = formats[k](v, o);
			else if (formats[k] && formats[k][v]) v = formats[k][v];
			if (v || v === 0) found.push([k, aliases[k] || k, $.isArray(v) ? v.join(', ') : String(v)]);
		});
		return found;
	}
	return { conditions:list(requirementkeys), effects:list(effectkeys) };
}

MEvent.renderOverlay = function(o) {
	//template
	var h=''
	h+='<div class="event overlay-contents"> ';

	//header
	h+='	<div class="overlay-header" title="event id: '+o.id+'"> ';
	h+='		<div class="h2replace">'+(o.name || 'Event '+o.id)+'</div> ';

	//mid
	h+='	</div>';
	h+='	<div class="overlay-main">';
	h+=' 		<input class="overlay-pin" type="image" src="images/PinPageTrns.png" title="unpin" />';
	h+='		<table class="overlay-table"> ';
	h+= 			Utils.renderDetailsRows(o, hiddenkeys, aliases, formats, 'hidden-row');
	h+= 			Utils.renderDetailsRows(o, modderkeys, aliases, formats, 'modding-row');
	h+= 			Utils.renderDetailsRows(o, displayorder, aliases, formats);
	h+='			<tr><th>&nbsp;</th></td>';
	h+='			<tr><th><u>Requirements:</u></th></td>';
	h+= 			Utils.renderDetailsRows(o, requirementkeys, aliases, formats);
	h+='			<tr><th>&nbsp;</th></td>';
	h+='			<tr><th><u>Effects:</u></th></td>';
	h+= 			Utils.renderDetailsRows(o, effectkeys, aliases, formats);
	h+= 			Utils.renderDetailsFlags(o, flagorder, aliases, formats);
	h+= 			Utils.renderStrangeDetailsRows(o, ignorekeys, aliases, 'strange');

	//modded
	if (o.modded) {
		h+='		<tr class="modded hidden-row"><td colspan="2">' + Utils.renderModded(o) +'</td></tr>';
	}
	h+='		</table> ';

	// descr
	h+='		<div>';
	h+=	'			<p>'+o.description+'</p>'
	h+= DMI.EventChain.button(o);
	h+='		</div>';

	h+='	</div>';

	//footer
	//h+='	<div class="overlay-footer">';

	//wikilink
	//h+='		<div class="overlay-wiki-link non-content">';
	//h+='			<a href="http://dom3.servegame.com/wiki/'+o.name.replace(/ /g, '_')+'">[wiki]</a>';
	//h+='		</div>';
	//h+='	</div> ';
	h+='</div> ';

	return h;
}

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));
