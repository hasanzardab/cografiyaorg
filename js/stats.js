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

    // ---------- footer: kiçik çərçivədə ümumi say (sağ tərəf) ----------
    // Kanal statistikası (channel-stats.js) ilə eyni çərçivəni paylaşır.
    function footerCard() {
        var footer = document.querySelector('footer');
        var wrap = footer && footer.querySelector('.max-w-7xl');
        if (!wrap) return null;
        var slot = document.getElementById('cg-footer-stats');
        if (!slot) {
            slot = document.createElement('div');
            slot.id = 'cg-footer-stats';
            slot.className = 'mb-5 flex justify-end';
            var card = document.createElement('div');
            card.className = 'flex flex-col gap-2 max-w-full border border-slate-800 rounded-lg bg-slate-900/40 px-3 py-2 text-[10px] text-slate-400';
            card.style.display = 'none';
            slot.appendChild(card);
            wrap.insertBefore(slot, wrap.firstChild);
        }
        return slot.firstChild;
    }

    function footerRow() {
        var card = footerCard();
        if (!card) return;
        var row = document.createElement('div');
        row.className = 'flex flex-wrap justify-center gap-4 text-center leading-tight border-t border-slate-800 pt-2 first:border-0 first:pt-0';
        row.style.display = 'none';
        [['site', 'Sayta giriş'], ['article', 'Məqalə oxunması'], ['video', 'Video baxışı']].forEach(function (x) {
            var d = document.createElement('div');
            d.dataset.k = x[0];
            d.style.display = 'none';
            d.innerHTML = '<div class="n text-white text-xs font-bold"></div><div></div>';
            d.lastChild.textContent = x[1];
            row.appendChild(d);
        });
        card.appendChild(row);

        function total(m, kind) {
            var t = 0;
            Object.keys(m).forEach(function (k) { if (kind !== 'site' || k === 'visits') t += m[k]; });
            return t;
        }
        function show(kind, m) {
            var d = row.querySelector('[data-k="' + kind + '"]');
            if (!d || !m) return;
            d.querySelector('.n').textContent = fmt(total(m, kind));
            d.style.display = '';
            row.style.display = '';
            card.style.display = '';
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
