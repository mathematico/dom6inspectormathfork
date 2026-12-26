#!/usr/bin/env python3
"""Build a single-file, server-free version of dom6inspector.

Everything the page needs is inlined: the scripts, the CSS and every file under gamedata/ (the CSVs
and the description texts). Images stay as relative paths, so the output must live next to images/.

The app loads its data with jQuery.ajax, which fails on file:// URLs; the build injects a shim that
answers XMLHttpRequest/fetch from an embedded file map, plus an in-memory localStorage fallback
(some browsers block storage for file:// pages).

Usage:  python build_standalone.py
Input:  index-classic.html, scripts/, gamedata/
Output: Dom6Inspector.html (the page index.html forwards to, so rebuild after any change)

Mods are NOT baked into the page: every .dm in mods/ is mirrored to
<name>.js by pack_mods.py (which this build runs first) and listed in mods/index.js, so the
corner bar offers whatever is in that folder. A file:// page cannot fetch local files or list a
directory, but it can load a sibling <script>.
"""
import json
import posixpath
import re
import subprocess
import sys
from pathlib import Path

INSP = Path(__file__).resolve().parent
OUT = INSP / "Dom6Inspector.html"

html = (INSP / "index-classic.html").read_text(encoding="utf-8")

# the build is itself the standalone page: drop the redirect that index.html needs, and drop the
# analytics beacon (it cannot load from disk anyway and only stalls the page)
html = re.sub(r'<!-- standalone-redirect.*?<!-- /standalone-redirect -->', '', html, flags=re.S)
html = re.sub(r'<script async src="https://www\.googletagmanager\.com/[^"]*"></script>', '', html)
html = re.sub(r'<script>\s*window\.dataLayer.*?</script>', '', html, flags=re.S)

# --- 1. inline local stylesheets (only rel=stylesheet — never icons/fonts) -----------------
def fix_css_urls(css, base):
    """url(...) paths are relative to the stylesheet, not the page: re-anchor them to the page root."""
    def repl(m):
        raw = m.group(2)
        if raw.startswith(("data:", "http://", "https://", "//", "#")):
            return m.group(0)
        path_part, query = raw, ""
        if "?" in path_part:
            path_part, query = path_part.split("?", 1)
            query = "?" + query
        new = posixpath.normpath(posixpath.join(base, path_part))
        return m.group(1) + new.replace("\\", "/") + query
    return re.sub(r"""(url\(\s*['"]?)([^'")]+)""", repl, css)


def inline_link(match):
    tag = match.group(0)
    if "stylesheet" not in tag.lower():
        return tag
    href_m = re.search(r'href="([^"]+)"', tag)
    if not href_m:
        return tag
    href = href_m.group(1)
    if href.startswith(("http://", "https://")):
        return tag
    path = INSP / href.split("?")[0]
    if not path.exists():
        return tag
    css = path.read_text(encoding="utf-8", errors="replace")
    base = path.parent.relative_to(INSP).as_posix()
    css = fix_css_urls(css, "" if base == "." else base)
    return "<style>\n" + css + "\n</style>"


html = re.sub(r'<link[^>]*>', inline_link, html)

# --- 2. inline local scripts ----------------------------------------------------------------
def inline_js(match):
    tag, src = match.group(0), match.group(1)
    if src.startswith(("http://", "https://")):
        return ""                                   # analytics etc. — no network needed
    path = INSP / src.split("?")[0]
    if not path.exists():
        return tag
    js = path.read_text(encoding="utf-8", errors="replace")
    # file:// pages have no query string: route the app's query reads/writes through helpers
    js = js.replace("location.search", "window.__EMB_Q()")
    js = js.replace("location.href.split('?')[0]", "window.__EMB_BASE()")
    js = js.replace('location.href.split("?")[0]', "window.__EMB_BASE()")
    # let the built-in mod bar hand a bundled mod to the loader
    if src.split("?")[0].endswith("loaddata.js"):
        js = js.replace(
            "function downloadData( g_data ) {",
            "function downloadData( g_data ) {\n"
            "\t// standalone build: use the mod picked in the built-in mod bar\n"
            "\tif (window.__EMB_MODS && window.__EMB_SELECT_MOD && window.__EMB_MODS[window.__EMB_SELECT_MOD]\n"
            "\t\t&& !(g_data.upload_mods_to_load && g_data.upload_mods_to_load.length)) {\n"
            "\t\tvar __m = window.__EMB_MODS[window.__EMB_SELECT_MOD];\n"
            "\t\tg_data.upload_mods_to_load = g_data.upload_mods_to_load || [];\n"
            "\t\tg_data.upload_data = g_data.upload_data || {};\n"
            "\t\tg_data.upload_mods_to_load.push(__m.file);\n"
            "\t\tg_data.upload_data[__m.file] = __m.text;\n"
            "\t}\n", 1)
    js = js.replace("</script", "<\\/script")       # keep the HTML parser happy
    return "<script type=\"text/javascript\">\n" + js + "\n</script>"


html = re.sub(r'<script[^>]*src="([^"]+)"[^>]*>\s*</script>', inline_js, html)

# --- 3. embed every file under gamedata/ ---------------------------------------------------
files = {}
for p in sorted((INSP / "gamedata").rglob("*")):
    if p.is_file():
        rel = p.relative_to(INSP).as_posix()
        try:
            files[rel] = p.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            files[rel] = p.read_text(encoding="cp1252", errors="replace")
files["mods/"] = files.get("mods/index.html", "<html>\n<body>\n</body></html>")
payload = json.dumps(files, ensure_ascii=False).replace("</", "<\\/")

# --- mods: every mods/*.dm is packed to <name>.js and listed in mods/index.js ----------------
# (a file:// page cannot read a directory or fetch a local file, but it can load a sibling script)
subprocess.run([sys.executable, str(INSP / "pack_mods.py")], check=True)

bar_css = (
    "#__emb_modbar{clear:both;margin:0 5px;background:var(--bar, var(--head));"
    "color:var(--bar-text, var(--head-text));font:11px/1.9 sans-serif;padding:2px 6px;border-radius:4px}"
    "#__emb_modbar b{font-weight:600;margin-right:4px;letter-spacing:.04em}"
    "#__emb_modbar button{margin-left:3px;font:inherit;padding:1px 6px;border:1px solid var(--bar-line, var(--card-line));"
    "background:var(--bar-btn, color-mix(in srgb, var(--head-text) 12%, var(--head)));color:var(--bar-btn-text, var(--head-text));border-radius:3px;cursor:pointer}"
    "#__emb_modbar button.active{background:var(--bar-pick, var(--pick));border-color:var(--bar-pick-line, var(--rule));color:var(--bar-pick-text, var(--pick-text));font-weight:700}"
)

shim = r"""
<script type="text/javascript">
/* ---- standalone build: serve embedded files instead of XHR, and survive file:// storage rules ---- */
window.__EMB = __EMB_DATA__;
window.__EMB_MODS = window.__EMB_MODS || {};
window.__EMB_MOD_INDEX = window.__EMB_MOD_INDEX || [];
(function () {
	var EMB = window.__EMB;
	function key(u) {
		var p = String(u || ''), i = p.indexOf('?');
		if (i >= 0) p = p.substring(0, i);
		p = p.replace(/^\.?\//, '');
		try { p = decodeURIComponent(p); } catch (e) {}
		return p;
	}
	function has(k) { return Object.prototype.hasOwnProperty.call(EMB, k); }

	/* query-string helpers used by the patched app code */
	window.__EMB_Q = function () {
		return (location.hash.indexOf('#?') === 0) ? location.hash.substring(1) : location.search;
	};
	window.__EMB_BASE = function () {
		return location.href.split('#')[0].split('?')[0];
	};

	/* which bundled mod is selected: embmod=<key> in the query (or the hash on file://). A link that
	   says nothing about the page or its mods gets the default mod from the settings panel */
	window.__EMB_SELECT_MOD = '';
	/* saved as key|label. a mod is bundled under a new key with each version, so fall back on its name */
	window.__EMB_FIND_MOD = function (saved) {
		var idx = window.__EMB_MOD_INDEX || [], parts = String(saved || '').split('|');
		for (var i = 0; i < idx.length; i++) if (idx[i].key === parts[0]) return parts[0];
		var name = (parts[1] || '').split(' ')[0];
		for (i = 0; name && i < idx.length; i++) if (idx[i].label.split(' ')[0] === name) return idx[i].key;
		return '';
	};
	window.__EMB_PICK_MOD = function () {
		var q = window.__EMB_Q() || '', picked = '';
		var m = /(?:^|[?&])embmod=([^&]*)/.exec(q);
		if (m) {
			try { picked = decodeURIComponent(m[1]); }
			catch (e) { picked = m[1]; }
			if (picked === 'none') picked = '';
		}
		else if (!/[?&](page|mod|localmod|selectmods)=/.test(q)) {
			try { picked = window.__EMB_FIND_MOD(window.localStorage.getItem('dmi-mod')); } catch (e) {}
		}
		window.__EMB_SELECT_MOD = picked;
		if (picked)
			document.write('<script type="text/javascript" src="mods/' + encodeURIComponent(picked) + '.js"><\/script>');
	};

	/* pull the mods folder in as plain <script> tags: file:// blocks fetch/XHR and cannot list a
	   directory, but a sibling script still loads (this build's mods/ holds <name>.dm + <name>.js) */
	document.write('<script type="text/javascript" src="mods/index.js"><\/script>'
		+ '<script type="text/javascript">window.__EMB_PICK_MOD();<\/script>');

	var xhrOpen = XMLHttpRequest.prototype.open,
		xhrSend = XMLHttpRequest.prototype.send;
	XMLHttpRequest.prototype.open = function (method, url) {
		this.__embKey = key(url);
		return xhrOpen.apply(this, arguments);
	};
	XMLHttpRequest.prototype.send = function () {
		var self = this, k = this.__embKey;
		if (!has(k)) return xhrSend.apply(this, arguments);
		var body = EMB[k];
		setTimeout(function () {
			function def(name, value) {
				try { Object.defineProperty(self, name, { value: value, configurable: true }); }
				catch (e) { try { self[name] = value; } catch (e2) {} }
			}
			def('readyState', 4);
			def('status', 200);
			def('statusText', 'OK');
			def('responseText', body);
			def('response', body);
			try {
				self.getAllResponseHeaders = function () { return 'content-type: text/plain; charset=utf-8\r\n'; };
				self.getResponseHeader = function () { return 'text/plain; charset=utf-8'; };
			} catch (e) {}
			try { if (typeof self.onreadystatechange === 'function') self.onreadystatechange(); } catch (e) {}
			try { if (typeof self.onload === 'function') self.onload(); } catch (e) {}
		}, 0);
	};

	if (window.fetch) {
		var fetch0 = window.fetch;
		window.fetch = function (input, init) {
			var u = (typeof input === 'string') ? input : ((input && input.url) || '');
			var k = key(u);
			if (has(k))
				return Promise.resolve(new Response(EMB[k], { status: 200, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }));
			return fetch0.apply(this, arguments);
		};
	}

	/* localStorage can be blocked for file:// pages: fall back to memory so the app keeps working */
	try {
		window.localStorage.setItem('__emb_test', '1');
		window.localStorage.removeItem('__emb_test');
	} catch (err) {
		var mem = {};
		var store = {
			getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
			setItem: function (k, v) { mem[k] = String(v); },
			removeItem: function (k) { delete mem[k]; },
			clear: function () { mem = {}; },
			key: function (i) { return Object.keys(mem)[i] || null; }
		};
		try { Object.defineProperty(window, 'localStorage', { value: store, configurable: true }); }
		catch (e) {}
		try { Object.defineProperty(window, 'sessionStorage', { value: store, configurable: true }); }
		catch (e) {}
	}

	/* a file:// URL cannot carry a query string, so the app's ?page=... links are carried in the
	   hash (#?page=...) and exposed back as location.search, which is all the app reads */
	if (location.protocol === 'file:') {
		var h = location.hash || '';
		if (h.indexOf('#?') === 0) {
			try {
				Object.defineProperty(window.location, 'search', { value: h.substring(1), configurable: true });
			} catch (e) {}
		}
		document.addEventListener('click', function (ev) {
			var el = ev.target;
			while (el && el !== document && el.tagName !== 'A') el = el.parentNode;
			if (!el || el.tagName !== 'A') return;
			var href = el.getAttribute('href');
			if (!href) return;
			var q = href.indexOf('?');
			if (q < 0) return;
			var base = href.split('?')[0].split('#')[0];
			var here = location.href.split('#')[0];
			var same = false;
			try { same = decodeURIComponent(base) === decodeURIComponent(here); } catch (e) { same = base === here; }
			if (!same) return;
			ev.preventDefault();
			ev.stopPropagation();
			location.hash = '#?' + href.substring(q + 1);
			location.reload();
		}, true);
	}

	/* built-in mod bar: every .dm found in mods/, carried in the URL so it survives reloads */
	(function () {
		function build() {
			var idx = window.__EMB_MOD_INDEX || [];
			var list = '<div id="__emb_modbar"><b>mod</b><button data-mod="" title="no mod">none</button>';
			for (var i = 0; i < idx.length; i++) {
				list += '<button data-mod="' + String(idx[i].key).replace(/"/g, '&quot;')
					+ '" title="' + String(idx[i].file).replace(/"/g, '&quot;')
					+ '">' + idx[i].label + '</button>';
			}
			list += '</div>';
			document.body.insertAdjacentHTML('beforeend', '<style>__BAR_CSS__</style>' + list);
			var bar = document.getElementById('__emb_modbar');
			if (!bar) return;
			/* sit above the tabs, where it covers nothing */
			var spacer = document.getElementById('spacer');
			if (spacer) spacer.parentNode.insertBefore(bar, spacer);
			if (!idx.length) {
				var b = bar.appendChild(document.createElement('i'));
				b.style.cssText = 'margin-left:4px;opacity:.7';
				b.innerHTML = 'no mods in mods/';
			}
			function paint() {
				var btns = bar.getElementsByTagName('button');
				for (var i = 0; i < btns.length; i++)
					btns[i].className = (btns[i].getAttribute('data-mod') === window.__EMB_SELECT_MOD) ? 'active' : '';
			}
			bar.addEventListener('click', function (ev) {
				var b = ev.target;
				if (!b || (b.tagName || '').toUpperCase() !== 'BUTTON') return;
				var key = b.getAttribute('data-mod') || '';
				if (document.querySelector('.page-button.disabled')) {	/* loaded: keep page, search and filters */
					DMI.Utils.reloadWith({ embmod: key || null, panes: null });
					return;
				}
				var segs = (window.__EMB_Q() || '').replace(/^\?/, '').split('&');
				var parts = [];
				for (var i = 0; i < segs.length; i++) {
					if (!segs[i] || segs[i].indexOf('embmod=') === 0) continue;
					parts.push(segs[i]);
				}
				parts.push('embmod=' + encodeURIComponent(key || 'none'));	/* 'none' also overrules the default mod */
				location.hash = '#?' + parts.join('&');
				location.reload();
			});
			paint();
		}
		/* mods/index.js is written by a document.write during parsing, so it lands after this block */
		if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
		else build();
	})();
})();
</script>
""".replace("__EMB_DATA__", payload).replace("__BAR_CSS__", bar_css)

if "<body>" in html:
    html = html.replace("<body>", "<body>\n" + shim, 1)
else:
    html = shim + html

OUT.write_text(html, encoding="utf-8")

print(f"embedded files: {len(files)}")
print(f"wrote {OUT}  ({OUT.stat().st_size/1e6:.1f} MB)")
