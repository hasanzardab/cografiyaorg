// Tətbiqdə həll edilən bütün testlər (sınaq, mövzu, mini-test). Mənbə: progress_get (app_progress cədvəli).
(() => {
    const box = document.getElementById('app-results');
    const list = document.getElementById('app-results-list');
    const note = document.getElementById('app-results-note');
    if (!box || typeof sb === 'undefined') return;

    async function load() {
        const { data: s } = await sb.auth.getSession();
        if (!s || !s.session) { box.hidden = true; return; }
        box.hidden = false;
        note.textContent = 'Yüklənir…';
        const { data, error } = await sb.rpc('progress_get');
        list.textContent = '';
        if (error) {
            console.warn('[progress_get]', error.message);
            note.textContent = 'Nəticələri yükləmək alınmadı.';
            return;
        }
        const results = (data && Array.isArray(data.results) ? data.results : [])
            .slice().sort((a, b) => b.timestamp - a.timestamp);
        note.textContent = results.length
            ? 'Cəmi: ' + results.length + ' (son 60 nəticə saxlanılır)'
            : 'Hələ nəticə yoxdur. Tətbiqdə eyni hesabla daxil olub test həll edin.';
        results.forEach(r => {
            const info = el('div');
            info.append(
                el('p', 'text-sm font-semibold text-slate-700', r.title || 'Test'),
                el('p', 'text-xs text-slate-500', new Date(r.timestamp).toLocaleString('az-AZ'))
            );
            const row = el('li', 'flex items-center justify-between gap-3 border-t border-slate-200 py-3');
            row.append(info, el('span', 'text-sm font-bold text-geo-700', (r.correct || 0) + ' / ' + r.total));
            list.appendChild(row);
        });
    }

    load();
})();
