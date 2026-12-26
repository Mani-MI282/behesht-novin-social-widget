(function (w, d) {
	'use strict';
	var P = {
		close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
		phone: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
		chat: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
		dots: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM8 11H6V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z',
		headset: 'M12 1c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z',
		plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
		mail: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
		pin: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z',
		link: 'M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z',
		tg: 'M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z'
	};
	function svg(inner) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + inner + '</svg>'; }
	function fp(p) { return svg('<path fill="#fff" fill-rule="evenodd" d="' + p + '"/>'); }
	function tx(t) { return svg('<text x="12" y="17.6" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="Vazirmatn,Tahoma,Arial,sans-serif">' + t + '</text>'); }
	var ICONS = {
		phone: fp(P.phone), sms: fp(P.chat), email: fp(P.mail), location: fp(P.pin), link: fp(P.link), telegram: fp(P.tg),
		whatsapp: svg('<path d="M12 2.5a9.5 9.5 0 00-8.2 14.3L2.5 21.5l4.8-1.2A9.5 9.5 0 1012 2.5z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path fill="#fff" transform="translate(6.6 6.6) scale(.45)" d="' + P.phone + '"/>'),
		instagram: svg('<g fill="none" stroke="#fff" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/></g><circle cx="17" cy="7" r="1.1" fill="#fff"/>'),
		youtube: svg('<rect x="2" y="5" width="20" height="14" rx="4.5" fill="#fff"/><path d="M10 9l5.2 3-5.2 3z" style="fill:var(--c,#f00)"/>'),
		bale: tx('ب'), eitaa: tx('ا'), rubika: tx('ر'), gap: tx('گ'), aparat: tx('آ'), linkedin: tx('in'), x: tx('X')
	};
	var MAIN = { chat: fp(P.chat), dots: fp(P.dots), phone: fp(P.phone), headset: fp(P.headset), plus: fp(P.plus) };
	function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
	function icon(type, url) { return url ? '<img src="' + esc(url) + '" alt="">' : (ICONS[type] || ICONS.link); }
	function mainIcon(s) { return s.main_icon === 'custom' && s.main_icon_url ? '<img src="' + esc(s.main_icon_url) + '" alt="">' : (MAIN[s.main_icon] || MAIN.chat); }
	function el(tag, cls, html) { var e = d.createElement(tag); if (cls) { e.className = cls; } if (html != null) { e.innerHTML = html; } return e; }

	function build(cfg, o) {
		o = o || {};
		var s = cfg.style, p = cfg.position, dv = cfg.display, t = cfg.tip || {};
		var mobile = o.preview && o.device === 'mobile';
		var root = el('div', 'bnsw bnsw-' + p.side + ' bnsw-v-' + p.vertical + ' bnsw-shape-' + s.shape + ' bnsw-lbl-' + s.labels + (+s.pulse ? ' bnsw-pulse' : '') + (o.preview ? ' bnsw-preview' : ''));
		var vars = {
			'--bnsw-main': s.main_color, '--bnsw-size': (+s.size || 0) + 'px', '--bnsw-item': (+s.item_size || 0) + 'px', '--bnsw-gap': (+s.gap || 0) + 'px',
			'--bnsw-z': dv.z_index, '--bnsw-x': (+(mobile ? p.mx : p.x) || 0) + 'px', '--bnsw-y': (+(mobile ? p.my : p.y) || 0) + 'px',
			'--bnsw-lbl-bg': s.label_bg, '--bnsw-lbl-color': s.label_color
		};
		for (var k in vars) { root.style.setProperty(k, vars[k]); }
		if (o.preview) { root.style.zIndex = 5; }

		var tip = null;
		if (t.text) {
			tip = el('div', 'bnsw-tip');
			tip.appendChild(d.createTextNode(t.text));
			var tc = el('button', '', '&times;'); tc.type = 'button'; tc.setAttribute('aria-label', 'بستن');
			tc.addEventListener('click', function () { tip.style.display = 'none'; try { sessionStorage.setItem('bnsw_tip', '1'); } catch (e) {} });
			tip.appendChild(tc);
			if (!o.preview) {
				var dismissed = false; try { dismissed = sessionStorage.getItem('bnsw_tip') === '1'; } catch (e) {}
				tip.style.display = 'none';
				if (!dismissed) { setTimeout(function () { if (!root.classList.contains('is-open') && tip.style.display === 'none') { tip.style.display = ''; } }, (+t.delay || 0) * 1000); }
			}
			root.appendChild(tip);
		}

		var list = el('div', 'bnsw-list');
		(cfg.channels || []).forEach(function (c) {
			var a = el('a', 'bnsw-item');
			a.href = c.href || '#';
			a.setAttribute('aria-label', c.label);
			a.style.setProperty('--c', c.color);
			if (/^https?:/i.test(c.href || '')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
			if (o.preview) { a.addEventListener('click', function (e) { e.preventDefault(); }); }
			a.appendChild(el('span', 'bnsw-ico', icon(c.type, c.icon)));
			a.appendChild(el('span', 'bnsw-lbl', esc(c.label)));
			list.appendChild(a);
		});
		root.appendChild(list);

		var btn = el('button', 'bnsw-main');
		btn.type = 'button'; btn.setAttribute('aria-label', s.aria || 'ارتباط با ما'); btn.setAttribute('aria-expanded', 'false');
		btn.appendChild(el('span', 'bnsw-i-open', mainIcon(s)));
		btn.appendChild(el('span', 'bnsw-i-close', svg('<path fill="#fff" d="' + P.close + '"/>')));
		root.appendChild(btn);

		function set(v) { root.classList.toggle('is-open', v); btn.setAttribute('aria-expanded', v ? 'true' : 'false'); }
		btn.addEventListener('click', function () { set(!root.classList.contains('is-open')); });
		if (s.open_on === 'hover' && !o.preview) {
			root.addEventListener('mouseenter', function () { set(true); });
			root.addEventListener('mouseleave', function () { set(false); });
		}
		if (+s.start_open || o.preview) { set(true); }
		return root;
	}

	function init() {
		var cfg = w.BNSW_CFG; if (!cfg || !cfg.channels || !cfg.channels.length) { return; }
		var dv = cfg.display, bp = +dv.breakpoint || 768;
		var css = '@media(max-width:' + bp + 'px){.bnsw:not(.bnsw-preview){--bnsw-x:' + (+cfg.position.mx || 0) + 'px;--bnsw-y:' + (+cfg.position.my || 0) + 'px}}';
		if (dv.device === 'desktop') { css += '@media(max-width:' + bp + 'px){.bnsw:not(.bnsw-preview){display:none!important}}'; }
		if (dv.device === 'mobile') { css += '@media(min-width:' + (bp + 1) + 'px){.bnsw:not(.bnsw-preview){display:none!important}}'; }
		if (cfg.custom_css) { css += cfg.custom_css; }
		var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st);
		var node = build(cfg);
		var delay = (+dv.delay || 0) * 1000;
		if (delay) { node.style.display = 'none'; setTimeout(function () { node.style.display = ''; }, delay); }
		d.body.appendChild(node);
	}

	w.BNSW = { build: build, icon: icon, mainIcon: mainIcon };
	if (w.BNSW_CFG) { if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', init); } else { init(); } }
})(window, document);
