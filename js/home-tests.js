// Əsas səhifə: son əlavə edilmiş testlər (data/tests.json)
// Mövzu testlərində sual sayı quiz.js-dəki quizDatabase-dən hesablanır; imtahanlarda (cat: "imtahan") `meta` və `url` sahələri istifadə olunur.
(function () {
    'use strict';
    const list = document.getElementById('home-tests-list');
    if (!list) return;

    const STYLES = {
        'fiziki':      { badge: 'bg-geo-100 text-geo-800',     label: 'Fiziki Coğrafiya' },
        'azərbaycan':  { badge: 'bg-ocean-100 text-ocean-800', label: 'Azərbaycan Coğrafiyası' },
        'iqtisadi':    { badge: 'bg-amber-100 text-amber-800', label: 'İqtisadi Coğrafiya' },
        'imtahan':     { badge: 'bg-rose-100 text-rose-800',   label: 'Rəsmi imtahan' }
    };

    function countQuestions(cat) {
        if (typeof quizDatabase === 'undefined') return null;
        return quizDatabase.filter(q => q.cat === cat).length;
    }

    function plural(n) { return n + ' sual'; }

    function buildCard(t) {
        const st = STYLES[t.cat] || { badge: 'bg-slate-100 text-slate-700', label: 'Test' };
        const a = document.createElement('a');
        a.href = (typeof t.url === 'string' && /^quizzes\.html(\?[\w=&%-]*)?$/.test(t.url)) ? t.url : 'quizzes.html?cat=' + encodeURIComponent(t.cat);
        a.className = 'block bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-md hover:border-ocean-500/40 transition group';

        const top = document.createElement('div');
        top.className = 'flex items-center justify-between gap-2 mb-1.5';
        const badge = document.createElement('span');
        badge.className = 'px-2 py-0.5 rounded font-bold text-[10px] ' + st.badge;
        badge.textContent = st.label;
        top.appendChild(badge);
        const n = t.meta ? null : countQuestions(t.cat);
        if (t.meta) {
            const c = document.createElement('span');
            c.className = 'text-[11px] font-semibold text-slate-400';
            c.textContent = t.meta;
            top.appendChild(c);
        } else if (n !== null) {
            const c = document.createElement('span');
            c.className = 'text-[11px] font-semibold text-slate-400';
            c.textContent = plural(n);
            top.appendChild(c);
        }
        a.appendChild(top);

        const h = document.createElement('h3');
        h.className = 'text-sm font-bold text-slate-900 group-hover:text-ocean-600 transition';
        h.textContent = t.title;
        a.appendChild(h);

        if (t.description) {
            const p = document.createElement('p');
            p.className = 'text-[11px] text-slate-500 mt-1 line-clamp-2';
            p.textContent = t.description;
            a.appendChild(p);
        }

        const go = document.createElement('span');
        go.className = 'inline-block text-xs font-bold text-ocean-600 mt-2';
        go.textContent = 'Testə başla →';
        a.appendChild(go);
        return a;
    }

    fetch('data/tests.json?t=' + Date.now(), { cache: 'no-store' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(data => {
            const items = (Array.isArray(data.items) ? data.items : []).filter(t => t && t.title && t.cat).slice(0, 4);
            if (!items.length) throw new Error('boş');
            list.replaceChildren(...items.map(buildCard));
        })
        .catch(() => {
            list.innerHTML = '';
            const p = document.createElement('p');
            p.className = 'text-xs text-slate-500';
            p.append('Testlər yüklənmədi. ');
            const a = document.createElement('a');
            a.href = 'quizzes.html';
            a.className = 'font-bold text-ocean-600 hover:underline';
            a.textContent = 'Sınaq səhifəsinə keçin';
            p.appendChild(a);
            list.appendChild(p);
        });
})();
