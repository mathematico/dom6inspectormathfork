//classic look, element themes and light/dark mode. runs before the page is drawn, so nothing flashes
(function(){
	var root = document.documentElement;
	var elements = ['holy', 'fire', 'air', 'water', 'earth', 'astral', 'death', 'nature', 'glamour', 'blood'];
	//the first of each is the default
	var choices = {
		theme: ['classic'].concat(elements),
		accent: ['same'].concat(elements),
		mode: ['auto', 'light', 'dark'],
		pattern: ['on', 'off'],
		cards: ['on', 'off'], //auto theme, see CardTheme.js
		layout: ['auto', 'desktop', 'phone']
	};
	var renamed = { steel: 'water', crimson: 'blood' };
	var chosen = {};
	var system = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');

	function read(name) {
		var v = null;
		try { v = window.localStorage.getItem('dmi-'+name); } catch (e) {} //storage can be blocked
		v = renamed[v] || v;
		return choices[name].indexOf(v) != -1 ? v : choices[name][0];
	}
	function choose(name, value) {
		chosen[name] = value;
		try { window.localStorage.setItem('dmi-'+name, value); } catch (e) {}
		apply();
	}
	function apply() {
		var dark = chosen.mode == 'dark' || (chosen.mode == 'auto' && system && system.matches);
		root.setAttribute('data-theme', chosen.theme);
		root.setAttribute('data-accent', chosen.accent == 'same' ? chosen.theme : chosen.accent);
		root.setAttribute('data-mode', dark ? 'dark' : 'light');
		root.setAttribute('data-pattern', chosen.pattern);
		root.setAttribute('data-cards', chosen.cards);
	}

	//html.narrow turns on the phone layout (mobile.css, mobile.js)
	var small = window.matchMedia('(max-width: 900px), (pointer: coarse) and (max-height: 500px)');
	function applyLayout() {
		//a phone shows the desktop layout zoomed out, as if it had a wide screen
		var viewport = document.querySelector('meta[name=viewport]'), size = chosen.layout == 'desktop' ? 'width=1100' : 'width=device-width, initial-scale=1';
		if (viewport.content != size) viewport.content = size;
		var narrow = chosen.layout == 'phone' || (chosen.layout == 'auto' && small.matches);
		if (narrow == root.classList.contains('narrow')) return;
		root.classList.toggle('narrow', narrow);
		document.dispatchEvent(new Event('dmi-narrow'));
	}

	for (var name in choices) chosen[name] = read(name);
	apply();
	applyLayout();
	if (small.addEventListener) small.addEventListener('change', applyLayout);
	if (system && system.addEventListener) system.addEventListener('change', apply);

	document.addEventListener('DOMContentLoaded', function() {
		var pattern = document.getElementById('pattern-choice'), cards = document.getElementById('cards-choice');
		function radios(name) { return Array.prototype.slice.call(document.getElementsByName(name+'-choice')); }
		function show() {
			['theme', 'accent', 'mode', 'layout'].forEach(function(name) {
				radios(name).forEach(function(radio) { radio.checked = radio.value == chosen[name]; });
			});
			pattern.checked = chosen.pattern == 'on';
			cards.checked = chosen.cards == 'on';
		}
		['theme', 'accent', 'mode', 'layout'].forEach(function(name) {
			radios(name).forEach(function(radio) {
				radio.addEventListener('change', function() { choose(name, radio.value); if (name == 'layout') applyLayout(); });
			});
		});
		pattern.addEventListener('change', function() { choose('pattern', pattern.checked ? 'on' : 'off'); });
		cards.addEventListener('change', function() {
			choose('cards', cards.checked ? 'on' : 'off');
			document.dispatchEvent(new Event('dmi-cards'));
		});

		//two different elements, and never the mix already showing
		document.getElementById('surprise').addEventListener('click', function() {
			function pick(not) {
				var rest = elements.filter(function(e) { return not.indexOf(e) == -1; });
				return rest[Math.floor(Math.random() * rest.length)];
			}
			var main = pick([chosen.theme]);
			choose('theme', main);
			choose('accent', pick([main, chosen.accent]));
			show();
		});
		show();
	});
})();
