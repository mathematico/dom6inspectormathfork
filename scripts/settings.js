//settings panel (gear, top right). theme.js applies the colours, this remembers the mod to start with.
//the standalone page reads dmi-mod before loading (see build_standalone.py)
document.addEventListener('DOMContentLoaded', function() {
	var panel = document.getElementById('settings');
	var opener = document.getElementById('settings-btn');
	if (!panel || !panel.showModal) { opener.style.display = 'none'; return; }

	opener.addEventListener('click', function() { panel.showModal(); });
	panel.addEventListener('click', function(e) {
		if (e.target == panel) panel.close(); //outside the panel (its content fills it)
	});
	//the page has its own keys: escape would also clear the search filters
	panel.addEventListener('keydown', function(e) { e.stopPropagation(); });

	//default mod: only the standalone page comes with mods
	var mods = window.__EMB_MOD_INDEX || [];
	if (!mods.length) return;
	document.getElementById('settings-start').style.display = '';

	var select = document.getElementById('mod-choice');
	mods.forEach(function(m) { select.add(new Option(m.label, m.key)); });

	var saved = null;
	try { saved = window.localStorage.getItem('dmi-mod'); } catch (e) {} //storage can be blocked
	select.value = window.__EMB_FIND_MOD(saved);

	select.addEventListener('change', function() {
		var name = select.value && select.value+'|'+select.options[select.selectedIndex].text;
		try {
			if (name) window.localStorage.setItem('dmi-mod', name);
			else window.localStorage.removeItem('dmi-mod');
		} catch (e) {}
	});
});
