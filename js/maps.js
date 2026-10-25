// Xəritələr səhifəsi (xeriteler.html): data/maps.json-dan kartlar yaradır
(function () {
    'use strict';
    const grid = document.getElementById('maps-grid');
    if (!grid) return;

    function safeUrl(u) {
        return (typeof u === 'string' && (/^https?:\/\//i.test(u) || /^[\w\-./]+\.html(#.*)?$/.test(u))) ? u : null;
    }

    function card(m) {
        const a = document.createElement('a');
        a.href = safeUrl(m.url) || 'xeriteler.html';
        a.className = 'block bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-ocean-500/50 hover:shadow-md transition group';

        if (m.tag) {
            const t = document.createElement('span');
            t.className = 'inline-block px-3 py-1 bg-ocean-100 text-ocean-800 text-xs font-bold rounded-lg mb-3';
            t.textContent = m.tag;
            a.appendChild(t);
        }
        const h = document.createElement('h2');
        h.className = 'text-lg font-bold text-slate-900 mb-2 group-hover:text-ocean-600 transition';
        h.textContent = m.title;
        a.appendChild(h);

        if (m.description) {
            const p = document.createElement('p');
            p.className = 'text-xs text-slate-600 leading-relaxed mb-4';
            p.textContent = m.description;
            a.appendChild(p);
        }
        const go = document.createElement('span');
        go.className = 'text-xs font-bold text-ocean-600';
        go.textContent = 'Xəritəni aç →';
        a.appendChild(go);
        return a;
    }

    function message(text) {
        const p = document.createElement('p');
        p.className = 'text-sm text-slate-500 sm:col-span-2 text-center py-8';
        p.textContent = text;
        grid.replaceChildren(p);
    }

    fetch('data/maps.json?t=' + Date.now(), { cache: 'no-store' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(data => {
            const items = (Array.isArray(data.items) ? data.items : []).filter(m => m && m.title);
            if (!items.length) return message('Hələlik xəritə əlavə edilməyib.');
            grid.replaceChildren(...items.map(card));
        })
        .catch(() => message('Xəritələr yüklənmədi. Səhifəni yeniləyin.'));
})();
