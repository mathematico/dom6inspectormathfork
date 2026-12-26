//property filters ("+ Add filter"): pick a property by name, then say what it should be
//namespace into private scope
(function( DMI, $, undefined ){

var Utils = DMI.Utils, modctx = DMI.modctx, Format = DMI.Format;
var PropSearch = DMI.PropSearch = DMI.PropSearch || {};

var pages = {
	item: 'MItem', spell: 'MSpell', unit: 'MUnit', site: 'MSite',
	merc: 'MMerc', event: 'MEvent', wpn: 'MWpn', armor: 'MArmor'
};

//offered before anything is typed: [group, key, name, key, name..]. keys the data doesn't have are skipped
var common = {
	unit: [
		['Type', 'holy','Sacred', 'undead','Undead', 'demon','Demon', 'magicbeing','Magic being', 'animal','Animal', 'inanimate','Inanimate', 'mounted','Mounted', 'unique','Unique'],
		['Movement', 'flying','Flying', 'stealthy','Stealth', 'mapmove','Map move', 'ap','Combat speed', 'amphibian','Amphibious', 'aquatic','Aquatic', 'teleport','Teleports', 'forestsurvival','Forest survival', 'mountainsurvival','Mountain survival'],
		['Combat', 'hp','Hit points', 'prot','Protection', 'att','Attack', 'def','Defence', 'str','Strength', 'mr','Magic resistance', 'mor','Morale', 'prec','Precision', 'enc','Encumbrance', 'size','Size', 'weapons','Weapon', 'armor','Armor', 'trample','Trample', 'berserk','Berserk'],
		['Resistances', 'fireres','Fire resistance', 'coldres','Cold resistance', 'shockres','Shock resistance', 'poisonres','Poison resistance', 'acidres','Acid resistance', 'regeneration','Regeneration', 'invulnerable','Invulnerability', 'ethereal','Ethereal'],
		['Auras', 'awe','Awe', 'fear','Fear', 'heat','Heat aura', 'cold','Cold aura', 'poisoncloud','Poison cloud', 'fireshield','Fire shield', 'illusion','Glamour'],
		['Leadership', 'leader','Leadership', 'undeadleader','Undead leadership', 'magicleader','Magic leadership', 'inspirational','Inspirational', 'standard','Standard', 'taskmaster','Taskmaster'],
		['Magic and strategy', 'magicboost','Magic boost', 'gemprod','Makes gems', 'douse','Blood hunting bonus', 'fixforgebonus','Forge bonus', 'supplybonus','Supply bonus', 'patrolbonus','Patrol bonus', 'siegebonus','Siege bonus', 'castledef','Castle defence', 'spreaddom','Spreads dominion', 'incunrest','Unrest', 'popkill','Kills population', 'assassin','Assassin', 'spy','Spy', 'makemonster','Makes units'],
		['Cost', 'goldcost','Gold cost', 'rcost','Resource cost', 'recpoints','Recruitment points']
	],
	item: [
		['Combat', 'str','Strength', 'att','Attack', 'def','Defence', 'prec','Precision', 'prot','Protection', 'hpbonus','Hit points', 'mr','Magic resistance', 'morale','Morale', 'reinvigoration','Reinvigoration', 'regeneration','Regeneration', 'berserk','Berserk'],
		['Resistances', 'fireres','Fire resistance', 'coldres','Cold resistance', 'shockres','Shock resistance', 'poisonres','Poison resistance', 'acidres','Acid resistance', 'airshield','Air shield'],
		['Movement', 'fly','Flying', 'flying','Flying', 'mapspeed','Map move', 'stealth','Stealth', 'stealthb','Stealth bonus', 'waterbreathing','Water breathing'],
		['Magic', 'boosters','Magic boost', 'pen','Spell penetration', 'researchbonus','Research bonus', 'itemspell','Spell', 'autocombatspell','Automatic spell', 'startbattlespell','Spell at battle start', 'forge','Forge bonus'],
		['Auras', 'awe','Awe', 'fear','Fear', 'fireshield','Fire shield', 'poisoncloud','Poison cloud'],
		['Strategy', 'inspirational','Inspirational', 'command','Leadership', 'supplybonus','Supply bonus', 'patrolbonus','Patrol bonus', 'siegebonus','Siege bonus', 'douse','Blood hunting bonus', 'gold','Gold income'],
		['Drawbacks', 'cursed','Cursed', 'taint','Horror mark chance', 'aging','Ages the bearer']
	],
	spell: [
		['Casting', 'fatiguecost','Fatigue cost', 'gemcost','Gem cost', 'casttime','Casting time', 'rng_bat','Battle range', 'provrange','Province range', 'aoe_s','Area of effect', 'precision','Precision', 'nreff','Number of effects'],
		['Effect', 'damage','Damage', 'effect_number','Effect number', 'researchlevel','Research level']
	],
	site: [
		['Income', 'gold','Gold', 'res','Resources', 'sup','Supplies', 'recpoints','Recruitment points', 'mpath','Gems'],
		['Ritual bonuses', 'conj','Conjuration', 'alter','Alteration', 'evo','Evocation', 'const','Construction', 'ench','Enchantment', 'thau','Thaumaturgy', 'blood','Blood', 'rit','Ritual range'],
		['Other', 'scry','Scrying', 'fort','Fort', 'lab','Lab', 'temple','Temple', 'heal','Healing', 'domspread','Spreads dominion', 'unr','Unrest', 'com','Commanders', 'mon','Units']
	]
};

//what can be asked of each kind of property
var tests = {
	flag:   ['has', 'not'],
	number: ['min', 'max', 'is', 'between', 'has', 'not'],
	text:   ['text', 'nottext', 'has', 'not']
};
var testNames = {
	has: 'has it', not: 'doesn\'t have it',
	min: 'at least', max: 'at most', is: 'exactly', between: 'between',
	text: 'contains', nottext: 'doesn\'t contain'
};
var valueCount = { min:1, max:1, is:1, between:2, text:1, nottext:1 };

//////////////////////////////////////////////////////////////////////////
// reading values
//////////////////////////////////////////////////////////////////////////

//entries can be plain values, or things with a name (weapons, spells..)
function plain(v) {
	return (v && typeof v == 'object') ? (v.name || v.id || '') : v;
}
//an item's weapon has stats of its own, listed as weapon.att and so on
var ofWeapon = /^weapon\./;

//every value an entry has for a property
function valuesOf(o, key) {
	var found = [], thing = null, match = o.matchProperty;
	if (ofWeapon.test(key)) {
		if (!o.weapon || !o.weapon.matchProperty) return found;
		o = o.weapon;
		match = o.matchProperty;
		key = key.replace(ofWeapon, '');
	}
	else if (o.weapon) match = DMI.matchProperty; //its own only
	match(o, key, function(v) {
		if (v && typeof v == 'object') thing = v;
		else if (thing && (v === thing.id || v === thing.name)) return false; //offered again on their own
		found.push(plain(v));
		return false;
	});
	return found;
}
function has(info, v) {
	return v !== '' && v !== undefined && (info.zeroCounts || String(v) != '0');
}
function numberOf(info, values) {
	var v = values.length ? parseFloat(values[0]) : NaN;
	if (!isNaN(v)) return v;
	if (values.length && values[0]) return null; //says something else, like damage "Curse"
	return info.zeroCounts ? null : 0; //no awe is not the same as awe 0, but no fire resistance is
}

function passes(o, f) {
	var info = f.info, values = valuesOf(o, f.key), test = f.test;
	var present = values.some(function(v) { return has(info, v); });

	//not filled in yet
	var need = valueCount[test];
	if (need && f.v === '' && (need == 1 || f.v2 === '')) test = 'has';

	if (test == 'has') return present;
	if (test == 'not') return !present;

	if (test == 'text' || test == 'nottext') {
		var wanted = f.v.toLowerCase();
		var found = values.some(function(v) {
			return String(info.lookup ? nameOf(info, v) : v).toLowerCase().indexOf(wanted) != -1;
		});
		return test == 'text' ? found : !found;
	}
	var n = numberOf(info, values), a = parseFloat(f.v), b = parseFloat(f.v2);
	if (n === null) return false;
	if (test == 'min') return n >= a;
	if (test == 'max') return n <= a;
	if (test == 'is') return n == a;
	return (isNaN(a) || n >= a) && (isNaN(b) || n <= b);
}

//used by the filters of every page
PropSearch.matches = function(o, search) {
	DMI.MUnit.prepareForRender(o); //finalises stats
	var list = search.list;
	for (var i=0; i<list.length; i++) {
		if (passes(o, list[i]) == search.any) return search.any;
	}
	return !search.any;
}

function nameOf(info, v) {
	var o = modctx[info.lookup][v];
	return o ? o.name : v;
}

//////////////////////////////////////////////////////////////////////////
// which properties there are
//////////////////////////////////////////////////////////////////////////

function capital(s) { return s.charAt(0).toUpperCase() + s.substr(1); }

function catalogOf(page, data) {
	var labels = DMI[pages[page]].propLabels;
	var chosen = {}, stats = {}, catalog = { list: [], byKey: {} };

	(common[page] || []).forEach(function(group) {
		for (var i=1; i<group.length; i+=2) chosen[group[i]] = group[i+1];
	});

	var lookups = {};
	function lookupFor(format) {
		return format && (format === Utils.unitRef ? 'unitlookup' : format === Utils.spellRef ? 'spelllookup' : format === Utils.itemRef ? 'itemlookup' : null);
	}
	function label(key) {
		if (chosen[key]) return chosen[key];
		if (ofWeapon.test(key)) {
			key = key.replace(ofWeapon, '');
			var stat = DMI.MWpn.propLabels.names[key] || Utils.flagNames[key];
			return stat && stat.charAt(0) != '#' ? 'Weapon: '+stat.replace(/<[^>]*>/g, '').toLowerCase() : null;
		}
		var name = labels.names[key] || Utils.flagNames[key] || (Utils.extraLabels[key] || [])[0];
		for (var i=0; !name && i<Utils.sharedLabels.length; i++) name = Utils.sharedLabels[i].aliases[key];
		if (!name || name.charAt(0) == '#') return null;
		return capital($.trim(name.replace(/<[^>]*>/g, '').replace(/^resist (\w+)$/, '$1 resistance')));
	}

	function scan(o, labels, prefix) {
		for (var prop in o) {
			var v = o[prop], k = prefix+prop;
			if (!v || typeof v == 'function') continue;
			if (labels.ignore[prop] && !chosen[k] && !Utils.flagNames[prop]) continue;

			var values = $.isArray(v) ? v : [v];
			if (!values.length) continue;
			var s = stats[k] || (stats[k] = { count:0, numbers:0, others:0, flag:true, min:Infinity, max:-Infinity, names:{}, nameCount:0 });
			var some = false;
			for (var i=0; i<values.length; i++) {
				var one = plain(values[i]);
				if (typeof one != 'string' && typeof one != 'number') continue;
				if (one !== '') some = some || String(one) != '0' || labels.formats[prop] === Format.SignedZero;
				if (/^-?\d+(\.\d+)?$/.test(one)) {
					s.numbers++;
					s.min = Math.min(s.min, one); s.max = Math.max(s.max, one);
					if (one != 1 && one != 0) s.flag = false;
				}
				else {
					s.flag = false;
					s.others++;
				}
				if (s.nameCount < 400 && !s.names[one]) { s.names[one] = 1; s.nameCount++; }
			}
			if (some) s.count++;
		}
	}
	data.forEach(function(o) {
		DMI.MUnit.prepareForRender(o);
		scan(o, labels, '');
		if (page == 'item' && o.weapon) scan(o.weapon, DMI.MWpn.propLabels, 'weapon.');
	});

	for (var key in stats) {
		var s = stats[key];
		if (!s.count) continue;
		//damage can read "15 Fatigue": still a number, as long as most are plain ones
		s.numeric = s.numbers > s.others * 2;
		var name = label(key);
		var format = ofWeapon.test(key) ? DMI.MWpn.propLabels.formats[key.replace(ofWeapon, '')] : labels.formats[key];
		var lookup = lookupFor(format);
		var info = {
			key: key,
			name: name || key,
			named: !!name,
			kind: lookup ? 'text' : s.flag ? 'flag' : s.numeric ? 'number' : 'text',
			lookup: lookup,
			zeroCounts: format === Format.SignedZero,
			count: s.count,
			range: s.numeric && !lookup && !s.flag ? (s.min == s.max ? ''+s.min : s.min+' to '+s.max) : '',
			names: Object.keys(s.names).sort(),
			search: (name || '')+' '+key
		};
		catalog.byKey[key] = info;
		catalog.list.push(info);
	}
	//other words for the same thing (stealth: stealthy)
	for (var word in DMI.propertyAliases) {
		var target = catalog.byKey[DMI.propertyAliases[word]];
		if (target) target.search += ' '+word;
	}
	catalog.list.forEach(function(info) { info.search = info.search.toLowerCase(); });
	catalog.list.sort(function(a, b) { return (b.named - a.named) || (a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1); });

	catalog.groups = (common[page] || []).map(function(group) {
		var items = [];
		for (var i=1; i<group.length; i+=2) if (catalog.byKey[group[i]]) items.push(catalog.byKey[group[i]]);
		return { name: group[0], items: items };
	}).filter(function(g) { return g.items.length; });
	if (!catalog.groups.length) {
		catalog.groups = [{ name: 'Most common', items: catalog.list.filter(function(i){ return i.named; })
			.sort(function(a, b){ return b.count - a.count; }).slice(0, 15) }];
	}
	return catalog;
}

//best matches first: name starts with it, a word starts with it, anything containing it
function find(catalog, text) {
	var words = text.toLowerCase().split(/\s+/).filter(Boolean);
	var hits = [];
	catalog.list.forEach(function(info) {
		var score = info.named ? 0 : 1;
		for (var i=0; i<words.length; i++) {
			var at = info.search.indexOf(words[i]);
			if (at == -1) return;
			if (at > 0) score += (' '+info.search).indexOf(' '+words[i]) != -1 ? 2 : 4;
		}
		if (info.key == text) score = -1;
		hits.push([score, info]);
	});
	hits.sort(function(a, b) { return (a[0] - b[0]) || (b[1].count - a[1].count); });
	return hits.map(function(h) { return h[1]; });
}

//////////////////////////////////////////////////////////////////////////
// saved in the page address as key~test~value~value;key~test.. ("any;" first if one match is enough)
//////////////////////////////////////////////////////////////////////////

function encode(v) { return encodeURIComponent(v).replace(/~/g, '%7E'); }

function write(search) {
	var parts = search.list.map(function(f) {
		return [f.key, f.test, f.v, f.v2].map(encode).join('~').replace(/~+$/, '');
	});
	if (search.any && parts.length) parts.unshift('any');
	return parts.join(';');
}
function read(text) {
	var search = { any: false, list: [] };
	String(text || '').split(';').forEach(function(part) {
		if (part == 'any') { search.any = true; return; }
		var bits = part.split('~');
		try { bits = bits.map(decodeURIComponent); } catch (e) { return; }
		if (bits[0] && testNames[bits[1]]) search.list.push({ key: bits[0], test: bits[1], v: bits[2] || '', v2: bits[3] || '' });
	});
	return search;
}

//////////////////////////////////////////////////////////////////////////
// the controls
//////////////////////////////////////////////////////////////////////////

function recentKeys(page) {
	try { return JSON.parse(window.localStorage.getItem('dmi-recent-'+page)) || []; } catch (e) { return []; }
}
function remember(page, key) {
	var keys = [key].concat(recentKeys(page).filter(function(k) { return k != key; })).slice(0, 5);
	try { window.localStorage.setItem('dmi-recent-'+page, JSON.stringify(keys)); } catch (e) {}
}

//grid: the page's CGrid. gives it .search (what to filter on) and .columns() (what to show)
PropSearch.attach = function(grid, page, data) {
	var $panel = $('.propsearch.'+page+'view');
	if (!$panel.length) return null;
	var $state = $panel.find('input.prop-state'), $ui = $panel.find('.prop-ui'), $clear = $panel.find('.clear-filters-btn');
	var $rows = $('<div class="prop-rows">').appendTo($ui);
	var $picker = $('<div class="prop-picker">').hide().appendTo($ui);
	var $foot = $('<div class="prop-foot">').appendTo($ui);
	var $add = $('<button type="button" class="prop-add">+ Add filter</button>').appendTo($foot);
	$clear.attr('title', 'remove all filters').appendTo($foot);
	var $any = $('<select class="prop-any" title="how the filters combine"><option value="">match all filters</option><option value="1">match any filter</option></select>').appendTo($foot);

	var catalog = null, self = { search: read($state.val()) };
	function getCatalog() { return catalog || (catalog = catalogOf(page, data)); }
	function resolve(f) {
		f.info = getCatalog().byKey[f.key] || { key: f.key, name: f.key, kind: 'text', count: 0, range: '', names: [] };
		if (tests[f.info.kind].indexOf(f.test) == -1) f.test = tests[f.info.kind][0];
	}

	function changed() {
		$state.val(write(self.search)).saveState();
		$clear.toggle(self.search.list.length > 0);
		$('#global-clear-filters-btn').toggle($('input.clear-filters-btn:visible').length > 0);
		$any.toggle(self.search.list.length > 1);
		grid.setExtraColumns(self.columns());
		grid.doSearch();
	}

	function drawRow(f) {
		var $row = $('<div class="prop-row">');
		$('<span class="prop-name">').text(f.info.name).attr('title', f.info.key + (f.info.range ? ': '+f.info.range : '')).appendTo($row);
		var $test = $('<select class="prop-test">').attr('aria-label', f.info.name+' test').appendTo($row);
		tests[f.info.kind].forEach(function(t) { $test.append($('<option>').val(t).text(testNames[t])); });
		$test.val(f.test);

		var $values = $('<span class="prop-values">').appendTo($row);
		function drawValues() {
			$values.empty();
			for (var i=0; i<(valueCount[f.test] || 0); i++) (function(slot) {
				var $v = $('<input>').attr({ type: f.info.kind == 'number' ? 'number' : 'text', 'aria-label': f.info.name+' value' })
					.addClass('prop-value').val(f[slot]);
				if (f.info.kind == 'text' && f.info.names.length) {
					var id = 'prop-names-'+page+'-'+f.info.key;
					$v.attr('list', id);
					$values.append($('<datalist>').attr('id', id).append(f.info.names.map(function(n) { return $('<option>').val(n)[0]; })));
				}
				$v.on('input', function() { f[slot] = $.trim($v.val()); changed(); });
				$values.append($v);
			})(i ? 'v2' : 'v');
		}
		drawValues();
		$test.change(function() { f.test = $test.val(); drawValues(); changed(); $values.find('input').first().focus(); });

		$('<button type="button" class="prop-remove" title="remove filter">&times;</button>').attr('aria-label', 'remove '+f.info.name).click(function() {
			self.search.list.splice(self.search.list.indexOf(f), 1);
			$row.remove();
			changed();
		}).appendTo($row);
		$rows.append($row);
		return $row;
	}

	function drawAll() {
		$rows.empty();
		self.search.list.forEach(function(f) { resolve(f); drawRow(f); });
		$any.val(self.search.any ? '1' : '').toggle(self.search.list.length > 1);
		$clear.toggle(self.search.list.length > 0);
	}

	function choose(info) {
		closePicker();
		remember(page, info.key);
		var f = { key: info.key, test: tests[info.kind][0], v: '', v2: '', info: info };
		self.search.list.push(f);
		var $row = drawRow(f);
		changed();
		var $first = $row.find('.prop-value').first();
		($first.length ? $first : $add).focus();
	}

	//////////////////////////////////////////////////////////////////////
	var $box, $list, shown = [], active = -1;

	function openPicker() {
		var id = 'prop-list-'+page;
		$box = $('<input type="text" class="prop-find" placeholder="type a property, e.g. fire" autocomplete="off" role="combobox" aria-expanded="true">').attr('aria-controls', id);
		$list = $('<div class="prop-list" role="listbox">').attr('id', id);
		$picker.empty().append($box, $list).show();
		$add.text('Cancel');
		$box.on('input', drawList).keydown(function(e) {
			if (e.which == 40 || e.which == 38) {
				if (shown.length) setActive((active + (e.which == 40 ? 1 : -1) + shown.length) % shown.length);
				e.preventDefault();
			}
			else if (e.which == 13) {
				if (shown[active]) choose(shown[active]);
				e.preventDefault();
			}
		});
		$list.on('mousedown', '.prop-option', function(e) { e.preventDefault(); }) //keeps the focus in the box
			.on('click', '.prop-option', function() { choose(shown[$(this).data('at')]); });
		drawList();
		$box.focus();
	}
	function closePicker() {
		$picker.hide().empty();
		$add.text('+ Add filter');
	}
	function setActive(i) {
		active = i;
		var $options = $list.find('.prop-option').removeClass('active').attr('aria-selected', 'false');
		var el = $options.eq(i).addClass('active').attr('aria-selected', 'true')[0];
		$box.attr('aria-activedescendant', el ? el.id : '');
		if (el) el.scrollIntoView({ block: 'nearest' });
	}
	function drawList() {
		var text = $.trim($box.val()), cat = getCatalog(), groups;
		if (text) groups = [{ items: find(cat, text).slice(0, 40) }];
		else {
			var recent = recentKeys(page).map(function(k) { return cat.byKey[k]; }).filter(Boolean);
			groups = (recent.length ? [{ name: 'Recently used', items: recent }] : []).concat(cat.groups);
		}
		shown = [];
		$list.empty();
		groups.forEach(function(g) {
			if (g.name) $('<div class="prop-group">').text(g.name).appendTo($list);
			g.items.forEach(function(info) {
				$('<div class="prop-option" role="option">').attr('id', 'prop-'+page+'-'+shown.length).data('at', shown.length)
					.append($('<span class="prop-label">').text(info.name))
					.append(info.name != info.key ? $('<code>').text(info.key) : '')
					.append($('<span class="prop-count">').text(info.count + (info.range ? ' \u00b7 '+info.range : '')).attr('title', 'how many have it, and its lowest and highest value'))
					.appendTo($list);
				shown.push(info);
			});
		});
		if (!shown.length) $('<div class="prop-none">').text('Nothing here is called "'+text+'".').appendTo($list);
		$list.scrollTop(0);
		if (text) setActive(0); else active = -1;
	}

	$add.click(function() { if ($picker.is(':visible')) closePicker(); else openPicker(); });
	$any.change(function() { self.search.any = !!$any.val(); changed(); });
	//the page's own keys pin cards and clear filters
	$ui.keydown(function(e) {
		if (e.which == 27) {
			if ($picker.is(':visible')) { closePicker(); $add.focus(); }
			else return;
		}
		if (!e.ctrlKey) e.stopPropagation();
	});
	$clear.click(function() {
		self.search = { any: false, list: [] };
		closePicker();
		drawAll();
		changed();
	});

	//////////////////////////////////////////////////////////////////////
	//a column for each property filtered on, unless it would say the same in every row
	self.columns = function() {
		var seen = {};
		return self.search.list.filter(function(f) {
			return self.search.any || !(f.test == 'not' || (f.test == 'has' && f.info.kind == 'flag'));
		}).filter(function(f) { return !seen[f.key] && (seen[f.key] = 1); }).map(function(f) {
			var info = f.info, isNumber = info.kind == 'number';
			function text(o) {
				var values = valuesOf(o, info.key).filter(function(v) { return has(info, v); });
				if (!values.length) return '';
				if (info.kind == 'flag') return 'yes';
				if (isNumber) return String(values[0]);
				return values.map(function(v) { return info.lookup ? nameOf(info, v) : v; }).join(', ');
			}
			return {
				id: 'prop-'+info.key, field: info.key, name: $('<i>').text(info.name).html(), toolTip: info.key,
				width: isNumber ? 85 : info.kind == 'flag' ? 70 : 150,
				sortable: true, defaultSortAsc: !isNumber, cssClass: 'prop-column',
				formatter: function(row, cell, value, column, o) { return $('<i>').text(text(o)).html(); },
				sortValue: function(o) {
					if (!isNumber) return text(o).toLowerCase();
					var n = numberOf(info, valuesOf(o, info.key));
					return n === null ? -Infinity : n;
				}
			};
		});
	}

	drawAll();
	return self;
}

//namespace args
}( window.DMI = window.DMI || {}, jQuery ));
