// Sınaq imtahanları mühərriki (quizzes.html): KSQ, BSQ, MİQ
// Suallar js/exams-data.js-dədir (window.EXAMS). Nəticələr yalnız bu brauzerin localStorage-ində saxlanır.
(function () {
    'use strict';
    const EXAMS = window.EXAMS || {};
    const hub = document.getElementById('exam-hub');
    const runner = document.getElementById('exam-runner');
    if (!hub || !runner) return;

    const STORE_KEY = 'cografiya-exam-results';
    const LEVEL_STYLE = {
        'Asan': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
        'Orta': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
        'Peşəkar': 'bg-rose-500/15 text-rose-300 border-rose-500/30'
    };

    // ---------- köməkçilər ----------
    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    }
    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
    function fmtTime(sec) {
        sec = Math.max(0, Math.round(sec));
        const m = Math.floor(sec / 60), s = sec % 60;
        return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
    function fmtLimit(sec) { return sec ? Math.round(sec / 60) + ' dəq' : 'Limitsiz'; }
    function icons() { if (window.lucide) window.lucide.createIcons(); }

    function loadResults() {
        try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
    }
    function saveResult(id, entry) {
        try {
            const all = loadResults();
            const prev = all[id] || { attempts: 0, best: 0 };
            all[id] = {
                attempts: prev.attempts + 1,
                best: Math.max(prev.best || 0, entry.correct),
                bestPoints: Math.max(prev.bestPoints || 0, entry.earnedPoints || entry.correct),
                maxPoints: entry.maxPoints || entry.total,
                last: entry.correct,
                total: entry.total,
                passed: !!(prev.passed || entry.passed),
                date: new Date().toISOString()
            };
            localStorage.setItem(STORE_KEY, JSON.stringify(all));
        } catch (e) { /* məxfi rejim və ya dolu yaddaş: nəticə saxlanmır, imtahan işləyir */ }
    }

    // ---------- Hesab (Supabase): giriş edibsə nəticələr hesabda saxlanır ----------
    // `sb` js/auth.js-də yaradılır; auth.js yüklənməyibsə (və ya xəta olarsa) yalnız yerli saxlama işləyir.
    let remoteResults = null;   // { examId: {best,total,attempts,passed} } və ya null (qonaq / yüklənməyib)
    let remoteHistory = [];
    let lastRemoteError = null;

    async function getUser() {
        try {
            if (typeof sb === 'undefined') return null;
            const { data } = await sb.auth.getSession();
            return (data && data.session && data.session.user) || null;
        } catch (e) { return null; }
    }

    async function saveRemote(entry) {
        const user = await getUser();
        if (!user) return 'guest';
        try {
            const { error } = await sb.from('exam_results').insert({
                exam_id: entry.id, correct: entry.correct, total: entry.total,
                passed: entry.passed, time_used: Math.max(0, Math.round(entry.used))
            });
            if (error) { console.error('exam_results insert xətası:', error); lastRemoteError = error; return 'error'; }
            return 'saved';
        } catch (e) { console.error('exam_results insert xətası:', e); lastRemoteError = e; return 'error'; }
    }

    async function loadRemote() {
        const user = await getUser();
        if (!user) { remoteResults = null; remoteHistory = []; return; }
        try {
            const { data, error } = await sb.from('exam_results')
                .select('exam_id,correct,total,passed,time_used,created_at')
                .order('created_at', { ascending: false }).limit(300);
            if (error || !Array.isArray(data)) throw new Error('load');
            const agg = {};
            data.forEach(r => {
                const a = agg[r.exam_id] || (agg[r.exam_id] = { best: 0, total: r.total, attempts: 0, passed: false });
                a.attempts++; a.best = Math.max(a.best, r.correct); a.passed = a.passed || r.passed;
            });
            remoteResults = agg;
            remoteHistory = data.slice(0, 8);
        } catch (e) { remoteResults = null; remoteHistory = []; }
    }

    function shownResults() { return remoteResults || loadResults(); }

    // ---------- URL ----------
    function setUrl(examId) {
        try {
            const u = new URL(location.href);
            u.searchParams.delete('cat');
            if (group && !examId) u.searchParams.set('grade', group); else u.searchParams.delete('grade');
            if (examId) u.searchParams.set('exam', examId); else u.searchParams.delete('exam');
            history.replaceState(null, '', u.pathname + (u.search ? u.search : ''));
        } catch (e) { /* file:// və s. */ }
    }

    // ---------- SİNİF QRUPLARI ----------
    let group = new URLSearchParams(location.search).get('grade'); // açıq blok; null = blokların siyahısı
    const COLORS = [['#be185d', '#831843'], ['#0369a1', '#1e3a8a'], ['#047857', '#134e4a'], ['#6d28d9', '#4c1d95'], ['#c2410c', '#7c2d12']];

    const GREENS = { 6: '#bbf7d0', 7: '#86efac', 8: '#4ade80', 9: '#15803d', 10: '#166534', 11: '#14532d' };
    const LEVELS = { 'Asan': ['#15803d', '#166534'], 'Orta': ['#b45309', '#92400e'], 'Çətin': ['#991b1b', '#450a0a'] };

    function groupOf(ex) {
        const m = String(ex.title).match(/(\d{1,2})\s*-\s*\S{1,3}\s+sinif/i);
        const grade = Number(ex.grade || (m && m[1]));
        if (grade) return String(grade);
        if (/^MİQ/.test(ex.code)) return 'miq';
        if (/^Mövzu/.test(ex.kind)) return 'movzu';
        return 'diger';
    }
    const OTHER = { miq: 'MİQ sınaqları', movzu: 'Mövzu testləri', diger: 'Digər testlər' };
    function groupName(key) {
        if (OTHER[key]) return OTHER[key];
        const suffix = { 1: 'ci', 2: 'ci', 3: 'cü', 4: 'cü', 5: 'ci', 6: 'cı', 7: 'ci', 8: 'ci', 9: 'cu', 10: 'cu', 11: 'ci' }[key] || 'ci';
        return key + '-' + suffix + ' sinif';
    }
    // KSQ-lər öndə, sonra BSQ; hər biri nömrə sırası ilə
    function rank(ex) {
        const m = (ex.code + ' ' + ex.title).match(/(?:KSQ|BSQ)\D{0,3}(\d+)/);
        return (/^KSQ/.test(ex.code) ? 0 : /^BSQ/.test(ex.code) ? 1000 : 2000) + Number(ex.num || (m && m[1]) || 999);
    }

    function groupCard(key, list, i) {
        const a = el('button', 'color-card text-left flex flex-col items-start');
        a.type = 'button';
        a.style.padding = '1.25rem 1.5rem'; // imtahan kartlarından bir az yığcam
        const green = GREENS[key];
        if (green) a.style.backgroundColor = green;
        else a.style.backgroundImage = 'linear-gradient(140deg,' + COLORS[i % COLORS.length].join(',') + ')';
        a.addEventListener('click', () => openGroup(key));
        const count = {};
        list.forEach(ex => {
            const t = /^KSQ/.test(ex.code) ? 'KSQ' : /^BSQ/.test(ex.code) ? 'BSQ' : 'test';
            count[t] = (count[t] || 0) + 1;
        });
        a.append(
            el('h3', 'text-xl font-black text-white', groupName(key)),
            el('p', 'text-sm color-soft mt-1 mb-3', ['KSQ', 'BSQ', 'test'].filter(t => count[t]).map(t => count[t] + ' ' + t).join(', ')),
            el('span', 'home-game-go', 'Testlərə bax')
        );
        // açıq yaşıl fonda ağ yazı oxunmur
        if (Number(key) <= 8) [a.children[0], a.children[1]].forEach(n => { n.style.color = '#052e16'; });
        return a;
    }

    function openGroup(key) {
        group = key;
        try {
            const u = new URL(location.href);
            u.searchParams.set('grade', key);
            history.pushState(null, '', u.pathname + u.search);
        } catch (e) { /* file:// və s. */ }
        renderHub();
    }

    window.addEventListener('popstate', () => {
        // onbeforeunload yalnız imtahan davam edərkən təyin olunur
        if (window.onbeforeunload && !confirm('İmtahandan çıxsan, cavabların itəcək. Çıxmaq istəyirsən?')) return;
        group = new URLSearchParams(location.search).get('grade');
        renderHub();
    });

    // ---------- HUB ----------
    function renderHub() {
        stopTimer();
        state = null;
        window.onbeforeunload = null;
        setUrl(null);
        runner.classList.add('hidden');
        runner.replaceChildren();
        hub.classList.remove('hidden');

        const results = shownResults();
        const groups = new Map();
        Object.values(EXAMS).forEach(ex => {
            const key = groupOf(ex);
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(ex);
        });
        const open = groups.has(group);
        const list = open ? groups.get(group).slice().sort((a, b) => rank(a) - rank(b)) : [];
        const cards = list.map((ex, i) => {
            const r = results[ex.id];
            const a = el('button', 'exam-card color-card text-left');
            a.type = 'button';
            a.style.backgroundImage = 'linear-gradient(140deg,' + (LEVELS[ex.level] || COLORS[i % COLORS.length]).join(',') + ')';
            a.addEventListener('click', () => renderIntro(ex.id));

            const top = el('div', 'flex items-center justify-between mb-4');
            const ic = el('span', 'w-12 h-12 rounded-xl color-chip flex items-center justify-center text-2xl', ex.icon);
            ic.setAttribute('aria-hidden', 'true');
            top.append(ic, el('span', 'px-2.5 py-1 rounded-lg text-[10px] font-bold color-chip', ex.level));

            const code = el('div', 'text-[10px] font-black uppercase tracking-wider color-soft', ex.code + ' · ' + ex.kind);
            const h = el('h3', 'text-lg font-extrabold text-white mt-1', ex.title);
            const p = el('p', 'text-xs color-soft leading-relaxed mt-2 mb-4 flex-grow', ex.desc);

            const meta = el('div', 'grid grid-cols-3 gap-2 text-center border-t color-line pt-4');
            [[ex.questions.length, 'sual'], [fmtLimit(ex.time), 'vaxt'], [ex.pass + ' bal', 'keçid balı']].forEach(([v, l]) => {
                const c = el('div');
                c.append(el('strong', 'block text-sm text-white', String(v)), el('span', 'text-[10px] color-soft uppercase tracking-wide', l));
                meta.appendChild(c);
            });

            a.append(top, code, h, p, meta);

            if (r) {
                const b = el('div', 'mt-4 text-[11px] font-semibold rounded-lg px-3 py-2 ' + 'color-chip',
                    (r.passed ? '✓ Keçid balı əldə edilib · ' : '') + 'Ən yaxşı nəticə: ' + (r.bestPoints != null ? r.bestPoints + '/' + r.maxPoints + ' bal' : r.best + '/' + r.total) + ' · ' + r.attempts + ' cəhd');
                a.appendChild(b);
            }
            a.appendChild(el('span', 'mt-4 self-start home-game-go', 'İmtahana bax'));
            return a;
        });
        if (open) {
            const bar = el('div', 'col-span-full flex flex-wrap items-center gap-4');
            const back = el('button', 'px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 hover:text-white', '← Bütün siniflər');
            back.type = 'button';
            back.addEventListener('click', () => { group = null; renderHub(); });
            bar.append(back, el('h2', 'text-xl font-black text-white', groupName(group)));
            hub.replaceChildren(bar, ...cards);
        } else {
            const order = k => Number(k) || { miq: 100, movzu: 101, diger: 102 }[k];
            const tiles = el('div', 'col-span-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4');
            tiles.append(...[...groups.keys()].sort((a, b) => order(a) - order(b)).map((k, i) => groupCard(k, groups.get(k), i)));
            hub.replaceChildren(tiles);
        }
        renderHistory();
    }

    function renderHistory() {
        const box = document.getElementById('exam-history');
        if (!box) return;
        box.replaceChildren();
        if (hub.classList.contains('hidden')) return;
        if (!remoteResults) {
            const p = el('p', 'text-[11px] text-slate-500 text-center mt-6');
            p.append('Nəticələrinin hesabında saxlanması üçün ');
            const a = el('a', 'font-bold text-geo-400 hover:underline', 'daxil ol');
            a.href = 'giris.html?next=quizzes.html';
            p.append(a, ' və ya ');
            const b = el('a', 'font-bold text-geo-400 hover:underline', 'qeydiyyatdan keç');
            b.href = 'qeydiyyat.html';
            p.append(b, '.');
            box.appendChild(p);
            return;
        }
        if (!remoteHistory.length) {
            box.appendChild(el('p', 'text-[11px] text-slate-500 text-center mt-6', 'Hesabına bağlı nəticə hələ yoxdur. İlk imtahanı bitirdikdən sonra burada görünəcək.'));
            return;
        }
        const wrap = el('div', 'mt-8 bg-slate-800 border border-slate-700 rounded-2xl p-5');
        wrap.appendChild(el('h3', 'text-sm font-extrabold text-white mb-3', 'Son cəhdlərim'));
        const list = el('div', 'divide-y divide-slate-700');
        remoteHistory.forEach(r => {
            const ex = EXAMS[r.exam_id];
            const row = el('div', 'flex items-center justify-between gap-3 py-2 text-xs');
            const d = new Date(r.created_at);
            row.append(
                el('span', 'font-bold text-slate-200', (ex ? ex.code : r.exam_id.toUpperCase())),
                el('span', 'text-slate-500', isNaN(d) ? '' : d.toLocaleString('az-AZ', { dateStyle: 'short', timeStyle: 'short' })),
                el('span', 'font-black ' + (r.passed ? 'text-emerald-400' : 'text-rose-400'), r.correct + ' / ' + r.total + (r.passed ? ' ✓' : ''))
            );
            list.appendChild(row);
        });
        wrap.appendChild(list);
        box.appendChild(wrap);
    }

    // ---------- İNTRO ----------
    function renderIntro(id) {
        const ex = EXAMS[id];
        if (!ex) return renderHub();
        group = groupOf(ex);
        stopTimer();
        state = null;
        window.onbeforeunload = null;
        setUrl(id);
        hub.classList.add('hidden');
        runner.classList.remove('hidden');

        const box = el('div', 'bg-slate-800 border border-slate-700 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto');
        const back = el('button', 'text-xs font-bold text-slate-400 hover:text-white mb-5', '← ' + groupName(group));
        back.type = 'button';
        back.addEventListener('click', renderHub);

        const head = el('div', 'flex items-start gap-4 mb-5');
        const ic = el('span', 'w-14 h-14 shrink-0 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-3xl', ex.icon);
        ic.setAttribute('aria-hidden', 'true');
        const ht = el('div');
        ht.append(el('div', 'text-[10px] font-black uppercase tracking-wider text-geo-400', ex.code + ' · ' + ex.kind), el('h2', 'text-2xl font-black text-white mt-1', ex.title));
        head.append(ic, ht);

        const desc = el('p', 'text-sm text-slate-300 leading-relaxed mb-5', ex.desc);

        const facts = el('div', 'grid grid-cols-3 gap-3 mb-5');
        [[ex.questions.length, 'Sual sayı'], [fmtLimit(ex.time), 'Vaxt limiti'], [ex.pass + ' bal', 'Keçid balı']].forEach(([v, l]) => {
            const c = el('div', 'bg-slate-900 border border-slate-700 rounded-xl p-3 text-center');
            c.append(el('strong', 'block text-lg font-black text-white', String(v)), el('span', 'text-[10px] text-slate-500 uppercase tracking-wide', l));
            facts.appendChild(c);
        });

        const rules = el('ul', 'text-xs text-slate-400 space-y-1.5 mb-6 list-disc pl-5');
        ['Cavabı imtahan bitənə qədər dəyişə bilərsən; düzgün cavablar yalnız sonda göstərilir.',
         'Sualları keçib sonra qayıtmaq üçün nömrə lövhəsindən istifadə et.',
         ex.time ? 'Vaxt bitəndə imtahan avtomatik tamamlanır.' : 'Bu imtahanda vaxt limiti yoxdur.',
         'Klaviatura: 1–5 cavab seçir, ← → suallar arasında keçir.'
        ].forEach(t => rules.appendChild(el('li', '', t)));

        const hasImg = ex.questions.some(q => q.img);
        const start = el('button', 'w-full sm:w-auto px-8 py-3 bg-geo-600 hover:bg-geo-500 text-white font-bold text-sm rounded-xl transition shadow-lg', 'Testə başla →');
        start.type = 'button';
        start.addEventListener('click', () => startExam(id));

        box.append(back, head, desc, facts, rules);
        const r = shownResults()[id];
        if (r) box.appendChild(el('p', 'text-[11px] text-slate-400 mb-4', 'Əvvəlki ən yaxşı nəticən: ' + (r.bestPoints != null ? r.bestPoints + ' / ' + r.maxPoints + ' bal' : r.best + ' / ' + r.total) + ' (' + r.attempts + ' cəhd)'));
        if (hasImg) box.appendChild(el('p', 'text-[11px] text-slate-500 mb-4', 'Qeyd: bəzi suallar xəritə, diaqram və ya şəkil əsasındadır.'));
        const actions = el('div', 'flex flex-col sm:flex-row sm:items-center gap-3');
        actions.appendChild(start);
        if (typeof window.downloadExamDocx === 'function') {
            const dl = el('button', 'w-full sm:w-auto px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold text-sm rounded-xl transition border border-slate-600', '📄 Word-də yüklə (.docx)');
            dl.type = 'button';
            dl.title = 'Suallar, cavab kartı və cavab açarı ilə birlikdə Word faylı kimi yüklə';
            dl.addEventListener('click', () => window.downloadExamDocx(ex));
            actions.appendChild(dl);
        }
        box.appendChild(actions);
        runner.replaceChildren(box);
        box.scrollIntoView({ block: 'start', behavior: 'smooth' });
        icons();
    }

    // ---------- İMTAHAN ----------
    let state = null;
    let timerId = null;
    function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

    function startExam(id) {
        const ex = EXAMS[id];
        const order = ex.questions.map((_, i) => i);
        if (ex.shuffle) shuffle(order);
        state = {
            ex: ex, order: order, idx: 0,
            answers: new Array(order.length).fill(null), // order mövqeyinə görə seçilmiş variant
            startedAt: Date.now(), left: ex.time || 0, confirming: false
        };
        window.onbeforeunload = e => { e.preventDefault(); e.returnValue = ''; };
        if (ex.time) {
            stopTimer();
            timerId = setInterval(tick, 1000);
        }
        renderQuestion();
    }

    function tick() {
        if (!state) return stopTimer();
        const used = Math.floor((Date.now() - state.startedAt) / 1000);
        state.left = state.ex.time - used;
        const t = document.getElementById('exam-timer');
        if (t) {
            t.textContent = fmtTime(state.left);
            t.className = 'px-3 py-1 rounded-lg text-xs font-black tabular-nums ' +
                (state.left <= 60 ? 'bg-rose-500/20 text-rose-300' : state.left <= 180 ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-900 text-slate-200');
        }
        if (state.left <= 0) finishExam(true);
    }

    function answeredCount() { return state.answers.filter(a => a !== null).length; }

    function renderQuestion() {
        const st = state, ex = st.ex;
        const q = ex.questions[st.order[st.idx]];
        const total = st.order.length;

        const card = el('div', 'bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl p-5 sm:p-8 max-w-3xl mx-auto');

        // üst sətir
        const top = el('div', 'flex items-center justify-between gap-3 mb-3');
        top.appendChild(el('div', 'text-xs font-bold text-slate-400', ex.code + ' · Sual ' + (st.idx + 1) + ' / ' + total));
        const right = el('div', 'flex items-center gap-2');
        right.appendChild(el('span', 'text-[11px] font-semibold text-slate-500', 'Cavablanıb: ' + answeredCount() + '/' + total));
        if (ex.time) {
            const t = el('span', 'px-3 py-1 rounded-lg text-xs font-black tabular-nums bg-slate-900 text-slate-200', fmtTime(st.left));
            t.id = 'exam-timer';
            t.setAttribute('role', 'timer');
            right.appendChild(t);
        }
        top.appendChild(right);

        const track = el('div', 'w-full bg-slate-700 h-2 rounded-full mb-5 overflow-hidden');
        const fill = el('div', 'bg-gradient-to-r from-ocean-500 to-geo-500 h-full transition-all duration-300');
        fill.style.width = ((answeredCount() / total) * 100) + '%';
        track.appendChild(fill);

        // sual mətni və şəkil
        const qt = el('h3', 'text-base sm:text-lg font-extrabold text-white mb-4 whitespace-pre-line leading-relaxed', q.q);
        card.append(top, track, qt);
        if (q.img) {
            const fig = el('div', 'mb-5');
            const img = document.createElement('img');
            img.src = q.img;
            img.alt = 'Sual ' + (st.idx + 1) + ' üçün şəkil';
            img.loading = 'lazy';
            img.className = 'block max-w-full h-auto mx-auto rounded-lg bg-white';
            img.addEventListener('error', () => {
                fig.replaceChildren(el('p', 'text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2', 'Bu sualın şəkli yüklənmədi (' + q.img + '). Şəkil faylını həmin ünvana əlavə edin.'));
            });
            fig.appendChild(img);
            card.appendChild(fig);
        }

        // variantlar
        const opts = el('div', 'space-y-2.5 mb-6');
        opts.setAttribute('role', 'radiogroup');
        opts.setAttribute('aria-label', 'Cavab variantları');
        q.opts.forEach((o, i) => {
            const chosen = st.answers[st.idx] === i;
            const b = el('button', 'w-full text-left p-3.5 sm:p-4 rounded-xl border text-xs sm:text-sm font-semibold transition flex gap-3 items-start ' +
                (chosen ? 'border-geo-500 bg-geo-900/40 text-white' : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'));
            b.type = 'button';
            b.setAttribute('role', 'radio');
            b.setAttribute('aria-checked', String(chosen));
            b.append(el('span', 'shrink-0 w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center ' + (chosen ? 'bg-geo-500 text-white' : 'bg-slate-700 text-slate-300'), String.fromCharCode(65 + i)), el('span', 'pt-0.5', o));
            b.addEventListener('click', () => { st.answers[st.idx] = (st.answers[st.idx] === i ? null : i); st.confirming = false; renderQuestion(); });
            opts.appendChild(b);
        });
        card.appendChild(opts);

        // naviqasiya
        const nav = el('div', 'flex items-center justify-between gap-3 pt-4 border-t border-slate-700');
        const prev = el('button', 'px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl text-xs font-bold text-slate-200 transition disabled:opacity-40 disabled:cursor-not-allowed', '← Əvvəlki');
        prev.type = 'button'; prev.disabled = st.idx === 0;
        prev.addEventListener('click', () => go(st.idx - 1));
        const last = st.idx === total - 1;
        const next = el('button', 'px-6 py-2.5 rounded-xl text-xs font-bold text-white transition shadow-lg ' + (last ? 'bg-ocean-600 hover:bg-ocean-500' : 'bg-geo-600 hover:bg-geo-500'), last ? 'Bitir' : 'Növbəti →');
        next.type = 'button';
        next.addEventListener('click', () => last ? requestFinish() : go(st.idx + 1));
        nav.append(prev, next);
        card.appendChild(nav);

        // bitirmə təsdiqi
        if (st.confirming) {
            const left = total - answeredCount();
            const c = el('div', 'mt-4 p-4 rounded-xl border border-amber-500/40 bg-amber-500/10');
            c.appendChild(el('p', 'text-xs text-amber-200 font-semibold mb-3', left ? left + ' sual cavabsız qalıb. Yenə də imtahanı bitirmək istəyirsən?' : 'İmtahanı bitirmək istəyirsən?'));
            const row = el('div', 'flex gap-2');
            const yes = el('button', 'px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-xl text-xs font-black', 'Bəli, bitir');
            yes.type = 'button'; yes.addEventListener('click', () => finishExam(false));
            const no = el('button', 'px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl text-xs font-bold', 'Davam et');
            no.type = 'button'; no.addEventListener('click', () => { st.confirming = false; renderQuestion(); });
            row.append(yes, no); c.appendChild(row);
            card.appendChild(c);
        }

        // nömrə lövhəsi
        const grid = el('div', 'mt-6 pt-4 border-t border-slate-700');
        grid.appendChild(el('div', 'text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2', 'Suallar'));
        const cells = el('div', 'flex flex-wrap gap-1.5');
        st.order.forEach((_, i) => {
            const done = st.answers[i] !== null, cur = i === st.idx;
            const c = el('button', 'w-8 h-8 rounded-lg text-[11px] font-bold transition border ' +
                (cur ? 'bg-geo-600 border-geo-400 text-white' : done ? 'bg-slate-700 border-geo-500/50 text-geo-300' : 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-700'), String(i + 1));
            c.type = 'button';
            c.setAttribute('aria-label', 'Sual ' + (i + 1) + (done ? ' (cavablanıb)' : ''));
            if (cur) c.setAttribute('aria-current', 'step');
            c.addEventListener('click', () => go(i));
            cells.appendChild(c);
        });
        grid.appendChild(cells);
        const quit = el('button', 'mt-4 text-[11px] font-semibold text-slate-500 hover:text-rose-300', 'İmtahandan çıx (nəticə hesablanmayacaq)');
        quit.type = 'button';
        quit.addEventListener('click', () => { if (confirm('İmtahandan çıxsan, cavabların itəcək. Çıxmaq istəyirsən?')) renderHub(); });
        grid.appendChild(quit);
        card.appendChild(grid);

        runner.replaceChildren(card);
        if (ex.time) tick();
    }

    function go(i) {
        if (!state || i < 0 || i >= state.order.length) return;
        state.idx = i; state.confirming = false;
        renderQuestion();
        runner.scrollIntoView({ block: 'start' });
    }

    function requestFinish() { state.confirming = true; renderQuestion(); }

    // ---------- NƏTİCƏ ----------
    function finishExam(timedOut) {
        if (!state) return;
        stopTimer();
        window.onbeforeunload = null;
        const st = state, ex = st.ex;
        const total = st.order.length;
        const rows = st.order.map((qi, pos) => {
            const q = ex.questions[qi];
            return { n: pos + 1, q: q, picked: st.answers[pos], ok: st.answers[pos] === q.ans };
        });
        const correct = rows.filter(r => r.ok).length;
        const pointValue = q => Math.max(1, Number(q.pts) || 1);
        const maxPoints = rows.reduce((sum, r) => sum + pointValue(r.q), 0);
        const earnedPoints = rows.reduce((sum, r) => sum + (r.ok ? pointValue(r.q) : 0), 0);
        const passed = earnedPoints >= ex.pass;
        const used = Math.min(Math.floor((Date.now() - st.startedAt) / 1000), ex.time || Infinity);
        saveResult(ex.id, { correct: correct, total: total, earnedPoints: earnedPoints, maxPoints: maxPoints, passed: passed });
        renderResult({ ex: ex, rows: rows, correct: correct, total: total, earnedPoints: earnedPoints, maxPoints: maxPoints, passed: passed, used: used, timedOut: !!timedOut });
        state = null;
        saveRemote({ id: ex.id, correct: correct, total: total, passed: passed, used: used }).then(status => {
            const n = document.getElementById('exam-save-status');
            if (n) {
                const T = {
                    saved: ['✓ Nəticə hesabına yazıldı.', 'text-emerald-300'],
                    guest: ['Nəticənin hesabında qalması üçün giriş et.', 'text-slate-400'],
                    error: ['Nəticəni hesaba yazmaq alınmadı. Nəticə yalnız bu cihazda saxlanıb.', 'text-amber-300']
                }[status];
                n.textContent = T[0]; n.className = 'text-[11px] mt-3 ' + T[1];
                if (status === 'error' && lastRemoteError) {
                    const c = lastRemoteError.code || '', m = String(lastRemoteError.message || '');
                    const hint = (c === 'PGRST205' || c === '42P01' || /exam_results/.test(m) && /not find|does not exist/i.test(m))
                        ? ' Səbəb: Supabase-də exam_results cədvəli yaradılmayıb.'
                        : (c === '42501' || /row-level security/i.test(m)) ? ' Səbəb: yazma icazəsi (RLS siyasəti) yoxdur.'
                        : (m ? ' Səbəb: ' + m : '');
                    n.textContent += hint;
                }
                if (status === 'guest') {
                    n.append(' ');
                    const a = el('a', 'font-bold text-geo-400 hover:underline', 'Giriş');
                    a.href = 'giris.html?next=quizzes.html';
                    n.append(a, ' / ');
                    const b = el('a', 'font-bold text-geo-400 hover:underline', 'Qeydiyyat');
                    b.href = 'qeydiyyat.html';
                    n.append(b);
                }
            }
            if (status === 'saved') loadRemote();
        });
    }

    function renderResult(r) {
        const ex = r.ex;
        const pct = r.maxPoints ? Math.round((r.earnedPoints / r.maxPoints) * 100) : 0;
        const wrap = el('div', 'max-w-3xl mx-auto space-y-5');

        const card = el('div', 'bg-slate-800 border border-slate-700 rounded-2xl p-6 sm:p-8 text-center');
        const badge = el('div', 'w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl border ' +
            (r.passed ? 'bg-emerald-500/15 border-emerald-500/40' : 'bg-rose-500/15 border-rose-500/40'), r.passed ? '🏆' : '📚');
        badge.setAttribute('aria-hidden', 'true');
        card.append(badge,
            el('div', 'text-[10px] font-black uppercase tracking-wider text-geo-400', ex.code + ' · ' + ex.title),
            el('h2', 'text-2xl font-black text-white mt-1', r.passed ? 'Keçid balını topladın!' : 'Bu dəfə keçid balına çatmadı'));
        if (r.timedOut) card.appendChild(el('p', 'text-xs text-amber-300 mt-1', 'Vaxt bitdi, imtahan avtomatik tamamlandı.'));
        card.appendChild(el('div', 'text-5xl font-black mt-4 ' + (r.passed ? 'text-emerald-400' : 'text-rose-400'), r.earnedPoints + ' / ' + r.maxPoints + ' bal'));
        card.appendChild(el('p', 'text-xs text-slate-400 mt-1', pct + '% · ' + r.correct + '/' + r.total + ' düzgün · keçid balı ' + ex.pass + ' · sərf olunan vaxt ' + fmtTime(r.used)));
        card.appendChild(el('p', 'text-sm text-slate-300 leading-relaxed mt-4 max-w-xl mx-auto', r.passed ? ex.passMsg : ex.failMsg));
        const sv = el('p', 'text-[11px] mt-3 text-slate-500', 'Nəticə yoxlanılır...');
        sv.id = 'exam-save-status';
        card.appendChild(sv);

        const actions = el('div', 'flex flex-wrap justify-center gap-3 mt-6');
        const again = el('button', 'px-6 py-3 bg-geo-600 hover:bg-geo-500 text-white font-bold text-xs rounded-xl transition shadow-lg', 'Yenidən cəhd et');
        again.type = 'button'; again.addEventListener('click', () => startExam(ex.id));
        const all = el('button', 'px-6 py-3 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold text-xs rounded-xl transition', 'Bütün imtahanlar');
        all.type = 'button'; all.addEventListener('click', renderHub);
        actions.append(again, all);
        card.appendChild(actions);
        wrap.appendChild(card);

        // cavabların təhlili
        const rev = el('div', 'bg-slate-800 border border-slate-700 rounded-2xl p-5 sm:p-6');
        const bar = el('div', 'flex flex-wrap items-center justify-between gap-3 mb-4');
        bar.appendChild(el('h3', 'text-base font-extrabold text-white', 'Cavabların təhlili'));
        const filt = el('div', 'flex gap-2');
        const list = el('div', 'space-y-3');
        function paint(mode) {
            [fa, fw].forEach(b => { const on = b.dataset.mode === mode; b.setAttribute('aria-pressed', String(on)); b.className = 'px-3 py-1.5 rounded-lg text-[11px] font-bold transition ' + (on ? 'bg-geo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'); });
            const shown = mode === 'wrong' ? r.rows.filter(x => !x.ok) : r.rows;
            if (!shown.length) { list.replaceChildren(el('p', 'text-xs text-emerald-300', 'Səhv cavab yoxdur. Əla nəticə!')); return; }
            list.replaceChildren(...shown.map(reviewItem));
        }
        const fa = el('button', '', 'Hamısı'); fa.type = 'button'; fa.dataset.mode = 'all'; fa.addEventListener('click', () => paint('all'));
        const fw = el('button', '', 'Yalnız səhvlər (' + r.rows.filter(x => !x.ok).length + ')'); fw.type = 'button'; fw.dataset.mode = 'wrong'; fw.addEventListener('click', () => paint('wrong'));
        filt.append(fa, fw); bar.appendChild(filt);
        rev.append(bar, list);
        wrap.appendChild(rev);
        paint(r.rows.some(x => !x.ok) ? 'wrong' : 'all');

        runner.replaceChildren(wrap);
        runner.scrollIntoView({ block: 'start', behavior: 'smooth' });
        icons();
    }

    function reviewItem(x) {
        const box = el('div', 'rounded-xl border p-4 ' + (x.ok ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-rose-500/30 bg-rose-500/5'));
        box.appendChild(el('div', 'text-[11px] font-bold mb-1 ' + (x.ok ? 'text-emerald-300' : 'text-rose-300'), (x.ok ? '✓ Düzgün' : (x.picked === null ? '✕ Cavabsız' : '✕ Yanlış')) + ' · Sual ' + x.n));
        box.appendChild(el('p', 'text-xs sm:text-sm text-slate-100 font-semibold whitespace-pre-line leading-relaxed', x.q.q));
        if (x.q.img) {
            const img = document.createElement('img');
            img.src = x.q.img; img.alt = 'Sual ' + x.n + ' üçün şəkil'; img.loading = 'lazy';
            img.className = 'block max-w-full h-auto mt-3 rounded-lg bg-white max-h-72 mx-auto';
            img.addEventListener('error', () => img.remove());
            box.appendChild(img);
        }
        const o = el('div', 'mt-3 space-y-1 text-xs');
        if (!x.ok && x.picked !== null) o.appendChild(el('div', 'text-rose-300', 'Sənin cavabın: ' + String.fromCharCode(65 + x.picked) + ') ' + x.q.opts[x.picked]));
        o.appendChild(el('div', 'text-emerald-300', 'Düzgün cavab: ' + String.fromCharCode(65 + x.q.ans) + ') ' + x.q.opts[x.q.ans]));
        box.appendChild(o);
        if (x.q.exp) box.appendChild(el('p', 'text-[11px] text-slate-400 mt-2', x.q.exp));
        return box;
    }

    // ---------- Klaviatura ----------
    document.addEventListener('keydown', e => {
        if (!state || e.ctrlKey || e.metaKey || e.altKey) return;
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        const q = state.ex.questions[state.order[state.idx]];
        if (e.key >= '1' && e.key <= '9') {
            const i = Number(e.key) - 1;
            if (i < q.opts.length) { state.answers[state.idx] = i; state.confirming = false; renderQuestion(); }
        } else if (e.key === 'ArrowRight') { go(state.idx + 1); }
        else if (e.key === 'ArrowLeft') { go(state.idx - 1); }
    });

    // ---------- Başlanğıc ----------
    // auth.js (defer) bu skriptdən sonra işləyir; DOMContentLoaded-də hesab nəticələrini yükləyib kartları yeniləyirik
    document.addEventListener('DOMContentLoaded', () => {
        loadRemote().then(() => { if (!state && !hub.classList.contains('hidden')) { const keep = location.href; renderHub(); try { history.replaceState(null, '', keep); } catch (e) { /* ignore */ } } });
    });
    const params = new URLSearchParams(location.search);
    const wantExam = params.get('exam');
    if (wantExam && EXAMS[wantExam]) renderIntro(wantExam); else renderHub();

    // js/dynamic.js: admin panelindən əlavə edilən imtahanlar yükləndikdə siyahını yenilə (cari imtahan açıqdırsa toxunma)
    document.addEventListener('exams-dynamic', () => {
        if (state || hub.classList.contains('hidden')) return;
        if (wantExam && EXAMS[wantExam]) renderIntro(wantExam); else renderHub();
    });
})();
