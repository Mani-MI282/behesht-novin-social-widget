(function () {
	'use strict';
	var A = window.BNSW_ADMIN, S = A.settings, D = {}, step = 0, pdev = 'desktop';
	A.defs.forEach(function (x) { D[x.type] = x; });
	var app = document.getElementById('bnsw-app'), form = document.getElementById('bnsw-form'), json = document.getElementById('bnsw_json');
	var STEPS = ['۱. انتخاب کانال‌ها', '۲. ظاهر و استایل', '۳. موقعیت و نمایش', '۴. پیام و ذخیره'];

	function h(tag, attrs, kids) {
		var e = document.createElement(tag);
		for (var k in (attrs || {})) {
			var v = attrs[k];
			if (k === 'class') { e.className = v; }
			else if (k === 'html') { e.innerHTML = v; }
			else if (k.indexOf('on') === 0) { e.addEventListener(k.slice(2), v); }
			else if (v !== false && v != null) { e.setAttribute(k, v === true ? '' : v); }
		}
		(kids || []).forEach(function (c) { if (c != null) { e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); } });
		return e;
	}
	function row(label, control, hint) { return h('label', { class: 'bnsw-row' }, [h('span', { class: 'bnsw-lab' }, [label]), control, hint ? h('small', {}, [hint]) : null]); }
	function fText(o, k, label, ph, hint) { return row(label, h('input', { type: 'text', value: o[k] || '', placeholder: ph || '', oninput: function (e) { o[k] = e.target.value; pv(); } }), hint); }
	function fNum(o, k, label, min, max, hint) { return row(label, h('input', { type: 'number', min: min, max: max, value: o[k], oninput: function (e) { var n = parseInt(e.target.value, 10); o[k] = isNaN(n) ? 0 : n; pv(); } }), hint); }
	function fSel(o, k, label, opts, rerender) {
		var s = h('select', { onchange: function (e) { o[k] = e.target.value; pv(); if (rerender) { render(); } } }, opts.map(function (x) { var op = h('option', { value: x[0] }, [x[1]]); if (String(o[k]) === x[0]) { op.selected = true; } return op; }));
		return row(label, s);
	}
	function fChk(o, k, label) { return h('label', { class: 'bnsw-chk' }, [h('input', { type: 'checkbox', checked: !!+o[k], onchange: function (e) { o[k] = e.target.checked ? 1 : 0; pv(); } }), ' ' + label]); }
	function fColor(o, k, label, fallback) {
		var code = h('code', {}, [o[k] || fallback]);
		var inp = h('input', { type: 'color', value: o[k] || fallback, oninput: function (e) { o[k] = e.target.value; code.textContent = e.target.value; pv(); } });
		return row(label, h('span', { class: 'bnsw-colorbox' }, [inp, code]));
	}
	function pickMedia(cb) {
		var f = wp.media({ title: 'انتخاب آیکون', button: { text: 'انتخاب' }, multiple: false, library: { type: 'image' } });
		f.on('select', function () { cb(f.state().get('selection').first().toJSON().url); });
		f.open();
	}
	function uid(t) { return t + '_' + Math.random().toString(36).slice(2, 7); }

	/* ---------- Step 1 ---------- */
	function toggle(type) {
		var i = -1; S.channels.forEach(function (c, n) { if (c.type === type) { i = n; } });
		if (type === 'link' || i < 0) { S.channels.push({ id: uid(type), type: type, enabled: 1, value: '', label: '', color: '', icon: '', msg: '' }); }
		else { S.channels.splice(i, 1); }
		render();
	}
	function move(i, dir) { var j = i + dir; if (j < 0 || j >= S.channels.length) { return; } var t = S.channels[i]; S.channels[i] = S.channels[j]; S.channels[j] = t; render(); }

	function step1() {
		var wrap = h('div');
		wrap.appendChild(h('h3', {}, ['کانال‌های ارتباطی را انتخاب کنید']));
		wrap.appendChild(h('p', { class: 'bnsw-desc' }, ['روی هر شبکه بزنید تا به لیست اضافه یا حذف شود. کانالی که مقدارش خالی باشد در سایت نمایش داده نمی‌شود.']));
		var grid = h('div', { class: 'bnsw-grid' });
		A.defs.forEach(function (d) {
			var on = S.channels.some(function (c) { return c.type === d.type; });
			grid.appendChild(h('button', { type: 'button', class: 'bnsw-pick' + (on && d.type !== 'link' ? ' on' : ''), onclick: function () { toggle(d.type); } }, [
				h('span', { class: 'bnsw-pico', style: 'background:' + d.color, html: BNSW.icon(d.type) }),
				h('span', {}, [d.label])
			]));
		});
		wrap.appendChild(grid);
		wrap.appendChild(h('h3', {}, ['اطلاعات هر کانال']));
		if (!S.channels.length) { wrap.appendChild(h('p', { class: 'bnsw-desc' }, ['هنوز کانالی انتخاب نشده.'])); }
		S.channels.forEach(function (c, i) {
			var d = D[c.type] || D.link;
			var head = h('div', { class: 'bnsw-ch-head' }, [
				h('span', { class: 'bnsw-pico sm', style: 'background:' + (c.color || d.color), html: BNSW.icon(c.type, c.icon) }),
				h('strong', {}, [d.label]),
				h('span', { class: 'bnsw-sp' }),
				h('label', { class: 'bnsw-chk' }, [h('input', { type: 'checkbox', checked: !!+c.enabled, onchange: function (e) { c.enabled = e.target.checked ? 1 : 0; pv(); } }), ' فعال']),
				h('button', { type: 'button', class: 'button', title: 'بالا', onclick: function () { move(i, -1); } }, ['↑']),
				h('button', { type: 'button', class: 'button', title: 'پایین', onclick: function () { move(i, 1); } }, ['↓']),
				h('button', { type: 'button', class: 'button bnsw-del', title: 'حذف', onclick: function () { S.channels.splice(i, 1); render(); } }, ['✕'])
			]);
			var body = h('div', { class: 'bnsw-ch-body' });
			body.appendChild(fText(c, 'value', 'مقدار', d.ph, d.hint));
			body.appendChild(fText(c, 'label', 'عنوان نمایشی', d.label));
			if (d.msg) { body.appendChild(fText(c, 'msg', 'متن پیش‌فرض پیام', 'سلام، می‌خواستم درباره سنگ مزار سوال بپرسم')); }
			var cc = h('input', { type: 'color', value: c.color || d.color, oninput: function (e) { c.color = e.target.value; head.firstChild.style.background = c.color; pv(); } });
			body.appendChild(row('رنگ', h('span', { class: 'bnsw-colorbox' }, [cc, h('button', { type: 'button', class: 'button', onclick: function () { c.color = ''; render(); } }, ['رنگ پیش‌فرض ' + d.label])])));
			var iu = h('input', { type: 'text', value: c.icon || '', placeholder: 'اختیاری — آدرس آیکون سفارشی', oninput: function (e) { c.icon = e.target.value; pv(); } });
			body.appendChild(row('آیکون سفارشی', h('span', { class: 'bnsw-colorbox' }, [iu, h('button', { type: 'button', class: 'button', onclick: function () { pickMedia(function (u) { c.icon = u; render(); }); } }, ['انتخاب از کتابخانه'])])));
			wrap.appendChild(h('div', { class: 'bnsw-ch' }, [head, body]));
		});
		return wrap;
	}

	/* ---------- Step 2 ---------- */
	function step2() {
		var s = S.style, wrap = h('div');
		wrap.appendChild(h('h3', {}, ['دکمه اصلی']));
		var g = h('div', { class: 'bnsw-fields' });
		g.appendChild(fSel(s, 'main_icon', 'نماد دکمه', [['chat', 'پیام'], ['dots', 'پیام با نقطه'], ['phone', 'تلفن'], ['headset', 'پشتیبانی'], ['plus', 'مثبت'], ['custom', 'آیکون سفارشی']], true));
		if (s.main_icon === 'custom') {
			g.appendChild(row('آدرس آیکون سفارشی', h('span', { class: 'bnsw-colorbox' }, [
				h('input', { type: 'text', value: s.main_icon_url || '', oninput: function (e) { s.main_icon_url = e.target.value; pv(); } }),
				h('button', { type: 'button', class: 'button', onclick: function () { pickMedia(function (u) { s.main_icon_url = u; render(); }); } }, ['انتخاب'])
			])));
		}
		g.appendChild(fColor(s, 'main_color', 'رنگ دکمه اصلی', '#C7090A'));
		g.appendChild(fSel(s, 'shape', 'شکل دکمه‌ها', [['circle', 'دایره'], ['rounded', 'گوشه گرد'], ['square', 'مربع']]));
		g.appendChild(fNum(s, 'size', 'اندازه دکمه اصلی (px)', 36, 100));
		g.appendChild(fNum(s, 'item_size', 'اندازه دکمه کانال‌ها (px)', 30, 90));
		g.appendChild(fNum(s, 'gap', 'فاصله بین دکمه‌ها (px)', 0, 40));
		g.appendChild(fText(s, 'aria', 'متن دسترس‌پذیری دکمه'));
		wrap.appendChild(g);
		wrap.appendChild(h('h3', {}, ['برچسب‌ها و رفتار']));
		var g2 = h('div', { class: 'bnsw-fields' });
		g2.appendChild(fSel(s, 'labels', 'نمایش نام کانال', [['hover', 'هنگام قرار گرفتن موس'], ['always', 'همیشه'], ['none', 'نمایش داده نشود']]));
		g2.appendChild(fColor(s, 'label_bg', 'رنگ پس‌زمینه برچسب', '#ffffff'));
		g2.appendChild(fColor(s, 'label_color', 'رنگ متن برچسب', '#222222'));
		g2.appendChild(fSel(s, 'open_on', 'باز شدن لیست با', [['click', 'کلیک'], ['hover', 'رفتن موس روی دکمه (کلیک در موبایل)']]));
		wrap.appendChild(g2);
		wrap.appendChild(fChk(s, 'start_open', 'لیست کانال‌ها در ابتدا باز باشد'));
		wrap.appendChild(fChk(s, 'pulse', 'انیمیشن ضربان روی دکمه اصلی'));
		return wrap;
	}

	/* ---------- Step 3 ---------- */
	function step3() {
		var p = S.position, v = S.display, wrap = h('div');
		wrap.appendChild(h('h3', {}, ['موقعیت شناور بودن']));
		var g = h('div', { class: 'bnsw-fields' });
		g.appendChild(fSel(p, 'side', 'سمت صفحه', [['right', 'راست'], ['left', 'چپ']]));
		g.appendChild(fSel(p, 'vertical', 'چسبیده به', [['bottom', 'پایین صفحه'], ['top', 'بالای صفحه']]));
		g.appendChild(fNum(p, 'x', 'فاصله از ' + (p.side === 'right' ? 'راست' : 'چپ') + ' — دسکتاپ (px)', 0, 2000));
		g.appendChild(fNum(p, 'y', 'فاصله از ' + (p.vertical === 'bottom' ? 'پایین' : 'بالا') + ' — دسکتاپ (px)', 0, 3000));
		g.appendChild(fNum(p, 'mx', 'فاصله از ' + (p.side === 'right' ? 'راست' : 'چپ') + ' — موبایل (px)', 0, 2000));
		g.appendChild(fNum(p, 'my', 'فاصله از ' + (p.vertical === 'bottom' ? 'پایین' : 'بالا') + ' — موبایل (px)', 0, 3000));
		wrap.appendChild(g);
		wrap.querySelectorAll('select').forEach(function (s) { s.addEventListener('change', render); });
		wrap.appendChild(h('h3', {}, ['نمایش در دستگاه‌ها']));
		var g2 = h('div', { class: 'bnsw-fields' });
		g2.appendChild(fSel(v, 'device', 'نمایش در', [['all', 'موبایل و دسکتاپ'], ['desktop', 'فقط دسکتاپ'], ['mobile', 'فقط موبایل']]));
		g2.appendChild(fNum(v, 'breakpoint', 'حداکثر عرض «موبایل» (px)', 320, 1600, 'عرض‌های کمتر یا مساوی این مقدار موبایل حساب می‌شوند.'));
		g2.appendChild(fNum(v, 'delay', 'تاخیر نمایش ابزارک (ثانیه)', 0, 120));
		g2.appendChild(fNum(v, 'z_index', 'z-index', 1, 2147483647));
		wrap.appendChild(g2);
		wrap.appendChild(fText(v, 'hide_pages', 'مخفی بودن در برگه/نوشته‌های خاص (شناسه‌ها با کاما)', '12,45,98', 'مثلاً صفحه پرداخت یا طراحی سنگ مزار.'));
		return wrap;
	}

	/* ---------- Step 4 ---------- */
	function step4() {
		var wrap = h('div');
		wrap.appendChild(h('h3', {}, ['حباب پیام تشویقی']));
		wrap.appendChild(h('p', { class: 'bnsw-desc' }, ['کنار دکمه اصلی نمایش داده می‌شود. برای خاموش کردن، متن را خالی بگذارید.']));
		var g = h('div', { class: 'bnsw-fields' });
		g.appendChild(fText(S.tip, 'text', 'متن حباب', 'سلام! برای ارتباط با ما کلیک کنید'));
		g.appendChild(fNum(S.tip, 'delay', 'نمایش بعد از (ثانیه)', 0, 120));
		wrap.appendChild(g);
		wrap.appendChild(h('h3', {}, ['CSS سفارشی']));
		wrap.appendChild(h('textarea', { class: 'bnsw-css', rows: 5, dir: 'ltr', placeholder: '.bnsw-main{box-shadow:none}', oninput: function (e) { S.custom_css = e.target.value; } }, [S.custom_css || '']));
		wrap.appendChild(h('div', { class: 'bnsw-save' }, [
			h('button', { type: 'submit', class: 'button button-primary button-hero' }, ['ذخیره تنظیمات']),
			h('button', { type: 'submit', name: 'bnsw_reset', value: '1', class: 'button', onclick: function (e) { if (!confirm('همه تنظیمات به حالت پیش‌فرض برگردد؟')) { e.preventDefault(); } } }, ['بازنشانی به پیش‌فرض'])
		]));
		return wrap;
	}

	/* ---------- Preview ---------- */
	var stage;
	function pcfg() {
		return {
			style: S.style, position: S.position, display: S.display, tip: S.tip,
			channels: S.channels.filter(function (c) { return +c.enabled; }).map(function (c) { var d = D[c.type] || D.link; return { type: c.type, href: '#', label: c.label || d.label, color: c.color || d.color, icon: c.icon }; })
		};
	}
	function pv() {
		if (!stage) { return; }
		stage.innerHTML = '';
		stage.className = 'bnsw-stage ' + pdev;
		var hidden = (S.display.device === 'desktop' && pdev === 'mobile') || (S.display.device === 'mobile' && pdev === 'desktop');
		if (hidden) { stage.appendChild(h('div', { class: 'bnsw-hidden' }, ['در این دستگاه نمایش داده نمی‌شود'])); return; }
		stage.appendChild(BNSW.build(pcfg(), { preview: true, device: pdev }));
	}

	/* ---------- Shell ---------- */
	var main = h('div', { class: 'bnsw-main-col' });
	function render() {
		main.innerHTML = '';
		var bar = h('div', { class: 'bnsw-steps' }, STEPS.map(function (t, i) {
			return h('button', { type: 'button', class: 'bnsw-stepbtn' + (i === step ? ' cur' : '') + (i < step ? ' done' : ''), onclick: function () { step = i; render(); } }, [t]);
		}));
		var enable = h('label', { class: 'bnsw-chk bnsw-enable' }, [h('input', { type: 'checkbox', checked: !!+S.enabled, onchange: function (e) { S.enabled = e.target.checked ? 1 : 0; } }), ' ابزارک در سایت فعال باشد']);
		var body = [step1, step2, step3, step4][step]();
		var nav = h('div', { class: 'bnsw-nav' }, [
			h('button', { type: 'button', class: 'button', disabled: step === 0, onclick: function () { step--; render(); } }, ['→ قبلی']),
			h('button', { type: 'button', class: 'button button-primary', disabled: step === 3, onclick: function () { step++; render(); } }, ['بعدی ←']),
			h('span', { class: 'bnsw-sp' }),
			step < 3 ? h('button', { type: 'submit', class: 'button' }, ['ذخیره']) : null
		]);
		main.appendChild(enable); main.appendChild(bar); main.appendChild(h('div', { class: 'bnsw-card' }, [body])); main.appendChild(nav);
		pv();
	}

	var side = h('div', { class: 'bnsw-side' });
	stage = h('div', { class: 'bnsw-stage desktop' });
	function devBtn(key, label) { return h('button', { type: 'button', class: 'button' + (pdev === key ? ' active' : ''), onclick: function () { pdev = key; Array.prototype.forEach.call(side.querySelectorAll('.bnsw-dev button'), function (b) { b.classList.remove('active'); }); this.classList.add('active'); pv(); } }, [label]); }
	side.appendChild(h('h3', {}, ['پیش‌نمایش زنده']));
	side.appendChild(h('div', { class: 'bnsw-dev' }, [devBtn('desktop', 'دسکتاپ'), devBtn('mobile', 'موبایل')]));
	side.appendChild(stage);
	side.appendChild(h('p', { class: 'bnsw-desc' }, ['پیش‌نمایش فقط شکل و جای دکمه‌ها را نشان می‌دهد؛ لینک‌ها در سایت واقعی فعال‌اند.']));

	app.appendChild(h('div', { class: 'bnsw-layout' }, [main, side]));
	form.addEventListener('submit', function () { json.value = JSON.stringify(S); });
	render();
})();
