//namespace scope
(function( DMI, $, undefined ){

var MSite = DMI.MSite = DMI.MSite || {};
var MNation = DMI.MNation = DMI.MNation || {};
var MUnit = DMI.MUnit = DMI.MUnit || {};

var Format = DMI.Format;
var Utils = DMI.Utils;

var modctx = DMI.modctx;
var modconstants = DMI.modconstants;


//the nation's banner. the pictures are made by make_flags.py
MNation.flag = function(o) {
	var src;
	if (o.flag) src = 'mods/' + o.flag.replace(/\\/g, '/').replace(/\.tga$/i, '.png').replace(/^\.\//, '');
	else if (o.color || o.secondarycolor) src = 'images/flags/'+parseInt(o.id)+'_'+(o.color || '')+'_'+(o.secondarycolor || '')+'.png';
	else src = 'images/flags/'+parseInt(o.id)+'.png';
	return '<img class="nation-flag" src="'+encodeURI(src)+'" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'" />';
}
//a line of the nation picker (select2), like the list in the game
MNation.pickerLine = function(state) {
	var o = state.element && !state.disabled && modctx.nationlookup && modctx.nationlookup[state.id];
	if (!o) return state.text;
	return $('<span class="nation-line">'+MNation.flag(o)+'<span></span><i>'+(o.eracode || '')+'</i></span>')
		.children('span').text(o.name+(o.epithet ? ', '+o.epithet : '')).end();
}

MNation.initNation = function(o) {
	o.foreignunits = [];
	o.forestrec = [];
	o.forestcom = [];
	o.mountainrec = [];
	o.mountaincom = [];
	o.swamprec = [];
	o.swampcom = [];
	o.wasterec = [];
	o.wastecom = [];
	o.caverec = [];
	o.cavecom = [];
	o.coastrec = [];
	o.coastcom = [];
	o.plainsrec = [];
	o.plainscom = [];
	o.landunit = [];
	o.landcom = [];
	o.capunits = [];
	o.capcommanders = [];
	o.futurecapunits = [];
	o.futurecapcommanders = [];
	o.pretenders = [];
	o.commanders = [];
	o.foreigncommanders = [];
	o.units = [];
	o.heroes = [];
	o.multiheroes = [];
	o.uwunit = [];
	o.uwcom = [];
	o.sites = [];
	o.futuresites = [];
	o.spells = [];
	o.homerealm = [];
	o.addgod = [];
	o.delgod = [];
}
MNation.prepareData_PreMod = function() {
	for (var oi=0, o;  o= modctx.nationdata[oi];  oi++) {

		o.pretenders = [];
		o.commanders = [];
		o.foreigncommanders = [];
		o.units = [];
		o.foreignunits = [];
		o.sites = [];
		o.futuresites = [];
		o.forestrec = [];
		o.forestcom = [];
		o.mountainrec = [];
		o.mountaincom = [];
		o.swamprec = [];
		o.swampcom = [];
		o.wasterec = [];
		o.wastecom = [];
		o.caverec = [];
		o.cavecom = [];
		o.coastcom = [];
		o.coastrec = [];
		o.plainsrec = [];
		o.plainscom = [];
		o.uwcom = [];
		o.uwunit = [];
		o.landcom = [];
		o.landunit = [];
		o.heroes = [];
		o.multiheroes = [];
		o.spells = [];
		o.addgod = [];
		o.delgod = [];
		// Get realms of nation
		var realms = [];
		for (var oj=0, attr; attr = modctx.attributes_by_nation[oj];  oj++) {
			if (parseInt(attr.nation_number) == o.id) {
				//var attribute = modctx.attributes_lookup[parseInt(attr.attribute_record_id)];
				if (attr.attribute == "289") {
					realms.push(attr.raw_value);
				}
			}
		}
		o.homerealm = realms;
	}
}

//mod commands that name a kind of fort or terrain: [list it belongs to, what to call it]
var recruitLists = {
	forestfortrec: ['forestrec', 'Forest fort'],		forestfortcom: ['forestcom', 'Forest fort'],
	mountainfortrec: ['mountainrec', 'Mountain fort'],	mountainfortcom: ['mountaincom', 'Mountain fort'],
	swampfortrec: ['swamprec', 'Swamp fort'],			swampfortcom: ['swampcom', 'Swamp fort'],
	wastefortrec: ['wasterec', 'Waste fort'],			wastefortcom: ['wastecom', 'Waste fort'],
	cavefortrec: ['caverec', 'Cave fort'],				cavefortcom: ['cavecom', 'Cave fort'],
	driprec: ['caverec', 'Drip cave'],					dripcom: ['cavecom', 'Drip cave'],
	dripfortrec: ['caverec', 'Drip cave fort'],			dripfortcom: ['cavecom', 'Drip cave fort'],
	coastfortrec: ['coastrec', 'Coastal fort'],			coastfortcom: ['coastcom', 'Coastal fort'],
	plainrec: ['plainsrec', 'Plains'],					plaincom: ['plainscom', 'Plains'],
	plainfortrec: ['plainsrec', 'Plains fort'],			plainfortcom: ['plainscom', 'Plains fort'],
	farmrec: ['plainsrec', 'Farmland'],					farmcom: ['plainscom', 'Farmland'],
	farmfortrec: ['plainsrec', 'Farmland fort'],		farmfortcom: ['plainscom', 'Farmland fort'],
	searec: ['uwunit', 'Sea'],							seacom: ['uwcom', 'Sea'],
	deeprec: ['uwunit', 'Deep sea'],					deepcom: ['uwcom', 'Deep sea'],
	kelprec: ['uwunit', 'Kelp forest'],					kelpcom: ['uwcom', 'Kelp forest'],
	foreignfortrec: ['units', 'Fort outside capital'],	foreignfortcom: ['commanders', 'Fort outside capital'],
	hero7: ['heroes'], hero8: ['heroes'], hero9: ['heroes'], hero10: ['heroes'],
	multihero3: ['multiheroes'], multihero4: ['multiheroes'], multihero5: ['multiheroes'], multihero6: ['multiheroes'], multihero7: ['multiheroes']
};
//adds a unit to one of the nation's lists, remembering the exact place for the overview
MNation.addRecruit = function(o, list, ref, place) {
	var u = modctx.unitlookup[ref];
	if (place && u) {
		o.recruitplaces = o.recruitplaces || {};
		var key = list+' '+Math.floor(u.id);
		//also in the general list: no single exact place
		if (Utils.inArray(ref, o[list]) && !o.recruitplaces[key]) return;
		(o.recruitplaces[key] = o.recruitplaces[key] || []).push(place);
	}
	o[list].push(ref);
}

//pretenders by home realm {realm: [ids]}, counting the ones mods add or move
var godsByRealm = null;
function indexRealms() {
	var base = {};
	$.each(modctx.realms, function(_, r){ base[r.monster_number] = 1; });
	godsByRealm = {};
	$.each(modctx.unitdata, function(_, u) {
		//a few base game units have a realm but are not offered as pretenders
		if (!u.modded && !base[u.id]) return;
		$.each(u.realms || [], function(_, realm) {
			var k = parseInt(realm);
			(godsByRealm[k] = godsByRealm[k] || []).push(String(Math.floor(u.id)));
		});
	});
}

//who a nation can pick: gods of its home realms, minus removed ones, plus those named for the nation
function pretendersOf(o) {
	function ids(refs) { //mods can use names
		return $.map(refs || [], function(ref) {
			var u = modctx.unitlookup[ref];
			return u ? String(Math.floor(u.id)) : null;
		});
	}
	function fromTable(table) {
		return $.map(o.cleargods || o.clearednation ? [] : table, function(row) {
			return parseInt(row.nation_number) == o.id ? row.monster_number : null;
		});
	}
	function without(list, gone) {
		return list.filter(function(id){ return gone.indexOf(id) == -1; });
	}
	var gone = fromTable(modctx.unpretender_types_by_nation);
	var modgone = ids(o.delgod);

	var gods = [];
	$.each(o.homerealm || [], function(_, realm){ gods = gods.concat(godsByRealm[parseInt(realm)] || []); });
	gods = without(without(gods, gone), modgone);

	var noundead = o.noundeadgods || (!o.clearednation && modctx.attributes_by_nation.some(function(a) {
		return a.attribute == '361' && parseInt(a.nation_number) == o.id;
	}));
	if (noundead) gods = gods.filter(function(id){ return !parseInt(modctx.unitlookup[id].undead); });

	//the game keeps its own additions even when a mod uses #delgod on them (seen with the Earth Serpent of EA R'lyeh)
	var own = without(fromTable(modctx.pretender_types_by_nation), gone.concat('134')); //134: royal guard, not a god
	gods = gods.concat(own, without(ids(o.addgod), modgone)).filter(function(id, i, all){ return all.indexOf(id) == i; });

	//a god with two shapes, like the dragons and their human forms, is offered once: as the first of the two
	return gods.filter(function(id) {
		var u = modctx.unitlookup[id], other = modctx.unitlookup[u.shapechange];
		if (!other || other === u) return true;
		var back = modctx.unitlookup[other.shapechange], otherid = Math.floor(other.id);
		return !(back && Math.floor(back.id) == id && otherid < id && gods.indexOf(String(otherid)) != -1);
	});
}

MNation.prepareData_PostMod = function() {
	indexRealms();
	var disableold = modctx.disableoldnations;
	if (!disableold) {
		for (var oi=0, o;  o= modctx.nationdata[oi];  oi++) {
			if (o.disableoldnations) {
				disableold = true;
				continue;
			}
		}
	}

	if (disableold) {
		for (var oi=modctx.nationdata.length-1, o;  o= modctx.nationdata[oi];  oi--) {
			o.id = parseInt(o.id);

			if (disableold && o.id < 100) {
				modctx.nationdata.splice(oi, 1);
			}
		}
	}

	for (var oi=0, o;  o= modctx.nationdata[oi];  oi++) {
		o.id = parseInt(o.id);

		o.renderOverlay = MNation.renderOverlay;

		o.eracode = modconstants.eracodes[o.era];
		o.shortname = (o.eracode ? o.eracode+' ' : '')+o.name; //disabled nations have no era
		o.fullname = (o.eracode ? o.eracode+' ' : '')+o.name+(o.epithet ? ' - '+o.epithet : '');

		o.pretenders = pretendersOf(o);

		// look for commanders
		for (var oj=0, attr; attr = modctx.fort_leader_types_by_nation[oj];  oj++) {
			if (!o.clearedrec && parseInt(attr.nation_number) == o.id) {
				o.commanders.push(attr.monster_number);
			}
		}

		// look for foreign commanders
		for (var oj=0, attr; attr = modctx.nonfort_leader_types_by_nation[oj];  oj++) {
			if (parseInt(attr.nation_number) == o.id) {
				o.foreigncommanders.push(attr.monster_number);
			}
		}

		// look for units
		for (var oj=0, attr; attr = modctx.fort_troop_types_by_nation[oj];  oj++) {
			if (!o.clearedrec && parseInt(attr.nation_number) == o.id) {
				o.units.push(attr.monster_number);
			}
		}

		// look for foreign units
		for (var oj=0, attr; attr = modctx.nonfort_troop_types_by_nation[oj];  oj++) {
			if (parseInt(attr.nation_number) == o.id) {
				o.foreignunits.push(attr.monster_number);
			}
		}

		// look for coast commanders
		for (var oj=0, attr; attr = modctx.coast_leader_types_by_nation[oj];  oj++) {
			if (parseInt(attr.nation_number) == o.id) {
				var unit = modctx.unitlookup[attr.monster_number];
				if (unit.landshape) {
					o.coastcom.push(parseInt(unit.landshape));
				} else {
					o.coastcom.push(attr.monster_number);
				}
			}
		}

		// look for coast units
		for (var oj=0, attr; attr = modctx.coast_troop_types_by_nation[oj];  oj++) {
			if (parseInt(attr.nation_number) == o.id) {
				var unit = modctx.unitlookup[attr.monster_number];
				if (unit.landshape) {
					o.coastrec.push(parseInt(unit.landshape));
				} else {
					o.coastrec.push(attr.monster_number);
				}
			}
		}

		for (var oj=0, attr; attr = modctx.attributes_by_nation[oj];  oj++) {
			if (parseInt(attr.nation_number) == o.id) {
				if (o.clearednation) break;
				if (attr.attribute == "690") MNation.addRecruit(o, 'mountainrec', attr.raw_value, 'Mountain fort');
				if (attr.attribute == "691") MNation.addRecruit(o, 'mountaincom', attr.raw_value, 'Mountain fort');
				if (attr.attribute == "692") MNation.addRecruit(o, 'forestrec', attr.raw_value, 'Forest fort');
				if (attr.attribute == "693") MNation.addRecruit(o, 'forestcom', attr.raw_value, 'Forest fort');
				if (!o.clearedsites && (attr.attribute == "52" || attr.attribute == "100" || attr.attribute == "25")) {
					o.sites.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "631") {
					o.futuresites.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "158" || attr.attribute == "159" || attr.attribute == "739") {   // 739 = coastal forts
					var unit = modctx.unitlookup[attr.raw_value];
					if (unit.landshape) {
						o.coastcom.push(parseInt(unit.landshape));
					} else {
						o.coastcom.push(parseInt(attr.raw_value));
					}
				}
				if (attr.attribute == "160" || attr.attribute == "161" || attr.attribute == "162" || attr.attribute == "738") {  // 738 = coastal forts
					var unit = modctx.unitlookup[attr.raw_value];
					if (unit.landshape) {
						o.coastrec.push(parseInt(unit.landshape));
					} else {
						o.coastrec.push(parseInt(attr.raw_value));
					}
				}
				if (attr.attribute == "163") {
					o.landcom.push(parseInt(attr.raw_value));
				}
				if (
					attr.attribute == "186") {
					var unit = modctx.unitlookup[attr.raw_value];
					if (unit.watershape) {
						o.uwcom.push(parseInt(unit.watershape));
					} else {
						o.uwcom.push(parseInt(attr.raw_value));
					}
				}
				if (attr.attribute == "187" ||
					attr.attribute == "189" ||
					attr.attribute == "190" ||
					attr.attribute == "191" ||
					attr.attribute == "213") {
					var unit = modctx.unitlookup[attr.raw_value];
					if (unit.watershape) {
						o.uwunit.push(parseInt(unit.watershape));
					} else {
						o.uwunit.push(parseInt(attr.raw_value));
					}
				}
				if (attr.attribute == "294" || attr.attribute == "412") {
					o.forestrec.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "295" || attr.attribute == "413") {
					o.forestcom.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "296") {
					o.swamprec.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "297") {
					o.swampcom.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "298" || attr.attribute == "408") {
					o.mountainrec.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "299" || attr.attribute == "409") {
					o.mountaincom.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "300" || attr.attribute == "416") {
					o.wasterec.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "301" || attr.attribute == "417") {
					o.wastecom.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "302") {
					o.caverec.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "303") {
					o.cavecom.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "404" || attr.attribute == "406") {
					o.plainsrec.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "405" || attr.attribute == "407") {
					o.plainscom.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "139" ||
					attr.attribute == "140" ||
					attr.attribute == "141" ||
					attr.attribute == "142" ||
					attr.attribute == "143" ||
					attr.attribute == "144") {
					o.heroes.push(parseInt(attr.raw_value));
				}
				if (attr.attribute == "145" ||
					attr.attribute == "146" ||
					attr.attribute == "149") {
					o.multiheroes.push(parseInt(attr.raw_value));
				}
                if (attr.attribute == "689") {  // this is for Muspelheim
					o.commanders.push(parseInt(attr.raw_value));
                }
                if (attr.attribute == "688") {  // this is for Muspelheim
					o.units.push(parseInt(attr.raw_value));
                }
			}
		}

		//mods can name the exact terrain or fort. each joins the nearest general list
		for (var key in recruitLists) {
			var to = recruitLists[key];
			for (var i=0, arr=o[key] || []; i<arr.length; i++)
				MNation.addRecruit(o, to[0], arr[i], to[1]);
		}

		//associate spells
		//national spells already listed themselves in o.spells
		//now we need to set nation details on the spells
		for (var si=0, s; s= o.spells[si]; si++) {
			s.nations = s.nations || {};
			s.nations[o.id] = o;
			s.eracodes = s.eracodes || {};
			s.eracodes[o.eracode] = true;

			//nationname
			var ncount=0; for (var k in s.nations) ncount++;
			if (ncount == 1)
				s.nationname = o.shortname;
			else
				s.nationname = 'various ('+ncount+')';

			//set nation value on summoned units
			var spell = s;
			do {
				var arr = spell.summonsunits || [];
				for (var i=0, u; u= arr[i]; i++) {
//					var basekey;
//					if (u.typeclass == 'Unit') {
//						basekey = 'unit (Summon)';
//					} else {
//						basekey = 'cmdr (Summon)';
//					}
//					if (u.typechar && u.typechar!=basekey) {
//						//find pretender version of this unit
//						u = modctx.getUnitOfType(u, basekey) || modctx.cloneUnit(u);
//					}
//					u.typechar = basekey;

					u.nations = u.nations || {};
					u.nations[o.id] = o;
					u.eracodes = u.eracodes || {};
					u.eracodes[o.eracode] = true;

					//nationname
					var ncount=0; for (var k in u.nations) ncount++;
					if (ncount == 1)
						u.nationname = o.shortname;
					else
						u.nationname = 'various ('+ncount+')';

					var otherList = [];
					var other = u;
					otherList.push(other);
					while (other = modctx.unitlookup[other.secondshape || other.shapechange || other.forestshape]) {
						if (otherList.indexOf(other) != -1) {
							break;
						}
						otherList.push(other);
						other.typechar = u.typechar;

						other.nations = other.nations || {};
						other.nations[o.id] = o;
						other.eracodes = other.eracodes || {};
						other.eracodes[o.eracode] = true;

						//nationname
						var ncount=0; for (var k in other.nations) ncount++;
						if (ncount == 1)
							other.nationname = o.shortname;
						else
							other.nationname = 'various ('+ncount+')';
					}
				}
				if ( spell == spell.nextspell ) break; // avoid infinite loop
			} while (spell = spell.nextspell);
		}

		//associate pretenders
 		var basekey = 'Pretender';
		Utils.arrayUnique(o.pretenders);
		var arr = o.pretenders;
		for (var i=0; i<arr.length; i++) {
			if (!arr[i]) continue;
			var u = modctx.unitlookup[arr[i]];
			if (!u) {
				console.log(basekey+' '+arr[i]+' not found (nation '+o.id+')');
				continue;
			}
			if (u.typechar && u.typechar!=basekey) {
				//find pretender version of this unit
				u = modctx.getUnitOfType(u, basekey) || modctx.cloneUnit(u);
			}
			u.typechar = basekey;
			u.nations = u.nations || {};
			u.nations[o.id] = o;
			u.eracodes = u.eracodes || {};
			u.eracodes[o.eracode] = true;

			//discounts given by a mod
			$.each(['cheapgod20', 'cheapgod40'], function(_, key) {
				$.each(o[key] || [], function(_, ref) {
					var god = modctx.unitlookup[ref];
					if (!god || Math.floor(god.id) != Math.floor(u.id)) return;
					u[key] = u[key] || [];
					if (u[key].indexOf(o) == -1) u[key].push(o);
				});
			});

			for (var oj=0, attr; attr = modctx.attributes_by_nation[oj];  oj++) {
				if (parseInt(attr.nation_number) == o.id) {
					//var attribute = modctx.attributes_lookup[parseInt(attr.attribute_record_id)];
					if (attr.attribute == "314") {
						if (u.id == attr.raw_value) {
							u.cheapgod20 = u.cheapgod20 || [];
							u.cheapgod20.push(o);
						}
					}
					if (attr.attribute == "315") {
						if (u.id == attr.raw_value) {
							u.cheapgod40 = u.cheapgod40 || [];
							u.cheapgod40.push(o);
						}
					}
				}
			}
		}

		//units from sites
 		o.capunits = [];
		o.capcommanders = [];
 		o.futurecapunits = [];
		o.futurecapcommanders = [];

		var basekey = 'site';
		var arr = o.sites;
		var gemkeys = {F:0,A:0,W:0,E:0,S:0,D:0,N:0,G:0,B:0};
		for (var i=0; i<arr.length; i++) {
			if (!arr[i]) continue;
			var s = modctx.sitelookup[arr[i]];
			if (!s) {
				console.log(basekey+' '+arr[i]+' not found (nation '+o.id+')');
				continue;
			}
			o.capunits = o.capunits.concat(s.units, s.hmon, s.mon);
			o.capcommanders = o.capcommanders.concat(s.commanders, s.hcom, s.com);
			for (k in gemkeys) {
				if (s[k])
				gemkeys[k] += parseInt(s[k]);
			}
		}

		var basekey = 'futuresite';
		var arr = o.futuresites;
		for (var i=0; i<arr.length; i++) {
			if (!arr[i]) continue;
			var s = modctx.sitelookup[arr[i]];
			if (!s) {
				console.log(basekey+' '+arr[i]+' not found (nation '+o.id+')');
				continue;
			}
			o.futurecapunits = o.futurecapunits.concat(s.units, s.hmon, s.mon);
			o.futurecapcommanders = o.futurecapcommanders.concat(s.commanders, s.hcom, s.com);
		}
		
		//remove capunits duplicated in units (etc)
		Utils.arrayDisect(o.capunits, o.units)
		Utils.arrayDisect(o.capcommanders, o.commanders)

		Utils.arrayUnique(o.units);
		Utils.arrayUnique(o.commanders);
		Utils.arrayUnique(o.capunits);
		Utils.arrayUnique(o.capcommanders);
		//should do it..?

		o.gems = '';
		for (k in gemkeys) {
			if (gemkeys[k])
				o.gems  +=  '+'+ String(gemkeys[k]) + k;
		}
	}

	for (var oi=0, o;  o= modctx.nationdata[oi];  oi++) {
		//////////////////////////////////////////////////
		// associate units with this nation
		//  if unit is already associated with a nation it creates a duplicate (with incremented id: +.01)
		/////////////////////////////////////////////////
		var iterations = {
			'unit': o.units,
			'commander': o.commanders,
			'cmdr (foreign)': o.foreigncommanders,
			'unit (foreign)': o.foreignunits,
			'unit (forest)': o.forestrec,
			'cmdr (forest)': o.forestcom,
			'unit (mountain)': o.mountainrec,
			'cmdr (mountain)': o.mountaincom,
			'unit (swamp)': o.swamprec,
			'cmdr (swamp)': o.swampcom,
			'unit (waste)': o.wasterec,
			'cmdr (waste)': o.wastecom,
			'unit (cave)': o.caverec,
			'cmdr (cave)': o.cavecom,
			'unit (coast)': o.coastrec,
			'cmdr (coast)': o.coastcom,
			'unit (plains)': o.plainsrec,
			'cmdr (plains)': o.plainscom,
			'unit (land)': o.landunit,
			'cmdr (land)': o.landcom,
			'hero (unique)': o.heroes,
			'hero (multi)': o.multiheroes,
			'unit (u-water)': o.uwunit,
			'cmdr (u-water)': o.uwcom,
			'unit (cap only)': o.capunits,
			'cmdr (cap only)': o.capcommanders,
			'unit (future cap only)': o.futurecapunits,
			'cmdr (future cap only)': o.futurecapcommanders
		}
		for (var basekey in iterations) {
			var arr = iterations[basekey];
			for (var i=0; i<arr.length; i++) {
				if (!arr[i]) continue;
				var u = modctx.unitlookup[arr[i]];
				//~ if (!u) {
					//~ console.log(basekey+' '+arr[i]+' not found (nation '+o.id+')');
					//~ continue;
				//~ }
				//~ if ((u.nation && u.nation!=o) || (u.type && u.type!=basekey))
					//~ u = modctx.cloneUnit(u);
				//~
				//~ u.type = basekey;
				//~ u.nation = o;
				//~ u.nationname = o.shortname;
				//~ delete u.nations;

			///////////////////////////////
				if (!u) {
					console.log(basekey+' '+arr[i]+' not found (nation '+o.id+')');
					continue;
				}
				if (u.typechar && u.typechar!=basekey) {
					//find right version of this unit
					var newu = modctx.getUnitOfType(u, basekey);
					if (newu) u = newu;
					else {
						u = modctx.cloneUnit(u);
						u.nations = {};
						u.eracodes = {};
					}
				}
				u.typechar = basekey;
				if (u.typechar.indexOf('unit') != -1) {
					if (!u.type || u.type == 'c') {
						u.type = 'u';
						MUnit.autocalc(u);
					}
				} else {
					if (!u.type || u.type == 'u') {
						u.type = 'c';
						MUnit.autocalc(u);
					}
				}
				u.nations = u.nations || {};
				if (u.nations[o.id]) continue;

				u.nations[o.id] = o;
				u.eracodes = u.eracodes || {};
				u.eracodes[o.eracode] = true;

				//nationname
				var ncount=0; for (var k in u.nations) ncount++;
				if (ncount == 1)
					u.nationname = o.shortname;
				else
					u.nationname = 'various ('+ncount+')';

				// Marverni gets Iron Boars
				if (parseInt(o.id) == 8) {
					var ironBoar = modctx.unitlookup[1808];
					ironBoar.nationname = o.shortname;
				}
			}
		}
	}
	//fill nation selection box
	var h='';
	for (var era=1; era<=3; era++) {
		h+='<option disabled=disabled>-- '+modconstants.eranames[era]+' --</option>\n';
		for (var oi=0; oi<modctx.nationdata.length; oi++) {
			var o = modctx.nationdata[oi];
			if (o.era == era) {
				h+='<option value="'+o.id+'" title="nation '+o.id+'">'+o.fullname+'</option>\n';
			}
		}
	}
	$('select.nation').append($(h));

}

MNation.nationSummary = function(hsh) {
	var names = [];

	for (k in hsh) {
		names.push( hsh[k].shortname );
	}
	if (names.length == 0) return '';

	if (names.length == 1)
		return names[0];

	else return '<span title="'+names.join(',  \n')+'">Various ('+names.length+')</span>';
}

MNation.nationUnitRefs = function(hsh) {
	var refs = [], longRefs = [], eras = [], singlename = null;

	var k;
	for (k in hsh) {
		refs.push( Utils.ref('nation '+hsh[k].id, hsh[k].eracode || hsh[k].name) );
		longRefs.push( Utils.ref('nation '+hsh[k].id, hsh[k].shortname) );

		var name = hsh[k].name;
		singlename = (name==singlename || !singlename) ? name : -1;
	}
	if (refs.length == 0) return '';

	if (refs.length == 1)
		return Utils.ref('nation '+hsh[k].id, hsh[k].shortname);

	if (refs.length > 1 && singlename != -1) {
		return refs.join(', ') +' '+ singlename;
	}

	if (refs.length <= 3)
		return longRefs.join(',&nbsp; ')

	return MNation.nationSummary(hsh).replace('Various ','Various nations');
}

MNation.renderOverlay = function(o) {
	//template
	var h=''
	h+='<div class="nation overlay-contents"'+(o.eracode ? DMI.CardTheme.nation(o) : '')+'> ';

	//header
	h+='	<div class="overlay-header" title="nation id: '+o.id+'"> ';
	h+=' 		<input class="overlay-pin" type="image" src="images/PinPageTrns.png" title="unpin" />';
	h+='		<div class="h2replace">'+o.fullname+'</div> ';
	h+='	</div>';

	//mid
	h+='	<div class="overlay-main">';
	h+='		<div class="hidden-block">Nation #:'+o.id+'</div>';
	h+='		<div> '+Format.Gems(o.gems)+'</div>';
	if (o.eracode) h+='	<p style="margin:0.4em 0 0 0"><a class="nation-overview-link" data-nation="'+o.id+'">open nation overview</a></p>';

	//wikilink
	h+='		<div class="overlay-wiki-link non-content" style="clear:both;">' + Utils.wikiLink(o.epithet || o.name) + '</div>';

	//modded
	if (o.modded) {
		h+='	<div class="modded hidden-block">' + Utils.renderModded(o) +'</div>';
	}
	h+='	</div>';

	h+='</div> ';

	return h;
}

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));
