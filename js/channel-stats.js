/* Coğrafiya.org - footer-da YouTube kanal statistikası
   Rəqəmlər data/channel.json faylından oxunur (url, subscribers, views, videos).
   apiKey yazılıbsa, rəqəmlər YouTube Data API ilə avtomatik çəkilir (əl ilə yazılanlar ehtiyat kimi qalır).
   Boş (null) sahələr göstərilmir; heç bir rəqəm yoxdursa blok gizli qalır. */
(function () {
    'use strict';
    var footer = document.querySelector('footer');
    var wrap = footer && footer.querySelector('.max-w-7xl');
    if (!wrap) return;

    // Ortaq kiçik çərçivə (sağ tərəf); stats.js ilə paylaşılır
    var slot = document.getElementById('cg-footer-stats');
    if (!slot) {
        slot = document.createElement('div');
        slot.id = 'cg-footer-stats';
        slot.className = 'mb-5 flex justify-end';
        var c = document.createElement('div');
        c.className = 'flex flex-col gap-2 max-w-full border border-slate-800 rounded-lg bg-slate-900/40 px-3 py-2 text-[10px] text-slate-400';
        c.style.display = 'none';
        slot.appendChild(c);
        wrap.insertBefore(slot, wrap.firstChild);
    }
    var card = slot.firstChild;

    var box = document.createElement('div');
    box.id = 'channel-stats';
    box.style.display = 'none';
    box.className = 'flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-slate-800 pt-2 first:border-0 first:pt-0';
    box.innerHTML =
        '<a id="cs-link" class="flex items-center gap-1.5 text-white font-semibold hover:text-red-400" target="_blank" rel="noopener noreferrer">' +
            '<i data-lucide="youtube" class="w-3.5 h-3.5"></i><span>YouTube kanalımız</span></a>' +
        '<div class="flex gap-4">' +
            '<div data-k="subscribers" style="display:none" class="text-center leading-tight"><div class="cs-n text-white text-xs font-bold"></div><div>Abunəçi</div></div>' +
            '<div data-k="views" style="display:none" class="text-center leading-tight"><div class="cs-n text-white text-xs font-bold"></div><div>Baxış</div></div>' +
            '<div data-k="videos" style="display:none" class="text-center leading-tight"><div class="cs-n text-white text-xs font-bold"></div><div>Video</div></div>' +
        '</div>';
    card.insertBefore(box, card.firstChild);

    function fmt(n) {
        n = Number(n);
        if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
        if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
        return String(n);
    }

    // YouTube Data API v3 ilə canlı rəqəmlər (apiKey doldurulubsa). Nəticə 1 saat brauzerdə saxlanır.
    function live(d) {
        var m = /youtube\.com\/@([\w.-]+)/i.exec(d.url || '');
        if (!d.apiKey || !m) return Promise.resolve(null);
        var ck = 'cgs:yt';
        try {
            var c = JSON.parse(localStorage.getItem(ck) || 'null');
            if (c && Date.now() - c.t < 3600e3) return Promise.resolve(c.s);
        } catch (e) {}
        return fetch('https://www.googleapis.com/youtube/v3/channels?part=statistics&forHandle=' +
            encodeURIComponent(m[1]) + '&key=' + encodeURIComponent(d.apiKey))
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (j) {
                var st = j && j.items && j.items[0] && j.items[0].statistics;
                if (!st) return null;
                var out = {
                    subscribers: st.hiddenSubscriberCount ? null : Number(st.subscriberCount),
                    views: Number(st.viewCount),
                    videos: Number(st.videoCount)
                };
                try { localStorage.setItem(ck, JSON.stringify({ t: Date.now(), s: out })); } catch (e) {}
                return out;
            })
            .catch(function () { return null; });
    }

    fetch('data/channel.json', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
            if (!d) return null;
            return live(d).then(function (l) {
                if (l) ['subscribers', 'views', 'videos'].forEach(function (k) {
                    if (typeof l[k] === 'number' && !isNaN(l[k])) d[k] = l[k];
                });
                return d;
            });
        })
        .then(function (d) {
            if (!d) return;
            var shown = 0;
            ['subscribers', 'views', 'videos'].forEach(function (k) {
                var el = box.querySelector('[data-k="' + k + '"]');
                if (el && typeof d[k] === 'number' && d[k] >= 0) {
                    el.querySelector('.cs-n').textContent = fmt(d[k]);
                    el.title = d[k].toLocaleString('az');
                    el.style.display = '';
                    shown++;
                }
            });
            var link = box.querySelector('#cs-link');
            if (typeof d.url === 'string' && /^https:\/\/(www\.)?youtube\.com\//i.test(d.url)) {
                link.href = d.url;
            } else {
                link.removeAttribute('href');
            }
            if (shown) {
                box.style.display = '';
                card.style.display = '';
                if (window.lucide) lucide.createIcons();
            }
        })
        .catch(function () {});
})();
