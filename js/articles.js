// Məqalələr: data/articles.json-dan oxunur, ən yeni məqalə əvvəldə göstərilir.
// articles.html (bütün məqalələr + axtarış) və index.html (son 3 məqalə) bu faylı istifadə edir.
// Yeni məqalə: admin.html -> "Məqalələr" bölməsi (və ya data/articles.json-a bir blok; `date` ilə sıralanır).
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
    // üz qabığı: https:// və ya saytın öz qovluğundakı yol (məs. images/avrasiya/sekil.jpg)
    function safeImg(u) { return safeSrc(u); }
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
        if (a.tag) box.appendChild(el('span', 'absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate ' + color(a).badge + ' text-white text-[10px] font-bold px-2.5 py-1 rounded-full', a.tag));
        if (isNew(a.date)) box.appendChild(el('span', 'absolute top-3 right-3 bg-rose-600 text-white text-[10px] font-black px-2 py-1 rounded-full', 'YENİ'));
        return box;
    }
    // ---------- məqalə daxilində şəkil / cədvəl / siyahı blokları ----------
    // JSON-da `blocks` massivi varsa istifadə olunur; yoxdursa köhnə `body` mətni əvvəlki kimi göstərilir.
    // Blok növləri: p, h, image, gallery, table, list  (ətraflı: JSON nümunəsinə bax)
    const FLOAT_W  = { sm: 'sm:w-40', md: 'sm:w-56', lg: 'sm:w-72' };
    const CENTER_W = { sm: 'max-w-xs', md: 'max-w-md', lg: 'max-w-xl' };

    // yalnız https:// və ya saytın öz qovluğundakı nisbi yol (məs. images/qlobus.jpg)
    function safeSrc(u) {
        if (typeof u !== 'string') return null;
        if (/^https:\/\//i.test(u)) return u;
        return (/^[\w\-./%]+$/.test(u) && !u.startsWith('//')) ? u : null;
    }
    // **qalın** mətn dəstəyi (təhlükəsiz, innerHTML istifadə olunmur)
    function inline(parent, text) {
        String(text == null ? '' : text).split(/(\*\*[^*]+\*\*)/g).forEach(part => {
            if (/^\*\*[^*]+\*\*$/.test(part)) parent.appendChild(el('strong', 'font-bold text-slate-800', part.slice(2, -2)));
            else if (part) parent.appendChild(document.createTextNode(part));
        });
        return parent;
    }
    function figure(b, inGallery) {
        const src = safeSrc(b.src);
        if (!src) return null;
        let cls;
        if (inGallery) cls = '';
        else if (b.align === 'right') cls = 'my-2 w-full max-w-xs mx-auto sm:mx-0 sm:float-right sm:ml-4 sm:mb-2 ' + (FLOAT_W[b.size] || FLOAT_W.md);
        else if (b.align === 'left') cls = 'my-2 w-full max-w-xs mx-auto sm:mx-0 sm:float-left sm:mr-4 sm:mb-2 ' + (FLOAT_W[b.size] || FLOAT_W.md);
        else cls = 'my-4 mx-auto clear-both w-full ' + (CENTER_W[b.size] || '');
        const fig = el('figure', cls);
        const img = el('img', 'w-full h-auto rounded-xl border border-slate-200');
        img.loading = 'lazy'; img.src = src; img.alt = b.alt || b.caption || '';
        img.addEventListener('error', () => fig.remove());
        fig.appendChild(img);
        if (b.caption) fig.appendChild(el('figcaption', 'text-[11px] text-slate-500 mt-1.5 text-center', b.caption));
        return fig;
    }
    function tableBlock(b) {
        const wrap = el('div', 'my-4 clear-both overflow-x-auto rounded-xl border border-slate-200');
        const t = el('table', 'w-full text-xs text-left border-collapse');
        if (b.caption) t.appendChild(el('caption', 'text-[11px] text-slate-500 py-2 caption-bottom', b.caption));
        if (Array.isArray(b.headers) && b.headers.length) {
            const tr = el('tr');
            b.headers.forEach(h => tr.appendChild(el('th', 'px-3 py-2 bg-slate-100 font-bold text-slate-800 border-b border-slate-200 whitespace-nowrap', String(h))));
            t.appendChild(el('thead')).appendChild(tr);
        }
        const tb = el('tbody');
        (Array.isArray(b.rows) ? b.rows : []).forEach(r => {
            const tr = el('tr', 'odd:bg-white even:bg-slate-50');
            (Array.isArray(r) ? r : [r]).forEach(c => tr.appendChild(inline(el('td', 'px-3 py-2 border-b border-slate-100 align-top'), c)));
            tb.appendChild(tr);
        });
        t.appendChild(tb);
        wrap.appendChild(t);
        return wrap;
    }
    function renderBlocks(blocks) {
        const root = el('div', 'flow-root space-y-3 text-sm leading-relaxed text-slate-600');
        blocks.forEach(b => {
            if (!b || typeof b !== 'object') return;
            let node = null;
            switch (b.type) {
                case 'h':
                    node = inline(el('h4', 'text-base font-bold text-slate-900 pt-2'), b.text); break;
                case 'image':
                    node = figure(b); break;
                case 'gallery': {
                    const imgs = (Array.isArray(b.images) ? b.images : []).map(i => figure(i, true)).filter(Boolean);
                    if (imgs.length) {
                        node = el('div', 'clear-both grid gap-3 ' + (imgs.length === 1 ? 'grid-cols-1' : imgs.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'));
                        node.append(...imgs);
                    }
                    break;
                }
                case 'table':
                    node = tableBlock(b); break;
                case 'list': {
                    node = el(b.ordered ? 'ol' : 'ul', (b.ordered ? 'list-decimal' : 'list-disc') + ' pl-5 space-y-1');
                    (Array.isArray(b.items) ? b.items : []).forEach(i => node.appendChild(inline(el('li'), i)));
                    break;
                }
                default: { // 'p' və ya növ yazılmayıbsa
                    if (b.image) { const f = figure(b.image); if (f) root.appendChild(f); }
                    if (b.text) node = inline(el('p'), b.text);
                }
            }
            if (node) root.appendChild(node);
        });
        return root;
    }
    // Məqalə pəncərəsini şəkilli/cədvəlli məzmun üçün genişləndirir, bağlananda əvvəlki ölçüyə qaytarır
    function setWide(on) {
        const body = document.getElementById('modal-body');
        const box = body && body.parentElement;
        if (!box) return;
        box.classList.toggle('max-w-3xl', on);
        box.classList.toggle('max-w-xl', !on);
    }
    function openArticle(a) {
        if (window.CgStats && a.id) window.CgStats.hit('article', a.id);
        if (!Array.isArray(a.blocks) || !a.blocks.length) {
            setWide(false);
            openModal(a.title, a.body || a.summary || '');
            return;
        }
        openModal(a.title, '');
        const body = document.getElementById('modal-body');
        if (!body) return;
        body.replaceChildren(renderBlocks(a.blocks));
        setWide(true);
    }

    function readBtn(a, cls) {
        const b = el('button', cls, 'Ətraflı oxu');
        b.type = 'button';
        b.addEventListener('click', () => openArticle(a));
        return b;
    }

    function gridCard(a) {
        const c = color(a);
        const art = el('article', 'article-card bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between');
        const top = el('div');
        const body = el('div', 'p-5');
        const meta = el('div', 'text-[11px] text-slate-400 mb-2', metaLine(a));
        body.append(meta,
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
        const meta = el('div', 'text-[11px] font-medium text-slate-400', metaLine(a));
        info.append(meta,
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

    // data/articles.json + admin paneldən (Supabase, kind='article') əlavə edilənlər.
    // Eyni id olarsa admin versiyası JSON-dakını əvəz edir; hidden=true olanlar göstərilmir.
    const fromFile = fetch('data/articles.json?t=' + Date.now(), { cache: 'no-store' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(data => Array.isArray(data.items) ? data.items : []);
    const fromAdmin = (window.siteContent ? window.siteContent.load('article') : Promise.resolve([])).catch(() => []);

    const fromApp = (window.appContent ? window.appContent.list('knowledge.json', 'topics') : Promise.resolve([])).then(list => list.map(t => ({
        id: t.id, title: t.title, summary: t.summary, tag: t.section, read: t.readMin, date: t.date,
        image: t.image ? window.appContent.url(t.image) : undefined,
        blocks: (t.blocks || []).map(b => b.type === 'term' ? { type: 'p', text: '**' + b.term + '** — ' + b.definition }
            : b.type === 'image' ? Object.assign({}, b, { src: window.appContent.url(b.src) }) : b)
    })));

    Promise.allSettled([fromFile, fromAdmin, fromApp])
        .then(([f, d, m]) => {
            if (f.status === 'rejected' && !(d.value && d.value.length)) throw f.reason;
            const stat = f.status === 'fulfilled' ? f.value.slice() : [];
            // tətbiq mövzusu eyni id/başlıqlı məqalənin mətnini yeniləyir (tarix, şəkil, rəng qalır), yenisi əlavə olunur
            (m.value || []).forEach(t => {
                const i = stat.findIndex(a => a.id === t.id || a.title === t.title);
                if (i < 0) stat.push(t);
                else stat[i] = Object.assign({}, stat[i], { title: t.title, summary: t.summary || stat[i].summary, image: t.image || stat[i].image, blocks: t.blocks });
            });
            const dyn = d.status === 'fulfilled' ? d.value : [];
            const hidden = new Set(dyn.filter(a => a.hidden).map(a => a.id));
            const shown = dyn.filter(a => !a.hidden);
            const over = new Set(shown.map(a => a.id));
            // admin məqalələri əvvəldə: eyni tarixdə yeniləri öndə görünsün
            const all = shown.concat(stat.filter(a => a && !hidden.has(a.id) && !over.has(a.id)));
            const items = all.filter(a => a && a.title)
                .map((a, i) => ({ a: a, i: i }))
                // ən yeni əvvəldə; eyni tarixdə siyahıda əvvəl gələn əvvəl göstərilir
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
