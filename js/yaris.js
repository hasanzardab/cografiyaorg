// Yarışlar səhifəsi: müəllim paneli və şagird ekranı. auth.js-dəki "sb" və el() istifadə olunur.
(function () {
    const app = document.getElementById('yaris-app');
    const Core = window.YarisCore;
    const MODES = { ferdi: 'Fərdi', cut: 'Cütlərlə', qrup: 'Qruplarla', mekteb: 'Məktəblərarası' };
    const STATUS = { lobby: 'gözləyir', running: 'gedir', finished: 'bitib' };
    const ERRORS = {
        NOTFOUND: 'Yarış tapılmadı. Kodu yoxlayın.', STARTED: 'Yarış artıq başlayıb.', NICK: 'Ad 40 simvoldan uzun olmamalıdır.',
        TAKEN: 'Bu ad artıq götürülüb, başqasını yazın.', SCHOOL: 'Məktəbi seçin.', FULL: 'Yarışda yer qalmayıb.',
        SCHOOLS: 'Ən azı 2 fərqli məktəb yazın.', QUESTIONS: 'Sualları yoxlayın (1-100 sual, hər birində 2-6 variant).',
        TITLE: 'Yarışın adını yazın.', EMPTY: 'Hələ heç kim qoşulmayıb.', TEAMS: 'Əvvəlcə komandaları yaradın (yeni qoşulan varsa, yenidən).',
        LIMIT: 'Yarış sayı həddinə çatıb, köhnələri silin.', CLOSED: 'Vaxt bitib.', AUTH: 'Daxil olun.'
    };
    const KEY = 'yaris-token';
    const BTN = 'rounded-xl bg-geo-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50';
    const BTN2 = 'rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700';
    const INPUT = 'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900';
    const CARD = 'rounded-2xl border border-slate-200 bg-white p-5 sm:p-6';

    let timer = null, run = 0;

    const store = {
        get() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } },
        set(v) { try { v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY); } catch (e) {} }
    };
    async function rpc(name, args) {
        const { data, error } = await sb.rpc(name, args);
        if (error) {
            const code = Object.keys(ERRORS).find(k => error.message === k);
            const e = new Error(code ? ERRORS[code] : 'Xəta baş verdi. İnterneti yoxlayıb yenidən cəhd edin.');
            e.code = code;
            throw e;
        }
        return data;
    }
    function h(tag, cls, text, attrs, kids) {
        const n = el(tag, cls, null, attrs);
        if (text !== null && text !== undefined) n.textContent = text;
        (kids || []).forEach(k => k && n.appendChild(k));
        return n;
    }
    function button(text, onClick, cls) {
        const b = h('button', cls || BTN, text, { type: 'button' });
        b.addEventListener('click', async () => {
            b.disabled = true;
            try { await onClick(); } catch (e) { note(e.message); }
            b.disabled = false;
        });
        return b;
    }
    function field(label, control) {
        return h('label', 'block text-sm font-semibold text-slate-700', label, null, [h('div', 'mt-1', null, null, [control])]);
    }
    function note(text) {
        let n = document.getElementById('yaris-msg');
        n.textContent = text || '';
        n.hidden = !text;
    }
    // Yeni ekran: köhnə taymer dayanır, gecikmiş cavablar nəzərə alınmır
    function screen(...nodes) {
        clearTimeout(timer);
        run++;
        note('');
        app.replaceChildren(...nodes.filter(Boolean));
        return run;
    }
    function poll(id, fn, ms) {
        const tick = async () => {
            if (id !== run) return;
            try { await fn(); } catch (e) {
                if (id !== run) return;
                note(e.message);
                if (e.code === 'NOTFOUND') { store.set(null); return; }
            }
            if (id === run) timer = setTimeout(tick, ms);
        };
        tick();
    }
    const clock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

    function table(head, rows) {
        return h('div', 'overflow-x-auto', null, null, [h('table', 'w-full text-sm text-slate-700', null, null, [
            h('thead', null, null, null, [h('tr', null, null, null, head.map(t => h('th', 'border-b border-slate-200 py-2 pr-3 text-left', t)))]),
            h('tbody', null, null, null, rows.map(r => h('tr', null, null, null, r.map(c => h('td', 'border-b border-slate-100 py-2 pr-3', String(c))))))
        ])]);
    }
    function boardView(mode, board, total) {
        const box = h('div', 'space-y-5');
        const title = t => h('h3', 'text-lg font-black text-slate-900', t);
        if (mode === 'cut' || mode === 'qrup') {
            box.append(title('Komandalar'), table(['#', 'Komanda', 'Üzvlər', 'Bal'],
                board.teams.map((t, i) => [i + 1, t.name, t.members.join(', '), t.score])));
        }
        if (mode === 'mekteb') {
            box.append(title('Məktəblər'), table(['#', 'Məktəb', 'Hesaba alınan', 'Bal'],
                board.schools.map((s, i) => [i + 1, s.name, s.counted + ' nəfər', s.score])));
        }
        box.append(title('Fərdi nəticələr'), table(['#', 'Ad', 'Düzgün', total ? 'İmtahan balı (100-dən)' : null, 'Yarış balı'].filter(c => c !== null),
            board.players.map((p, i) => [i + 1, p.school ? p.nick + ' (' + p.school + ')' : p.nick,
                total ? p.correct + ' / ' + total : p.correct,
                total ? Math.round(p.correct * 100 / total) : null, p.score].filter(c => c !== null))));
        return box;
    }

    // ---------- Başlanğıc ----------
    function home() {
        const code = h('input', INPUT, null, { inputmode: 'numeric', maxlength: '6', placeholder: '6 rəqəmli kod', autocomplete: 'off' });
        code.value = (new URLSearchParams(location.search).get('kod') || '').replace(/\D/g, '').slice(0, 6);
        screen(h('div', 'grid gap-5 md:grid-cols-2', null, null, [
            h('section', CARD + ' space-y-3', null, null, [
                h('h2', 'text-xl font-black text-slate-900', 'Şagird'),
                field('Yarış kodu', code),
                button('Davam et', () => joinForm(code.value.trim()))
            ]),
            h('section', CARD + ' space-y-3', null, null, [
                h('h2', 'text-xl font-black text-slate-900', 'Müəllim'),
                h('p', 'text-sm text-slate-600', 'Fərdi, cütlərlə, qruplarla və ya məktəblərarası yarış yaradın.'),
                button('Müəllim paneli', teacher)
            ])
        ]));
    }

    // Şagird: kod sahəsi ekranın ortasında
    function student() {
        const code = h('input', INPUT + ' text-center text-3xl font-black tracking-widest', null, { inputmode: 'numeric', maxlength: '6', placeholder: '000000', autocomplete: 'off', 'aria-label': '6 rəqəmli yarış kodu' });
        code.value = (new URLSearchParams(location.search).get('kod') || '').replace(/\D/g, '').slice(0, 6);
        screen(h('div', 'flex items-center justify-center', null, null, [
            h('section', CARD + ' w-full max-w-md space-y-4 text-center', null, null, [
                h('h2', 'text-xl font-black text-slate-900', 'Müəllimin verdiyi kodu yazın'),
                code,
                button('Davam et', () => joinForm(code.value.trim()))
            ])
        ]));
        app.firstChild.style.minHeight = '55vh';
    }

    // Gözləmə pəncərəsində sayt və imtahan haqqında məlumat
    function waitingInfo(s) {
        const block = (title, items) => h('section', CARD + ' space-y-2', null, null, [
            h('h3', 'text-base font-black text-slate-900', title),
            h('ul', 'list-disc pl-5 space-y-1 text-sm text-slate-600', null, null, items.map(t => h('li', '', t)))
        ]);
        return h('div', 'grid gap-4 md:grid-cols-2 text-left', null, null, [
            block('İmtahan haqqında', [
                s.title + ' — ' + MODES[s.mode] + ' yarış.',
                'Müəllim başladan kimi suallar bu ekranda açılacaq.',
                'Hər suala bir dəfə cavab verilir, seçimi dəyişmək olmur.',
                'Düzgün və tez cavab daha çox bal gətirir.'
            ]),
            block('Cografiya.org haqqında', [
                'Azərbaycan dilində coğrafiya saytıdır.',
                'Siniflər üzrə KSQ və BSQ testləri, MİQ sınaqları var.',
                'İnteraktiv xəritələr və coğrafiya oyunları var.',
                'Məqalələr və video dərslərlə mövzuları təkrar etmək olar.'
            ])
        ]);
    }

    // Kodu və linki kopyalamaq / paylaşmaq
    function sharePanel(code) {
        const link = location.origin + location.pathname + '?kod=' + code;
        const msg = 'Coğrafiya yarışına qoşul. Kod: ' + code;
        const copy = (label, value) => {
            const b = button(label, async () => {
                try { await navigator.clipboard.writeText(value); }
                catch (e) { window.prompt('Kopyalayın:', value); return; }
                b.textContent = '✓ Kopyalandı';
                setTimeout(() => { b.textContent = label; }, 1500);
            }, BTN2);
            return b;
        };
        const share = navigator.share
            ? button('📤 Paylaş', async () => {
                try { await navigator.share({ title: 'Coğrafiya yarışı', text: msg, url: link }); }
                catch (e) { if (e.name !== 'AbortError') throw e; }
            }, BTN2)
            : null;
        const out = (label, href) => h('a', BTN2, label, { href: href, target: '_blank', rel: 'noopener' });
        return h('div', 'space-y-2', null, null, [
            h('p', 'text-sm text-slate-600 break-all', 'Şagird linki: ' + link),
            h('div', 'flex flex-wrap gap-2', null, null, [
                copy('📋 Kodu kopyala', code), copy('🔗 Linki kopyala', link), share,
                out('WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(msg + ' ' + link)),
                out('Telegram', 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(msg))
            ])
        ]);
    }

    // ---------- Şagird ----------
    async function joinForm(code) {
        const info = await rpc('yaris_join', { p_code: code });
        const nick = h('input', INPUT, null, { maxlength: '40', autocomplete: 'off' });
        let school = null;
        if (info.mode === 'mekteb') {
            school = h('select', INPUT, null, null, [h('option', null, 'Seçin', { value: '' }),
                ...info.schools.map(s => h('option', null, s, { value: s }))]);
        }
        screen(h('section', CARD + ' mx-auto max-w-md space-y-3', null, null, [
            h('h2', 'text-xl font-black text-slate-900', info.title),
            h('p', 'text-sm text-slate-600', MODES[info.mode] + ' yarış'),
            field('Adınız və ya ləqəbiniz', nick),
            school && field('Məktəbiniz', school),
            h('p', 'text-xs text-slate-500', 'Soyad, telefon və digər şəxsi məlumat yazmayın.'),
            button('Qoşul', async () => {
                if (!nick.value.trim()) return note('Ad yazın.');
                const r = await rpc('yaris_join', { p_code: code, p_nick: nick.value, p_school: school ? school.value : null });
                store.set(r.token);
                player(r.token);
            })
        ]));
    }

    function player(token) {
        const box = h('section', CARD + ' mx-auto max-w-2xl space-y-4');
        const id = screen(box);
        let shown = '', order = null, deadline = 0, answered = null, clockEl = null, done = false;
        const leave = () => button('Çıx', () => { store.set(null); home(); }, BTN2);

        function question(s) {
            if (!order) order = Core.shuffle(s.questions.map((_, i) => i));
            const left = order.filter(i => !answered.has(i));
            clockEl = h('span', 'text-lg font-black text-geo-600', clock(Math.max(0, Math.ceil((deadline - Date.now()) / 1000))));
            const head = h('div', 'flex items-center justify-between', null, null, [
                h('span', 'text-sm font-semibold text-slate-600', Math.min(answered.size + 1, order.length) + ' / ' + order.length), clockEl]);
            if (!left.length) {
                box.replaceChildren(head, h('p', 'text-slate-700', 'Bütün sualları cavabladınız. Nəticələr yarış bitəndə görünəcək.'));
                return;
            }
            const qi = left[0], q = s.questions[qi];
            const img = q.img && /^(https:\/\/|images\/|img\/)/.test(q.img) ? h('img', 'max-h-72 mx-auto rounded-xl', null, { src: q.img, alt: 'Sualın şəkli' }) : null;
            box.replaceChildren(head, h('p', 'whitespace-pre-line font-bold text-slate-900', q.q), ...(img ? [img] : []),
                h('div', 'grid gap-2', null, null, q.opts.map((o, c) => button(o, async () => {
                    note('');
                    await rpc('yaris_answer', { p_token: token, p_qi: qi, p_choice: c });
                    answered.add(qi);
                    question(s);
                }, BTN2 + ' text-left'))));
        }

        poll(id, async () => {
            if (done) return;
            const s = await rpc('yaris_state', { p_token: token });
            if (id !== run) return;
            if (s.status === 'lobby') {
                box.replaceChildren(
                    h('h2', 'text-xl font-black text-slate-900', s.title),
                    h('p', 'text-slate-700', '⏳ ' + s.nick + ', qoşuldunuz. Müəllimin başlamasını gözləyin.'),
                    ...(s.team ? [h('p', 'font-bold text-geo-600', s.team + (s.mates.length ? ': ' + s.mates.join(', ') + ' ilə' : ''))] : []),
                    waitingInfo(s),
                    leave());
            } else if (s.status === 'running') {
                try { sessionStorage.setItem('yaris-total-' + token, s.questions.length); } catch (e) {}
                deadline = Date.now() + s.seconds_left * 1000;
                if (shown !== 'running') {
                    answered = new Set(s.answered);
                    question(s);
                    const second = () => {
                        if (id !== run || done) return;
                        if (clockEl) clockEl.textContent = clock(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
                        setTimeout(second, 500);
                    };
                    second();
                }
            } else {
                done = true;
                let total = 0;
                try { total = Number(sessionStorage.getItem('yaris-total-' + token)) || 0; } catch (e) {}
                box.replaceChildren(h('h2', 'text-xl font-black text-slate-900', s.title + ': nəticələr'), boardView(s.mode, s.board, total), leave());
            }
            shown = s.status;
        }, 3000);
    }

    // ---------- Müəllim ----------
    async function teacher() {
        const { data } = await sb.auth.getSession();
        if (!data.session) {
            screen(h('section', CARD + ' mx-auto max-w-md space-y-3', null, null, [
                h('p', 'text-slate-700', 'Yarış yaratmaq üçün hesabınıza daxil olun.'),
                h('a', BTN + ' inline-block', 'Giriş', { href: 'giris.html?next=yarislar.html' }),
                button('Geri', home, BTN2)
            ]));
            return;
        }
        const list = await rpc('yaris_list');
        const form = await createForm();
        screen(h('div', 'space-y-5', null, null, [
            button('Geri', home, BTN2),
            form,
            list.length ? h('section', CARD + ' space-y-2', null, null, [
                h('h2', 'text-xl font-black text-slate-900', 'Yarışlarım'),
                ...list.map(y => h('div', 'flex flex-wrap items-center gap-2 border-b border-slate-100 py-2', null, null, [
                    h('span', 'grow text-sm text-slate-700', y.title + ' · ' + y.code + ' · ' + MODES[y.mode] + ' · ' + STATUS[y.status]),
                    button('Aç', () => host(y.code), BTN2),
                    button('Sil', async () => { if (confirm('Yarış və nəticələri silinsin?')) { await rpc('yaris_delete', { p_code: y.code }); await teacher(); } }, BTN2)
                ]))
            ]) : null
        ]));
    }

    // Saytdakı imtahanlar + admin paneldən dərc olunanlar
    async function loadExams() {
        const all = Object.assign({}, window.EXAMS || {});
        try {
            const { data } = await sb.from('site_content').select('id,data').eq('kind', 'exam').eq('published', true);
            (data || []).forEach(r => { if (r.data.tombstone) delete all[r.id]; else all[r.id] = r.data; });
        } catch (e) { /* baza əlçatmazdırsa statik imtahanlar qalır */ }
        return Object.values(all).filter(x => x && Array.isArray(x.questions) && x.questions.length);
    }

    async function createForm() {
        const exams = await loadExams();
        const title = h('input', INPUT, null, { maxlength: '100', placeholder: 'Məsələn: 8A, litosfer' });
        const mode = h('select', INPUT, null, null, Object.entries(MODES).map(([v, t]) => h('option', null, t, { value: v })));
        const source = h('select', INPUT, null, null, [
            ...exams.map((x, i) => h('option', null, x.title + ' (' + x.questions.length + ' sual)', { value: String(i) })),
            h('option', null, 'Öz suallarım', { value: 'own' })]);
        const own = h('textarea', INPUT, null, { rows: '8', placeholder: 'Azərbaycanın paytaxtı hansıdır?\nA) Gəncə\n*B) Bakı\nC) Şəki\n\nNövbəti sual...' });
        const ownBox = field('Suallar (düzgün variantın əvvəlinə * qoyun, suallar arasında boş sətir)', own);
        const count = h('input', INPUT, null, { type: 'number', min: '1', max: '100', value: '15' });
        const minutes = h('input', INPUT, null, { type: 'number', min: '1', max: '120', value: '10' });
        const schools = h('textarea', INPUT, null, { rows: '4', placeholder: 'Hər sətirdə bir məktəb' });
        const top = h('input', INPUT, null, { type: 'number', min: '1', max: '100', value: '10' });
        const schoolBox = h('div', 'space-y-3', null, null, [field('Məktəblər', schools), field('Hər məktəbdən ən yaxşı neçə nəfər sayılsın', top)]);
        const sync = () => {
            ownBox.classList.toggle('hidden', source.value !== 'own');
            schoolBox.hidden = mode.value !== 'mekteb';
        };
        source.addEventListener('change', sync);
        mode.addEventListener('change', sync);
        sync();
        return h('section', CARD + ' space-y-3', null, null, [
            h('h2', 'text-xl font-black text-slate-900', 'Yeni yarış'),
            field('Adı', title), field('Format', mode), field('Suallar haradan', source), ownBox,
            field('Sual sayı (hazır imtahandan təsadüfi seçilir)', count), field('Vaxt (dəqiqə)', minutes), schoolBox,
            button('Yarış yarat', async () => {
                let questions;
                if (source.value === 'own') questions = Core.parseQuestions(own.value);
                else questions = Core.shuffle(exams[Number(source.value)].questions).slice(0, Math.max(1, parseInt(count.value, 10) || 15));
                const code = await rpc('yaris_create', {
                    p_title: title.value, p_mode: mode.value,
                    p_duration: Math.round((Number(minutes.value) || 10) * 60),
                    p_questions: questions.map(q => ({ q: q.q, opts: q.opts, ans: q.ans, img: q.img || null })),
                    p_schools: schools.value.split('\n'), p_top_n: parseInt(top.value, 10) || 10
                });
                await host(code);
            })
        ]);
    }

    function host(code) {
        const status = h('div', 'space-y-4');
        const tools = h('div', 'space-y-3');
        const share = sharePanel(String(code));
        const id = screen(h('div', 'space-y-5', null, null, [
            button('Panelə qayıt', teacher, BTN2),
            h('section', CARD + ' space-y-4', null, null, [status, tools])
        ]));
        const scores = {};
        let players = [], mode = '', shown = '', sig = null;
        const groupCount = h('input', INPUT, null, { type: 'number', min: '2', max: '20', value: '4' });

        async function refresh() {
            const d = await rpc('yaris_host', { p_code: code });
            if (id !== run) return;
            mode = d.mode;
            players = d.board.players;
            const head = [h('h2', 'text-xl font-black text-slate-900', d.title),
                h('p', 'text-sm text-slate-600', MODES[d.mode] + ' · ' + d.total + ' sual · ' + STATUS[d.status])];
            if (d.status === 'lobby') {
                status.replaceChildren(...head,
                    h('p', 'text-5xl font-black tracking-widest text-geo-600', d.code),
                    share,
                    h('p', 'font-bold text-slate-800', 'Qoşulan: ' + players.length));
                // Siyahı yalnız dəyişəndə yenidən çəkilir ki, yazılan bal itməsin
                const next = players.map(p => p.id + ':' + p.team).sort().join();
                if (next !== sig) { sig = next; lobbyTools(); }
            } else if (d.status === 'running') {
                status.replaceChildren(...head, h('p', 'text-3xl font-black text-geo-600', clock(d.seconds_left)),
                    h('p', 'text-sm text-slate-600', 'Cavablar: ' + players.reduce((s, p) => s + p.answered, 0) + ' / ' + players.length * d.total),
                    boardView(d.mode, d.board));
                if (shown !== 'running') tools.replaceChildren(button('Yarışı bitir', async () => {
                    if (confirm('Yarış indi bitsin?')) { await rpc('yaris_finish', { p_code: code }); await refresh(); }
                }));
            } else {
                const hard = d.questions.slice().sort((a, b) => a.ok - b.ok).slice(0, 5);
                status.replaceChildren(...head, boardView(d.mode, d.board, d.total),
                    h('h3', 'text-lg font-black text-slate-900', 'Ən çox səhv edilən suallar'),
                    table(['Sual', 'Düzgün cavab', 'Düz cavablayan'], hard.map(q => [q.q, q.right, q.ok + ' / ' + players.length])));
                tools.replaceChildren(button('Çap et', () => window.print(), BTN2));
            }
            shown = d.status;
        }

        function lobbyTools() {
            const teamed = mode === 'cut' || mode === 'qrup';
            const rows = players.slice().sort((a, b) => (a.team || '').localeCompare(b.team || '', 'az', { numeric: true }) || a.nick.localeCompare(b.nick, 'az'))
                .map(p => {
                    const input = h('input', INPUT + ' !w-20', null, { type: 'number', min: '0', max: '100', 'aria-label': p.nick + ' üçün bal', placeholder: 'bal' });
                    input.value = Number.isFinite(scores[p.id]) ? scores[p.id] : '';
                    input.addEventListener('input', () => { scores[p.id] = input.value === '' ? NaN : Number(input.value); });
                    return h('div', 'flex items-center gap-2 border-b border-slate-100 py-1.5', null, null, [
                        h('span', 'grow text-sm text-slate-700', p.nick + (p.school ? ' (' + p.school + ')' : '') + (p.team ? ' · ' + p.team : '')),
                        teamed ? input : null,
                        button('Çıxar', async () => { await rpc('yaris_remove', { p_code: code, p_player: p.id }); await refresh(); }, BTN2)
                    ]);
                });
            const make = teamed ? button('Komandaları yarat', async () => {
                const ids = players.map(p => p.id);
                const teams = mode === 'cut' ? Core.pairs(ids, scores) : Core.groups(ids, Number(groupCount.value), scores);
                await rpc('yaris_set_teams', { p_code: code, p_teams: teams });
                await refresh();
            }, BTN2) : null;
            tools.replaceChildren(...[
                teamed ? h('p', 'text-xs text-slate-500', 'İstəyə görə əvvəlki balları yazın: komandalar güclü və zəif qarışıq qurulacaq. Boş qalsa, təsadüfi bölünür.') : null,
                ...rows,
                mode === 'qrup' ? field('Qrup sayı', groupCount) : null,
                make,
                button('Yarışa başla', async () => { await rpc('yaris_start', { p_code: code }); await refresh(); })
            ].filter(Boolean));
        }

        poll(id, async () => { if (shown !== 'finished') await refresh(); }, 3000);
    }

    const token = store.get();
    const params = new URLSearchParams(location.search);
    const role = params.get('rol');
    if (role === 'muellim') teacher().catch(e => { home(); note(e.message); });
    else if (token) player(token);
    else if (role === 'sagird' || params.get('kod')) student();
    else home();
})();
