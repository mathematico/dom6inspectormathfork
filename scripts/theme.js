//colour theme and light/dark mode. runs before the page is drawn, so nothing flashes
(function(){
	var root = document.documentElement;
	var choices = {
		theme: ['classic', 'steel', 'crimson'],
		mode: ['light', 'dark', 'auto']
	};
	var chosen = {};
	var system = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');

	function read(name) {
		var v = null;
		try { v = window.localStorage.getItem('dmi-'+name); } catch (e) {} //storage can be blocked
		return choices[name].indexOf(v) != -1 ? v : choices[name][0];
	}
	function apply() {
		var dark = chosen.mode == 'dark' || (chosen.mode == 'auto' && system && system.matches);
		root.setAttribute('data-theme', chosen.theme);
		root.setAttribute('data-mode', dark ? 'dark' : 'light');
	}

	chosen.theme = read('theme');
	chosen.mode = read('mode');
	apply();
	if (system && system.addEventListener) system.addEventListener('change', apply);

	document.addEventListener('DOMContentLoaded', function() {
		['theme', 'mode'].forEach(function(name) {
			Array.prototype.forEach.call(document.getElementsByName(name+'-choice'), function(radio) {
				radio.checked = radio.value == chosen[name];
				radio.addEventListener('change', function() {
					chosen[name] = radio.value;
					try { window.localStorage.setItem('dmi-'+name, radio.value); } catch (e) {}
					apply();
				});
			});
		});
	});
})();
