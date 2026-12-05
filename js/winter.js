/* Coğrafiya.org - Qış / Yeni il mövzusu.
   Bütün səhifələrdə: qar yağışı, düymələrin üstündə yavaş-yavaş yığılan qar,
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

    /* düymə üstündə qar papağı */
    '.wn::before{content:"";position:absolute;left:7%;right:7%;' +
        'top:calc(0px - var(--wn,0) * 6px);height:calc(1px + var(--wn,0) * 8px);' +
        'border-radius:999px 999px 45% 45% / 100% 100% 70% 70%;' +
        'background:' +
            'radial-gradient(circle at 18% 100%,#fff 0 38%,transparent 40%),' +
            'radial-gradient(circle at 52% 100%,#fff 0 46%,transparent 48%),' +
            'radial-gradient(circle at 84% 100%,#fff 0 36%,transparent 38%),' +
            'linear-gradient(#fff,#e6f0fb);' +
        'box-shadow:0 1px 2px rgba(30,64,120,.38),0 0 0 .5px rgba(148,180,220,.7);' +
        'opacity:calc(var(--wn,0) * 5);' +
        'transition:height 1.2s ease,top 1.2s ease,opacity .8s ease;' +
        'pointer-events:none;z-index:2}' +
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
                f.y += f.vy * dt;
                f.x += (Math.sin(f.ph) * f.sw + wind * (f.r / 3)) * dt;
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
        window.addEventListener('resize', function () {
            clearTimeout(rt); rt = setTimeout(function () { size(); buildLights(); }, 150);
        });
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

        // ---- Düymələrin üstündə yığılan qar -----------------------------
        var levels = new WeakMap();
        var visible = new Set();
        var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); });
        }, { threshold: 0.1 }) : null;

        function eligible(el) {
            if (el.classList.contains('wn') || el.classList.contains('sr-only') || el.classList.contains('skip-link')) return false;
            if (el.id === 'wn-toggle' || el.closest('#wn-toast,#wn-lights')) return false;
            if (el.disabled) return false;
            var r = el.getBoundingClientRect();
            return r.width >= 36 && r.height >= 24;
        }
        function adopt(el) {
            if (!eligible(el)) return;
            if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
            el.classList.add('wn');
            levels.set(el, 0);
            el.style.setProperty('--wn', '0');
            if (io) io.observe(el); else visible.add(el);
        }
        function scan() {
            var list = document.querySelectorAll(SNOW_SELECTOR);
            for (var i = 0; i < list.length; i++) {
                var el = list[i];
                if (!levels.has(el)) adopt(el);
            }
        }
        scan();
        var scanT;
        new MutationObserver(function () { clearTimeout(scanT); scanT = setTimeout(scan, 250); })
            .observe(document.body, { childList: true, subtree: true });
        window.addEventListener('load', function () { setTimeout(scan, 400); });

        function setLevel(el, v) { levels.set(el, v); el.style.setProperty('--wn', v.toFixed(3)); }

        if (reduce) {
            document.querySelectorAll('.wn').forEach(function (el) { setLevel(el, 0.7); });
            new MutationObserver(function () {
                document.querySelectorAll('.wn').forEach(function (el) { if (levels.get(el) === 0) setLevel(el, 0.7); });
            }).observe(document.body, { childList: true, subtree: true });
        } else {
            // Yavaş-yavaş yığılma: görünən düymələr hər saniyə bir az "qalınlaşır"
            setInterval(function () {
                if (document.hidden || !enabled) return;
                visible.forEach(function (el) {
                    if (!el.isConnected) { visible.delete(el); return; }
                    var v = levels.get(el) || 0;
                    if (v < 1) setLevel(el, Math.min(1, v + 0.01 + Math.random() * 0.025));
                });
            }, 1000);
        }

        // Klik edəndə qar silkələnir, sonra yenidən yığılmağa başlayır
        document.addEventListener('click', function (e) {
            var el = e.target && e.target.closest ? e.target.closest('.wn') : null;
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
