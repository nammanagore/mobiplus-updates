'use strict';
/* EzyLink Mobi+ owner live dashboard (view only). Opens with  live.html#k=<key>.  Powered by EzyLink +91-98402 77270 */
(function () {
    const API = window.EZY_API || 'https://cbhjblthgmszdwnewdfd.supabase.co/rest/v1/rpc/mobi_live_view', KEY = 'sb_publishable_y554YJE6-1CbhR_9z-vdUg_tCrYj-VX';
    const DAY = 86400000, LIVE_MS = 240000, $ = (i) => document.getElementById(i);
    const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const NF = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }), N0 = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
    const num = (n) => Number(n) || 0, r2 = (n) => Math.round(num(n) * 100) / 100, inr = (n) => (r2(n) < 0 ? '−₹' : '₹') + NF.format(Math.abs(r2(n))), big = (n) => (n < 0 ? '−₹' : '₹') + N0.format(Math.abs(Math.round(num(n))));
    const ls = { get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }, del(k) { try { localStorage.removeItem(k); } catch (_) {} } };
    const T = {
        ta: { live: 'Live · இப்போதைய கணக்கு', upd: 'கடைசி மாற்றம்', off: 'கடை device இப்போ online-ல இல்லை', last: 'கடைசியாக வந்த கணக்கு', noNet: 'உங்க phone-ல internet இல்லை', srvE: 'Online server இப்போ பதில் தரலை. தானா திரும்ப முயற்சி ஆகும்.', dev: 'கடைசியாக வந்தது', wait: 'கணக்கு வருது…', none: 'கடையிலிருந்து இன்னும் கணக்கு வரலை. கடை device-ல internet இருக்கான்னு பாருங்க.',
            today: 'இன்னைக்கு', yday: 'நேத்து', d7: '7 நாள்', month: 'இந்த மாதம்', lmonth: 'போன மாதம்', pick: '📅 தேதி', sales: 'மொத்த விற்பனை', bills: 'Bills', avg: 'சராசரி bill', buy: 'Purchase', exp: 'செலவு', bal: 'விற்பனை − purchase − செலவு',
            vsY: 'நேத்து முழு நாள்', vs7: 'முந்தின 7 நாள்', vsM: 'போன மாதம் இதே நாள் வரை', vsD: 'அதுக்கு முந்தின நாள்', run: 'இப்போ ஓடுறது', runE: 'ஓடுற table / order எதுவும் இல்லை', items: 'items', min: 'நிமிஷம்', hr: 'மணி', ready: 'ரெடி', cook: 'சமையல்ல',
            pay: 'பணம் வந்த வழி', cash: 'Cash', upi: 'UPI / Card', credit: 'கடன் (Credit)', online: 'Swiggy / Zomato', type: 'Order வகை', dine: 'Dine-in', parcel: 'Parcel', takeaway: 'Takeaway', delivery: 'Home delivery',
            hour: 'மணி வாரியா விற்பனை', day: 'நாள் வாரியா விற்பனை', tapBar: 'ஒரு bar-ஐ தொட்டு பாருங்க', top: 'அதிகம் வித்தது', cat: 'Category', qty: 'எண்ணிக்கை', amt: 'தொகை', sold: 'வித்தது', all: 'எல்லாம் காட்டு', less: 'குறைச்சு காட்டு', noS: 'விற்பனை இல்லை',
            lastB: 'கடைசி bills', lastN: 'கடைசி 60 bills', counter: 'Counter', cancel: 'ரத்து', pur: 'Purchase & செலவு', noP: 'Purchase / செலவு பதிவு இல்லை', other: 'மற்ற விவரம்', due: 'வர வேண்டிய கடன்', cust: 'பேர்', oldC: 'பழைய கடன் வசூல்', disc: 'Discount', gst: 'GST', canc: 'ரத்தான bills', low: 'Stock குறைவு', out: 'தீர்ந்தது', left: 'இருக்கு', closed: 'Day close ஆச்சு',
            pinT: 'PIN போடுங்க', pinP: 'கடையில் வச்ச PIN', open: 'திற', wrong: 'PIN தப்பு. திரும்ப போடுங்க.', locked: 'தப்பு PIN அதிகம். இத்தனை நிமிஷம் கழிச்சு போடுங்க:', badT: 'இந்த link வேலை செய்யலை', badP: 'Link மாறியிருக்கலாம், இல்லை நிறுத்தியிருக்கலாம். கடையிலிருந்து புது link வாங்குங்க.', noKey: 'Link முழுசா இல்லை', noKeyP: 'WhatsApp-ல வந்த முழு link-ஐ தொட்டு திறங்க.', retry: 'திரும்ப பார்',
            home: 'Home screen-ல வைக்க: iPhone-ல Safari → Share → "Add to Home Screen". Android-ல Chrome → ⋮ → "Add to Home screen".', view: 'பார்க்க மட்டும். இங்கிருந்து எதையும் மாத்த முடியாது.', demo: 'மாதிரி கணக்கு (உண்மை கடை இல்லை)', ref: 'புதுப்பி' },
        en: { live: 'Live · figures are current', upd: 'last change', off: 'Shop device is not online now', last: 'Last figures received', noNet: 'No internet on your phone', srvE: 'The online server is not answering. Trying again by itself.', dev: 'last contact', wait: 'Loading figures…', none: 'Nothing received from the shop yet. Check the internet on the shop device.',
            today: 'Today', yday: 'Yesterday', d7: '7 days', month: 'This month', lmonth: 'Last month', pick: '📅 Date', sales: 'Total sales', bills: 'Bills', avg: 'Average bill', buy: 'Purchase', exp: 'Expense', bal: 'Sales − purchase − expense',
            vsY: 'Yesterday, full day', vs7: 'Previous 7 days', vsM: 'Last month up to this date', vsD: 'Day before', run: 'Running now', runE: 'No running tables or orders', items: 'items', min: 'min', hr: 'h', ready: 'Ready', cook: 'Cooking',
            pay: 'How it was paid', cash: 'Cash', upi: 'UPI / Card', credit: 'Credit (not paid)', online: 'Swiggy / Zomato', type: 'Order type', dine: 'Dine-in', parcel: 'Parcel', takeaway: 'Takeaway', delivery: 'Home delivery',
            hour: 'Sales by hour', day: 'Sales by day', tapBar: 'Tap a bar to see its amount', top: 'Top sellers', cat: 'Category', qty: 'Quantity', amt: 'Amount', sold: 'sold', all: 'Show all', less: 'Show less', noS: 'No sales',
            lastB: 'Latest bills', lastN: 'latest 60 bills', counter: 'Counter', cancel: 'Cancelled', pur: 'Purchase & expense', noP: 'No purchase or expense entered', other: 'More details', due: 'Credit to collect', cust: 'customers', oldC: 'Old credit received', disc: 'Discount', gst: 'GST', canc: 'Cancelled bills', low: 'Low stock', out: 'Sold out', left: 'left', closed: 'Day closed at',
            pinT: 'Enter PIN', pinP: 'The PIN set in the shop', open: 'Open', wrong: 'Wrong PIN. Try again.', locked: 'Too many wrong PINs. Minutes to wait:', badT: 'This link does not work', badP: 'It was changed or turned off. Ask the shop for the new link.', noKey: 'The link is not complete', noKeyP: 'Open the full link from the WhatsApp message.', retry: 'Try again',
            home: 'Keep it on the home screen: iPhone: Safari → Share → "Add to Home Screen". Android: Chrome → ⋮ → "Add to Home screen".', view: 'View only. Nothing can be changed from here.', demo: 'Sample figures (not a real shop)', ref: 'Refresh' }
    };
    const V = { lang: ls.get('ml_lang') === 'en' ? 'en' : 'ta', range: 'today', pick: '', by: 'qty', open: {}, bar: -1, mode: 'load', err: '', net: true, busy: false, fails: 0 };
    const t = (k) => T[V.lang][k];
    let key = '', pin = '', D = null, tmr = null, sh = '';

    // ------------------------------------------------------------ data
    const blank = () => ({ ep: -1, seq: 0, name: '', days: {}, devs: {}, got: 0, skew: 0 });
    const keyOf = () => { const m = /[#&]k=([A-Za-z0-9]{24,80})/.exec(location.hash); return m ? m[1] : ''; };
    function load() {
        V.demo = location.hash === '#demo' || !!window.EZY_DEMO;
        key = V.demo ? 'demo' : keyOf() || ls.get('ml_last') || ''; pin = ls.get('ml_pin_' + key) || '';
        try { D = JSON.parse(ls.get('ml_d_' + key) || 'null'); } catch (_) { D = null; }
        if (!D || !D.days || !D.devs || typeof D.days !== 'object') D = blank();
        V.mode = V.demo ? 'ok' : !key ? 'nokey' : D.got ? 'ok' : 'load'; V.net = true; V.fails = 0; sh = '';
        if (V.demo) D = demo();
    }
    function keep() { if (!V.demo) { ls.set('ml_d_' + key, JSON.stringify(D)); ls.set('ml_last', key); } }
    async function pull() {
        if (V.demo) { draw(); return; }
        if (!key || V.busy || V.mode === 'bad') return;
        V.busy = true; clearTimeout(tmr);
        const k = key, ac = new AbortController(), to = setTimeout(() => ac.abort(), 15000);
        try {
            const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ p_r: key, p_pin: pin, p_since: D.seq, p_ep: D.ep }), signal: ac.signal, cache: 'no-store' });
            if (!r.ok) { const e = new Error('server'); e.srv = 1; throw e; }
            const j = await r.json();
            if (k === key) take(j);
        } catch (e) { V.net = false; V.srv = !!e.srv; V.fails++; }
        clearTimeout(to); V.busy = false; if (k === key) draw(); next();
    }
    function take(j) {
        V.net = true; V.fails = 0; V.err = '';
        if (!j || !j.ok) {
            const e = j && j.err;
            if (e === 'pin' || e === 'wrongpin' || e === 'locked') {
                if (e !== 'pin') V.err = e === 'locked' ? t('locked') + ' ' + Math.max(1, Math.ceil(num(j.wait) / 60)) : t('wrong');
                if (V.mode !== 'pin') sh = ''; V.mode = 'pin'; if (e !== 'locked') { pin = ''; ls.del('ml_pin_' + key); }
            } else { V.mode = 'bad'; ls.del('ml_d_' + key); ls.del('ml_pin_' + key); if (ls.get('ml_last') === key) ls.del('ml_last'); D = blank(); }      // link stopped: nothing stays on this phone
            return;
        }
        if (j.full) { D.days = {}; D.devs = {}; }
        (j.days || []).forEach(d => { (D.days[d.d] = D.days[d.d] || {})[d.dev] = d.x; });
        (j.devs || []).forEach(d => { const o = D.devs[d.dev] || {}; o.at = d.at; o.upd = d.upd; if (d.x) o.x = d.x; D.devs[d.dev] = o; });
        const cut = new Date(num(j.t) - 101 * DAY).toISOString().slice(0, 10); Object.keys(D.days).forEach(d => { if (d < cut) delete D.days[d]; });
        D.ep = j.ep; D.seq = j.seq; D.name = j.name; D.got = Date.now(); D.skew = num(j.t) - Date.now();
        V.mode = 'ok'; if (pin) ls.set('ml_pin_' + key, pin); keep();
    }
    function next() { clearTimeout(tmr); if (!document.hidden && V.mode !== 'bad' && V.mode !== 'pin' && !V.demo) tmr = setTimeout(pull, V.net ? 15000 : Math.min(60000, 5000 * V.fails)); }

    // ------------------------------------------------------------ figures
    const srv = () => Date.now() + num(D.skew);
    function main() { return Object.values(D.devs).filter(d => d.x).sort((a, b) => num(b.upd) - num(a.upd))[0] || null; }
    const seen = () => Math.max(0, ...Object.values(D.devs).map(d => num(d.at)));
    const tz = () => { const m = main(); return m && m.x.tz != null ? num(m.x.tz) : 330; };                 // the shop's clock, also when the owner is abroad
    const loc = (ms) => new Date(ms + tz() * 60000), iso = (ms) => loc(ms).toISOString().slice(0, 10);
    const add = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);
    const hm = (ms) => { const d = loc(ms), h = d.getUTCHours(); return (h % 12 || 12) + ':' + String(d.getUTCMinutes()).padStart(2, '0') + (h < 12 ? ' AM' : ' PM'); };
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], dm = (d) => Number(d.slice(8)) + ' ' + MON[Number(d.slice(5, 7)) - 1];
    const when = (ms) => (iso(ms) === iso(srv()) ? '' : dm(iso(ms)) + ', ') + hm(ms);
    function range() {
        const a = iso(srv()), m1 = a.slice(0, 8) + '01';
        if (V.range === 'yday') return { f: add(a, -1), to: add(a, -1), pf: add(a, -2), pt: add(a, -2), l: t('vsD') };
        if (V.range === 'd7') return { f: add(a, -6), to: a, pf: add(a, -13), pt: add(a, -7), l: t('vs7') };
        if (V.range === 'month') { const pe = add(m1, -1), p1 = pe.slice(0, 8) + '01', same = p1.slice(0, 8) + a.slice(8); return { f: m1, to: a, pf: p1, pt: same > pe ? pe : same, l: t('vsM') }; }
        if (V.range === 'lmonth') { const pe = add(m1, -1); return { f: pe.slice(0, 8) + '01', to: pe }; }
        if (V.range === 'pick') return { f: V.pick, to: V.pick, pf: add(V.pick, -1), pt: add(V.pick, -1), l: t('vsD') };
        return { f: a, to: a, pf: add(a, -1), pt: add(a, -1), l: t('vsY') };
    }
    function total(f, to) {
        const o = { t: 0, n: 0, dc: 0, g: 0, vn: 0, va: 0, rc: 0, ru: 0, m: { C: 0, U: 0, R: 0, O: 0 }, y: {}, h: {}, days: {}, items: new Map(), cats: new Map(), b: [], el: [], e: { b: 0, e: 0, c: 0 } };
        for (let d = f, i = 0; d <= to && i < 120; d = add(d, 1), i++) {
            o.days[d] = 0;
            Object.values(D.days[d] || {}).forEach(x => {
                ['t', 'n', 'dc', 'g', 'vn', 'va', 'rc', 'ru'].forEach(k => { o[k] += num(x[k]); }); o.days[d] += num(x.t);
                Object.keys(o.m).forEach(k => { o.m[k] += num((x.m || {})[k]); }); Object.keys(x.y || {}).forEach(k => { o.y[k] = num(o.y[k]) + num(x.y[k]); }); Object.keys(x.h || {}).forEach(k => { o.h[k] = num(o.h[k]) + num(x.h[k]); });
                (x.i || []).forEach(([n, c, q, a]) => { const e = o.items.get(n) || { n, c, q: 0, a: 0 }; e.q += num(q); e.a += num(a); o.items.set(n, e); const g = o.cats.get(c) || { n: c, q: 0, a: 0 }; g.q += num(q); g.a += num(a); o.cats.set(c, g); });
                if (x.b) o.b.push(...x.b); if (x.el) o.el.push(...x.el); if (x.e) ['b', 'e', 'c'].forEach(k => { o.e[k] += num(x.e[k]); });
            });
        }
        o.b.sort((a, b) => b[0] - a[0]); o.el.sort((a, b) => b[0] - a[0]); return o;
    }
    const has = (f, to) => Object.keys(D.days).some(d => d >= f && d <= to);

    // ------------------------------------------------------------ screen
    function head(name) { return `<div class="top"><div><h1>${esc(name || 'EzyLink Mobi+ Live')}</h1><button class="tb" data-a="lang">${V.lang === 'ta' ? 'English' : 'தமிழ்'}</button>${V.mode === 'ok' ? `<button class="tb" data-a="ref" aria-label="${t('ref')}">↻</button>` : ''}</div></div>`; }
    function box(h, p, x) { return head('') + `<div class="w"><div class="c box"><img src="icon.png" alt=""><h2>${h}</h2><p>${p}</p>${x || ''}</div></div>`; }
    function status() {
        if (V.demo) return `<div class="st old"><i></i><div>${t('demo')}</div></div>`;
        const at = seen(), m = main();
        if (!V.net) return `<div class="st no"><i></i><div>${V.srv ? t('srvE') : t('noNet')}<small>${t('last')}: ${at ? when(at) : '-'}</small></div></div>`;
        if (!at) return `<div class="st old"><i></i><div>${t('none')}</div></div>`;
        if (srv() - at < LIVE_MS) return `<div class="st live"><i></i><div>${t('live')}<small>${t('upd')}: ${when(num(m && m.upd) || at)}</small></div></div>`;
        return `<div class="st old"><i></i><div>${t('off')}<small>${t('last')}: ${when(at)}</small></div></div>`;
    }
    function rows(list, id, n, fn, empty) {
        if (!list.length) return `<div class="e">${empty}</div>`;
        const o = V.open[id]; return list.slice(0, o ? 500 : n).map(fn).join('') + (list.length > n ? `<button class="more" data-a="more" data-x="${id}">${o ? t('less') : t('all') + ' (' + list.length + ')'}</button>` : '');
    }
    function chart(o, R) {
        const one = R.f === R.to; let b;
        if (one) { const hs = Object.keys(o.h).map(Number), a = Math.min(9, ...hs), z = Math.max(22, ...hs); b = []; for (let h = a; h <= z; h++) b.push({ v: num(o.h[h]), l: (h % 12 || 12) + (h < 12 ? 'AM' : 'PM'), s: h % 12 || 12, k: (h - a) % 2 === 0 }); }
        else { const k = Object.keys(o.days); b = k.map((d, i) => ({ v: o.days[d], l: dm(d), s: Number(d.slice(8)), k: k.length < 10 || i % 5 === 0 })); }
        const mx = Math.max(...b.map(x => x.v)); if (!(mx > 0)) return '';
        const pk = b.findIndex(x => x.v === mx), on = V.bar >= 0 && V.bar < b.length ? V.bar : pk;
        return `<div class="c full"><h2>${one ? t('hour') : t('day')}<span>${t('tapBar')}</span></h2><div class="ch"><div class="tip"><b>${b[on].l}: ${inr(b[on].v)}</b></div><div class="pl">${b.map((x, i) => `<button class="${i === on ? 'on' : ''}${x.v > 0 ? '' : ' z'}" data-a="bar" data-x="${i}" aria-label="${b[i].l}: ${inr(x.v)}"><i style="height:${Math.max(x.v > 0 ? 2 : 0, x.v / mx * 100).toFixed(1)}%"></i></button>`).join('')}</div><div class="ax">${b.map(x => `<span>${x.k ? x.s : ''}</span>`).join('')}</div></div></div>`;
    }
    function view() {
        if (V.mode === 'nokey') return box(t('noKey'), t('noKeyP'));
        if (V.mode === 'bad') return box(t('badT'), t('badP'), `<button class="go" data-a="retry">${t('retry')}</button>`);
        if (V.mode === 'pin') return box(t('pinT'), t('pinP'), `<input class="in" id="pin" type="tel" inputmode="numeric" maxlength="8" autocomplete="off" aria-label="PIN"><button class="go" data-a="pin">${t('open')}</button><div class="err" role="alert">${esc(V.err)}</div>`);
        if (V.mode === 'load') return box(V.net ? t('wait') : V.srv ? t('srvE') : t('noNet'), '', V.net ? '' : `<button class="go" data-a="ref">${t('retry')}</button>`);
        const R = range(), o = total(R.f, R.to), m = main(), x = (m && m.x) || {}, p = R.pf && has(R.pf, R.pt) ? total(R.pf, R.pt) : null, today = iso(srv());
        const df = p && p.t > 0 && V.range !== 'today' ? Math.round((o.t - p.t) / p.t * 100) : null, out = o.e.b + o.e.e;
        let h = head(D.name) + `<div class="w">${status()}<div class="seg" role="group">${['today', 'yday', 'd7', 'month', 'lmonth'].map(k => `<button class="${V.range === k ? 'on' : ''}" aria-pressed="${V.range === k}" data-a="range" data-x="${k}">${t(k)}</button>`).join('')}<label class="${V.range === 'pick' ? 'on' : ''}">${V.range === 'pick' ? '📅 ' + dm(V.pick) : t('pick')}<input type="date" id="pick" aria-label="${t('pick')}" value="${V.pick || today}" min="${add(today, -62)}" max="${today}"></label></div><div class="g">`;
        h += `<section class="c full hero"><div class="lb">${t('sales')} · ${R.f === R.to ? dm(R.f) : dm(R.f) + ' – ' + dm(R.to)}</div><div class="v">${big(o.t)}</div><div class="d">${p ? `${df == null ? '' : `<b>${df >= 0 ? '▲' : '▼'} ${Math.abs(df)}%</b> · `}${R.l}: ${big(p.t)}` : '&nbsp;'}</div>
          <div class="k"><div><small>${t('bills')}</small><b>${o.n}</b></div><div><small>${t('avg')}</small><b>${big(o.n ? o.t / o.n : 0)}</b></div><div><small>${t('buy')} + ${t('exp')}</small><b>${big(out)}</b></div><div><small>${t('bal')}</small><b>${big(o.t - out)}</b></div></div></section>`;
        if (V.range === 'today') {
            const run = x.run || [];
            h += `<section class="c"><h2>${t('run')}<span>${run.length ? big(run.reduce((a, r) => a + num(r.a), 0)) : ''}</span></h2>${rows(run, 'run', 6, r => { const mi = Math.max(0, Math.round((srv() - num(r.t)) / 60000)); return `<div class="r"><div class="n">${esc(r.n)}<small>${num(r.c)} ${t('items')} · ${mi < 90 ? mi + ' ' + t('min') : Math.floor(mi / 60) + ' ' + t('hr')} · ${r.s === 'cooking' ? t('cook') : t('ready')}</small></div><b>${inr(r.a)}</b></div>`; }, t('runE'))}</section>`;
        }
        const pm = [['C', 'cash', 1], ['U', 'upi', 2], ['R', 'credit', 3], ['O', 'online', 4]], ps = pm.reduce((a, [k]) => a + Math.max(0, o.m[k]), 0);
        h += `<section class="c"><h2>${t('pay')}</h2>${ps > 0 ? `<div class="sb" aria-hidden="true">${pm.filter(([k]) => o.m[k] > 0).map(([k, , s]) => `<i style="flex:${o.m[k]};background:var(--s${s})"></i>`).join('')}</div>` : ''}${pm.filter(([k]) => k !== 'O' || o.m.O).map(([k, l, s]) => `<div class="r"><span class="sw" style="background:var(--s${s})"></span><div class="n">${t(l)}</div><b>${inr(o.m[k])}</b></div>`).join('')}</section>`;
        h += chart(o, R);
        const q = V.by === 'qty', sort = (a, b) => q ? b.q - a.q || b.a - a.a : b.a - a.a, its = [...o.items.values()].sort(sort), cts = [...o.cats.values()].sort(sort);
        const bars = (l) => { const mx = Math.max(1, ...l.map(i => q ? i.q : i.a)); return (i) => `<div class="r"><div class="n">${esc(i.n)}<small>${q ? inr(i.a) : NF.format(r2(i.q)) + ' ' + t('sold')}</small><div class="mb" style="width:${Math.max(1, (q ? i.q : i.a) / mx * 100).toFixed(1)}%"></div></div><b>${q ? NF.format(r2(i.q)) : inr(i.a)}</b></div>`; };
        const tg = `<div class="tg" role="group"><button class="${q ? 'on' : ''}" aria-pressed="${q}" data-a="by" data-x="qty">${t('qty')}</button><button class="${q ? '' : 'on'}" aria-pressed="${!q}" data-a="by" data-x="amt">${t('amt')}</button></div>`;
        h += `<section class="c"><h2>${t('top')}</h2>${its.length ? tg : ''}${rows(its, 'items', 8, bars(its), t('noS'))}</section>`;
        h += `<section class="c"><h2>${t('cat')}</h2>${rows(cts, 'cats', 8, bars(cts), t('noS'))}</section>`;
        if (o.b.length || V.range === 'today') h += `<section class="c"><h2>${t('lastB')}<span>${o.b.length >= 60 ? t('lastN') : ''}</span></h2>${rows(o.b, 'bills', 8, b => `<div class="r${b[6] ? ' x' : ''}"><div class="n">#${esc(b[1])} · ${esc(b[5] || t('counter'))}${b[6] ? ` <em>${t('cancel')}</em>` : ''}<small>${when(b[0])} · ${esc({ CASH: 'Cash', UPI: 'UPI / Card', CREDIT: 'Credit', ONLINE: 'Online', SPLIT: 'Split' }[b[3]] || b[3])} · ${num(b[7])} ${t('items')}</small></div><b>${inr(b[2])}</b></div>`, t('noS'))}</section>`;
        h += `<section class="c"><h2>${t('pur')}<span>${out ? big(out) : ''}</span></h2>${out ? `<div class="r"><div class="n">${t('buy')}</div><b>${inr(o.e.b)}</b></div><div class="r"><div class="n">${t('exp')}</div><b>${inr(o.e.e)}</b></div>` : ''}${rows(o.el, 'exps', 6, e => `<div class="r"><div class="n">${esc(e[2])}<small>${when(e[0])} · ${e[1] === 'e' ? t('exp') : t('buy')} · ${esc({ CASH: 'Cash', UPI: 'UPI / Bank', CREDIT: 'Credit' }[e[4]] || '')}</small></div><b>${inr(e[3])}</b></div>`, t('noP'))}</section>`;
        const ty = ['dine', 'parcel', 'takeaway', 'delivery', 'online'].filter(k => num(o.y[k]) > 0);
        if (ty.length) h += `<section class="c"><h2>${t('type')}</h2>${ty.map(k => `<div class="r"><div class="n">${t(k)}</div><b>${inr(o.y[k])}</b></div>`).join('')}</section>`;
        const cl = V.range === 'today' && x.cl && x.cl[0] === today ? hm(x.cl[1]) : '';
        const mo = [[t('due'), num(x.due) ? inr(x.due) + ' · ' + num(x.dueN) + ' ' + t('cust') : inr(0)], [t('oldC'), inr(o.rc + o.ru)], [t('disc'), inr(o.dc)], o.g ? [t('gst'), inr(o.g)] : 0, [t('canc'), o.vn + (o.vn ? ' · ' + inr(o.va) : '')], cl ? [t('closed'), cl] : 0].filter(Boolean);
        const dv = Object.entries(D.devs); if (dv.length > 1) dv.forEach(([k, d]) => mo.push([esc((d.x && d.x.dn) || k) + ' (' + esc(k) + ') · ' + t('dev'), when(d.at)]));
        h += `<section class="c"><h2>${t('other')}</h2>${mo.map(([a, b]) => `<div class="r"><div class="n">${a}</div><b>${b}</b></div>`).join('')}</section>`;
        if ((x.low || []).length) h += `<section class="c"><h2>${t('low')}</h2>${rows(x.low, 'low', 8, l => `<div class="r"><div class="n">${esc(l[0])}</div><b>${num(l[1]) <= 0 ? t('out') : NF.format(num(l[1])) + ' ' + t('left')}</b></div>`, '')}</section>`;
        return h + `</div><div class="ft"><p>${t('view')}</p><p>${t('home')}</p><p>Powered by EzyLink +91-98402 77270</p></div></div>`;
    }
    function draw() {
        const a = document.activeElement; if (a && a.id === 'pick' && V.mode === 'ok') return;             // the date picker is open
        const h = view(); if (h === sh) return; sh = h;
        const pv = $('pin') ? $('pin').value : '', s = document.querySelector('.seg'), sx = s ? s.scrollLeft : 0, y = window.scrollY;
        document.documentElement.lang = V.lang; document.title = (D.name ? D.name + ' · ' : '') + 'Mobi+ Live';
        $('app').innerHTML = h;
        const s2 = document.querySelector('.seg'); if (s2) s2.scrollLeft = sx; window.scrollTo(0, y);
        const p = $('pin'); if (p) { if (!V.err) p.value = pv; p.onkeydown = (e) => { if (e.key === 'Enter') pinGo(); }; p.focus(); }
        const pk = $('pick'); if (pk) { pk.onclick = () => { try { pk.showPicker && pk.showPicker(); } catch (_) {} }; pk.onchange = () => { const v = pk.value; pk.blur(); if (v && v <= iso(srv())) { V.pick = v; V.range = 'pick'; V.bar = -1; } draw(); }; pk.onblur = () => setTimeout(draw, 50); }
    }
    function pinGo() { const v = ($('pin').value || '').trim(); if (!/^\d{4,8}$/.test(v)) { V.err = t('wrong'); draw(); return; } pin = v; V.err = ''; pull(); }
    document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-a]'); if (!el) return; const a = el.dataset.a, x = el.dataset.x;
        if (a === 'lang') { V.lang = V.lang === 'ta' ? 'en' : 'ta'; V.err = ''; ls.set('ml_lang', V.lang); }
        else if (a === 'range') { V.range = x; V.bar = -1; V.open = {}; } else if (a === 'by') V.by = x; else if (a === 'bar') V.bar = Number(x);
        else if (a === 'more') V.open[x] = !V.open[x]; else if (a === 'pin') return pinGo();
        else if (a === 'retry') { load(); V.mode = key ? 'load' : 'nokey'; pull(); } else if (a === 'ref') pull();
        draw();
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { draw(); pull(); } else clearTimeout(tmr); });
    window.addEventListener('pageshow', (e) => { if (e.persisted) pull(); });
    window.addEventListener('online', pull); window.addEventListener('offline', () => { V.net = false; V.srv = false; V.fails = 1; draw(); next(); });
    window.addEventListener('hashchange', () => { load(); draw(); pull(); });
    setInterval(() => { if (!document.hidden && V.mode === 'ok') draw(); }, 20000);

    // ------------------------------------------------------------ sample shop (#demo)
    function demo() {
        const d = blank(), now = Date.now(), M = [['Chicken Biriyani', 'Biriyani', 180], ['Mutton Biriyani', 'Biriyani', 260], ['Veg Meals', 'Meals', 110], ['Parotta', 'Tiffin', 20], ['Chicken 65', 'Starters', 150], ['Fish Fry', 'Starters', 140], ['Ghee Rice', 'Rice', 120], ['Lime Juice', 'Drinks', 40], ['Tea', 'Drinks', 15], ['Chicken Gravy', 'Gravy', 130]], W = [34, 14, 22, 60, 16, 9, 8, 24, 48, 12];
        d.name = 'Sample Restaurant'; d.devs = { P: { at: now, upd: now - 40000, x: { tz: 330, run: [{ n: 'Table 4', a: 860, c: 6, t: now - 32 * 60000, s: 'ready' }, { n: 'Table 7', a: 1240, c: 8, t: now - 14 * 60000, s: 'cooking' }, { n: 'Parcel 2', a: 360, c: 2, t: now - 6 * 60000, s: 'cooking' }], low: [['Fish Fry', 2], ['Mutton Biriyani', 0]], due: 4350, dueN: 3, cl: null } } };
        D = d; const td = iso(now), nh = loc(now).getUTCHours();
        for (let i = 0; i < 62; i++) {
            const day = add(td, -i), f = (0.8 + ((i * 37) % 11) / 22) * (new Date(day).getUTCDay() % 6 ? 1 : 1.3), part = i ? 1 : 0.62, x = { t: 0, n: 0, dc: 120, g: 0, vn: i % 4 ? 0 : 1, va: i % 4 ? 0 : 220, rc: 0, ru: 0, m: {}, y: {}, h: {}, i: [] };
            x.i = M.map((m, k) => { const q = Math.round(W[k] * f * part); x.t += q * m[2]; return [m[0], m[1], q, q * m[2]]; }); x.n = Math.round(x.t / 310);
            x.m = { C: Math.round(x.t * .41), U: Math.round(x.t * .44), R: Math.round(x.t * .05), O: 0 }; x.m.O = x.t - x.m.C - x.m.U - x.m.R; x.y = { dine: Math.round(x.t * .6), parcel: Math.round(x.t * .22), delivery: Math.round(x.t * .08), online: x.m.O }; x.y.dine += x.t - x.y.dine - x.y.parcel - x.y.delivery - x.y.online;
            const P = { 8: 4, 9: 5, 10: 3, 11: 5, 12: 13, 13: 18, 14: 9, 15: 3, 16: 4, 17: 5, 18: 6, 19: 12, 20: 15, 21: 10, 22: 4 }, hs = Object.keys(P).filter(h => i || +h <= Math.max(8, nh)), s = hs.reduce((a, h) => a + P[h], 0); hs.forEach(h => { x.h[h] = Math.round(x.t * P[h] / s); });
            const b0 = i ? Date.parse(day + 'T12:00:00Z') : now, e1 = Math.round(x.t * .36); x.e = { b: e1, e: 650, c: e1 }; x.el = [[b0 - 3 * 3600000, 'b', 'Chicken, mutton', Math.round(e1 * .7), 'CASH'], [b0 - 4 * 3600000, 'b', 'Vegetables', e1 - Math.round(e1 * .7), 'CASH'], [b0 - 5 * 3600000, 'e', 'Gas', 650, 'UPI']];
            if (i < 2) x.b = Array.from({ length: 24 }, (_, k) => [b0 - (k * 7 + 2) * 60000, 'P-' + (512 - i * 90 - k), [310, 180, 560, 95, 720, 240][k % 6], ['CASH', 'UPI', 'UPI', 'CASH', 'SPLIT', 'CREDIT'][k % 6], 'dine', k % 3 ? 'Table ' + (k % 9 + 1) : '', k === 5 ? 1 : 0, k % 4 + 1]);
            d.days[day] = { P: x };
        }
        d.got = now; return d;
    }
    load(); draw(); pull();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('live-sw.js').catch(() => {});
})();
