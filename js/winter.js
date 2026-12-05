/* Coğrafiya.org - Qış / Yeni il mövzusu.
   Bütün səhifələrdə: qar yağışı, yanıb-sönən yeni il işıqları və kiçik təbrik.
   Yağan qar dənəcikləri düymələrin, nav sözlərinin və iri başlıqların üst kənarına düşəndə
   orada qalır və üst-üstə yığılır: yığın elə həmin dənəciklərdən ibarətdir.
   - Düyməyə kliklədikdə üstündəki qar silkələnir (dənəciklər yenidən tökülür).
   - Sol-aşağıdakı ❄ düyməsi effektləri söndürür/yandırır (brauzerdə yadda qalır).
   - prefers-reduced-motion aktivdirsə, qar yağmır, işıqlar yanıb-sönmür, yığınlar hazır dayanır.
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
    var TEXT_SELECTOR = 'h1:not(.sr-only), h2, h3, header a[href="index.html"] > div > span:first-child';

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
    '.wn-off #wn-canvas,.wn-off #wn-lights{display:none!important}' +
    '#wn-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:55}' +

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
    '@media print{#wn-canvas,#wn-lights,#wn-toggle,#wn-toast{display:none!important}}' +
    '@media (prefers-reduced-motion:reduce){#wn-lights .b{animation:none}}';

    var style = document.createElement('style');
    style.id = 'wn-style';
    style.textContent = css;
    (document.head || root).appendChild(style);

    function ready(fn) {
        if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn);
    }
    function R(a, b) { return a + Math.random() * (b - a); }

    ready(function () {
        if (!enabled) root.classList.add('wn-off');

        // ---- Qar yağışı (canvas) ----------------------------------------
        var canvas = document.createElement('canvas');
        canvas.id = 'wn-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
        var ctx = canvas.getContext('2d');
        var W = 0, H = 0, DPR = 1, flakes = [], raf = 0, wind = 0, windT = 0, last = 0;
        var targets = [];                 // qarın düşə biləcəyi səthlər: düymə, nav sözü, başlıq
        var piles = new WeakMap();        // element -> qar yığını (dənəciklərdən)
        var info = new WeakMap();         // element -> { text, il, ir, H }
        var seen = new WeakSet();
        var settled = false;              // səhifə stilləri tam oturandan sonra true
        var rt;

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

        // ---- Qar yığını: dənəciklərdən ibarət ---------------------------
        // hm[i]  - i-ci piksel sütununda yığının hündürlüyü, lim[i] - icazə verilən maksimum
        function buildPile(tg, old) {
            var w = Math.max(14, Math.round(tg.x1 - tg.x0)), Hh = tg.H, i;
            var p = { w: w, H: Hh, hm: new Float32Array(w + 1), lim: new Float32Array(w + 1),
                      circles: [], area: 0, cap: 0, dirty: true, cv: null, cx: null, filled: false };
            if (tg.text) {
                // sözün üstündə: bəzi hərflərin üstündə qalın, bəzilərində az qar
                for (i = 0; i <= w; i++) p.lim[i] = Hh * 0.22;
                var nb = Math.max(2, Math.round(w / R(22, 34)));
                for (var b = 0; b < nb; b++) {
                    if (Math.random() < 0.15) continue;
                    var cxb = R(0, w), bw = R(9, 24), bh = R(0.55, 1) * Hh;
                    for (i = 0; i <= w; i++) {
                        var q = (i - cxb) / bw;
                        if (Math.abs(q) < 1) p.lim[i] = Math.max(p.lim[i], bh * Math.sqrt(1 - q * q));
                    }
                }
                p.cap = w * Hh * 0.28;
            } else {
                // düymənin üstündə: kənarlara doğru alçalır, azca qeyri-bərabər
                var ph = Math.random() * 6;
                for (i = 0; i <= w; i++) {
                    var d = Math.min(i, w - i);
                    p.lim[i] = Hh * (0.3 + 0.7 * Math.min(1, d / 10)) * (0.9 + 0.1 * Math.sin(i * 0.23 + ph));
                }
                p.cap = w * Hh * 0.5;
            }
            var cv = document.createElement('canvas'), CH = Hh + 8;
            cv.width = Math.ceil((w + 4) * DPR); cv.height = Math.ceil(CH * DPR);
            p.cv = cv; p.cx = cv.getContext('2d'); p.cx.scale(DPR, DPR);
            piles.set(tg.el, p);
            if (old) {                                   // ölçü dəyişəndə eyni dənəcikləri yenidən düzürük
                var k = w / old.w;
                for (i = 0; i < old.circles.length; i++) place(p, old.circles[i][0] * k, old.circles[i][2]);
                p.area = old.area * k;
            }
            return p;
        }
        function place(p, x, r) {
            var w = p.w, hm = p.hm, lim = p.lim, i;
            for (var tries = 0; tries < 3; tries++) {
                var a = Math.max(0, Math.floor(x - r * 0.8)), b = Math.min(w, Math.ceil(x + r * 0.8)), s = 0;
                for (i = a; i <= b; i++) if (hm[i] > s) s = hm[i];
                var c = s + r * 0.7, top = c + r, xi = Math.max(0, Math.min(w, Math.round(x)));
                if (top <= lim[xi] + 1.5) {              // yer var: dənəcik burada qalır
                    var a2 = Math.max(0, Math.floor(x - r)), b2 = Math.min(w, Math.ceil(x + r));
                    for (i = a2; i <= b2; i++) {
                        var dx = (i - x) / r; if (Math.abs(dx) > 1) continue;
                        var hh = Math.min(c + Math.sqrt(1 - dx * dx) * r, lim[i] + 1.5);
                        if (hh > hm[i]) hm[i] = hh;
                    }
                    p.circles.push([x, c, r]);
                    p.dirty = true;
                    return true;
                }
                // yer yoxdur: dənəcik ən alçaq yaxın sütuna diyirlənir
                var best = xi, bh = 1e9;
                for (var j = Math.max(0, xi - 18); j <= Math.min(w, xi + 18); j++) if (hm[j] < bh) { bh = hm[j]; best = j; }
                if (Math.abs(best - x) < 1) break;
                x = best;
            }
            return false;
        }
        function renderPile(p) {
            var c = p.cx, CH = p.H + 8, yb = CH - 4, i;
            c.clearRect(0, 0, p.w + 4, CH);
            var g = c.createLinearGradient(0, yb - p.H, 0, yb + 3);
            g.addColorStop(0, '#ffffff'); g.addColorStop(0.6, '#f1f7fd'); g.addColorStop(1, '#cfe0f2');
            c.beginPath();
            c.moveTo(2, yb);
            for (i = 0; i <= p.w; i++) c.lineTo(2 + i, yb - p.hm[i]);
            for (i = p.w; i >= 0; i--) c.lineTo(2 + i, yb + Math.min(2, p.hm[i] * 1.2));
            c.closePath(); c.fillStyle = g; c.fill();
            c.beginPath();
            var pen = false;
            for (i = 0; i <= p.w; i++) {
                if (p.hm[i] < 0.6) { pen = false; continue; }
                var yy = yb - p.hm[i] - 0.2;
                pen ? c.lineTo(2 + i, yy) : c.moveTo(2 + i, yy); pen = true;
            }
            c.strokeStyle = 'rgba(125,160,205,.5)'; c.lineWidth = 0.8; c.stroke();
            for (i = 0; i < p.circles.length; i++) {      // dənəciklərin özü: üstdə qalanlar yumru görünür
                var ci = p.circles[i], cx = 2 + ci[0], cy = yb - ci[1], xi = Math.max(0, Math.min(p.w, Math.round(ci[0])));
                c.beginPath(); c.arc(cx, cy, ci[2], 0, 6.2832); c.fillStyle = '#fff'; c.fill();
                if (ci[1] + ci[2] >= p.hm[xi] - 1.2) { c.strokeStyle = 'rgba(140,170,210,.45)'; c.lineWidth = 0.6; c.stroke(); }
            }
        }
        function drawPiles() {
            ctx.shadowBlur = 0;
            for (var k = 0; k < targets.length; k++) {
                var tg = targets[k], p = piles.get(tg.el);
                if (!p || !p.circles.length) continue;
                if (p.dirty) { renderPile(p); p.dirty = false; }
                ctx.drawImage(p.cv, tg.x0 - 2, tg.y - (p.H + 4), p.w + 4, p.H + 8);
            }
        }

        // Yağan dənəcik səthin üst kənarını keçərsə orada qalır
        function landed(f, py, now) {
            if (f.skip && now < f.skip) return false;
            var b0 = py + f.r * 0.5, b1 = f.y + f.r * 0.5;
            for (var k = 0; k < targets.length; k++) {
                var tg = targets[k];
                if (b0 < tg.y && b1 >= tg.y && f.x >= tg.x0 && f.x <= tg.x1) {
                    var p = piles.get(tg.el) || buildPile(tg);
                    if (p.area >= p.cap) continue;       // dolub: dənəcik üstündən keçir
                    var r = Math.max(1.2, f.r * 0.95);
                    place(p, f.x - tg.x0, r);
                    p.area += Math.PI * r * r * 0.8;
                    return true;
                }
            }
            return false;
        }

        function frame(now) {
            raf = requestAnimationFrame(frame);
            if (!last) last = now;
            var dt = Math.min(0.05, (now - last) / 1000); last = now;
            windT += dt * 0.25;
            wind = Math.sin(windT) * 18 + Math.sin(windT * 2.3) * 8;
            ctx.clearRect(0, 0, W, H);
            drawPiles();
            for (var i = 0; i < flakes.length; i++) {
                var f = flakes[i];
                f.ph += dt * f.sp;
                var py = f.y;
                f.y += f.vy * dt;
                f.x += (Math.sin(f.ph) * f.sw + wind * (f.r / 3)) * dt;
                if (landed(f, py, now)) {
                    if (f.tmp) { flakes.splice(i, 1); i--; } else flakes[i] = make(false);
                    continue;
                }
                if (f.y - f.r > H || f.x < -20 || f.x > W + 20) {
                    if (f.tmp) { flakes.splice(i, 1); i--; continue; }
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
        function drawStatic() {                            // hərəkət azaldılıbsa: bir dəfə çəkilir
            ctx.clearRect(0, 0, W, H);
            drawPiles();
            ctx.fillStyle = 'rgba(255,255,255,.8)';
            flakes.forEach(function (f) { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill(); });
        }
        function start() {
            if (reduce || raf || !enabled || document.hidden) return;
            last = 0; raf = requestAnimationFrame(frame);
        }
        function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); }

        size();
        document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });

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

        // ---- Hansı elementlərə qar düşür --------------------------------
        function alpha(c) {
            if (!c || c === 'transparent') return 0;
            var m = c.match(/rgba?\(([^)]+)\)/); if (!m) return 1;
            var p = m[1].split(/[ ,\/]+/).filter(Boolean);
            return p.length > 3 ? parseFloat(p[3]) : 1;
        }
        // Düymələrə yalnız görünən "səthi" olanlar düşür: fon, qradiyent və ya haşiyə
        function hasSurface(el) {
            var cs = getComputedStyle(el);
            if (alpha(cs.backgroundColor) > 0.12) return true;
            if (cs.backgroundImage && cs.backgroundImage !== 'none') return true;
            return parseFloat(cs.borderTopWidth) > 0 && alpha(cs.borderTopColor) > 0.12 && cs.borderTopStyle !== 'none';
        }
        function eligibleBtn(el) {
            if (info.has(el) || el.classList.contains('sr-only') || el.classList.contains('skip-link')) return false;
            if (el.id === 'wn-toggle' || el.closest('#wn-toast,#wn-lights')) return false;
            if (el.disabled) return false;
            var r = el.getBoundingClientRect();
            return r.width >= 36 && r.height >= 24 && hasSurface(el);
        }
        // Yumru bucaqlı düymələrdə qar əyri küncün kənarında havada qalmasın: ucları radiusa görə içəri çəkilir
        function cornerInset(raw, w, h) {
            var r = parseFloat(raw) || 0;
            if (/%/.test(raw)) r = r / 100 * Math.min(w, h);
            r = Math.min(r, h / 2, w / 2);
            if (r < 1.5) return 1;
            var d = 2;
            return Math.max(1, r - Math.sqrt(Math.max(0, 2 * r * d - d * d)) + 1);
        }
        function adoptBtn(el) {
            if (!eligibleBtn(el)) { maybeNavText(el); return; }
            var rect = el.getBoundingClientRect(), cs = getComputedStyle(el);
            info.set(el, {
                text: false, H: 9,
                il: cornerInset(cs.borderTopLeftRadius, rect.width, rect.height),
                ir: cornerInset(cs.borderTopRightRadius, rect.width, rect.height)
            });
            el.classList.add('wn');
        }
        // Fonsuz nav keçidləri (söz kimi): qar sözün hərflərinin üstündə yığılır
        function maybeNavText(el) {
            if (!settled || el.tagName !== 'A' || info.has(el) || !el.closest('header, nav')) return;
            if (el.classList.contains('sr-only') || el.classList.contains('skip-link') || hasSurface(el)) return;
            adoptText(el, true);
        }
        function textGeom(el) {   // mətnin birinci sətri: sol, en, hərflərin üst xətti
            var rg = document.createRange(); rg.selectNodeContents(el);
            var rs = Array.prototype.filter.call(rg.getClientRects(), function (r) { return r.width > 1 && r.height > 4; });
            if (!rs.length) return null;
            var t0 = rs[0].top, l = 1e9, r = -1e9;
            rs.forEach(function (q) { if (Math.abs(q.top - t0) < 4) { l = Math.min(l, q.left); r = Math.max(r, q.right); } });
            var host = el.getBoundingClientRect(), fs = parseFloat(getComputedStyle(el).fontSize) || 16;
            return { left: l - host.left, width: r - l, top: t0 - host.top + fs * 0.27, fs: fs };
        }
        function adoptText(el, force) {
            if (seen.has(el) || info.has(el)) return;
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
            var g = textGeom(el);
            if (!g || g.width < 28) { seen.delete(el); return; }
            info.set(el, { text: true });
            el.classList.add('wn');
        }

        // Səthlərin cari yeri (skrol, ölçü dəyişikliyi). Başqa element (menyu, modal, sticky başlıq) üstünü örtürsə - qar düşmür
        function refreshTargets() {
            var out = [], list = document.querySelectorAll('.wn');
            for (var i = 0; i < list.length; i++) {
                var el = list[i], inf = info.get(el);
                if (!inf) continue;
                var r = el.getBoundingClientRect();
                if (r.width < 1 || r.bottom < -20 || r.top > H + 20) continue;
                var tg = { el: el, text: inf.text, H: inf.H || 10 }, px, py;
                if (inf.text) {
                    var g = textGeom(el); if (!g) continue;
                    tg.y = r.top + g.top; tg.x0 = r.left + g.left; tg.x1 = tg.x0 + g.width;
                    tg.H = Math.max(8, Math.min(16, g.fs * 0.36));
                    px = (tg.x0 + tg.x1) / 2; py = tg.y + g.fs * 0.3;
                } else {
                    tg.y = r.top + 2; tg.x0 = r.left + inf.il; tg.x1 = r.right - inf.ir;
                    px = (tg.x0 + tg.x1) / 2; py = r.top + Math.min(r.height / 2, 6);
                }
                if (tg.x1 - tg.x0 < 14) continue;
                if (px >= 0 && px < W && py >= 0 && py < H) {
                    var hit = document.elementFromPoint(px, py);
                    if (!hit || !el.contains(hit)) continue;
                }
                var p = piles.get(el), w = Math.round(tg.x1 - tg.x0);
                if (p && (Math.abs(p.w - Math.max(14, w)) > 3 || p.H !== tg.H)) buildPile(tg, p);
                out.push(tg);
            }
            targets = out;
            if (reduce) {                                   // hərəkət yoxdur: yığınlar hazır dayanır
                targets.forEach(function (tg) {
                    var p = piles.get(tg.el) || buildPile(tg);
                    if (p.filled) return;
                    p.filled = true;
                    for (var n = 0; n < 500 && p.area < p.cap * 0.7; n++) {
                        var r = R(1.2, 3);
                        place(p, R(0, p.w), r); p.area += Math.PI * r * r * 0.8;
                    }
                });
                drawStatic();
            }
        }
        function scan() {
            var i, list = document.querySelectorAll(SNOW_SELECTOR);
            for (i = 0; i < list.length; i++) if (!info.has(list[i])) adoptBtn(list[i]);
            list = document.querySelectorAll(TEXT_SELECTOR);
            for (i = 0; i < list.length; i++) adoptText(list[i]);
            refreshTargets();
        }
        function settle() { settled = true; scan(); }

        scan();
        var scanT;
        new MutationObserver(function () { clearTimeout(scanT); scanT = setTimeout(scan, 250); })
            .observe(document.body, { childList: true, subtree: true });
        if (document.readyState === 'complete') setTimeout(settle, 700);
        else window.addEventListener('load', function () { setTimeout(settle, 700); });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshTargets);
        window.addEventListener('scroll', function () { refreshTargets(); }, { passive: true });
        window.addEventListener('resize', function () {
            clearTimeout(rt); rt = setTimeout(function () { size(); buildLights(); refreshTargets(); }, 150);
        });
        setInterval(function () { if (!document.hidden && enabled) refreshTargets(); }, 700);
        start();

        // Düyməyə kliklədikdə qar silkələnir: dənəciklər tökülür, sonra yenidən yığılmağa başlayır
        document.addEventListener('click', function (e) {
            var el = e.target && e.target.closest ? e.target.closest('.wn') : null;
            var inf = el && info.get(el), p = el && piles.get(el);
            if (!inf || inf.text || !p || p.area < p.cap * 0.1) return;
            if (!reduce) {
                var tg = null, k;
                for (k = 0; k < targets.length; k++) if (targets[k].el === el) { tg = targets[k]; break; }
                if (tg) {
                    var now = performance.now(), n = Math.min(18, p.circles.length);
                    for (k = 0; k < n; k++) {
                        var c = p.circles[Math.floor(Math.random() * p.circles.length)];
                        flakes.push({ x: tg.x0 + c[0], y: tg.y - c[1], r: c[2], vy: R(30, 75), ph: Math.random() * 6.28,
                                      sw: R(10, 30), sp: R(0.6, 1.6), a: 0.9, tmp: true, skip: now + 800 });
                    }
                }
            }
            p.hm.fill(0); p.circles = []; p.area = 0; p.dirty = true;
            if (reduce) { p.filled = false; refreshTargets(); }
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
