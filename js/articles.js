// Məqalələr: data/articles.json-dan oxunur, ən yeni məqalə əvvəldə göstərilir.
// articles.html (bütün məqalələr + axtarış) və index.html (son 3 məqalə) bu faylı istifadə edir.
// Yeni məqalə: data/articles.json-a bir blok əlavə edin (sıranın əhəmiyyəti yoxdur, `date` ilə sıralanır).
(function () {
    'use strict';
    const grid = document.getElementById('articles-grid');
    const home = document.getElementById('home-articles-list');
    if (!grid && !home) return;

    const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
    // Tailwind sinifləri tam yazılır ki, CDN onları tapsın
    const COLORS = {
        geo:    { badge: 'bg-geo-600',    btn: 'hover:bg-geo-600',    link: 'text-geo-600 hover:text-geo-700',     title: 'hover:text-geo-600' },
        ocean:  { badge: 'bg-ocean-600',  btn: 'hover:bg-ocean-600',  link: 'text-ocean-600 hover:text-ocean-700', title: 'hover:text-ocean-600' },
        amber:  { badge: 'bg-amber-600',  btn: 'hover:bg-amber-600',  link: 'text-amber-600 hover:text-amber-700', title: 'hover:text-amber-600' },
        purple: { badge: 'bg-purple-600', btn: 'hover:bg-purple-600', link: 'text-purple-600 hover:text-purple-700', title: 'hover:text-purple-600' }
    };
    const NEW_DAYS = 7;

    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    }
    function parseDate(s) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
        return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
    }
    function fmtDate(s) {
        const d = parseDate(s);
        return d ? d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() : '';
    }
    function isNew(s) {
        const d = parseDate(s);
        if (!d) return false;
        const age = (Date.now() - d.getTime()) / 86400000;
        return age >= -1 && age <= NEW_DAYS;
    }
    function safeImg(u) { return (typeof u === 'string' && /^https:\/\//i.test(u)) ? u : null; }
    function color(a) { return COLORS[a.color] || COLORS.geo; }
    function metaLine(a) { return fmtDate(a.date) + (a.read ? ' • ' + a.read + ' dəq' + (home ? ' oxuma' : '') : ''); }

    function imageBox(a, cls) {
        const box = el('div', cls);
        const src = safeImg(a.image);
        if (src) {
            const img = el('img', 'w-full h-full object-cover');
            img.loading = 'lazy'; img.src = src; img.alt = a.alt || a.title;
            img.addEventListener('error', () => img.remove());
            box.appendChild(img);
        }
        if (a.tag) box.appendChild(el('span', 'absolute top-3 left-3 ' + color(a).badge + ' text-white text-[10px] font-bold px-2.5 py-1 rounded-full', a.tag));
        if (isNew(a.date)) box.appendChild(el('span', 'absolute top-3 right-3 bg-rose-600 text-white text-[10px] font-black px-2 py-1 rounded-full', 'YENİ'));
        return box;
    }
    function readBtn(a, cls) {
        const b = el('button', cls, 'Ətraflı oxu');
        b.type = 'button';
        b.addEventListener('click', () => openModal(a.title, a.body || a.summary || ''));
        return b;
    }

    function gridCard(a) {
        const c = color(a);
        const art = el('article', 'article-card bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between');
        const top = el('div');
        const body = el('div', 'p-5');
        body.append(el('div', 'text-[11px] text-slate-400 mb-2', metaLine(a)),
            el('h3', 'text-base font-bold text-slate-900 mb-2 article-title', a.title),
            el('p', 'text-xs text-slate-600 line-clamp-3', a.summary || ''));
        top.append(imageBox(a, 'h-44 bg-slate-800 relative overflow-hidden'), body);
        const foot = el('div', 'px-5 pb-5 pt-2');
        foot.appendChild(readBtn(a, 'w-full py-2 bg-slate-100 ' + c.btn + ' hover:text-white text-slate-700 font-bold text-xs rounded-xl transition'));
        art.append(top, foot);
        return art;
    }

    function homeCard(a) {
        const c = color(a);
        const art = el('article', 'bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition flex flex-col sm:flex-row gap-5 items-center');
        const info = el('div', 'flex-grow space-y-2');
        info.append(el('div', 'text-[11px] font-medium text-slate-400', metaLine(a)),
            el('h3', 'text-base font-bold text-slate-900 ' + c.title + ' transition', a.title),
            el('p', 'text-xs text-slate-600 line-clamp-2', a.summary || ''),
            readBtn(a, 'text-xs font-bold ' + c.link + ' pt-1'));
        art.append(imageBox(a, 'w-full sm:w-40 h-32 bg-slate-800 rounded-xl overflow-hidden shrink-0 relative'), info);
        return art;
    }

    // ---------- axtarış (yalnız articles.html) ----------
    function search() {
        const input = document.getElementById('articles-search');
        if (!grid || !input) return;
        const query = input.value.trim().toLocaleLowerCase('az');
        let visible = 0;
        grid.querySelectorAll('.article-card').forEach(card => {
            const match = card.innerText.toLocaleLowerCase('az').includes(query);
            card.style.display = match ? 'flex' : 'none';
            if (match) visible++;
        });
        let empty = document.getElementById('articles-empty');
        if (!empty) {
            empty = el('p', 'hidden text-center text-sm text-slate-500 py-12', 'Heç bir məqalə tapılmadı. Başqa açar söz yoxlayın.');
            empty.id = 'articles-empty';
            grid.after(empty);
        }
        empty.classList.toggle('hidden', visible > 0);
    }
    window.searchArticles = search;

    function message(target, text, cls) {
        target.replaceChildren(el('p', cls || 'text-sm text-slate-500 text-center py-8 col-span-full', text));
    }

    document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('articles-search');
        if (input) input.addEventListener('input', search);
    });

    fetch('data/articles.json?t=' + Date.now(), { cache: 'no-store' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(data => {
            const items = (Array.isArray(data.items) ? data.items : []).filter(a => a && a.title)
                .map((a, i) => ({ a: a, i: i }))
                // ən yeni əvvəldə; eyni tarixdə faylda əvvəl yazılan əvvəl gəlir
                .sort((x, y) => ((parseDate(y.a.date) || 0) - (parseDate(x.a.date) || 0)) || (x.i - y.i))
                .map(x => x.a);
            if (!items.length) throw new Error('boş');
            if (grid) { grid.replaceChildren(...items.map(gridCard)); search(); }
            if (home) home.replaceChildren(...items.slice(0, 3).map(homeCard));
            if (window.lucide) window.lucide.createIcons();
        })
        .catch(() => {
            if (grid) message(grid, 'Məqalələr yüklənmədi. Səhifəni yeniləyin.');
            if (home) message(home, 'Məqalələr yüklənmədi. Səhifəni yeniləyin.', 'text-xs text-slate-500');
        });
})();
