/* Coğrafiya.org - avtomatik statistika (Supabase): sayta giriş, məqalə oxunması, video baxışı.
   Əvvəlcə supabase/stats.sql faylını Supabase SQL Editor-da bir dəfə işə salın.
   Eyni brauzerdən təkrar sayılmanın qarşısı: giriş - 30 dəq, məqalə/video - 24 saat. */
(function () {
    'use strict';
    var URL_ = 'https://rhdfijmephdocxksfsix.supabase.co';
    var KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';
    var HEAD = { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' };
    var TTL = { site: 30 * 60e3, article: 24 * 3600e3, video: 24 * 3600e3 };
    var cache = {};   // kind -> { key: count }

    function safeKey(k) { return typeof k === 'string' && /^[A-Za-z0-9_-]{1,100}$/.test(k); }
    function recent(kind, key) {
        try {
            var t = +localStorage.getItem('cgs:' + kind + ':' + key);
            return t && Date.now() - t < TTL[kind];
        } catch (e) { return false; }
    }
    function mark(kind, key) { try { localStorage.setItem('cgs:' + kind + ':' + key, String(Date.now())); } catch (e) {} }

    function load(kind) {
        if (cache[kind]) return cache[kind];
        cache[kind] = fetch(URL_ + '/rest/v1/site_stats?kind=eq.' + kind + '&select=key,count', { headers: HEAD })
            .then(function (r) { if (!r.ok) throw 0; return r.json(); })
            .then(function (rows) {
                var m = {};
                rows.forEach(function (x) { m[x.key] = Number(x.count) || 0; });
                return m;
            })
            .catch(function () { cache[kind] = null; return null; });
        return cache[kind];
    }

    function fmt(n) { return Number(n).toLocaleString('az'); }

    function paint(span, n) {
        span.querySelector('.n').textContent = fmt(n);
        span.hidden = false;
    }

    // Kart üçün sayğac nişanı: kind = 'article' | 'video'; word = 'oxunma' | 'baxış'
    function badge(kind, key, word, cls) {
        var s = document.createElement('span');
        s.hidden = true;
        s.className = cls || '';
        s.dataset.stat = kind + ':' + key;
        s.innerHTML = '<b class="n font-bold"></b> <span></span>';
        s.lastChild.textContent = word;
        if (safeKey(key)) {
            load(kind).then(function (m) { if (m) paint(s, m[key] || 0); });
        }
        return s;
    }

    // Hadisəni say; uğurlu olarsa bütün uyğun nişanları yeniləyir
    function hit(kind, key) {
        if (!safeKey(key) || recent(kind, key)) return Promise.resolve(null);
        mark(kind, key);
        return fetch(URL_ + '/rest/v1/rpc/hit_stat', {
            method: 'POST', headers: HEAD, body: JSON.stringify({ p_kind: kind, p_key: key })
        })
            .then(function (r) { if (!r.ok) throw 0; return r.json(); })
            .then(function (n) {
                n = Number(n);
                document.querySelectorAll('[data-stat="' + kind + ':' + key + '"]').forEach(function (s) { paint(s, n); });
                Promise.resolve(cache[kind]).then(function (m) { if (m) m[key] = n; });
                return n;
            })
            .catch(function () { try { localStorage.removeItem('cgs:' + kind + ':' + key); } catch (e) {} return null; });
    }

    window.CgStats = { hit: hit, badge: badge };

    // ---------- footer: ümumi say ----------
    function footerRow() {
        var footer = document.querySelector('footer');
        var wrap = footer && footer.querySelector('.max-w-7xl');
        if (!wrap) return;
        var row = document.createElement('div');
        row.hidden = true;
        row.className = 'mb-6 pb-6 border-b border-slate-900 flex flex-wrap justify-center gap-8 text-center';
        [['site', 'Sayta giriş'], ['article', 'Məqalə oxunması'], ['video', 'Video baxışı']].forEach(function (x) {
            var d = document.createElement('div');
            d.dataset.k = x[0];
            d.hidden = true;
            d.innerHTML = '<div class="n text-white text-base font-bold"></div><div></div>';
            d.lastChild.textContent = x[1];
            row.appendChild(d);
        });
        wrap.insertBefore(row, wrap.firstChild);

        function total(m, kind) {
            var t = 0;
            Object.keys(m).forEach(function (k) { if (kind !== 'site' || k === 'visits') t += m[k]; });
            return t;
        }
        function show(kind, m) {
            var d = row.querySelector('[data-k="' + kind + '"]');
            if (!d || !m) return;
            d.querySelector('.n').textContent = fmt(total(m, kind));
            d.hidden = false;
            row.hidden = false;
        }
        ['site', 'article', 'video'].forEach(function (kind) {
            if (kind === 'site') {
                hit('site', 'visits').then(function () { return load('site'); }).then(function (m) { show('site', m); });
            } else {
                load(kind).then(function (m) { show(kind, m); });
            }
        });
    }

    // Məqalə/video açıldıqda footer ümumi sayı da yenilənsin deyə səhifə yenilənəndə düzəlir.
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', footerRow);
    else footerRow();
})();
