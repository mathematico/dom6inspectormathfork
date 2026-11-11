// generated_commands.js - mod command coverage recovered from Dominions6.exe (REA + Ghidra).
//
// Every command the game's own mod parser accepts is registered here when dom6inspector's
// hand-written tables do not already define it. Handlers are deliberately tolerant: the
// inspector's own helpers throw on an unexpected argument type, but for commands whose exact
// signature we only know roughly, a hard failure would reject a valid mod. Existing handlers
// always win - this file only fills gaps.
//
// spec: 0 = no argument, 1 = number, 2 = two numbers, 3 = string, 5 = number or string.
// attribute key/min/max columns (commented per command) come from the keyed-command table
// in the binary (FUN_1402578a0).
(function (DMI, $, undefined) {
	var modctx = DMI.modctx;
	if (!modctx) return;

	function num(a) {
		if (a.n1 !== undefined && a.n1 !== null && a.n1 !== '') return parseInt(a.n1, 10);
		if (a.s !== undefined && a.s !== null) { var v = parseInt($.trim(a.s), 10); if (!isNaN(v)) return v; }
		return a.n1;
	}
	function two(a) {
		var v = num(a);
		if (a.n2 !== undefined && a.n2 !== null && a.n2 !== '') return v + ' ' + a.n2;
		return v;
	}
	function str(a) {
		if (a.s !== undefined && a.s !== null) return $.trim(a.s);
		return a.n1;
	}
	function tolerant(a) {
		if (a.s !== undefined && a.s !== null) { var v = parseInt($.trim(a.s), 10); return isNaN(v) ? $.trim(a.s) : v; }
		return a.n1;
	}
	var BUILDERS = [function () { return '1'; }, num, two, str, null, tolerant];

	var SPEC = {
		unit: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addforeigncom: 1,
			addforeignunit: 1,
			addgod: 1,
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addreccom: 1,
			addrecunit: 1,
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airrange: 1,  // key 41, range -100..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allrange: 1,  // range -100..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			astralrange: 1,  // key 44, range -100..
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum1: 1,  // key 436, range 18446744069414484320..
			batstartsum1d3: 1,  // key 690, range 18446744069414484320..
			batstartsum1d6: 1,  // key 441, range 18446744069414484320..
			batstartsum2: 1,  // key 437, range 18446744069414484320..
			batstartsum2d6: 1,  // key 442, range 18446744069414484320..
			batstartsum3: 1,  // key 438, range 18446744069414484320..
			batstartsum3d6: 1,  // key 443, range 18446744069414484320..
			batstartsum4: 1,  // key 439, range 18446744069414484320..
			batstartsum4d6: 1,  // key 444, range 18446744069414484320..
			batstartsum5: 1,  // key 440, range 18446744069414484320..
			batstartsum5d6: 1,  // key 445, range 18446744069414484320..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1: 1,  // key 395, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesum2: 1,  // key 396, range 18446744069414484320..
			battlesum3: 1,  // key 397, range 18446744069414484320..
			battlesum4: 1,  // key 398, range 18446744069414484320..
			battlesum5: 1,  // key 399, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodrange: 1,  // key 48, range -100..
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			cleardef: 5,
			cleargods: 1,
			clearnation: 5,
			clearrec: 5,
			clearsites: 5,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyarmor: 1,
			copyitem: 1,
			copysite: 1,
			copyspell: 1,
			copyweapon: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrange: 1,  // key 45, range -100..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			decscale: 1,  // key 473, range ..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			delgod: 1,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			disableoldnations: 5,
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			earthrange: 1,  // key 43, range -100..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			elementrange: 1,  // key 49, range -100..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			firerange: 1,  // key 40, range -100..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gems: 2,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero1: 1,
			hero10: 1,
			hero2: 1,
			hero3: 1,
			hero4: 1,
			hero5: 1,
			hero6: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horrormark: 1,
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			incscale: 1,  // key 472, range 18446744069414484320..
			incunrest: 1,  // key 223, range -1000..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			mainpath: 1,
			makecrater: 1,  // key 1714, range ..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			nationrebate: 1,  // key 574, range 1..
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			naturerange: 1,  // key 46, range -100..
			newarmor: 1,
			newitem: 5,
			newnation: 1,
			newspell: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			nolandtrace: 1,  // key 706, range ..
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			path: 2,
			pathcost: 1,
			pathlevel: 2,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			restricted: 1,
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondarypath: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectevent: 1,
			selectnametype: 5,
			selectpoptype: 5,
			selectspell: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			sorceryrange: 1,  // range -100..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startsite: 5,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			type: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			waterrange: 1,  // key 42, range -100..
			watershape: 1,  // key 246, range 18446744069414484320..
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
		spell: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addforeigncom: 1,
			addforeignunit: 1,
			addgod: 1,
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addreccom: 1,
			addrecunit: 1,
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airrange: 1,  // key 41, range -100..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allrange: 1,  // range -100..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			astralrange: 1,  // key 44, range -100..
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum1: 1,  // key 436, range 18446744069414484320..
			batstartsum1d3: 1,  // key 690, range 18446744069414484320..
			batstartsum1d6: 1,  // key 441, range 18446744069414484320..
			batstartsum2: 1,  // key 437, range 18446744069414484320..
			batstartsum2d6: 1,  // key 442, range 18446744069414484320..
			batstartsum3: 1,  // key 438, range 18446744069414484320..
			batstartsum3d6: 1,  // key 443, range 18446744069414484320..
			batstartsum4: 1,  // key 439, range 18446744069414484320..
			batstartsum4d6: 1,  // key 444, range 18446744069414484320..
			batstartsum5: 1,  // key 440, range 18446744069414484320..
			batstartsum5d6: 1,  // key 445, range 18446744069414484320..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1: 1,  // key 395, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesum2: 1,  // key 396, range 18446744069414484320..
			battlesum3: 1,  // key 397, range 18446744069414484320..
			battlesum4: 1,  // key 398, range 18446744069414484320..
			battlesum5: 1,  // key 399, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodrange: 1,  // key 48, range -100..
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			cleararmor: 1,
			cleardef: 5,
			cleargods: 1,
			clearmagic: 1,
			clearnation: 5,
			clearrec: 5,
			clearsites: 5,
			clearspec: 1,
			clearweapons: 1,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyarmor: 1,
			copyitem: 1,
			copysite: 1,
			copyspr: 1,
			copystats: 1,
			copyweapon: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrange: 1,  // key 45, range -100..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			decscale: 1,  // key 473, range ..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			delgod: 1,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			disableoldnations: 5,
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			domsummon: 1,  // key 107, range 18446744069414484320..
			domsummon2: 1,  // key 241, range 18446744069414484320..
			domsummon20: 1,  // key 219, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			earthrange: 1,  // key 43, range -100..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			elementrange: 1,  // key 49, range -100..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			expertleader: 1,
			expertmagicleader: 1,
			expertundeadleader: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			firerange: 1,  // key 40, range -100..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gemprod: 1,
			gems: 2,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			goodleader: 1,
			goodmagicleader: 1,
			goodundeadleader: 1,
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero1: 1,
			hero10: 1,
			hero2: 1,
			hero3: 1,
			hero4: 1,
			hero5: 1,
			hero6: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homerealm: 1,  // key 602, range 18446744069414484320..
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horrormark: 1,
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			incscale: 1,  // key 472, range 18446744069414484320..
			incunrest: 1,  // key 223, range -1000..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			itemslots: 1,
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magicboost: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			mainpath: 1,
			makecrater: 1,  // key 1714, range ..
			makemonsters1: 1,  // key 164, range 18446744069414484320..
			makemonsters2: 1,  // key 165, range 18446744069414484320..
			makemonsters3: 1,  // key 166, range 18446744069414484320..
			makemonsters4: 1,  // key 167, range 18446744069414484320..
			makemonsters5: 1,  // key 168, range 18446744069414484320..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			monpresentrec: 1,  // key 586, range 18446744069414484320..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			nationrebate: 1,  // key 574, range 1..
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			naturerange: 1,  // key 46, range -100..
			newarmor: 1,
			newitem: 5,
			newnation: 1,
			newspell: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			noitem: 1,
			nolandtrace: 1,  // key 706, range ..
			noleader: 1,
			nomagicleader: 1,
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nospiritform: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			noundeadleader: 1,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			okleader: 1,
			okmagicleader: 1,
			okundeadleader: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			ownsmonrec: 1,  // key 587, range 18446744069414484320..
			pathcost: 1,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			poorleader: 1,
			poormagicleader: 1,
			poorundeadleader: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			raredomsummon: 1,  // key 417, range 18446744069414484320..
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			ressize: 1,  // key 265, range 1..
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailing: 1,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondarypath: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectevent: 1,
			selectnametype: 5,
			selectpoptype: 5,
			selectspell: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			size: 1,
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			sorceryrange: 1,  // range -100..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spr2: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startdom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startsite: 5,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			summon1: 1,  // key 139, range 18446744069414484320..
			summon2: 1,  // key 140, range 18446744069414484320..
			summon3: 1,  // key 141, range 18446744069414484320..
			summon4: 1,  // key 142, range 18446744069414484320..
			summon5: 1,  // key 143, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			superiorleader: 1,
			superiormagicleader: 1,
			superiorundeadleader: 1,
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			type: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unmountedspr1: 1,
			unmountedspr2: 1,
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			waterrange: 1,  // key 42, range -100..
			watershape: 1,  // key 246, range 18446744069414484320..
			weapon: 1,
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
		wpn: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addforeigncom: 1,
			addforeignunit: 1,
			addgod: 1,
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addreccom: 1,
			addrecunit: 1,
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airrange: 1,  // key 41, range -100..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allrange: 1,  // range -100..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			astralrange: 1,  // key 44, range -100..
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum1: 1,  // key 436, range 18446744069414484320..
			batstartsum1d3: 1,  // key 690, range 18446744069414484320..
			batstartsum1d6: 1,  // key 441, range 18446744069414484320..
			batstartsum2: 1,  // key 437, range 18446744069414484320..
			batstartsum2d6: 1,  // key 442, range 18446744069414484320..
			batstartsum3: 1,  // key 438, range 18446744069414484320..
			batstartsum3d6: 1,  // key 443, range 18446744069414484320..
			batstartsum4: 1,  // key 439, range 18446744069414484320..
			batstartsum4d6: 1,  // key 444, range 18446744069414484320..
			batstartsum5: 1,  // key 440, range 18446744069414484320..
			batstartsum5d6: 1,  // key 445, range 18446744069414484320..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1: 1,  // key 395, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesum2: 1,  // key 396, range 18446744069414484320..
			battlesum3: 1,  // key 397, range 18446744069414484320..
			battlesum4: 1,  // key 398, range 18446744069414484320..
			battlesum5: 1,  // key 399, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodrange: 1,  // key 48, range -100..
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			cleararmor: 1,
			cleardef: 5,
			cleargods: 1,
			clearmagic: 1,
			clearnation: 5,
			clearrec: 5,
			clearsites: 5,
			clearspec: 1,
			clearweapons: 1,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyarmor: 1,
			copyitem: 1,
			copysite: 1,
			copyspell: 1,
			copyspr: 1,
			copystats: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrange: 1,  // key 45, range -100..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			decscale: 1,  // key 473, range ..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			delgod: 1,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			disableoldnations: 5,
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			domsummon: 1,  // key 107, range 18446744069414484320..
			domsummon2: 1,  // key 241, range 18446744069414484320..
			domsummon20: 1,  // key 219, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			earthrange: 1,  // key 43, range -100..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			elementrange: 1,  // key 49, range -100..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			expertleader: 1,
			expertmagicleader: 1,
			expertundeadleader: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			firerange: 1,  // key 40, range -100..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gemprod: 1,
			gems: 2,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			goodleader: 1,
			goodmagicleader: 1,
			goodundeadleader: 1,
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero1: 1,
			hero10: 1,
			hero2: 1,
			hero3: 1,
			hero4: 1,
			hero5: 1,
			hero6: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homerealm: 1,  // key 602, range 18446744069414484320..
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horrormark: 1,
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			incscale: 1,  // key 472, range 18446744069414484320..
			incunrest: 1,  // key 223, range -1000..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			itemslots: 1,
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magicboost: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			mainpath: 1,
			makecrater: 1,  // key 1714, range ..
			makemonsters1: 1,  // key 164, range 18446744069414484320..
			makemonsters2: 1,  // key 165, range 18446744069414484320..
			makemonsters3: 1,  // key 166, range 18446744069414484320..
			makemonsters4: 1,  // key 167, range 18446744069414484320..
			makemonsters5: 1,  // key 168, range 18446744069414484320..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			monpresentrec: 1,  // key 586, range 18446744069414484320..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			nationrebate: 1,  // key 574, range 1..
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			naturerange: 1,  // key 46, range -100..
			newarmor: 1,
			newitem: 5,
			newnation: 1,
			newspell: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			noitem: 1,
			nolandtrace: 1,  // key 706, range ..
			noleader: 1,
			nomagicleader: 1,
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nospiritform: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			noundeadleader: 1,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			okleader: 1,
			okmagicleader: 1,
			okundeadleader: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			ownsmonrec: 1,  // key 587, range 18446744069414484320..
			path: 2,
			pathcost: 1,
			pathlevel: 2,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			poorleader: 1,
			poormagicleader: 1,
			poorundeadleader: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			raredomsummon: 1,  // key 417, range 18446744069414484320..
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			ressize: 1,  // key 265, range 1..
			restricted: 1,
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailing: 1,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondarypath: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectevent: 1,
			selectnametype: 5,
			selectpoptype: 5,
			selectspell: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			size: 1,
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			sorceryrange: 1,  // range -100..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spr2: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startdom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startsite: 5,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			summon1: 1,  // key 139, range 18446744069414484320..
			summon2: 1,  // key 140, range 18446744069414484320..
			summon3: 1,  // key 141, range 18446744069414484320..
			summon4: 1,  // key 142, range 18446744069414484320..
			summon5: 1,  // key 143, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			superiorleader: 1,
			superiormagicleader: 1,
			superiorundeadleader: 1,
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			type: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unmountedspr1: 1,
			unmountedspr2: 1,
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			waterrange: 1,  // key 42, range -100..
			watershape: 1,  // key 246, range 18446744069414484320..
			weapon: 1,
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
		item: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addforeigncom: 1,
			addforeignunit: 1,
			addgod: 1,
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addreccom: 1,
			addrecunit: 1,
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airrange: 1,  // key 41, range -100..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allrange: 1,  // range -100..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			astralrange: 1,  // key 44, range -100..
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodrange: 1,  // key 48, range -100..
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			clear: 1,
			cleararmor: 1,
			cleardef: 5,
			cleargods: 1,
			clearmagic: 1,
			clearnation: 5,
			clearrec: 5,
			clearsites: 5,
			clearspec: 1,
			clearweapons: 1,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyarmor: 1,
			copysite: 1,
			copyspell: 1,
			copyspr: 1,
			copystats: 1,
			copyweapon: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrange: 1,  // key 45, range -100..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			decscale: 1,  // key 473, range ..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			delgod: 1,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			disableoldnations: 5,
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			domsummon: 1,  // key 107, range 18446744069414484320..
			domsummon2: 1,  // key 241, range 18446744069414484320..
			domsummon20: 1,  // key 219, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			earthrange: 1,  // key 43, range -100..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			elementrange: 1,  // key 49, range -100..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			expertleader: 1,
			expertmagicleader: 1,
			expertundeadleader: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			firerange: 1,  // key 40, range -100..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gemprod: 1,
			gems: 2,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			goodleader: 1,
			goodmagicleader: 1,
			goodundeadleader: 1,
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero1: 1,
			hero10: 1,
			hero2: 1,
			hero3: 1,
			hero4: 1,
			hero5: 1,
			hero6: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homerealm: 1,  // key 602, range 18446744069414484320..
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horrormark: 1,
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			incscale: 1,  // key 472, range 18446744069414484320..
			incunrest: 1,  // key 223, range -1000..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			itemslots: 1,
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			makecrater: 1,  // key 1714, range ..
			makemonsters1: 1,  // key 164, range 18446744069414484320..
			makemonsters2: 1,  // key 165, range 18446744069414484320..
			makemonsters3: 1,  // key 166, range 18446744069414484320..
			makemonsters4: 1,  // key 167, range 18446744069414484320..
			makemonsters5: 1,  // key 168, range 18446744069414484320..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			monpresentrec: 1,  // key 586, range 18446744069414484320..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			naturerange: 1,  // key 46, range -100..
			newarmor: 1,
			newitem: 5,
			newnation: 1,
			newspell: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			noitem: 1,
			nolandtrace: 1,  // key 706, range ..
			noleader: 1,
			nomagicleader: 1,
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nospiritform: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			noundeadleader: 1,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			okleader: 1,
			okmagicleader: 1,
			okundeadleader: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			ownsmonrec: 1,  // key 587, range 18446744069414484320..
			path: 2,
			pathcost: 1,
			pathlevel: 2,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			poorleader: 1,
			poormagicleader: 1,
			poorundeadleader: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			raredomsummon: 1,  // key 417, range 18446744069414484320..
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			ressize: 1,  // key 265, range 1..
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailing: 1,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectevent: 1,
			selectnametype: 5,
			selectpoptype: 5,
			selectspell: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			size: 1,
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			sorceryrange: 1,  // range -100..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spr2: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startdom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startsite: 5,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			summon1: 1,  // key 139, range 18446744069414484320..
			summon2: 1,  // key 140, range 18446744069414484320..
			summon3: 1,  // key 141, range 18446744069414484320..
			summon4: 1,  // key 142, range 18446744069414484320..
			summon5: 1,  // key 143, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			superiorleader: 1,
			superiormagicleader: 1,
			superiorundeadleader: 1,
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unmountedspr1: 1,
			unmountedspr2: 1,
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			waterrange: 1,  // key 42, range -100..
			watershape: 1,  // key 246, range 18446744069414484320..
			weapon: 1,
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
		armor: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addforeigncom: 1,
			addforeignunit: 1,
			addgod: 1,
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addreccom: 1,
			addrecunit: 1,
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airrange: 1,  // key 41, range -100..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allrange: 1,  // range -100..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			astralrange: 1,  // key 44, range -100..
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum1: 1,  // key 436, range 18446744069414484320..
			batstartsum1d3: 1,  // key 690, range 18446744069414484320..
			batstartsum1d6: 1,  // key 441, range 18446744069414484320..
			batstartsum2: 1,  // key 437, range 18446744069414484320..
			batstartsum2d6: 1,  // key 442, range 18446744069414484320..
			batstartsum3: 1,  // key 438, range 18446744069414484320..
			batstartsum3d6: 1,  // key 443, range 18446744069414484320..
			batstartsum4: 1,  // key 439, range 18446744069414484320..
			batstartsum4d6: 1,  // key 444, range 18446744069414484320..
			batstartsum5: 1,  // key 440, range 18446744069414484320..
			batstartsum5d6: 1,  // key 445, range 18446744069414484320..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1: 1,  // key 395, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesum2: 1,  // key 396, range 18446744069414484320..
			battlesum3: 1,  // key 397, range 18446744069414484320..
			battlesum4: 1,  // key 398, range 18446744069414484320..
			battlesum5: 1,  // key 399, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodrange: 1,  // key 48, range -100..
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			cleararmor: 1,
			cleardef: 5,
			cleargods: 1,
			clearmagic: 1,
			clearnation: 5,
			clearrec: 5,
			clearsites: 5,
			clearspec: 1,
			clearweapons: 1,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyitem: 1,
			copysite: 1,
			copyspell: 1,
			copyspr: 1,
			copystats: 1,
			copyweapon: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrange: 1,  // key 45, range -100..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			decscale: 1,  // key 473, range ..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			delgod: 1,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			disableoldnations: 5,
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			domsummon: 1,  // key 107, range 18446744069414484320..
			domsummon2: 1,  // key 241, range 18446744069414484320..
			domsummon20: 1,  // key 219, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			earthrange: 1,  // key 43, range -100..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			elementrange: 1,  // key 49, range -100..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			expertleader: 1,
			expertmagicleader: 1,
			expertundeadleader: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			firerange: 1,  // key 40, range -100..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gemprod: 1,
			gems: 2,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			goodleader: 1,
			goodmagicleader: 1,
			goodundeadleader: 1,
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero1: 1,
			hero10: 1,
			hero2: 1,
			hero3: 1,
			hero4: 1,
			hero5: 1,
			hero6: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homerealm: 1,  // key 602, range 18446744069414484320..
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horrormark: 1,
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			incscale: 1,  // key 472, range 18446744069414484320..
			incunrest: 1,  // key 223, range -1000..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			itemslots: 1,
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magicboost: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			mainpath: 1,
			makecrater: 1,  // key 1714, range ..
			makemonsters1: 1,  // key 164, range 18446744069414484320..
			makemonsters2: 1,  // key 165, range 18446744069414484320..
			makemonsters3: 1,  // key 166, range 18446744069414484320..
			makemonsters4: 1,  // key 167, range 18446744069414484320..
			makemonsters5: 1,  // key 168, range 18446744069414484320..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			monpresentrec: 1,  // key 586, range 18446744069414484320..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			nationrebate: 1,  // key 574, range 1..
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			naturerange: 1,  // key 46, range -100..
			newarmor: 1,
			newitem: 5,
			newnation: 1,
			newspell: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			noitem: 1,
			nolandtrace: 1,  // key 706, range ..
			noleader: 1,
			nomagicleader: 1,
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nospiritform: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			noundeadleader: 1,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			okleader: 1,
			okmagicleader: 1,
			okundeadleader: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			ownsmonrec: 1,  // key 587, range 18446744069414484320..
			path: 2,
			pathcost: 1,
			pathlevel: 2,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			poorleader: 1,
			poormagicleader: 1,
			poorundeadleader: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			raredomsummon: 1,  // key 417, range 18446744069414484320..
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			ressize: 1,  // key 265, range 1..
			restricted: 1,
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailing: 1,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondarypath: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectevent: 1,
			selectnametype: 5,
			selectpoptype: 5,
			selectspell: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			size: 1,
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			sorceryrange: 1,  // range -100..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spr2: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startdom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startsite: 5,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			summon1: 1,  // key 139, range 18446744069414484320..
			summon2: 1,  // key 140, range 18446744069414484320..
			summon3: 1,  // key 141, range 18446744069414484320..
			summon4: 1,  // key 142, range 18446744069414484320..
			summon5: 1,  // key 143, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			superiorleader: 1,
			superiormagicleader: 1,
			superiorundeadleader: 1,
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			type: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unmountedspr1: 1,
			unmountedspr2: 1,
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			waterrange: 1,  // key 42, range -100..
			watershape: 1,  // key 246, range 18446744069414484320..
			weapon: 1,
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
		nation: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airrange: 1,  // key 41, range -100..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allrange: 1,  // range -100..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			astralrange: 1,  // key 44, range -100..
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum1: 1,  // key 436, range 18446744069414484320..
			batstartsum1d3: 1,  // key 690, range 18446744069414484320..
			batstartsum1d6: 1,  // key 441, range 18446744069414484320..
			batstartsum2: 1,  // key 437, range 18446744069414484320..
			batstartsum2d6: 1,  // key 442, range 18446744069414484320..
			batstartsum3: 1,  // key 438, range 18446744069414484320..
			batstartsum3d6: 1,  // key 443, range 18446744069414484320..
			batstartsum4: 1,  // key 439, range 18446744069414484320..
			batstartsum4d6: 1,  // key 444, range 18446744069414484320..
			batstartsum5: 1,  // key 440, range 18446744069414484320..
			batstartsum5d6: 1,  // key 445, range 18446744069414484320..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1: 1,  // key 395, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesum2: 1,  // key 396, range 18446744069414484320..
			battlesum3: 1,  // key 397, range 18446744069414484320..
			battlesum4: 1,  // key 398, range 18446744069414484320..
			battlesum5: 1,  // key 399, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodrange: 1,  // key 48, range -100..
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			cleararmor: 1,
			cleardef: 5,
			cleargods: 1,
			clearmagic: 1,
			clearspec: 1,
			clearweapons: 1,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyarmor: 1,
			copyitem: 1,
			copysite: 1,
			copyspell: 1,
			copyspr: 1,
			copystats: 1,
			copyweapon: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrange: 1,  // key 45, range -100..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			decscale: 1,  // key 473, range ..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			disableoldnations: 5,
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			domsummon: 1,  // key 107, range 18446744069414484320..
			domsummon2: 1,  // key 241, range 18446744069414484320..
			domsummon20: 1,  // key 219, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			earthrange: 1,  // key 43, range -100..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			elementrange: 1,  // key 49, range -100..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			expertleader: 1,
			expertmagicleader: 1,
			expertundeadleader: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			firerange: 1,  // key 40, range -100..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gemprod: 1,
			gems: 2,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			goodleader: 1,
			goodmagicleader: 1,
			goodundeadleader: 1,
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero10: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horrormark: 1,
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			incscale: 1,  // key 472, range 18446744069414484320..
			incunrest: 1,  // key 223, range -1000..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			itemslots: 1,
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magicboost: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			mainpath: 1,
			makecrater: 1,  // key 1714, range ..
			makemonsters1: 1,  // key 164, range 18446744069414484320..
			makemonsters2: 1,  // key 165, range 18446744069414484320..
			makemonsters3: 1,  // key 166, range 18446744069414484320..
			makemonsters4: 1,  // key 167, range 18446744069414484320..
			makemonsters5: 1,  // key 168, range 18446744069414484320..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			monpresentrec: 1,  // key 586, range 18446744069414484320..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			name: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			nationrebate: 1,  // key 574, range 1..
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			naturerange: 1,  // key 46, range -100..
			newarmor: 1,
			newitem: 5,
			newnation: 1,
			newspell: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			noitem: 1,
			nolandtrace: 1,  // key 706, range ..
			noleader: 1,
			nomagicleader: 1,
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nospiritform: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			noundeadleader: 1,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			okleader: 1,
			okmagicleader: 1,
			okundeadleader: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			ownsmonrec: 1,  // key 587, range 18446744069414484320..
			path: 2,
			pathcost: 1,
			pathlevel: 2,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			poorleader: 1,
			poormagicleader: 1,
			poorundeadleader: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			raredomsummon: 1,  // key 417, range 18446744069414484320..
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			ressize: 1,  // key 265, range 1..
			restricted: 1,
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailing: 1,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondarypath: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectevent: 1,
			selectnametype: 5,
			selectpoptype: 5,
			selectspell: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			size: 1,
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			sorceryrange: 1,  // range -100..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spr2: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startdom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			summon1: 1,  // key 139, range 18446744069414484320..
			summon2: 1,  // key 140, range 18446744069414484320..
			summon3: 1,  // key 141, range 18446744069414484320..
			summon4: 1,  // key 142, range 18446744069414484320..
			summon5: 1,  // key 143, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			superiorleader: 1,
			superiormagicleader: 1,
			superiorundeadleader: 1,
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			type: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unmountedspr1: 1,
			unmountedspr2: 1,
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			waterrange: 1,  // key 42, range -100..
			watershape: 1,  // key 246, range 18446744069414484320..
			weapon: 1,
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
		site: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addforeigncom: 1,
			addforeignunit: 1,
			addgod: 1,
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addreccom: 1,
			addrecunit: 1,
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum1: 1,  // key 436, range 18446744069414484320..
			batstartsum1d3: 1,  // key 690, range 18446744069414484320..
			batstartsum1d6: 1,  // key 441, range 18446744069414484320..
			batstartsum2: 1,  // key 437, range 18446744069414484320..
			batstartsum2d6: 1,  // key 442, range 18446744069414484320..
			batstartsum3: 1,  // key 438, range 18446744069414484320..
			batstartsum3d6: 1,  // key 443, range 18446744069414484320..
			batstartsum4: 1,  // key 439, range 18446744069414484320..
			batstartsum4d6: 1,  // key 444, range 18446744069414484320..
			batstartsum5: 1,  // key 440, range 18446744069414484320..
			batstartsum5d6: 1,  // key 445, range 18446744069414484320..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1: 1,  // key 395, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesum2: 1,  // key 396, range 18446744069414484320..
			battlesum3: 1,  // key 397, range 18446744069414484320..
			battlesum4: 1,  // key 398, range 18446744069414484320..
			battlesum5: 1,  // key 399, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			cleararmor: 1,
			cleardef: 5,
			cleargods: 1,
			clearmagic: 1,
			clearnation: 5,
			clearrec: 5,
			clearsites: 5,
			clearspec: 1,
			clearweapons: 1,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyarmor: 1,
			copyitem: 1,
			copyspell: 1,
			copyspr: 1,
			copystats: 1,
			copyweapon: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			delgod: 1,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			disableoldnations: 5,
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			domsummon: 1,  // key 107, range 18446744069414484320..
			domsummon2: 1,  // key 241, range 18446744069414484320..
			domsummon20: 1,  // key 219, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			expertleader: 1,
			expertmagicleader: 1,
			expertundeadleader: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gemprod: 1,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			goodleader: 1,
			goodmagicleader: 1,
			goodundeadleader: 1,
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero1: 1,
			hero10: 1,
			hero2: 1,
			hero3: 1,
			hero4: 1,
			hero5: 1,
			hero6: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homerealm: 1,  // key 602, range 18446744069414484320..
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			itemslots: 1,
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magicboost: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			mainpath: 1,
			makecrater: 1,  // key 1714, range ..
			makemonsters1: 1,  // key 164, range 18446744069414484320..
			makemonsters2: 1,  // key 165, range 18446744069414484320..
			makemonsters3: 1,  // key 166, range 18446744069414484320..
			makemonsters4: 1,  // key 167, range 18446744069414484320..
			makemonsters5: 1,  // key 168, range 18446744069414484320..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			monpresentrec: 1,  // key 586, range 18446744069414484320..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			nationrebate: 1,  // key 574, range 1..
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			newarmor: 1,
			newitem: 5,
			newnation: 1,
			newspell: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			noitem: 1,
			nolandtrace: 1,  // key 706, range ..
			noleader: 1,
			nomagicleader: 1,
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nospiritform: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			noundeadleader: 1,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			okleader: 1,
			okmagicleader: 1,
			okundeadleader: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			ownsmonrec: 1,  // key 587, range 18446744069414484320..
			pathcost: 1,
			pathlevel: 2,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			poorleader: 1,
			poormagicleader: 1,
			poorundeadleader: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			raredomsummon: 1,  // key 417, range 18446744069414484320..
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			ressize: 1,  // key 265, range 1..
			restricted: 1,
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailing: 1,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondarypath: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectevent: 1,
			selectnametype: 5,
			selectpoptype: 5,
			selectspell: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			size: 1,
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spr2: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startdom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startsite: 5,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			summon1: 1,  // key 139, range 18446744069414484320..
			summon2: 1,  // key 140, range 18446744069414484320..
			summon3: 1,  // key 141, range 18446744069414484320..
			summon4: 1,  // key 142, range 18446744069414484320..
			summon5: 1,  // key 143, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			superiorleader: 1,
			superiormagicleader: 1,
			superiorundeadleader: 1,
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			type: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unmountedspr1: 1,
			unmountedspr2: 1,
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			watershape: 1,  // key 246, range 18446744069414484320..
			weapon: 1,
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
		event: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addforeigncom: 1,
			addforeignunit: 1,
			addgod: 1,
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addreccom: 1,
			addrecunit: 1,
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airrange: 1,  // key 41, range -100..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allrange: 1,  // range -100..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			astralrange: 1,  // key 44, range -100..
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum1: 1,  // key 436, range 18446744069414484320..
			batstartsum1d3: 1,  // key 690, range 18446744069414484320..
			batstartsum1d6: 1,  // key 441, range 18446744069414484320..
			batstartsum2: 1,  // key 437, range 18446744069414484320..
			batstartsum2d6: 1,  // key 442, range 18446744069414484320..
			batstartsum3: 1,  // key 438, range 18446744069414484320..
			batstartsum3d6: 1,  // key 443, range 18446744069414484320..
			batstartsum4: 1,  // key 439, range 18446744069414484320..
			batstartsum4d6: 1,  // key 444, range 18446744069414484320..
			batstartsum5: 1,  // key 440, range 18446744069414484320..
			batstartsum5d6: 1,  // key 445, range 18446744069414484320..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1: 1,  // key 395, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesum2: 1,  // key 396, range 18446744069414484320..
			battlesum3: 1,  // key 397, range 18446744069414484320..
			battlesum4: 1,  // key 398, range 18446744069414484320..
			battlesum5: 1,  // key 399, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodrange: 1,  // key 48, range -100..
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			clear: 1,
			cleararmor: 1,
			cleardef: 5,
			cleargods: 1,
			clearmagic: 1,
			clearnation: 5,
			clearrec: 5,
			clearsites: 5,
			clearspec: 1,
			clearweapons: 1,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyarmor: 1,
			copyitem: 1,
			copysite: 1,
			copyspell: 1,
			copyspr: 1,
			copystats: 1,
			copyweapon: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrange: 1,  // key 45, range -100..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			decscale: 1,  // key 473, range ..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			delgod: 1,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			disableoldnations: 5,
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			domsummon: 1,  // key 107, range 18446744069414484320..
			domsummon2: 1,  // key 241, range 18446744069414484320..
			domsummon20: 1,  // key 219, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			earthrange: 1,  // key 43, range -100..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			elementrange: 1,  // key 49, range -100..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			expertleader: 1,
			expertmagicleader: 1,
			expertundeadleader: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			firerange: 1,  // key 40, range -100..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gemprod: 1,
			gems: 2,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			goodleader: 1,
			goodmagicleader: 1,
			goodundeadleader: 1,
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero1: 1,
			hero10: 1,
			hero2: 1,
			hero3: 1,
			hero4: 1,
			hero5: 1,
			hero6: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homerealm: 1,  // key 602, range 18446744069414484320..
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horrormark: 1,
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			incscale: 1,  // key 472, range 18446744069414484320..
			incunrest: 1,  // key 223, range -1000..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			itemslots: 1,
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magicboost: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			mainpath: 1,
			makecrater: 1,  // key 1714, range ..
			makemonsters1: 1,  // key 164, range 18446744069414484320..
			makemonsters2: 1,  // key 165, range 18446744069414484320..
			makemonsters3: 1,  // key 166, range 18446744069414484320..
			makemonsters4: 1,  // key 167, range 18446744069414484320..
			makemonsters5: 1,  // key 168, range 18446744069414484320..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			monpresentrec: 1,  // key 586, range 18446744069414484320..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			name: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			nationrebate: 1,  // key 574, range 1..
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			naturerange: 1,  // key 46, range -100..
			newarmor: 1,
			newitem: 5,
			newnation: 1,
			newspell: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			noitem: 1,
			nolandtrace: 1,  // key 706, range ..
			noleader: 1,
			nomagicleader: 1,
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nospiritform: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			noundeadleader: 1,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			okleader: 1,
			okmagicleader: 1,
			okundeadleader: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			ownsmonrec: 1,  // key 587, range 18446744069414484320..
			path: 2,
			pathcost: 1,
			pathlevel: 2,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			poorleader: 1,
			poormagicleader: 1,
			poorundeadleader: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			raredomsummon: 1,  // key 417, range 18446744069414484320..
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			ressize: 1,  // key 265, range 1..
			restricted: 1,
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailing: 1,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondarypath: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectevent: 1,
			selectnametype: 5,
			selectpoptype: 5,
			selectspell: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			size: 1,
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			sorceryrange: 1,  // range -100..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spr2: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startdom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startsite: 5,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			summon1: 1,  // key 139, range 18446744069414484320..
			summon2: 1,  // key 140, range 18446744069414484320..
			summon3: 1,  // key 141, range 18446744069414484320..
			summon4: 1,  // key 142, range 18446744069414484320..
			summon5: 1,  // key 143, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			superiorleader: 1,
			superiormagicleader: 1,
			superiorundeadleader: 1,
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			type: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unmountedspr1: 1,
			unmountedspr2: 1,
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			waterrange: 1,  // key 42, range -100..
			watershape: 1,  // key 246, range 18446744069414484320..
			weapon: 1,
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
		commands: {
			acid: 5,
			aciddigest: 1,  // key 496, range -5..
			acidres: 1,  // key 202, range -100..
			acidshield: 1,  // key 497, range ..
			addforeigncom: 1,
			addforeignunit: 1,
			addgod: 1,
			addname: 5,
			addrandomage: 1,  // key 317, range 18446744069414484320..
			addreccom: 1,
			addrecunit: 1,
			addupkeep: 1,  // key 589, range 18446744069414574320..
			adeptsacr: 1,  // key 216, range -100..
			aftercloud: 1,
			aftercloudarea: 1,
			aiassmod: 1,  // key 1710, range ..
			aibadlvl: 1,  // key 735, range ..
			ainocast: 1,  // key 742, range ..
			ainorec: 1,  // key 1102, range 1..
			airattuned: 1,  // key 502, range ..
			airelementals: 1,  // key 1081, range -1000..
			airrange: 1,  // key 41, range -100..
			airshield: 1,  // key 208, range -1000..
			aisinglerec: 1,  // key 332, range 1..
			aispellmod: 1,  // key 743, range ..
			alchemy: 1,  // key 132, range -1000..
			allrange: 1,  // range -100..
			allret: 1,  // key 435, range ..
			almostliving: 1,
			almostundead: 1,
			ambidextrous: 1,  // key 217, range -100..
			ammo: 1,
			amphibian: 1,
			amphibious: 5,
			animal: 1,
			animalawe: 1,  // key 646, range -100..
			animated: 1,  // key 1138, range 18446744069414484320..
			aoe: 1,
			ap: 1,
			appetite: 1,  // key 307, range -10..
			aquatic: 1,
			arenagems: 1,
			arenagold: 1,
			armor: 1,
			armornegating: 5,
			armorpiercing: 5,
			assassin: 1,
			assencloc: 1,  // key 1095, range 1..
			astralattuned: 1,  // key 505, range ..
			astralblessbonus: 5,
			astralrange: 1,  // key 44, range -100..
			att: 1,
			autoberserk: 1,  // key 1129, range -1000..
			autobless: 1,  // key 1100, range 1..
			autocompete: 1,  // key 459, range 1..
			autocorpsehealer: 1,  // key 1131, range -1000..
			autodisgrinder: 1,  // key 356, range -100..
			autodishealer: 1,  // key 355, range -100..
			autohealer: 1,  // key 354, range -100..
			autospell: 5,
			autospellrepeat: 1,  // key 133, range -100..
			autumnshape: 1,  // key 592, range 18446744069414484320..
			awe: 1,  // key 105, range -100..
			banefireshield: 1,  // key 222, range -100..
			batstartsum1: 1,  // key 436, range 18446744069414484320..
			batstartsum1d3: 1,  // key 690, range 18446744069414484320..
			batstartsum1d6: 1,  // key 441, range 18446744069414484320..
			batstartsum2: 1,  // key 437, range 18446744069414484320..
			batstartsum2d6: 1,  // key 442, range 18446744069414484320..
			batstartsum3: 1,  // key 438, range 18446744069414484320..
			batstartsum3d6: 1,  // key 443, range 18446744069414484320..
			batstartsum4: 1,  // key 439, range 18446744069414484320..
			batstartsum4d6: 1,  // key 444, range 18446744069414484320..
			batstartsum5: 1,  // key 440, range 18446744069414484320..
			batstartsum5d6: 1,  // key 445, range 18446744069414484320..
			batstartsum6d6: 1,  // key 446, range 18446744069414484320..
			batstartsum7d6: 1,  // key 447, range 18446744069414484320..
			batstartsum8d6: 1,  // key 448, range 18446744069414484320..
			batstartsum9d6: 1,  // key 449, range 18446744069414484320..
			battleshape: 1,  // key 1133, range 18446744069414484320..
			battlesum1: 1,  // key 395, range 18446744069414484320..
			battlesum1d2: 1,  // key 401, range 18446744069414484320..
			battlesum1d3: 1,  // key 402, range 18446744069414484320..
			battlesum2: 1,  // key 396, range 18446744069414484320..
			battlesum3: 1,  // key 397, range 18446744069414484320..
			battlesum4: 1,  // key 398, range 18446744069414484320..
			battlesum5: 1,  // key 399, range 18446744069414484320..
			battlesumwarm: 1,  // key 394, range 18446744069414484320..
			beam: 5,
			beartattoo: 1,  // key 558, range ..
			beastmaster: 1,  // key 369, range -100..
			beauty: 1,  // key 218, range -1000..
			beckon: 1,  // key 247, range -100..
			berserk: 1,  // key 190, range -1000..
			bestowtomount: 1,  // key 1437, range 1..
			bird: 1,
			blessbers: 1,  // key 525, range 1..
			blessbonus: 5,
			blessfly: 1,  // key 240, range 1..
			blind: 1,
			blink: 1,
			bloodattuned: 1,  // key 509, range ..
			bloodblessbonus: 5,
			bloodrange: 1,  // key 48, range -100..
			bloodvengeance: 1,  // key 414, range -100..
			blunt: 5,
			bluntres: 1,
			boartattoo: 1,  // key 561, range ..
			bodyguard: 1,  // key 432, range -100..
			bonus: 1,
			bonusspells: 1,  // key 334, range -100..
			bowstr: 5,
			bravemount: 1,  // key 1024, range -100..
			brief: 5,
			bringeroffortune: 1,  // key 228, range -1000..
			bug: 1,  // key 427, range 1..
			bugreform: 1,  // key 338, range 1..
			bugshape: 1,  // key 340, range 18446744069414484320..
			bugswarmshape: 1,  // key 342, range 18446744069414484320..
			bugswarmuwshape: 1,  // key 343, range 18446744069414484320..
			buguwshape: 1,  // key 341, range 18446744069414484320..
			carcasscollector: 1,  // key 658, range -100..
			castledef: 1,  // key 1118, range -1000..
			casttime: 1,  // key 787, range ..
			cavefortcom: 5,
			caveinc: 5,
			caverecpt: 5,
			caveres: 5,
			champprize: 1,  // key 259, range 1..
			chaospower: 1,  // key 416, range -1000..
			chaosrec: 1,  // key 458, range 18446744069414574320..
			chaosrecscale: 1,  // key 1155, range -5..
			charge: 5,
			chorusmaster: 1,  // key 1110, range 1..
			chorusslave: 1,  // key 1109, range 1..
			cleanshape: 1,  // key 465, range 1..
			clear: 1,
			cleararmor: 1,
			cleardef: 5,
			cleargods: 1,
			clearmagic: 1,
			clearnation: 5,
			clearrec: 5,
			clearsites: 5,
			clearspec: 1,
			clearweapons: 1,
			clumsy: 1,  // key 1013, range -100..
			coastcom: 5,
			coastfortcom: 5,
			coastfortrec: 5,
			coastrec: 5,
			cold: 1,
			coldblood: 1,
			coldifhit: 1,
			coldincome: 1,
			coldpower: 1,  // key 176, range -1000..
			coldrec: 1,  // key 491, range -5..
			coldrecscale: 1,  // key 491, range -5..
			coldres: 1,
			coldsupply: 1,
			color: 1,
			colres: 5,
			combatcaster: 1,  // key 581, range 1..
			command: 1,  // key 157, range -1000..
			commaster: 1,  // key 1106, range 1..
			comslave: 1,  // key 1105, range 1..
			constlevel: 1,
			copyarmor: 1,
			copyitem: 1,
			copysite: 1,
			copyspell: 1,
			copyspr: 1,
			copystats: 1,
			copyweapon: 1,
			coridermnr: 1,  // key 1018, range 18446744069414484320..
			corpseeater: 1,  // key 236, range -1000..
			corpsehealer: 1,  // key 1131, range -1000..
			corpselord: 1,  // key 154, range -100..
			corruptor: 1,  // key 224, range -100..
			crossbreeder: 1,  // key 431, range -100..
			cure: 1,
			curseluckshield: 1,  // key 601, range -1000..
			custommagic: 1,
			damage: 3,
			damagemon: 1,
			damagerev: 1,  // key 1064, range -100..
			dancenof: 1,  // key 1043, range ..
			dancenratt: 1,  // key 1041, range 2..
			dancesize: 1,  // key 1044, range ..
			dancespr: 1,  // key 1042, range 2..
			danceweapon: 1,  // key 1040, range 1..
			darkpower: 1,  // key 293, range -1000..
			darkvision: 1,  // key 281, range -1000..
			deadhp: 1,  // key 237, range -1000..
			deathattuned: 1,  // key 506, range ..
			deathbanish: 1,  // key 434, range -13..
			deathcurse: 1,  // key 413, range 1..
			deathdeath: 1,
			deathdisease: 1,  // key 1062, range -100..
			deathfire: 1,  // key 297, range ..
			deathgrab: 1,  // key 1114, range -1000..
			deathincome: 1,
			deathparalyze: 1,  // key 204, range ..
			deathpoison: 1,  // key 1078, range -100..
			deathpower: 1,  // key 484, range -1000..
			deathrange: 1,  // key 45, range -100..
			deathrec: 1,  // key 485, range 18446744069414574320..
			deathrecscale: 1,  // key 1154, range -5..
			deathshock: 1,  // key 1112, range -1000..
			deathslime: 1,  // key 1113, range -1000..
			deathsupply: 1,
			decayres: 1,  // key 1139, range -100..
			decscale: 1,  // key 473, range ..
			def: 1,
			defcom1: 5,
			defdeath: 5,
			defdrain: 5,
			defector: 1,  // key 467, range ..
			defmult1: 5,
			defmult1b: 5,
			defroll: 5,
			defsloth: 5,
			defunit1: 5,
			defunit1b: 5,
			delgod: 1,
			demon: 1,
			demononly: 5,
			demonundead: 5,
			descr: 1,
			deserter: 1,  // key 264, range ..
			details: 5,
			digest: 1,  // key 374, range 1..
			diseasecloud: 1,  // key 172, range -100..
			diseaseres: 1,  // key 513, range -1000..
			dispimmune: 1,  // key 798, range ..
			divinebeing: 1,  // key 1130, range 1..
			divineins: 1,  // key 450, range 1..
			djinn: 1,
			dmg: 3,
			doheal: 1,  // key 614, range 1..
			domimmortal: 1,
			dompower: 1,  // key 694, range -1000..
			domrec: 1,  // key 524, range ..
			domshape: 1,  // key 692, range 18446744069414484320..
			domsummon: 1,  // key 107, range 18446744069414484320..
			domsummon2: 1,  // key 241, range 18446744069414484320..
			domsummon20: 1,  // key 219, range 18446744069414484320..
			doomhorror: 1,  // key 391, range 3..
			douse: 1,  // key 116, range -100..
			dragonlord: 1,  // key 270, range -100..
			drainimmune: 1,  // key 273, range 1..
			drake: 1,  // key 498, range 1..
			drawsize: 1,  // key 371, range -90..
			dread: 1,  // key 1089, range -1000..
			dt_aff: 5,
			dt_bouncekill: 1,
			dt_cap: 5,
			dt_constructonly: 5,
			dt_demon: 5,
			dt_drain: 5,
			dt_holy: 5,
			dt_interrupt: 5,
			dt_large: 5,
			dt_magic: 5,
			dt_normal: 5,
			dt_paralyze: 5,
			dt_poison: 5,
			dt_raise: 5,
			dt_realstun: 5,
			dt_sizestun: 5,
			dt_small: 5,
			dt_stun: 5,
			dt_weakness: 5,
			dt_weapondrain: 5,
			dungeon: 1,  // key 481, range 1..
			earthattuned: 1,  // key 504, range ..
			earthelementals: 1,  // key 1083, range -1000..
			earthrange: 1,  // key 43, range -100..
			effect: 1,
			elegist: 1,  // key 411, range -100..
			elementgems: 1,  // key 1056, range -1000..
			elementrange: 1,  // key 49, range -100..
			enc: 1,
			enchantedblood: 1,  // key 1037, range -1000..
			enchrebate10: 1,  // key 1000, range ..
			enchrebate100: 1,  // key 1004, range ..
			enchrebate20: 1,  // key 1001, range ..
			enchrebate25p: 1,  // key 677, range ..
			enchrebate50: 1,  // key 1002, range ..
			enchrebate50p: 1,  // key 678, range ..
			enchrebate75: 1,  // key 1003, range ..
			enemyimmune: 5,
			entangle: 1,
			epithet: 3,
			era: 1,
			ethereal: 1,
			eventisrare: 1,
			expertleader: 1,
			expertmagicleader: 1,
			expertundeadleader: 1,
			explspr: 1,
			extralife: 1,  // key 426, range 1..
			extralives: 1,  // key 1091, range ..
			eyeloss: 1,  // key 593, range 1..
			eyes: 1,
			fallpower: 1,  // key 233, range -1000..
			false: 5,
			falsearmy: 1,  // key 419, range 18446744069414574320..
			falseregen: 1,  // key 1120, range -1000..
			falsesupply: 1,  // key 123, range 18446744069414574320..
			farmcom: 5,
			farmfortcom: 5,
			farmfortrec: 5,
			farmrec: 5,
			farsail: 1,  // key 649, range -100..
			farsumcom: 1,  // key 790, range 18446744069414484320..
			farthronekill: 1,  // key 629, range -1000..
			fastcast: 1,  // key 613, range -1000..
			fatiguecost: 1,
			faysummon: 1,  // key 1167, range -1000..
			fear: 1,  // key 183, range -100..
			fearofflood: 1,  // key 1033, range -100..
			fire: 5,
			fireattuned: 1,  // key 501, range ..
			fireelementals: 1,  // key 1080, range -1000..
			fireifhit: 1,
			firepower: 1,  // key 177, range -1000..
			firerange: 1,  // key 40, range -100..
			fireres: 1,  // key 198, range -100..
			fireshield: 1,  // key 652, range -100..
			firstshape: 1,  // key 195, range 18446744069414484320..
			fixedname: 1,
			fixedresearch: 1,  // key 248, range -1000..
			fixforgebonus: 1,  // key 453, range -100..
			flag: 3,
			flail: 5,
			flightspr: 1,
			float: 1,
			flying: 1,
			flyingimmune: 5,
			flyspr: 2,
			foolscouts: 1,  // key 420, range 1..
			forcess: 1,  // key 1169, range 1..
			foreignfortcom: 5,
			foreignfortrec: 5,
			foreignshape: 1,  // key 584, range 18446744069414484320..
			forestfortcom: 5,
			forestfortrec: 5,
			forestshape: 1,  // key 322, range 18446744069414484320..
			forestsurv: 1,  // key 422, range 1..
			forestsurvival: 1,
			foresttemplecost: 5,
			forgebonus: 1,  // key 118, range -1000..
			formationfighter: 1,  // key 366, range -100..
			fortcoldscaleres: 5,
			fortheatscaleres: 5,
			fortkill: 1,  // key 627, range -1000..
			fortunrest: 5,
			friendlyench: 1,  // key 729, range ..
			friendlyimmune: 5,
			frostelementals: 5,
			fullstr: 5,
			futuresite: 5,
			gcost: 1,
			gemlongevity: 1,
			gemprod: 1,
			gems: 2,
			giftofwater: 1,  // key 209, range ..
			glamour: 1,
			glamourattuned: 1,  // key 508, range ..
			glamourmanip: 1,  // key 1038, range -1000..
			glamourrange: 1,  // key 47, range -100..
			globallook: 1,  // key 1703, range ..
			godpathspell: 1,  // key 750, range ..
			godsite: 1,  // key 1051, range ..
			gold: 1,  // key 452, range 18446744069414574320..
			goodleader: 1,
			goodmagicleader: 1,
			goodundeadleader: 1,
			grandcom: 1,  // key 1160, range -100..
			greaterhorror: 1,  // key 391, range 2..
			growhp: 1,  // key 335, range 1..
			growthpower: 1,  // key 295, range -1000..
			growthrecscale: 1,  // key 1153, range -5..
			guardspiritbonus: 1,  // key 486, range -1000..
			halfdeathinc: 5,
			halfdeathpop: 5,
			halfstr: 5,
			haltheretic: 1,  // key 327, range -100..
			hardmrneg: 5,
			heal: 1,
			healer: 1,  // key 212, range -100..
			heat: 1,  // key 316, range -1000..
			heatrec: 1,  // key 490, range -5..
			heatrecscale: 1,  // key 490, range -5..
			heavyitem: 1,  // key 1435, range -1000..
			heretic: 1,  // key 184, range -100..
			hero1: 1,
			hero10: 1,
			hero2: 1,
			hero3: 1,
			hero4: 1,
			hero5: 1,
			hero6: 1,
			hero7: 1,
			hero8: 1,
			hero9: 1,
			hiddenench: 1,  // key 708, range ..
			holy: 1,
			holycost: 1,  // key 1031, range 18446744069414484320..
			holyifhit: 1,
			holyrange: 1,  // key 49, range -100..
			holystunifhit: 1,
			homeheatscaleres: 5,
			homerealm: 1,  // key 602, range 18446744069414484320..
			homeshape: 1,  // key 585, range 18446744069414484320..
			homesick: 1,  // key 253, range -100..
			horrordeserter: 1,  // key 274, range ..
			horrormark: 1,
			horsetattoo: 1,  // key 559, range ..
			hp: 1,
			hpoverflow: 1,  // key 522, range 1..
			humanoid: 1,
			iceforging: 1,  // key 489, range -1000..
			icenatprot: 1,  // key 1157, range -25..
			iceprot: 1,  // key 191, range -25..
			iceweapon: 1,
			idealcold: 1,
			illusion: 1,
			illusionsimmune: 5,
			immortal: 1,
			inanimate: 1,
			inanimateimmune: 5,
			incorporate: 1,  // key 375, range ..
			incprovdef: 1,  // key 353, range 1..
			incscale: 1,  // key 472, range 18446744069414484320..
			incunrest: 1,  // key 223, range -1000..
			indepflag: 3,
			indepmove: 1,  // key 630, range ..
			indepspells: 1,  // key 480, range -1000..
			indepstay: 1,  // key 631, range -1000..
			infernoret: 1,  // key 313, range ..
			inquisitor: 1,  // key 211, range 1..
			insane: 1,  // key 309, range -1000..
			insanify: 1,  // key 315, range -1000..
			inspirational: 1,  // key 368, range -100..
			inspiringres: 1,  // key 454, range -100..
			internal: 5,
			invisible: 1,  // key 608, range 1..
			invuln: 5,
			invulnerable: 1,  // key 382, range -100..
			ironarmor: 5,
			ironvul: 1,  // key 689, range -1000..
			ironweapon: 5,
			islance: 1,  // key 1438, range 1..
			islandsite: 5,
			itemcost1: 1,  // key 1400, range -100..
			itemcost2: 1,  // key 1401, range -100..
			itemdrawsize: 1,  // key 1434, range -100..
			itemslots: 1,
			ivylord: 1,  // key 101, range -100..
			killdemonifhit: 1,
			killmagicifhit: 1,
			kokytosret: 1,  // key 314, range -13..
			labxpshape: 1,  // key 1146, range ..
			lamialord: 1,  // key 169, range -100..
			lanceok: 1,  // key 670, range 1..
			landdamage: 1,  // key 526, range -1000..
			landshape: 1,  // key 245, range 18446744069414484320..
			latehero: 1,  // key 534, range -1000..
			len: 1,
			leper: 1,  // key 609, range -1000..
			lesserhorror: 1,  // key 391, range 1..
			level: 1,
			lich: 1,  // key 1132, range 18446744069414484320..
			lizard: 1,
			loc: 1,
			localglobal: 1,  // key 751, range ..
			localsun: 1,  // key 685, range 1..
			look: 1,
			loseeye: 1,  // key 1410, range ..
			luckevents: 1,
			magic: 5,
			magicarmor: 5,
			magicbeing: 1,
			magicboost: 1,
			magiccommand: 1,  // key 158, range -1000..
			magicimmune: 1,  // key 451, range 1..
			magiconly: 5,
			magicpower: 1,  // key 324, range -1000..
			magicskill: 1,
			magicstudy: 1,  // key 618, range -1000..
			mainlevel: 1,
			mainpath: 1,
			makecrater: 1,  // key 1714, range ..
			makemonsters1: 1,  // key 164, range 18446744069414484320..
			makemonsters2: 1,  // key 165, range 18446744069414484320..
			makemonsters3: 1,  // key 166, range 18446744069414484320..
			makemonsters4: 1,  // key 167, range 18446744069414484320..
			makemonsters5: 1,  // key 168, range 18446744069414484320..
			makepearls: 1,  // key 430, range -100..
			mapmove: 1,
			mapspeed: 1,  // key 426, range -100..
			mason: 1,  // key 594, range 1..
			masterrit: 1,  // key 463, range -10..
			mastersmith: 1,  // key 363, range -10..
			maxage: 1,  // key 284, range 1..
			maxbounces: 1,  // key 617, range ..
			maxdeadhp: 1,  // key 239, range 18446744069414574320..
			maxprison: 1,  // key 1012, range ..
			maxsize: 1,  // key 1413, range ..
			melee50: 5,
			mind: 5,
			mindcollar: 1,  // key 666, range 18446744069414484321..
			mindless: 5,
			mindslime: 1,  // key 403, range -1000..
			mindvessel: 1,  // key 531, range ..
			minprison: 1,  // key 600, range -100..
			minsize: 1,  // key 1412, range 1..
			minsizeleader: 1,  // key 644, range ..
			miscshape: 1,
			misfortune: 1,
			mobilearcher: 1,  // key 1056, range -1000..
			monpresentrec: 1,  // key 586, range 18446744069414484320..
			montag: 1,  // key 637, range 1000..
			montagweight: 1,  // key 699, range 1000..
			mor: 1,
			morale: 1,  // key 308, range -100..
			moregrowth: 1,  // key 1008, range -10..
			moreheat: 1,  // key 1007, range -10..
			moreluck: 1,  // key 1009, range -10..
			moremagic: 1,  // key 1010, range -10..
			moreorder: 1,  // key 1005, range -10..
			moreprod: 1,  // key 1006, range -10..
			morroll: 5,
			mountainfortcom: 5,
			mountainfortrec: 5,
			mountainsurvival: 1,
			mounted: 1,
			mountedhumanoid: 1,
			mountiscom: 1,  // key 1023, range 18446744069414484320..
			mountmnr: 1,  // key 1015, range 18446744069414484320..
			mountsurv: 1,  // key 421, range 1..
			mr: 1,
			mrhalf: 5,
			mrnegates: 5,
			mrnegateseasily: 5,
			naga: 1,
			name: 1,
			nametype: 1,
			napbreakrit: 1,  // key 1712, range 18446744069414574320..
			nat: 5,
			natcom: 5,
			nationinc: 5,
			nationrebate: 1,  // key 574, range 1..
			natmon: 5,
			natural: 5,
			natureattuned: 1,  // key 507, range ..
			natureblessbonus: 5,
			naturerange: 1,  // key 46, range -100..
			newitem: 5,
			nextingeo: 1,  // key 724, range ..
			nextspell: 1,
			nightmareaura: 1,  // key 1123, range -1000..
			noaging: 1,  // key 479, range ..
			noagingland: 1,  // key 357, range ..
			nobadevents: 1,  // key 235, range -1000..
			nobarding: 1,  // key 1122, range 1..
			nocastmindless: 1,  // key 779, range ..
			nocoldblood: 1,  // key 1417, range 536870912..
			nodemon: 1,  // key 1417, range 1048576..
			nofalldmg: 1,  // key 1085, range 1..
			nofemale: 1,  // key 1417, range 16384..
			nofmounts: 1,  // key 1016, range ..
			noforgebonus: 1,  // key 1402, range 1..
			nofriders: 1,  // key 1019, range ..
			nogeodst: 1,  // key 704, range ..
			nogeosrc: 1,  // key 703, range ..
			nohof: 1,  // key 468, range 1..
			noimmobile: 1,  // key 1417, range 16384..
			noinanim: 1,  // key 1417, range 1073741824..
			noitem: 1,
			nolandtrace: 1,  // key 706, range ..
			noleader: 1,
			nomagicleader: 1,
			nomounted: 1,  // key 1417, range ..
			nomovepen: 1,  // key 583, range 1..
			norange: 1,  // key 1090, range 1..
			noremount: 1,  // key 1124, range 1..
			norepel: 5,
			noreqlab: 1,  // key 469, range 1..
			noreqtemple: 1,  // key 470, range ..
			noriverpass: 1,  // key 418, range 1..
			noslowrec: 1,
			nospiritform: 1,
			nostr: 5,
			notdismounted: 1,
			notdomshape: 1,  // key 693, range 18446744069414484320..
			notfornation: 1,  // key 279, range 18446744069414484320..
			nothrowoff: 1,  // key 1121, range 1..
			notindoors: 1,  // key 1716, range ..
			notmnr: 1,  // key 744, range 18446744069414484320..
			notmounted: 1,
			notsacred: 1,  // key 683, range 1..
			noundead: 1,  // key 1417, range 1048576..
			noundeadgods: 5,
			noundeadleader: 1,
			nouw: 5,
			nowatertrace: 1,  // key 705, range ..
			noweapon: 1,  // key 1136, range ..
			nowish: 1,  // key 588, range 1..
			nratt: 1,
			nreff: 1,
			okleader: 1,
			okmagicleader: 1,
			okundeadleader: 1,
			older: 1,  // key 286, range 18446744069414554320..
			onebattlespell: 1,  // key 209, range -100..
			onisummon: 1,  // key 598, range 1..
			onlyatsite: 1,  // key 711, range ..
			onlycoastsrc: 1,  // key 713, range ..
			onlycoldblood: 1,  // key 1418, range 536870912..
			onlydemon: 1,  // key 1418, range 1048576..
			onlyfemale: 1,  // key 1418, range 16384..
			onlyfriendlydst: 1,  // key 738, range ..
			onlygeodst: 1,  // key 701, range ..
			onlygeosrc: 1,  // key 702, range ..
			onlyimmobile: 1,  // key 1418, range 16384..
			onlyinanim: 1,  // key 1418, range 1073741824..
			onlymnr: 1,  // key 731, range 18446744069414484320..
			onlymounted: 1,  // key 1418, range ..
			onlyowndst: 1,  // key 786, range ..
			onlysitedst: 1,  // key 1711, range ..
			onlysleepers: 1,  // key 1422, range 1..
			onlyundead: 1,  // key 1418, range 1048576..
			orderrecscale: 1,  // key 1156, range -5..
			overcharged: 1,  // key 478, range -1000..
			ownsmonrec: 1,  // key 587, range 18446744069414484320..
			path: 2,
			pathcost: 1,
			pathlevel: 2,
			patience: 1,  // key 461, range -100..
			patrolbonus: 1,  // key 170, range 18446744069414574320..
			pen: 1,  // key 162, range -100..
			petrifyifhit: 1,
			pierce: 5,
			pierceres: 1,
			pillagebonus: 1,  // key 131, range 18446744069414574320..
			plaguedoctor: 1,  // key 695, range -1000..
			plaincom: 5,
			plainfortcom: 5,
			plainfortrec: 5,
			plainrec: 5,
			plainshape: 1,  // key 323, range 18446744069414484320..
			plant: 1,  // key 500, range 1..
			poison: 5,
			poisonarmor: 1,  // key 188, range ..
			poisoncloud: 1,  // key 106, range -1000..
			poisonifdmg: 1,
			poisonres: 1,
			poisonskin: 1,  // key 518, range 18446744069414574320..
			polygetmagic: 1,  // key 732, range 18446744069414484320..
			polyimmune: 1,  // key 635, range 1..
			pooramphibian: 1,
			poorleader: 1,
			poormagicleader: 1,
			poorundeadleader: 1,
			popkill: 1,  // key 288, range -1000..
			portent: 5,
			powerofdeath: 1,  // key 294, range -100..
			praise: 1,  // key 282, range -1000..
			prec: 1,
			precision: 1,
			prophetshape: 1,  // key 516, range 18446744069414484320..
			prot: 1,
			protparts: 2,
			provrange: 1,  // key 700, range ..
			quadruped: 1,
			raiseonkill: 1,  // key 514, range -1000..
			raiseshape: 1,  // key 515, range 18446744069414484320..
			randomspell: 1,  // key 389, range ..
			range: 1,
			range0: 5,
			range050: 5,
			raredomsummon: 1,  // key 417, range 18446744069414484320..
			rarity: 1,
			rcost: 1,
			reanimator: 1,  // key 466, range 1..
			reanimpriest: 1,  // key 1079, range 1..
			reclimit: 1,  // key 381, range -100..
			reconst: 1,  // key 1069, range -1000..
			recuperation: 1,  // key 568, range 1..
			reform: 1,  // key 337, range ..
			reformtime: 1,  // key 150, range -100..
			regainmount: 1,  // key 1025, range -100..
			regainmounts: 5,
			regen: 5,
			regeneration: 1,  // key 1065, range -100..
			reinvigoration: 1,  // key 117, range -100..
			req_targmaxsize: 5,
			reqeyes: 1,  // key 1416, range ..
			reqlab: 1,  // key 469, range 1..
			reqnoplant: 1,  // key 719, range 500..
			reqnoseduce: 1,  // key 719, range 298..
			reqnospellsinger: 1,  // range 616..
			reqnotaskmaster: 1,  // key 719, range 379..
			reqplant: 1,  // key 718, range 500..
			reqseduce: 1,  // key 718, range 298..
			reqspellsinger: 1,  // key 617, range 616..
			reqsun: 1,  // key 741, range 298..
			reqtaskmaster: 1,  // key 718, range 379..
			reqtemple: 1,  // key 470, range 1..
			researchbonus: 1,  // key 121, range -100..
			researchlevel: 1,
			researchscale: 1,
			resourcemult: 1,
			resources: 1,  // key 407, range 18446744069414574320..
			ressize: 1,  // key 265, range 1..
			restricted: 1,
			restricteditem: 1,  // key 487, range ..
			riverstart: 5,
			rpcost: 1,
			sabbathmaster: 1,  // key 1108, range 1..
			sabbathslave: 1,  // key 1107, range 1..
			sacredonly: 5,
			sailing: 1,
			sailsize: 1,  // key 535, range ..
			saltvul: 1,  // key 698, range -1000..
			sample: 3,
			scalewalls: 1,  // key 483, range 1..
			school: 1,
			seatrace: 5,
			secondarycolor: 5,
			secondaryeffect: 1,
			secondaryeffectalways: 1,
			secondarylevel: 1,
			secondarypath: 1,
			secondshape: 1,  // key 194, range 18446744069414484320..
			secondtmpshape: 1,  // key 196, range 18446744069414484320..
			seduce: 1,  // key 298, range -100..
			selectbless: 5,
			selectpoptype: 5,
			sethome: 1,  // key 733, range ..
			shapechance: 1,  // key 192, range -1000..
			shapechange: 1,  // key 193, range 18446744069414484320..
			shatteredsoul: 1,  // key 328, range -1000..
			shock: 5,
			shockifhit: 1,
			shockres: 1,
			shrinkhp: 1,  // key 336, range 1..
			siegebonus: 1,  // key 125, range -100..
			singlebattle: 1,  // key 409, range 1..
			size: 1,
			sizecost: 1,  // key 747, range ..
			sizeresist: 5,
			skilledrider: 1,  // key 1097, range -100..
			skip: 5,
			skip2: 5,
			skirmisher: 1,  // key 641, range -25..
			slash: 5,
			slashres: 1,
			slave: 1,  // key 380, range 1..
			slaver: 1,  // key 642, range 18446744069414484320..
			slaverbonus: 1,  // key 643, range -1000..
			sleepaura: 1,  // key 306, range -1000..
			sleepres: 1,  // key 1088, range -100..
			slimer: 1,  // key 412, range -100..
			slothincome: 1,
			slothpower: 1,  // key 529, range -1000..
			slothresearch: 1,  // key 272, range -1000..
			slothresources: 1,
			slowrec: 1,
			smartmount: 1,  // key 1020, range -1000..
			snake: 1,
			snaketattoo: 1,  // key 562, range ..
			sneakunit: 1,  // key 487, range ..
			snow: 1,
			sorcerygems: 1,  // range ..
			sorceryrange: 1,  // range -100..
			soulslaying: 1,
			sound: 1,
			spec: 3,
			speciallook: 1,  // key 330, range 1..
			speedmult: 1,  // key 302, range ..
			spell: 5,
			spellreqfly: 1,  // key 715, range ..
			spellsinger: 1,  // key 616, range 1..
			spikes: 1,  // key 189, range -1000..
			spiritform: 1,
			spiritformimmune: 5,
			spiritsight: 1,  // key 607, range 1..
			spr: 3,
			spr1: 1,
			spr2: 1,
			spreaddom: 1,  // key 156, range -100..
			springimmortal: 1,  // key 665, range 1..
			springpower: 1,  // key 231, range -1000..
			springshape: 1,  // key 590, range 18446744069414484320..
			spy: 1,
			standard: 1,  // key 103, range -100..
			startaff: 1,  // key 609, range -1000..
			startage: 1,  // key 285, range ..
			startcom: 1,
			startdom: 1,
			startheroab: 1,  // key 672, range 1..
			startingaff: 1,  // key 226, range -1000..
			startitem: 1,  // key 565, range -1000..
			startmajoraff: 1,  // key 610, range ..
			startresearch: 1,
			startscout: 1,
			startsite: 5,
			startunitnbrs1: 1,
			startunitnbrs2: 1,
			startunitnbrs3: 1,
			startunittype1: 1,
			startunittype2: 1,
			startunittype3: 1,
			statsiege: 1,  // key 1163, range 18446744069414484321..
			statstorm: 1,  // key 1162, range 18446744069414484321..
			stealthboost: 1,  // key 390, range -1000..
			stonebeing: 1,  // key 280, range 1..
			stormimmune: 1,  // key 175, range 1..
			stormpower: 1,  // key 174, range -1000..
			str: 1,
			strikesound: 1,  // key 721, range 500..
			succubus: 1,  // key 210, range -100..
			sumhealaffs: 1,  // key 1713, range 18446744069414574320..
			summary: 5,
			summerpower: 1,  // key 232, range -1000..
			summershape: 1,  // key 591, range 18446744069414484320..
			summon1: 1,  // key 139, range 18446744069414484320..
			summon2: 1,  // key 140, range 18446744069414484320..
			summon3: 1,  // key 141, range 18446744069414484320..
			summon4: 1,  // key 142, range 18446744069414484320..
			summon5: 1,  // key 143, range 18446744069414484320..
			sunawe: 1,  // key 605, range -1000..
			superiorleader: 1,
			superiormagicleader: 1,
			superiorundeadleader: 1,
			supplybonus: 1,  // key 122, range 18446744069414574320..
			supplymult: 1,
			swampfortcom: 5,
			swampfortrec: 5,
			swampsurv: 1,  // key 424, range 1..
			swift: 1,  // key 595, range -1000..
			swimming: 1,  // key 571, range 1..
			syncretism: 5,
			taint: 5,
			tainted: 1,  // key 262, range -100..
			taskmaster: 1,  // key 379, range -100..
			taxcollector: 1,  // key 455, range 1..
			teleport: 1,
			templeholypoints: 5,
			templetrainer: 1,  // key 564, range 18446744069414484320..
			tempscalecap: 1,
			thirdstr: 5,
			thronekill: 1,  // key 628, range -1000..
			tmpairgems: 1,  // key 345, range -100..
			tmpastralgems: 1,  // key 348, range -100..
			tmpbloodslaves: 1,  // key 352, range -100..
			tmpdeathgems: 1,  // key 349, range -100..
			tmpearthgems: 1,  // key 347, range -100..
			tmpfiregems: 1,  // key 344, range -100..
			tmpglamourgems: 1,  // key 351, range -100..
			tmpnaturegems: 1,  // key 350, range -100..
			tmpwatergems: 1,  // key 346, range -100..
			tolerateund: 1,  // key 1166, range 1..
			trample: 1,
			trampswallow: 1,  // key 373, range 1..
			transformation: 1,  // key 1098, range 1..
			triple3mon: 1,  // key 625, range 1..
			triplegod: 1,  // key 622, range ..
			triplegodmag: 1,  // key 623, range -10..
			troglodyte: 1,
			truesight: 1,  // key 1011, range 1..
			turmoilevents: 1,
			turmoilincome: 1,
			twiceborn: 1,  // key 656, range 18446744069414484320..
			twiceborncost: 1,  // key 1715, range ..
			twistfate: 1,  // key 1117, range 1..
			twohanded: 1,
			type: 1,
			undcommand: 1,  // key 159, range -1000..
			undead: 1,
			undeadimmune: 5,
			undeadonly: 5,
			undeadreanim: 5,
			undisciplined: 1,  // key 367, range 1..
			undiscleader: 5,
			undisleader: 1,  // key 1072, range -1000..
			undregen: 1,  // key 1068, range -1000..
			unify: 1,  // key 624, range 1..
			unique: 1,  // key 275, range 1..
			unmountedspr1: 1,
			unmountedspr2: 1,
			unrepel: 5,
			unrest: 5,
			unresthalfinc: 1,
			unresthalfres: 1,
			unseen: 1,  // key 688, range 1..
			unsurr: 1,  // key 573, range 1..
			unteleportable: 1,  // key 376, range 1..
			userestricteditem: 1,  // key 488, range -1000..
			uwbug: 1,  // key 428, range 1..
			uwcom: 5,
			uwdamage: 1,  // key 258, range -1000..
			uwdefcom1: 5,
			uwdefcom2: 5,
			uwdefmult1: 5,
			uwdefmult1b: 5,
			uwdefmult2: 5,
			uwdefmult2b: 5,
			uwdefunit1: 5,
			uwdefunit1b: 5,
			uwdefunit2: 5,
			uwdefunit2b: 5,
			uwfireshield: 1,  // key 653, range -100..
			uwguardcom: 5,
			uwguardmult: 5,
			uwguardunit: 5,
			uwheat: 1,  // key 527, range 1..
			uwok: 5,
			uwrec: 5,
			uwregen: 1,  // key 1067, range -1000..
			uwwallcom: 5,
			uwwallmult: 5,
			uwwallunit: 5,
			voidret: 1,  // key 333, range ..
			voidsanity: 1,  // key 277, range ..
			walkable: 1,  // key 707, range ..
			wallcom: 5,
			wallmult: 5,
			wallunit: 5,
			warning: 1,  // key 1059, range -1000..
			wastefortcom: 5,
			wastefortrec: 5,
			wastesurv: 1,  // key 423, range 1..
			waterattuned: 1,  // key 503, range ..
			waterbreathing: 1,  // range 1..
			waterelementals: 1,  // key 1082, range -1000..
			waterrange: 1,  // key 42, range -100..
			watershape: 1,  // key 246, range 18446744069414484320..
			weapon: 1,
			winterpower: 1,  // key 234, range -1000..
			wintershape: 1,  // key 593, range 18446744069414484320..
			wolftattoo: 1,  // key 560, range ..
			woodenarmor: 5,
			woodenweapon: 1,
			worldshape: 1,  // key 1134, range 18446744069414484320..
			worldvisible: 1,  // key 761, range ..
			woundfend: 1,  // key 406, range -1000..
			xpgain: 1,  // key 1137, range -1000..
			xploss: 1,  // key 519, range ..
			xpshape: 1,  // key 1145, range ..
			xpshapeloss: 1,  // key 1148, range 18446744069414484320..
			xpshapemon: 1,  // key 1147, range 18446744069414484320..
			xspr1: 1,
			xspr2: 1,
			yearaging: 1,  // key 303, range -1000..
			yearturn: 1,  // key 626, range -1000..
		},
	};

	// Bless blocks: the inspector has no bless data model, but a mod's #selectbless
	// block must not spam "unrecognised command" errors. These are recorded no-ops in
	// the global table (handlers there get t = null and never touch an object).
	var GLOBAL_NOOP = {chaosscale: 1, clearbless: 1, clearfx: 1, clearscales: 1, coldscale: 1, cost0: 1, cost1: 1, deathscale: 1, drainscale: 1, growthscale: 1, heatscale: 1, luckscale: 1, magicscale: 1, misfortscale: 1, name: 1, orderscale: 1, path0: 1, path1: 1, prodscale: 1, selectbless: 1, slothscale: 1};
	var g = modctx.commands || (modctx.commands = {});
	for (var gc in GLOBAL_NOOP) {
		if (!g[gc]) g[gc] = function (c) {
			modctx.unmodelledCommands = modctx.unmodelledCommands || {};
			modctx.unmodelledCommands[c] = 1;
		};
	}

	var LIST_CMDS = {cavecom:1,cavefortcom:1,caveguardcom:1,caveguardmult:1,caveguardunit:1,caverec:1,caveunit:1,cheapgod20:1,cheapgod40:1,coastcom:1,coastfortcom:1,coastguardcom:1,coastguardmult:1,coastguardunit:1,coastrec:1,coastunit:1,com:1,commanders:1,createdby:1,deepcom:1,deepfortcom:1,deepguardcom:1,deepguardmult:1,deepguardunit:1,deeprec:1,deepunit:1,dupes:1,enchantments:1,eracodes:1,events:1,farmcom:1,farmfortcom:1,farmguardcom:1,farmguardmult:1,farmguardunit:1,farmrec:1,farmunit:1,foreigncommanders:1,foreignunits:1,forestcom:1,forestfortcom:1,forestguardcom:1,forestguardmult:1,forestguardunit:1,forestrec:1,forestunit:1,futurenations:1,futuresites:1,hcom:1,heroes:1,highlandcom:1,highlandfortcom:1,highlandguardcom:1,highlandguardmult:1,highlandguardunit:1,highlandrec:1,highlandunit:1,hmon:1,homecom:1,homefortcom:1,homeguardcom:1,homeguardmult:1,homeguardunit:1,homerec:1,homeunit:1,kelpcom:1,kelpfortcom:1,kelpguardcom:1,kelpguardmult:1,kelpguardunit:1,kelprec:1,kelpunit:1,landcom:1,loaded_local_mod_files:1,loaded_mod_files:1,loadedmods:1,mon:1,mountaincom:1,mountainfortcom:1,mountainguardcom:1,mountainguardmult:1,mountainguardunit:1,mountainrec:1,mountainunit:1,multiheroes:1,nationrebate:1,nations:1,newsiteevents:1,notnations:1,plainscom:1,plainsfortcom:1,plainsguardcom:1,plainsguardmult:1,plainsguardunit:1,plainsrec:1,plainsunit:1,pretenders:1,provdef:1,randompaths:1,realms:1,recruitedby:1,reefcom:1,reeffortcom:1,reefguardcom:1,reefguardmult:1,reefguardunit:1,reefrec:1,reefunit:1,restricted:1,riders:1,scales:1,scalesheader:1,server_mod_list:1,server_mods_to_load:1,sites:1,spells:1,startitem:1,sum:1,summonedby:1,summonedfrom:1,summonsunits:1,swampcom:1,swampfortcom:1,swampguardcom:1,swampguardmult:1,swampguardunit:1,swamprec:1,swampunit:1,unitdata:1,units:1,upload_mods_to_load:1,used_by:1,uwcom:1,uwfortcom:1,uwguardcom:1,uwguardmult:1,uwguardunit:1,uwrec:1,uwunit:1,wastecom:1,wastefortcom:1,wasteguardcom:1,wasteguardmult:1,wasteguardunit:1,wasterec:1,wasteunit:1};
	for (var type in SPEC) {
		var table = modctx[type + 'commands'] || (modctx[type + 'commands'] = {});
		for (var cmd in SPEC[type]) {
			if (table[cmd]) continue;                 // hand-written handler wins
			var build = BUILDERS[SPEC[type][cmd]];
			if (!build) continue;
			table[cmd] = (function (fn, name, isList) {
				return function (c, a, t) {
					var o = modctx[t] || modctx[name];
					if (!o) return;
					var v = fn(a);
					// the inspector's own display code calls .push() on some properties: keep arrays
					if (isList) {
						if (!o[c]) o[c] = [v];
						else if (o[c].push) o[c].push(v);
						else o[c] = [o[c], v];
					} else
						o[c] = v;
				};
			})(build, type, !!LIST_CMDS[cmd]);
		}
	}
})(DMI, jQuery);
