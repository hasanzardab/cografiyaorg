/* Coğrafiya.org - footer-da YouTube kanal statistikası
   Rəqəmlər data/channel.json faylından oxunur (url, subscribers, views, videos).
   Boş (null) sahələr göstərilmir; heç bir rəqəm yoxdursa blok gizli qalır. */
(function () {
    'use strict';
    var footer = document.querySelector('footer');
    var wrap = footer && footer.querySelector('.max-w-7xl');
    if (!wrap) return;

    var box = document.createElement('div');
    box.id = 'channel-stats';
    box.hidden = true;
    box.className = 'mb-6 pb-6 border-b border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4';
    box.innerHTML =
        '<a id="cs-link" class="flex items-center gap-2 text-white font-bold hover:text-red-400" target="_blank" rel="noopener noreferrer">' +
            '<i data-lucide="youtube" class="w-4 h-4"></i><span>YouTube kanalımız</span></a>' +
        '<div class="flex flex-wrap justify-center gap-6">' +
            '<div data-k="subscribers" hidden class="text-center"><div class="cs-n text-white text-base font-bold"></div><div>Abunəçi</div></div>' +
            '<div data-k="views" hidden class="text-center"><div class="cs-n text-white text-base font-bold"></div><div>Baxış</div></div>' +
            '<div data-k="videos" hidden class="text-center"><div class="cs-n text-white text-base font-bold"></div><div>Video</div></div>' +
        '</div>';
    wrap.insertBefore(box, wrap.firstChild);

    function fmt(n) {
        n = Number(n);
        if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
        if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
        return String(n);
    }

    fetch('data/channel.json', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
            if (!d) return;
            var shown = 0;
            ['subscribers', 'views', 'videos'].forEach(function (k) {
                var el = box.querySelector('[data-k="' + k + '"]');
                if (el && typeof d[k] === 'number' && d[k] >= 0) {
                    el.querySelector('.cs-n').textContent = fmt(d[k]);
                    el.title = d[k].toLocaleString('az');
                    el.hidden = false;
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
                box.hidden = false;
                if (window.lucide) lucide.createIcons();
            }
        })
        .catch(function () {});
})();
