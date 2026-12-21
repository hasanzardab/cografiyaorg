// Yarış alqoritmləri (brauzersiz də işləyir)
(function (root) {
    function shuffle(list, rnd) {
        const a = list.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor((rnd || Math.random)() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }
    // Güclüdən zəifə sıralayır; balı olmayan orta sayılır. Heç kimin balı yoxdursa təsadüfi.
    function rank(ids, scores, rnd) {
        const known = ids.filter(id => Number.isFinite(scores[id]));
        const mean = known.length ? known.reduce((s, id) => s + scores[id], 0) / known.length : 0;
        const val = id => Number.isFinite(scores[id]) ? scores[id] : mean;
        return { list: shuffle(ids, rnd).sort((a, b) => val(b) - val(a)), known: known.length > 0 };
    }
    // Cütlər: yuxarı yarının 1-cisi aşağı yarının 1-cisi ilə. Tək saydırsa, axırıncı nəfər sonuncu cütə qoşulur.
    function pairs(ids, scores, rnd) {
        const r = rank(ids, scores || {}, rnd);
        const half = Math.floor(r.list.length / 2);
        const out = {};
        r.list.forEach((id, i) => {
            const n = half === 0 ? 0 : (i < half ? i : Math.min(i - half, half - 1));
            out[id] = 'Cüt ' + (n + 1);
        });
        return out;
    }
    // Qruplar: "ilan" qaydası A B C D, D C B A, ...
    function groups(ids, count, scores, rnd) {
        const k = Math.max(1, Math.min(Math.floor(count) || 1, ids.length));
        const out = {};
        rank(ids, scores || {}, rnd).list.forEach((id, i) => {
            const pos = i % k;
            out[id] = 'Qrup ' + ((Math.floor(i / k) % 2 ? k - 1 - pos : pos) + 1);
        });
        return out;
    }
    // Mətndən suallar: sual sətri, variantlar "A) ...", düzgün variantın əvvəlində *, suallar arasında boş sətir.
    function parseQuestions(text) {
        return String(text).replace(/\r/g, '').split(/\n\s*\n/).map(b => b.trim()).filter(Boolean).map((block, n) => {
            const q = [], opts = [];
            let ans = -1, marks = 0;
            block.split('\n').forEach(line => {
                const m = line.match(/^\s*(\*)?\s*([A-Fa-f])\)\s*(.+)$/);
                if (m) {
                    if (m[1]) { ans = opts.length; marks++; }
                    opts.push(m[3].trim());
                } else if (!opts.length) q.push(line.trim());
                else opts[opts.length - 1] += ' ' + line.trim();
            });
            if (!q.length || opts.length < 2 || opts.length > 6 || marks !== 1) {
                throw new Error((n + 1) + '-ci sualı yoxlayın: sual mətni, 2-6 variant və düz bir * olmalıdır.');
            }
            return { q: q.join('\n').replace(/^\d+[.)]\s*/, ''), opts, ans };
        });
    }
    const api = { shuffle, pairs, groups, parseQuestions };
    if (typeof module !== 'undefined') module.exports = api;
    else root.YarisCore = api;
})(this);
