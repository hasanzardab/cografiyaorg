/* Coğrafiya.org - Qış / Yeni il mövzusu.
   Bütün səhifələrdə: qar yağışı, düymələrin və bəzi başlıqların üstündə yavaş-yavaş yığılan qar,
   yanıb-sönən yeni il işıqları və kiçik təbrik. Heç bir asılılığı yoxdur.
   - Düymə/keçidə kliklədikdə üstündəki qar "silkələnir".
   - Sol-aşağıdakı ❄ düyməsi effektləri söndürür/yandırır (brauzerdə yadda qalır).
   - prefers-reduced-motion aktivdirsə, qar yağmır, işıqlar yanıb-sönmür.
   - Aşağıdakı WINDOW aralığından kənarda öz-özünə işləmir (?qar=1 ilə məcburi yandırmaq olar). */
(function () {
    'use strict';
    if (window.__winterTheme) return;
    window.__winterTheme = true;

    // ---- Ayarlar ---------------------------------------------------------
    var WINDOW = { fromMonth: 12, fromDay: 1, toMonth: 1, toDay: 20 }; // 1 dekabr - 20 yanvar
    var KEY = 'winter-fx';           // localStorage: 'off' | 'on'
    var GREET_KEY = 'winter-greeted';
    var SNOW_SELECTOR = [
        'button',
        '[role="button"]',
        'a.btn',
        '.auth-btn',
        'a[class*="bg-"][class*="rounded"][class*="px-"]'
    ].join(',');

    function inSeason() {
        var d = new Date(), m = d.getMonth() + 1, day = d.getDate();
        var w = WINDOW;
        if (w.fromMonth > w.toMonth) { // il keçidi: dekabr -> yanvar
            return (m > w.fromMonth || (m === w.fromMonth && day >= w.fromDay)) ||
                   (m < w.toMonth || (m === w.toMonth && day <= w.toDay));
        }
        return (m > w.fromMonth || (m === w.fromMonth && day >= w.fromDay)) &&
               (m < w.toMonth || (m === w.toMonth && day <= w.toDay));
    }
    function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

    var qs = location.search || '';
    var forced = /[?&]qar=1\b/.test(qs);
    if (/[?&]qar=0\b/.test(qs)) return;
    if (!forced && !inSeason()) return;

    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var root = document.documentElement;
    var enabled = store(KEY) !== 'off';

    // ---- CSS -------------------------------------------------------------
    var css = '' +
    '.wn-off #wn-canvas,.wn-off #wn-lights,.wn-off .wn::before{display:none!important}' +
    '#wn-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:55}' +

    /* düymə üstündə qar yığını (hər element üçün ayrıca, qeyri-bərabər forma; SVG --wi dəyişənindədir) */
    '.wn::before{content:"";position:absolute;left:var(--bl,-1px);right:var(--br,-1px);' +
        'top:calc(3px - (var(--wn,0) * 11px + 2px));height:calc(var(--wn,0) * 11px + 2px);' +
        'background-image:var(--wi);background-size:100% 100%;background-repeat:no-repeat;' +
        'filter:drop-shadow(0 1px 1px rgba(30,64,120,.4));' +
        'opacity:calc(var(--wn,0) * 6);' +
        'transition:height 1.4s ease,top 1.4s ease,opacity .8s ease;' +
        'pointer-events:none;z-index:2}' +
    /* overflow:hidden olan elementlərdə qar daxildən, üst kənarda yığılır */
    '.wn.wn-in::before{top:0;height:calc(var(--wn,0) * 8px + 2px)}' +
    /* yazıların (başlıq, loqo) üstündə qar topaları */
    '.wn.wn-t::before{left:var(--wl,0px);right:auto;width:var(--ww,0px);' +
        'top:calc(var(--wt,0px) - (var(--wn,0) * var(--wh,10px) + 1px));height:calc(var(--wn,0) * var(--wh,10px) + 1px);' +
        'filter:drop-shadow(0 1px .5px rgba(30,64,120,.35))}' +
    '.wn.wn-shake::before{transition:height .25s ease,top .25s ease,opacity .25s ease}' +

    /* işıqlar */
    '#wn-lights{position:fixed;left:0;top:0;width:100%;height:26px;pointer-events:none;z-index:56;overflow:hidden}' +
    '#wn-lights svg{display:block;width:100%;height:26px;overflow:visible}' +
    '#wn-lights .w{fill:none;stroke:#1f2937;stroke-width:1.4;opacity:.75}' +
    '#wn-lights .b{animation:wn-blink 2.4s ease-in-out infinite}' +
    '@keyframes wn-blink{0%,100%{opacity:1}50%{opacity:.35}}' +

    /* düymə və təbrik */
    '#wn-toggle{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:57;' +
        'width:40px;height:40px;border-radius:50%;border:1px solid rgba(148,163,184,.6);' +
        'background:rgba(255,255,255,.92);color:#0369a1;font-size:18px;line-height:1;cursor:pointer;' +
        'box-shadow:0 4px 14px rgba(15,23,42,.18);display:flex;align-items:center;justify-content:center;padding:0}' +
    '#wn-toggle[aria-pressed="false"]{opacity:.6;filter:grayscale(1)}' +
    '#wn-toast{position:fixed;left:12px;bottom:calc(62px + env(safe-area-inset-bottom,0px));z-index:57;' +
        'max-width:calc(100vw - 24px);padding:10px 14px;border-radius:14px;' +
        'background:linear-gradient(135deg,#0c4a6e,#075985);color:#fff;font:600 13px/1.35 system-ui,sans-serif;' +
        'box-shadow:0 10px 28px rgba(7,89,133,.35);opacity:0;transform:translateY(8px);' +
        'transition:opacity .5s,transform .5s;pointer-events:none}' +
    '#wn-toast.on{opacity:1;transform:none}' +
    'html.dark #wn-toggle{background:rgba(15,23,42,.92);color:#7dd3fc;border-color:rgba(100,116,139,.6)}' +
    '@media print{#wn-canvas,#wn-lights,#wn-toggle,#wn-toast,.wn::before{display:none!important}}' +
    '@media (prefers-reduced-motion:reduce){#wn-lights .b{animation:none}.wn::before{transition:none}}';

    var style = document.createElement('style');
    style.id = 'wn-style';
    style.textContent = css;
    (document.head || root).appendChild(style);

    function ready(fn) {
        if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn);
    }

    ready(function () {
        if (!enabled) root.classList.add('wn-off');

        // ---- Qar yağışı (canvas) ----------------------------------------
        var canvas = document.createElement('canvas');
        canvas.id = 'wn-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var W = 0, H = 0, DPR = 1, flakes = [], raf = 0, wind = 0, windT = 0, last = 0;

        var targets = [];            // qarın üstünə düşə biləcəyi səthlər (düymə və söz kənarları)
        function size() {
            DPR = Math.min(window.devicePixelRatio || 1, 2);
            W = window.innerWidth; H = window.innerHeight;
            canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
            ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
            var target = Math.max(30, Math.min(130, Math.round(W / 11)));
            while (flakes.length < target) flakes.push(make(true));
            if (flakes.length > target) flakes.length = target;
        }
        function make(anywhere) {
            var r = 0.8 + Math.random() * 3.2;
            return {
                x: Math.random() * W,
                y: anywhere ? Math.random() * H : -8 - Math.random() * 40,
                r: r,
                vy: 22 + r * 14 + Math.random() * 18,     // px / san
                ph: Math.random() * Math.PI * 2,
                sw: 8 + Math.random() * 22,               // yanlara yırğalanma
                sp: 0.5 + Math.random() * 1.2,
                a: 0.45 + Math.random() * 0.5
            };
        }
        // Yağan dənəcik düymənin / sözün üst kənarını keçərsə, orada qalır (yoxa çıxır) və qarı qalınlaşdırır
        function landed(f, py) {
            if (!targets.length) return false;
            var b0 = py + f.r * 0.5, b1 = f.y + f.r * 0.5;
            for (var k = 0; k < targets.length; k++) {
                var t = targets[k];
                if (b0 < t.y && b1 >= t.y && f.x >= t.x0 && f.x <= t.x1 && (levels.get(t.el) || 0) < 1) {
                    pend.set(t.el, (pend.get(t.el) || 0) + (0.010 + f.r * 0.0075) * t.k);
                    return true;
                }
            }
            return false;
        }
        function frame(t) {
            raf = requestAnimationFrame(frame);
            if (!last) last = t;
            var dt = Math.min(0.05, (t - last) / 1000); last = t;
            windT += dt * 0.25;
            wind = Math.sin(windT) * 18 + Math.sin(windT * 2.3) * 8;
            ctx.clearRect(0, 0, W, H);
            for (var i = 0; i < flakes.length; i++) {
                var f = flakes[i];
                f.ph += dt * f.sp;
                var py = f.y;
                f.y += f.vy * dt;
                f.x += (Math.sin(f.ph) * f.sw + wind * (f.r / 3)) * dt;
                if (landed(f, py)) { flakes[i] = make(false); continue; }
                if (f.y - f.r > H || f.x < -20 || f.x > W + 20) {
                    var n = make(false); n.x = Math.random() * W; flakes[i] = n; continue;
                }
                ctx.beginPath();
                ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')';
                ctx.shadowColor = 'rgba(120,160,210,.55)';
                ctx.shadowBlur = f.r > 2.4 ? 4 : 2;
                ctx.arc(f.x, f.y, f.r, 0, 6.2832);
                ctx.fill();
            }
        }
        function start() {
            if (reduce || raf || !enabled || document.hidden) return;
            last = 0; raf = requestAnimationFrame(frame);
        }
        function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); }

        size();
        if (reduce) {
            // hərəkətsiz yüngül qar nöqtələri
            ctx.fillStyle = 'rgba(255,255,255,.8)';
            flakes.forEach(function (f) { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill(); });
        }
        var rt;
        document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
        start();

        // ---- Yeni il işıqları -------------------------------------------
        var lights = document.createElement('div');
        lights.id = 'wn-lights';
        lights.setAttribute('aria-hidden', 'true');
        document.body.appendChild(lights);
        var COLORS = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#f472b6'];
        function buildLights() {
            var w = window.innerWidth, seg = w < 520 ? 38 : 56, n = Math.ceil(w / seg);
            var d = 'M0,2', bulbs = '';
            for (var i = 0; i < n; i++) {
                var x0 = i * seg, xm = x0 + seg / 2, x1 = x0 + seg;
                d += ' Q' + xm + ',14 ' + x1 + ',2';
                var c = COLORS[i % COLORS.length];
                bulbs += '<g class="b" style="animation-delay:' + ((i % 5) * 0.45).toFixed(2) + 's">' +
                    '<line x1="' + xm + '" y1="8" x2="' + xm + '" y2="11" stroke="#1f2937" stroke-width="1.4"/>' +
                    '<ellipse cx="' + xm + '" cy="14.5" rx="3" ry="4" fill="' + c + '" style="filter:drop-shadow(0 0 3px ' + c + ')"/>' +
                    '</g>';
            }
            lights.innerHTML = '<svg viewBox="0 0 ' + w + ' 26" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
                '<path class="w" d="' + d + '"/>' + bulbs + '</svg>';
        }
        buildLights();

        // ---- Qar yığını: düymələr və bəzi yazılar -----------------------
        var levels = new WeakMap();   // 0..1 qalınlıq
        var speeds = new WeakMap();   // yığılma sürəti əmsalı
        var seen = new WeakSet();     // yazı üçün qərar bir dəfə verilir
        var visible = new Set();
        var pend = new WeakMap();     // dənəciklərdən yığılan, hələ yazılmamış qalınlıq
        var insL = new WeakMap(), insR = new WeakMap();
        var settled = false;          // səhifə stilləri tam oturandan sonra true
        var TEXT_SELECTOR = 'h1:not(.sr-only), h2, h3, header a[href="index.html"] > div > span:first-child';
        var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); });
        }, { threshold: 0.1 }) : null;

        function R(a, b) { return a + Math.random() * (b - a); }
        function uri(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
        var DEFS = '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f4f9fe"/>' +
            '<stop offset="1" stop-color="#cfe1f3"/></linearGradient></defs>';

        // Hamar əyri (Catmull-Rom -> Bezier)
        function smooth(pts) {
            var d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
            for (var i = 0; i < pts.length - 1; i++) {
                var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
                d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ',' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) +
                     ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ',' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) +
                     ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
            }
            return d;
        }

        // Düymə üçün qeyri-bərabər qar yığını: kənarlarda yamacla enir, ortada təpələr, altda yumru sallanmalar
        function capSvg(w) {
            w = Math.max(40, Math.round(w));
            var pts = [[0, 21]], x = 0, n = 0;
            while (x < w - 10) {
                x += R(10, 24);
                if (x >= w - 6) break;
                var edge = Math.min(x, w - x);
                var lim = Math.min(1, edge / 18);                  // kənarda alçaq
                var y = 21 - lim * R(8, 19) - (n % 3 === 0 ? R(0, 2) : 0);
                pts.push([x, Math.max(2, y)]); n++;
            }
            pts.push([w, 21]);
            var d = smooth(pts);
            // alt kənar: yumru sallanmalar (düymənin kənarından aşağı sarqan qar)
            var bx = w;
            d += ' L' + w + ',21';
            while (bx > 0) {
                var step = R(7, 14), nx = Math.max(0, bx - step), dip = R(2.2, 4.2);
                d += ' Q' + ((bx + nx) / 2).toFixed(1) + ',' + (21 + dip * 2).toFixed(1) + ' ' + nx.toFixed(1) + ',21';
                bx = nx;
            }
            d += ' Z';
            // bir neçə parlaq nöqtə
            var sp = '';
            for (var i = 0; i < Math.round(w / 40); i++) sp += '<circle cx="' + R(8, w - 8).toFixed(1) + '" cy="' + R(8, 17).toFixed(1) + '" r=".7" fill="#fff"/>';
            return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' 27" preserveAspectRatio="none">' + DEFS +
                '<path d="' + d + '" fill="url(#g)" stroke="rgba(130,165,205,.55)" stroke-width=".7" vector-effect="non-scaling-stroke"/>' + sp + '</svg>';
        }

        // Yazı üçün: hərflərin üstündə ayrı-ayrı qar topaları
        function textSvg(w) {
            w = Math.max(40, Math.round(w));
            var cnt = Math.max(2, Math.round(w / R(42, 62))), slot = w / cnt, paths = '';
            for (var i = 0; i < cnt; i++) {
                if (Math.random() < 0.18) continue;                   // bəzi hərflərdə qar olmasın
                var mw = R(14, 36), cx = slot * i + slot * R(0.25, 0.75), a = Math.max(0, cx - mw / 2), b = Math.min(w, cx + mw / 2);
                var mh = R(8, 19), mx = (a + b) / 2;
                paths += '<path d="M' + a.toFixed(1) + ',20 C' + (a + (b - a) * .22).toFixed(1) + ',20 ' + (mx - (b - a) * .22).toFixed(1) + ',' + (20 - mh).toFixed(1) + ' ' + mx.toFixed(1) + ',' + (20 - mh).toFixed(1) +
                    ' C' + (mx + (b - a) * .22).toFixed(1) + ',' + (20 - mh).toFixed(1) + ' ' + (b - (b - a) * .22).toFixed(1) + ',20 ' + b.toFixed(1) + ',20 Z" fill="url(#g)" stroke="rgba(130,165,205,.5)" stroke-width=".6" vector-effect="non-scaling-stroke"/>';
            }
            return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' 20" preserveAspectRatio="none">' + DEFS + paths + '</svg>';
        }

        function textGeom(el) {   // mətnin birinci sətri: sol, en, hərflərin üst xətti
            var rg = document.createRange(); rg.selectNodeContents(el);
            var rs = Array.prototype.filter.call(rg.getClientRects(), function (r) { return r.width > 1 && r.height > 4; });
            if (!rs.length) return null;
            var t0 = rs[0].top, l = 1e9, r = -1e9;
            rs.forEach(function (q) { if (Math.abs(q.top - t0) < 4) { l = Math.min(l, q.left); r = Math.max(r, q.right); } });
            var host = el.getBoundingClientRect(), fs = parseFloat(getComputedStyle(el).fontSize) || 16;
            return { left: l - host.left, width: r - l, top: t0 - host.top + fs * 0.36, fs: fs };
        }
        function paintText(el) {
            var g = textGeom(el); if (!g || g.width < 28) return false;
            el.style.setProperty('--wl', g.left.toFixed(1) + 'px');
            el.style.setProperty('--ww', g.width.toFixed(1) + 'px');
            el.style.setProperty('--wt', g.top.toFixed(1) + 'px');
            el.style.setProperty('--wh', Math.max(8, Math.min(16, g.fs * 0.36)).toFixed(1) + 'px');
            if (!el.__wnW || Math.abs(el.__wnW - g.width) > 12) { el.__wnW = g.width; el.style.setProperty('--wi', uri(textSvg(g.width))); }
            return true;
        }

        function clipped(el) {
            var cs = getComputedStyle(el), o = cs.overflowY;
            return o === 'hidden' || o === 'clip' || o === 'auto' || o === 'scroll';
        }
        function eligibleBtn(el) {
            if (el.classList.contains('wn') || el.classList.contains('sr-only') || el.classList.contains('skip-link')) return false;
            if (el.id === 'wn-toggle' || el.closest('#wn-toast,#wn-lights')) return false;
            if (el.disabled) return false;
            var r = el.getBoundingClientRect();
            return r.width >= 36 && r.height >= 24 && hasSurface(el);
        }
        // Qar yalnız görünən "səthi" olan düymələrə düşür: fon, qradiyent və ya haşiyə.
        // Fonsuz mətn keçidlərində (nav menyusu, ikon düymələri) qar havada qalardı.
        function alpha(c) {
            if (!c || c === 'transparent') return 0;
            var m = c.match(/rgba?\(([^)]+)\)/); if (!m) return 1;
            var p = m[1].split(/[ ,\/]+/).filter(Boolean);
            return p.length > 3 ? parseFloat(p[3]) : 1;
        }
        function hasSurface(el) {
            var cs = getComputedStyle(el);
            if (alpha(cs.backgroundColor) > 0.12) return true;
            if (cs.backgroundImage && cs.backgroundImage !== 'none') return true;
            return parseFloat(cs.borderTopWidth) > 0 && alpha(cs.borderTopColor) > 0.12 && cs.borderTopStyle !== 'none';
        }
        function watch(el, speed) {
            if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
            el.classList.add('wn');
            levels.set(el, 0); speeds.set(el, speed);
            el.style.setProperty('--wn', '0');
            if (io) io.observe(el); else visible.add(el);
        }
        // Yumru bucaqlı düymələrdə qar əyri küncün kənarında havada qalmasın: ucları radiusa görə içəri çəkilir
        function cornerInset(raw, w, h) {
            var r = parseFloat(raw) || 0;
            if (/%/.test(raw)) r = r / 100 * Math.min(w, h);
            r = Math.min(r, h / 2, w / 2);
            if (r < 1.5) return 0;
            var d = 3;                                   // qarın alt kənarı düymənin üstündən təxminən 3px aşağıdadır
            return Math.max(0, r - Math.sqrt(Math.max(0, 2 * r * d - d * d))) + 1;
        }
        // Fonsuz nav keçidləri (söz kimi): qar sözün hərflərinin üstündə yığılır
        function maybeNavText(el) {
            if (!settled || el.tagName !== 'A' || el.classList.contains('wn') || !el.closest('header, nav')) return;
            if (el.classList.contains('sr-only') || el.classList.contains('skip-link') || hasSurface(el)) return;
            adoptText(el, true);
        }
        function adoptBtn(el) {
            if (!eligibleBtn(el)) { maybeNavText(el); return; }
            var rect = el.getBoundingClientRect(), cs = getComputedStyle(el);
            var il = cornerInset(cs.borderTopLeftRadius, rect.width, rect.height);
            var ir = cornerInset(cs.borderTopRightRadius, rect.width, rect.height);
            insL.set(el, il); insR.set(el, ir);
            el.style.setProperty('--bl', (il ? il.toFixed(1) : -1) + 'px');
            el.style.setProperty('--br', (ir ? ir.toFixed(1) : -1) + 'px');
            el.style.setProperty('--wi', uri(capSvg(rect.width - Math.max(il, 0) - Math.max(ir, 0) + 2)));
            if (clipped(el)) el.classList.add('wn-in');
            watch(el, 1);
        }
        function adoptText(el, force) {
            if (seen.has(el) || el.classList.contains('wn')) return;
            var r = el.getBoundingClientRect();
            if (r.width < 28 || r.height < 10) return;               // gizlidir, sonra yoxlanacaq
            seen.add(el);
            if (!force) {
                // kiçik yazılarda (kart başlıqları) topalar hərf üstü işarəyə oxşayır: yalnız iri başlıqlara qar düşsün
                if ((parseFloat(getComputedStyle(el).fontSize) || 16) < 22) return;
                var tag = el.tagName;
                var chance = tag === 'H1' ? 1 : (tag === 'H2' ? 0.7 : (tag === 'H3' ? 0.45 : 1));
                if (Math.random() > chance) return;
            }
            if (clipped(el)) return;
            if (!paintText(el)) { seen.delete(el); return; }
            el.classList.add('wn-t');
            watch(el, 0.9);
        }
        function scan() {
            var i, list = document.querySelectorAll(SNOW_SELECTOR);
            for (i = 0; i < list.length; i++) if (!levels.has(list[i])) adoptBtn(list[i]);
            list = document.querySelectorAll(TEXT_SELECTOR);
            for (i = 0; i < list.length; i++) adoptText(list[i]);
            refreshTargets();
        }
        function refreshTargets() {
            var out = [], list = document.querySelectorAll('.wn');
            for (var i = 0; i < list.length; i++) {
                var el = list[i], r = el.getBoundingClientRect();
                if (r.width < 1 || r.bottom < -20 || r.top > H) continue;
                var t = { el: el, k: 1 };
                if (el.classList.contains('wn-t')) {
                    var g = textGeom(el); if (!g) continue;
                    t.y = r.top + g.top; t.x0 = r.left + g.left; t.x1 = t.x0 + g.width; t.k = 0.9;
                } else {
                    t.y = r.top + 2; t.x0 = r.left + (insL.get(el) || 0); t.x1 = r.right - (insR.get(el) || 0);
                }
                // geniş səthə daha çox dənəcik düşür: yığılma sürətini eninə görə bərabərləşdiririk (~40 san)
                t.k *= Math.max(0.25, Math.min(1, 140 / Math.max(1, t.x1 - t.x0)));
                out.push(t);
            }
            targets = out;
        }
        var scrollTick = false;
        window.addEventListener('scroll', function () {
            if (scrollTick) return; scrollTick = true;
            requestAnimationFrame(function () { scrollTick = false; refreshTargets(); });
        }, { passive: true });
        function refreshText() { document.querySelectorAll('.wn-t').forEach(paintText); }
        scan();
        var scanT;
        new MutationObserver(function () { clearTimeout(scanT); scanT = setTimeout(scan, 250); })
            .observe(document.body, { childList: true, subtree: true });
        function settle() { settled = true; scan(); refreshText(); }
        if (document.readyState === 'complete') setTimeout(settle, 700);
        else window.addEventListener('load', function () { setTimeout(settle, 700); });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { refreshText(); });
        window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); buildLights(); refreshText(); }, 150); });

        function setLevel(el, v) { levels.set(el, v); el.style.setProperty('--wn', v.toFixed(3)); }

        if (reduce) {
            document.querySelectorAll('.wn').forEach(function (el) { setLevel(el, 0.7); });
            new MutationObserver(function () {
                document.querySelectorAll('.wn').forEach(function (el) { if (levels.get(el) === 0) setLevel(el, 0.7); });
            }).observe(document.body, { childList: true, subtree: true });
        } else {
            // Qar artıq zamana görə yox, düşən dənəciklərdən yığılır: gecikmiş artımı 300 ms-dən bir yazırıq
            setInterval(function () {
                if (document.hidden || !enabled) return;
                for (var k = 0; k < targets.length; k++) {
                    var el = targets[k].el, add = pend.get(el);
                    if (!add) continue;
                    pend.set(el, 0);
                    setLevel(el, Math.min(1, (levels.get(el) || 0) + add));
                }
            }, 300);
            setInterval(function () { if (!document.hidden) refreshTargets(); }, 700);
        }

        // Düyməyə kliklədikdə qar silkələnir, sonra yenidən yığılmağa başlayır (yazılarda yox)
        document.addEventListener('click', function (e) {
            var el = e.target && e.target.closest ? e.target.closest('.wn:not(.wn-t)') : null;
            if (!el || (levels.get(el) || 0) < 0.12) return;
            el.classList.add('wn-shake');
            setLevel(el, 0);
            setTimeout(function () { el.classList.remove('wn-shake'); }, 300);
        }, true);

        // ---- Aç/bağla düyməsi və təbrik ---------------------------------
        var tg = document.createElement('button');
        tg.id = 'wn-toggle';
        tg.type = 'button';
        tg.textContent = '\u2744';
        function paintToggle() {
            tg.setAttribute('aria-pressed', enabled ? 'true' : 'false');
            var t = enabled ? 'Qış effektlərini söndür' : 'Qış effektlərini yandır';
            tg.title = t; tg.setAttribute('aria-label', t);
        }
        paintToggle();
        tg.addEventListener('click', function () {
            enabled = !enabled;
            store(KEY, enabled ? 'on' : 'off');
            root.classList.toggle('wn-off', !enabled);
            paintToggle();
            enabled ? start() : stop();
        });
        document.body.appendChild(tg);

        var m = new Date().getMonth() + 1, dd = new Date().getDate();
        var msg = (m === 12 && dd >= 25) || m === 1 ? '\uD83C\uDF84 Yeni iliniz mübarək! Coğrafiya.org ailəsindən sevgilərlə.'
                                                    : '\u2744\uFE0F Qış gəldi! Coğrafiya.org-da qar yağır.';
        var greeted = false; try { greeted = !!sessionStorage.getItem(GREET_KEY); sessionStorage.setItem(GREET_KEY, '1'); } catch (e) {}
        if (enabled && !greeted) {
            var toast = document.createElement('div');
            toast.id = 'wn-toast';
            toast.setAttribute('role', 'status');
            toast.textContent = msg;
            document.body.appendChild(toast);
            setTimeout(function () { toast.classList.add('on'); }, 900);
            setTimeout(function () { toast.classList.remove('on'); }, 7000);
            setTimeout(function () { toast.remove(); }, 8000);
        }
    });
})();
