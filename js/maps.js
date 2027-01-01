// Xəritələr səhifəsi (xeriteler.html): data/maps.json-dan kartlar yaradır
(function () {
    'use strict';
    const grid = document.getElementById('maps-grid');
    if (!grid) return;

    function safeUrl(u) {
        return (typeof u === 'string' && (/^https?:\/\//i.test(u) || /^[\w\-./]+\.html(#.*)?$/.test(u))) ? u : null;
    }

    const R2_IMG = /^https:\/\/img\.cografiya\.org\/[\w\-./]+\.(jpe?g|png|webp|svg)$/i;

    function safeImg(u) {
        if (typeof u !== 'string') return null;
        if (/^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/[^\s"'<>]+$/i.test(u)) return u;
        if (window.appContent && u.startsWith(window.appContent.base) && /\.(jpe?g|png|webp|svg)$/i.test(u)) return u;
        return (R2_IMG.test(u) || /^[\w\-./]+\.(jpe?g|png|webp|svg)$/i.test(u)) ? u : null;
    }

    function card(m) {
        const a = document.createElement('a');
        a.href = safeUrl(m.url) || 'xeriteler.html';
        a.className = 'block bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-ocean-500/50 hover:shadow-md transition group';

        const img = safeImg(m.image);
        if (img) {
            const wrap = document.createElement('div');
            wrap.className = 'relative h-36 overflow-hidden bg-slate-200';
            const im = document.createElement('img');
            const fb = safeImg(m.imageFallback);
            if (fb) im.addEventListener('error', function () { im.onerror = null; im.src = fb; }, { once: true });
            im.src = img; im.alt = ''; im.loading = 'lazy'; im.referrerPolicy = 'no-referrer';
            im.className = 'w-full h-full object-cover group-hover:scale-105 transition duration-500';
            wrap.appendChild(im);
            wrap.insertAdjacentHTML('beforeend', '<div class="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>');
            if (m.icon) {
                const ic = document.createElement('span');
                ic.className = 'absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-white/95 text-ocean-600 flex items-center justify-center shadow';
                const i = document.createElement('i');
                i.setAttribute('data-lucide', String(m.icon).replace(/[^a-z0-9-]/gi, ''));
                i.className = 'w-5 h-5';
                ic.appendChild(i);
                wrap.appendChild(ic);
            }
            a.appendChild(wrap);
        }
        const body = document.createElement('div');
        body.className = 'p-5';
        a.appendChild(body);

        if (m.tag) {
            const t = document.createElement('span');
            t.className = 'inline-block px-2.5 py-1 bg-ocean-100 text-ocean-800 text-[11px] font-bold rounded-lg mb-2';
            t.textContent = m.tag;
            body.appendChild(t);
        }
        const h = document.createElement('h2');
        h.className = 'text-base font-bold text-slate-900 mb-2 group-hover:text-ocean-600 transition';
        h.textContent = m.title;
        body.appendChild(h);

        if (m.description) {
            const p = document.createElement('p');
            p.className = 'text-xs text-slate-600 leading-relaxed mb-4';
            p.textContent = m.description;
            body.appendChild(p);
        }
        const go = document.createElement('span');
        go.className = 'text-xs font-bold text-ocean-600';
        go.textContent = 'Aç →';
        body.appendChild(go);
        return a;
    }

    function message(text) {
        const p = document.createElement('p');
        p.className = 'text-sm text-slate-500 sm:col-span-2 lg:col-span-3 text-center py-8';
        p.textContent = text;
        grid.replaceChildren(p);
    }

    Promise.all([
        fetch('data/maps.json?t=' + Date.now(), { cache: 'no-store' })
            .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }),
        window.appContent ? window.appContent.list('maps.json', 'items') : []
    ])
        .then(([data, app]) => {
            const items = (Array.isArray(data.items) ? data.items : []).filter(m => m && m.title);
            app.forEach(m => {
                // şəkil xəritəsi məzmun reposundan açılır; tətbiqdaxili HTML xəritə yalnız saytda eyni adlı səhifə varsa işləyir
                let url = m.url || m.src || '';
                if (/\.html$/i.test(url)) url = url.replace(/^file:\/\/\/android_asset\/maps\//, '');
                url = window.appContent.url(url);
                if (!safeUrl(url) || items.some(x => x.title === m.title || x.url === url)) return;
                items.push(Object.assign({}, m, { url: url, image: /\.(jpe?g|png|webp|svg)$/i.test(url) ? url : window.appContent.url(m.image) }));
            });
            if (!items.length) return message('Hələlik xəritə əlavə edilməyib.');
            grid.replaceChildren(...items.map(card));
            if (window.lucide && lucide.createIcons) lucide.createIcons();
        })
        .catch(() => message('Xəritələr yüklənmədi. Səhifəni yeniləyin.'));
})();
