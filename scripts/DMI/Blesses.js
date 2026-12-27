//the blesses of the base game (mods change them through #selectbless), and what pretenders cost where the game works it out itself
(function( DMI, $, undefined ){

var modctx = DMI.modctx;
var PATHS = 'FAWESDNGB', SCALES = ['order', 'prod', 'heat', 'growth', 'luck', 'magic'];

//needs | name | effect | marks: * can be taken again, ! only while the pretender is in the world
var BLESSES = [
	'F1|Superior Morale|Morale +1|*',
	'F1D1|Wasteland Survival|Wasteland survival',
	'F2|Fire Resistance|Fire resistance +5|*',
	'F2|Attack Skill|Attack +1|*',
	'F3|Inspirational Presence|Inspirational +1, leadership +50|*',
	'F4|Righteous Wrath|Righteous fury when another sacred unit is killed within range 2: attack +3, strength +3, morale +6',
	'F5|Death Explosion|Explode on death: 10 AP damage, area 4 + size|!',
	'F5|Heat Aura|Heat aura 3, fire resistance +10|!',
	'F6|Fire Shield|Fire shield: 7 AP damage|!',
	'F7|Flaming Weapons|Weapons deal +8 AP fire damage|!',
	'F8S4|Unbearable Splendour|Anyone trying to strike the unit is permanently blinded (MR negates)|!',
	'A1|Precision|Precision +1|*',
	'A2|Shock Resistance|Shock resistance +5|*',
	'A2|Farshot|Missile range +30%|*',
	'A3|Awareness|Unsurroundable 2',
	'A4|Swiftness|Combat speed +30%, defence +1|*',
	'A4|Storm Flight|Flies in storms',
	'A5|Wind Walker|Map move +6|!',
	'A5E1|Weightlessness|Floating, half encumbrance from armor|!',
	'A6|Air Shield|Air shield 80%|!',
	'A7|Thunder Weapons|Weapons deal +1 AN shock damage and 3 fatigue|!',
	'A8|Charged Bodies|20 AN shock damage to the first attacker, once per battle, shock resistance +5|!',
	'A9|Flight|Flying|!',
	'W1 heat-1|Winter\'s Gift|Snow move',
	'W1N1|Swamp Survival|Swamp survival',
	'W2|Cold Resistance|Cold resistance +5|*',
	'W2|Swimming|Swimming',
	'W2|Defence Skill|Defence +1|*',
	'W5|Chill Aura|Cold aura 3, cold resistance +10|!',
	'W5|Slowing Weapons|Weapons slow (MR negates): speed halved, attack -2, defence -2|!',
	'W6F2|Vitriol Weapons|Weapons deal +7 AP acid damage|!',
	'W6|Water Breathing|Water breathing|!',
	'W7 heat-1|Frost Mist Weapons|Weapons leave a cold cloud, area 1|!',
	'W9 magic1|Quickness|Twice the attacks and speed, attack +2, defence +2|!',
	'E1|Mountain Survival|Mountain survival',
	'E2|Reinvigoration|Reinvigoration +1|*',
	'E2|Strength of the Earth|Strength +1|*',
	'E4|Unbreakable|Affliction resistance: 75% less chance of afflictions',
	'E4N3|Larger|Size +1, HP +30%, strength +3, defence -1, map move +2',
	'E5|Reconstruction|Inanimates regenerate 5% and recuperate|!',
	'E6|Resilience of the Earth|Fire and shock resistance +10|!',
	'E6|Hard Skin|Natural protection +5|!',
	'E7|Fortitude|Slash, pierce and blunt resistant|!',
	'S1|Arcane Command|Magic leadership +25|*',
	'S2|Magic Resistance|MR +1|*',
	'S3D1|Spirit Sight|Spirit sight',
	'S3F1|Solar Weapons|Weapons deal +4 AP fire damage, x3 against undead and demons',
	'S4|Far Caster|Combat spell range +50%',
	'S4|Arcane Finesse|Magic penetration +1',
	'S5|Magic Weapons|Magic weapons|!',
	'S6|Twist Fate|Twist fate|!',
	'S7 luck-1|Fateweaving|Anyone striking the unit suffers misfortune for the next few rounds|!',
	'S8 magic2|Etherealness|Ethereal|!',
	'D1|Undying|Undying +2|*',
	'D1|Undead Command|Undead leadership +50 for sacred commanders|*',
	'D2 growth-2|Half Dead|Need not eat, disease resistance 80%',
	'D3|Mending Bones|Undead recuperate',
	'D4|Withering Weapons|Weapons cause decay when they wound (MR negates), except natural ranged attacks',
	'D5|Stygian Flesh|Invulnerability 10|!',
	'D6|Reforming Flesh|Undead regenerate 10%|!',
	'D7|Reanimators|50% chance to reanimate each kill as a soulless|!',
	'D8|Death Weapons|Weapons deal +2 AN damage and cause disease (MR negates each)|!',
	'D9 order-1|Fear|Fear +5|!',
	'N1|Resilient|HP +1|*',
	'N1|Low Light Vision|Dark vision 50%',
	'N2|Poison Resistance|Poison resistance +5|*',
	'N2|Forest Survival|Forest survival',
	'N3 magic1|Unaging|Ages at a quarter of the speed',
	'N4 growth-1|Poison Weapons|Weapons deal 5 AN poison damage to the wounded',
	'N5|Recuperation|Recuperation|!',
	'N5|Berserker|Berserker +2|!',
	'N6|Barkskin|Natural protection +7 (up to 10), fire resistance -5|!',
	'N7|Regeneration|Regeneration 10%, except inanimates|!',
	'G1|Undreaming|MR +4 against sleep',
	'G1|Heroism|XP gain +35%|*',
	'G2|Quiet Stride|Stealth +20 for stealthy units',
	'G3|True Sight|True sight',
	'G3|Blur|Blur: defence +2, not against true sight, spirit sight or blind',
	'G6|Obfuscate|Stealth +40, also for units that are not stealthy|!',
	'G6F2|Awe|Awe 3|!',
	'G7|Displacement|Displacement: defence +5, not against true sight, spirit sight or blind|!',
	'G8 magic1|Dread|Dread +5, not against true sight, spirit sight or blind|!',
	'G8 luck2|Luck|Luck: 75% chance to negate a killing blow, except undead and inanimates|!',
	'B1|Strong Vitae|HP +1|*',
	'B2|Strength of the Flesh|Strength +1|*',
	'B3|Strong Blood|Poison resistance +5, disease resistance 80%',
	'B4|Enchanted Blood|Regenerates 0.5 HP each round, MR +1, stops profuse bleeding',
	'B4|Blood Surge|Blood surge for a few rounds after a kill: attack +3, strength +3, defence +1, reinvigoration +1. Not from inanimates',
	'B5|Blood Bond|Transfers half of all damage taken to blessed friendly units within range 5|!',
	'B6|Unholy Weapons|15 AP damage to sacred units and pretenders|!',
	'B7|Blood Vengeance|Blood vengeance: attackers who wound the unit take equal damage (MR negates)|!',
	'B8D4|Vampiric Weapons|Weapons deal 3 AN life drain damage to the wounded|!'
];

modctx.blessdata = [];
modctx.blesslookup = {};
modctx.blessunknown = 0;
$.each(BLESSES, function(i, line) {
	var f = line.split('|'), needs = f[0].split(' '), o = { id:i+1, name:f[1], effect:f[2], multi:/\*/.test(f[3]), incarnate:/!/.test(f[3]), path0:-1, cost0:0, path1:-1, cost1:0, scales:{} };
	needs[0].replace(/([A-Z])(\d)/g, function(_, p, n) {
		var second = o.path0 >= 0 ? 1 : 0;
		o['path'+second] = PATHS.indexOf(p);
		o['cost'+second] = parseInt(n);
	});
	if (needs[1]) needs[1].replace(/([a-z]+)(-?\d)/, function(_, s, n){ o.scales[s] = parseInt(n); });
	modctx.blessdata.push(o);
	modctx.blesslookup[o.name.toLowerCase()] = o;
});

//what a bless needs: { paths:{F:4}, scales:{heat:1}, points:6 }
DMI.blessNeeds = function(o) {
	var needs = { paths:{}, scales:o.scales, points:0 };
	for (var i=0; i<2; i++) {
		var p = PATHS.charAt(parseInt(o['path'+i])), cost = parseInt(o['cost'+i]) || 0;
		if (!p || cost <= 0) continue;
		needs.points += cost;
		needs.paths[p] = Math.max(needs.paths[p] || 0, cost);
	}
	return needs;
}

//design points of the base game's pretenders. its files only say "work it out" for these.
//collected by zollqir for https://zollqir.github.io/pretenders-dom6/
var COSTS = {
	80:[2206,2855,3059],
	90:[244,248,249,509,550,653,2207,2549,2978],
	100:[245,246,250,270,485,486,873,1896,2205,2979,3053,3055,4002,4003],
	110:[251,608,857,874,1025,3060,3190,3192,3204,3693,4001],
	120:[1898,1905,2426,2789,2798,3328],
	130:[546,656,2462,2696,2795,2922,3191,3654,4108],
	140:[500,779,1590,2234,2503,2961,3098,4107],
	150:[159,607,1428,2202,2786,2850,2955,2977,3054,3692,3928],
	160:[158,1402,2693,2792,3056,3876],
	170:[180,401,472,958,1349,2448,2460,2461,2777,2787,2848,3369,3394,3874,3894],
	180:[294,395,2447,2463,2465,2550,2790,2847,2852,3058,3329,3330,3331,3931],
	190:[872,1229,1378,1384,2137,2315,2449,2784,2796,2799,2959,3209,3396,3640],
	200:[973,978,979,1370,2138,2764,2797,3344,3395],
	210:[385,657,661,2737,2788,2793,2800,2853,3086,3208,3639],
	220:[269,384,2082,2450,2695,3080,3651],
	230:[602,1379,2239,2431,2445,2464,2578,2756,2801,3388,3932],
	240:[138,157,383,387,388,905,957,1096,1097,1230,1339,1342,1371,1561,1581,2444,2466,2627,2699,2785,2791,2958,3370,3384,3387,4032],
	250:[386,603,605,652,655,812,1340,1341,1348,1372,1373,1374,2437,2438,2443,2446,2457,2554,2611,2698,2783,3074,3121,3345,3386,3895],
	260:[179,320,499,643,1098,1344,1345,1346,2203,2436,2442,2552,2553,2555,2556,2686,3073,3079,3081,3088,3203,3473,3632],
	270:[215,600,606,862,961,1233,1343,2435,2502,2851,3082,3124,3662,4025],
	280:[1231,1232,2434,2610,2881,2930,3072],
	290:[604,2685,2755,2849,2960,3650,4024],
	300:[2980,3416,3926],
	310:[1899],
	320:[109,501],
	330:[120,2856],
	350:[3205],
	380:[3076,3346,3368],
	390:[3661]
};
var known = {};
$.each(COSTS, function(cost, ids) {
	for (var i=0; i<ids.length; i++) known[ids[i]] = parseInt(cost);
});
//read off the game's own pretender screen, for mods that leave the cost to the game
var SEEN = [
	[/^Hellenika/, 251, 'Great Sage', 110],
	[/^Hellenika/, 11449, 'Rainbow Bird', 240, 'seen in 3.00, changed a little since']
];
//{ cost, sure }. no cost: the game works it out and nobody wrote it down
DMI.pretenderCost = function(u) {
	var cost = parseInt(u.gcost || u.basecost);
	if (cost < 9000) return { cost:cost, sure:true };
	var seen = SEEN.filter(function(s){ return s[1] == Math.floor(u.id) && s[2] == u.name && modctx.loadedmods.some(function(m){ return s[0].test(m); }); })[0];
	if (seen) return { cost:seen[3], sure:!seen[4] };
	cost = known[Math.floor(u.id)];
	var sure = cost !== undefined && !u.modded;
	//some are listed twice in the game files, with the cost written down for one of them
	for (var id=u.id-1; cost === undefined && id<=u.id+1; id+=2) {
		if (modctx.unitlookup[id] && modctx.unitlookup[id].name == u.name) cost = known[id];
	}
	return { cost:cost, sure:sure };
}

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));
