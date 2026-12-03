// Coğrafiya.org - idarə paneli (admin.html). Məzmun Supabase-dəki site_content cədvəlinə yazılır.
// Əvvəlcə supabase/admin.sql faylını SQL Editor-də işə salın və özünüzü admins cədvəlinə əlavə edin.
(function () {
    'use strict';
    var SUPABASE_URL = 'https://rhdfijmephdocxksfsix.supabase.co';
    var SUPABASE_ANON_KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';
    var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    var $ = function (id) { return document.getElementById(id); };
    var view = $('view');
    var tab = 'exam';
    var BTN = 'rounded-xl px-3.5 py-2 text-sm font-bold ';
    var BTN_PRIMARY = BTN + 'bg-geo-600 hover:bg-geo-700 text-white';
    var BTN_LIGHT = BTN + 'bg-white border border-slate-300 hover:bg-slate-100 text-slate-700';
    var BTN_DANGER = BTN + 'bg-white border border-rose-300 hover:bg-rose-50 text-rose-700';
    var INPUT = 'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-geo-600 focus:outline-none focus:ring-2 focus:ring-geo-600/30';

    // ---------- yardımçılar ----------
    function h(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }
    function btn(label, cls, fn) {
        var b = h('button', cls, label);
        b.type = 'button';
        b.addEventListener('click', fn);
        return b;
    }
    function field(label, input, hint) {
        var w = h('label', 'block');
        w.append(h('span', 'block text-xs font-bold text-slate-600 mb-1', label), input);
        if (hint) w.append(h('span', 'block text-[11px] text-slate-400 mt-1', hint));
        return w;
    }
    function inp(value, ph, type) {
        var i = h('input', INPUT);
        i.type = type || 'text';
        i.value = value == null ? '' : value;
        if (ph) i.placeholder = ph;
        return i;
    }
    function area(value, rows, ph) {
        var t = h('textarea', INPUT);
        t.rows = rows || 3;
        t.value = value || '';
        if (ph) t.placeholder = ph;
        return t;
    }
    function say(text, type) {
        var m = $('msg');
        if (!text) { m.hidden = true; return; }
        m.textContent = text;
        m.className = 'mb-4 rounded-xl border px-4 py-3 text-sm ' + (type === 'err'
            ? 'border-rose-200 bg-rose-50 text-rose-700' : 'border-emerald-200 bg-emerald-50 text-emerald-800');
        m.hidden = false;
        if (type !== 'err') setTimeout(function () { if (m.textContent === text) m.hidden = true; }, 5000);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function dbErr(e) {
        var m = ((e && e.message) || '').toLowerCase();
        if (m.includes('relation') && m.includes('does not exist')) return 'Cədvəl yoxdur: supabase/admin.sql faylını SQL Editor-də işə salın.';
        if (m.includes('row-level security') || m.includes('permission')) return 'İcazə yoxdur: hesabınız admins cədvəlində deyil.';
        if (m.includes('jwt') || m.includes('expired')) return 'Sessiya bitib. Səhifəni yeniləyib yenidən daxil olun.';
        return 'Xəta: ' + ((e && e.message) || 'naməlum');
    }
    function slug(s) {
        return String(s || '').toLowerCase()
            .replace(/ə/g, 'e').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ç/g, 'c').replace(/ş/g, 's').replace(/ğ/g, 'g')
            .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40);
    }

    // ---------- sessiya ----------
    function show(which) {
        ['login', 'denied', 'panel'].forEach(function (k) { $(k).hidden = k !== which; });
    }
    function setWho(user) {
        var w = $('who');
        w.replaceChildren();
        if (!user) return;
        w.append(h('span', '', user.email), btn('Çıxış', 'font-bold text-slate-700 hover:underline', function () {
            sb.auth.signOut().then(function () { location.reload(); });
        }));
    }
    function boot() {
        sb.auth.getSession().then(function (r) {
            var s = r.data && r.data.session;
            if (!s) { setWho(null); show('login'); return; }
            setWho(s.user);
            return sb.rpc('is_admin').then(function (x) {
                if (x.error) { say(dbErr(x.error), 'err'); show('denied'); return; }
                if (x.data === true) { show('panel'); render(); } else show('denied');
            });
        });
    }
    $('login-form').addEventListener('submit', function (ev) {
        ev.preventDefault();
        say('');
        var email = $('l-email').value.trim(), pass = $('l-pass').value;
        if (!email || !pass) { say('E-poçt və parolu yazın.', 'err'); return; }
        sb.auth.signInWithPassword({ email: email, password: pass }).then(function (r) {
            if (r.error) { say('E-poçt və ya parol yanlışdır.', 'err'); return; }
            boot();
        });
    });
    document.querySelectorAll('.tab-btn').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.dataset.tab; say(''); render(); });
    });
    function paintTabs() {
        document.querySelectorAll('.tab-btn').forEach(function (b) {
            b.className = 'tab-btn px-4 py-2 rounded-xl text-sm font-bold ' +
                (b.dataset.tab === tab ? 'bg-geo-600 text-white' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100');
        });
    }
    function render() {
        paintTabs();
        view.replaceChildren(h('p', 'text-sm text-slate-500', 'Yüklənir…'));
        ({ exam: renderExamList, news: renderNewsList, fact: renderFactList })[tab]();
    }

    // ---------- bazaya əməliyyatlar ----------
    function listRows(kind) {
        return sb.from('site_content').select('id,data,published,sort,created_at')
            .eq('kind', kind).order('sort', { ascending: false }).order('created_at', { ascending: false });
    }
    function saveRow(kind, id, data, published) {
        return sb.from('site_content').upsert({
            kind: kind, id: id, data: data, published: published, updated_at: new Date().toISOString()
        }, { onConflict: 'kind,id' });
    }
    function delRow(kind, id) { return sb.from('site_content').delete().eq('kind', kind).eq('id', id); }
    function setPublished(kind, id, v) { return sb.from('site_content').update({ published: v }).eq('kind', kind).eq('id', id); }
    function bringFront(kind, id, rows) {
        var max = rows.reduce(function (m, r) { return Math.max(m, r.sort || 0); }, 0);
        return sb.from('site_content').update({ sort: max + 1 }).eq('kind', kind).eq('id', id);
    }

    // =====================  İMTAHANLAR  =====================
    function renderExamList() {
        listRows('exam').then(function (r) {
            if (r.error) { view.replaceChildren(); say(dbErr(r.error), 'err'); return; }
            var rows = r.data || [];
            var wrap = h('div', 'space-y-6');

            var head = h('div', 'flex flex-wrap items-center justify-between gap-3');
            head.append(h('h2', 'text-lg font-black text-slate-900', 'Admin imtahanları (' + rows.length + ')'),
                btn('+ Yeni imtahan', BTN_PRIMARY, function () { renderExamEditor(null, rows); }));
            wrap.append(head);

            var list = h('div', 'space-y-2');
            if (!rows.length) list.append(h('p', 'text-sm text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-4', 'Hələ imtahan yoxdur. "Yeni imtahan" düyməsi ilə əlavə edin.'));
            rows.forEach(function (row) {
                var d = row.data || {};
                var card = h('div', 'bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap items-center gap-3');
                var info = h('div', 'flex-1 min-w-[200px]');
                info.append(h('div', 'font-bold text-sm text-slate-900', d.title || row.id),
                    h('div', 'text-xs text-slate-500', row.id + ' · ' + ((d.questions || []).length) + ' sual · ' + (row.published ? 'dərc olunub' : 'gizlidir')));
                var acts = h('div', 'flex flex-wrap gap-2');
                acts.append(
                    btn('Redaktə', BTN_LIGHT, function () { renderExamEditor(row, rows); }),
                    btn(row.published ? 'Gizlət' : 'Dərc et', BTN_LIGHT, function () {
                        setPublished('exam', row.id, !row.published).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else render(); });
                    }),
                    btn('Önə çıxar', BTN_LIGHT, function () {
                        bringFront('exam', row.id, rows).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else render(); });
                    }),
                    (function () { var a = h('a', BTN_LIGHT, 'Bax'); a.href = 'quizzes.html?exam=' + encodeURIComponent(row.id); a.target = '_blank'; a.rel = 'noopener'; return a; })(),
                    btn('Sil', BTN_DANGER, function () {
                        if (!confirm('"' + (d.title || row.id) + '" imtahanı həmişəlik silinsin?')) return;
                        delRow('exam', row.id).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else { say('Silindi.'); render(); } });
                    }));
                card.append(info, acts);
                list.append(card);
            });
            wrap.append(list);

            // Statik imtahanları bazaya köçürmək (redaktə etmək üçün)
            var have = {};
            rows.forEach(function (x) { have[x.id] = true; });
            var statics = Object.values(window.EXAMS || {}).filter(function (ex) { return !have[ex.id]; });
            if (statics.length) {
                var box = h('details', 'bg-white border border-slate-200 rounded-xl p-3');
                box.append(h('summary', 'text-sm font-bold text-slate-700 cursor-pointer', 'Saytdakı köhnə (statik) imtahanlar (' + statics.length + ') - redaktə üçün bazaya köçürün'));
                var sl = h('div', 'mt-3 space-y-2');
                statics.forEach(function (ex) {
                    var line = h('div', 'flex flex-wrap items-center gap-3');
                    line.append(h('span', 'flex-1 min-w-[180px] text-sm', ex.title + ' (' + ex.id + ')'),
                        btn('Köçür və aç', BTN_LIGHT, function () {
                            var copy = JSON.parse(JSON.stringify(ex));
                            renderExamEditor({ id: ex.id, data: copy, published: false, isCopy: true }, rows);
                        }));
                    sl.append(line);
                });
                box.append(sl, h('p', 'text-[11px] text-slate-400 mt-2', 'Köçürülmüş imtahan dərc edildikdə statik versiyanın yerinə keçir (eyni id).'));
                wrap.append(box);
            }
            view.replaceChildren(wrap);
        });
    }

    function renderExamEditor(row, allRows) {
        var isNew = !row;
        var d = row ? JSON.parse(JSON.stringify(row.data || {})) : {};
        var questions = (d.questions || []).map(function (q) {
            return { q: q.q || '', opts: (q.opts || []).slice(), ans: Number.isInteger(q.ans) ? q.ans : 0, img: q.img || '', exp: q.exp || '' };
        });
        if (!questions.length) questions.push({ q: '', opts: ['', '', '', ''], ans: 0, img: '', exp: '' });

        var f = {
            id: inp(row ? row.id : '', 'məs. bsq3_7'),
            code: inp(d.code, 'məs. BSQ 3'),
            kind: inp(d.kind, 'məs. Böyük Summativ Qiymətləndirmə'),
            title: inp(d.title, 'məs. 7-ci sinif · BSQ 3'),
            icon: inp(d.icon || '📘'),
            desc: area(d.desc, 2),
            pass: inp(d.pass != null ? d.pass : '', 'keçid balı (sual sayı)', 'number'),
            time: inp(d.time ? Math.round(d.time / 60) : '', 'dəqiqə (0 = limitsiz)', 'number'),
            passMsg: area(d.passMsg, 2),
            failMsg: area(d.failMsg, 2)
        };
        f.id.disabled = !!row;
        f.id.classList.add('font-mono');
        var level = h('select', INPUT);
        ['Asan', 'Orta', 'Peşəkar'].forEach(function (l) { var o = h('option', '', l); o.value = l; level.append(o); });
        level.value = d.level || 'Orta';
        var shuffle = h('input'); shuffle.type = 'checkbox'; shuffle.checked = d.shuffle !== false;
        var published = h('input'); published.type = 'checkbox'; published.checked = row ? !!row.published : true;

        var qBox = h('div', 'space-y-4');

        function paintQuestions() {
            qBox.replaceChildren();
            questions.forEach(function (q, qi) {
                var card = h('div', 'bg-white border border-slate-200 rounded-xl p-4 space-y-3');
                var top = h('div', 'flex items-center justify-between gap-2');
                top.append(h('span', 'text-sm font-black text-slate-900', 'Sual ' + (qi + 1)));
                var tools = h('div', 'flex gap-1.5');
                tools.append(
                    btn('↑', BTN_LIGHT, function () { if (qi > 0) { questions.splice(qi - 1, 0, questions.splice(qi, 1)[0]); paintQuestions(); } }),
                    btn('↓', BTN_LIGHT, function () { if (qi < questions.length - 1) { questions.splice(qi + 1, 0, questions.splice(qi, 1)[0]); paintQuestions(); } }),
                    btn('Sil', BTN_DANGER, function () { if (questions.length > 1 && confirm('Sual ' + (qi + 1) + ' silinsin?')) { questions.splice(qi, 1); paintQuestions(); } }));
                top.append(tools);
                card.append(top);

                var qa = area(q.q, 3, 'Sualın mətni');
                qa.addEventListener('input', function () { q.q = qa.value; });
                card.append(qa);

                var optsBox = h('div', 'space-y-2');
                q.opts.forEach(function (o, oi) {
                    var line = h('div', 'flex items-center gap-2');
                    var radio = h('input'); radio.type = 'radio'; radio.name = 'ans' + qi; radio.checked = q.ans === oi;
                    radio.title = 'Düzgün cavab'; radio.setAttribute('aria-label', 'Düzgün cavab: variant ' + (oi + 1));
                    radio.addEventListener('change', function () { q.ans = oi; });
                    var oi_ = inp(o, 'Variant ' + (oi + 1));
                    oi_.addEventListener('input', function () { q.opts[oi] = oi_.value; });
                    line.append(radio, oi_, btn('✕', BTN_LIGHT, function () {
                        if (q.opts.length <= 2) return;
                        q.opts.splice(oi, 1);
                        if (q.ans === oi) q.ans = 0; else if (q.ans > oi) q.ans--;
                        paintQuestions();
                    }));
                    optsBox.append(line);
                });
                card.append(h('div', 'text-[11px] text-slate-400', 'Düzgün cavabı dairəcik ilə seçin.'), optsBox,
                    btn('+ Variant', BTN_LIGHT, function () { if (q.opts.length < 8) { q.opts.push(''); paintQuestions(); } }));

                var img = inp(q.img, 'img/miq/sual1.png (istəyə görə)');
                img.addEventListener('input', function () { q.img = img.value; });
                var exp = area(q.exp, 2, 'İzah (nəticə səhifəsində göstərilir, istəyə görə)');
                exp.addEventListener('input', function () { q.exp = exp.value; });
                card.append(field('Şəkil yolu', img), field('İzah', exp));
                qBox.append(card);
            });
        }
        paintQuestions();

        // JSON ilə kütləvi əlavə
        var imp = area('', 5, '[{"q":"Sual?","opts":["A","B","C","D"],"ans":1,"exp":"İzah"}]');
        imp.classList.add('font-mono', 'text-xs');
        var impBox = h('details', 'bg-white border border-slate-200 rounded-xl p-3');
        impBox.append(h('summary', 'text-sm font-bold text-slate-700 cursor-pointer', 'Sualları JSON ilə kütləvi əlavə et'),
            h('div', 'mt-3 space-y-2'));
        impBox.lastChild.append(imp, btn('Sualları əlavə et', BTN_LIGHT, function () {
            try {
                var arr = JSON.parse(imp.value);
                if (!Array.isArray(arr)) throw new Error('massiv olmalıdır');
                var added = 0;
                arr.forEach(function (x) {
                    if (!x || typeof x.q !== 'string' || !Array.isArray(x.opts) || x.opts.length < 2 || !Number.isInteger(x.ans) || x.ans < 0 || x.ans >= x.opts.length) throw new Error((added + 1) + '-ci sual yanlışdır (q, opts, ans lazımdır)');
                    questions.push({ q: x.q, opts: x.opts.map(String), ans: x.ans, img: x.img || '', exp: x.exp || '' });
                    added++;
                });
                // yeganə boş ilkin sualı təmizlə
                if (questions.length > added && !questions[0].q && questions[0].opts.every(function (o) { return !o; })) questions.shift();
                imp.value = '';
                paintQuestions();
                say(added + ' sual əlavə edildi. Yadda saxlamağı unutmayın.');
            } catch (e) { say('JSON xətası: ' + e.message, 'err'); }
        }));

        function collect() {
            var id = f.id.value.trim();
            if (!/^[A-Za-z0-9_-]{1,60}$/.test(id)) throw new Error('ID yalnız latın hərfləri, rəqəm, _ və - ola bilər (məs. bsq3_7).');
            if (isNew && allRows.some(function (x) { return x.id === id; })) throw new Error('Bu ID artıq mövcuddur.');
            var title = f.title.value.trim();
            if (!title) throw new Error('Başlıq boş ola bilməz.');
            var qs = questions.map(function (q, i) {
                var keep = [], ans = 0;
                q.opts.forEach(function (o, oi) {
                    if (String(o).trim()) { if (oi === q.ans) ans = keep.length; keep.push(String(o).trim()); }
                });
                if (!q.q.trim()) throw new Error('Sual ' + (i + 1) + ': sualın mətni boşdur.');
                if (keep.length < 2) throw new Error('Sual ' + (i + 1) + ': ən azı 2 variant doldurun.');
                if (!String(q.opts[q.ans] || '').trim()) throw new Error('Sual ' + (i + 1) + ': düzgün cavab boş variantdır.');
                var out = { q: q.q.trim(), opts: keep, ans: ans };
                if (q.img.trim()) out.img = q.img.trim();
                if (q.exp.trim()) out.exp = q.exp.trim();
                return out;
            });
            var pass = parseInt(f.pass.value, 10);
            if (!(pass >= 0 && pass <= qs.length)) throw new Error('Keçid balı 0 ilə sual sayı (' + qs.length + ') arasında olmalıdır.');
            var mins = parseInt(f.time.value || '0', 10);
            if (!(mins >= 0 && mins <= 600)) throw new Error('Vaxt 0-600 dəqiqə arası olmalıdır.');
            var data = {
                code: f.code.value.trim(), kind: f.kind.value.trim(), title: title, level: level.value,
                icon: f.icon.value.trim() || '📘', desc: f.desc.value.trim(), pass: pass, time: mins * 60,
                shuffle: shuffle.checked, passMsg: f.passMsg.value.trim(), failMsg: f.failMsg.value.trim(), questions: qs
            };
            return { id: id, data: data };
        }

        var form = h('div', 'space-y-5');
        var grid = h('div', 'grid sm:grid-cols-2 gap-4');
        grid.append(
            field('ID (dəyişmir)', f.id, isNew ? 'Link: quizzes.html?exam=ID' : (row.isCopy ? 'Statik imtahanla eyni ID: dərc etsəniz onu əvəz edir' : '')),
            field('Başlıq', f.title), field('Kod', f.code), field('Növ', f.kind),
            field('Səviyyə', level), field('İkon (emoji)', f.icon),
            field('Keçid balı (neçə düzgün cavab)', f.pass), field('Vaxt (dəqiqə)', f.time));
        form.append(h('h2', 'text-lg font-black text-slate-900', isNew ? 'Yeni imtahan' : 'Redaktə: ' + (d.title || row.id)), grid,
            field('Qısa təsvir', f.desc), field('Uğur mesajı', f.passMsg), field('Uğursuzluq mesajı', f.failMsg));

        var checks = h('div', 'flex flex-wrap gap-5 text-sm');
        var l1 = h('label', 'flex items-center gap-2'); l1.append(shuffle, h('span', '', 'Sualları qarışdır'));
        var l2 = h('label', 'flex items-center gap-2'); l2.append(published, h('span', '', 'Saytda dərc olunsun'));
        checks.append(l1, l2);
        form.append(checks, h('h3', 'text-base font-black text-slate-900 pt-2', 'Suallar'), qBox,
            btn('+ Sual əlavə et', BTN_LIGHT, function () { questions.push({ q: '', opts: ['', '', '', ''], ans: 0, img: '', exp: '' }); paintQuestions(); }),
            impBox);

        var bar = h('div', 'flex flex-wrap gap-3 pt-2 sticky bottom-0 bg-slate-50/95 py-3 border-t border-slate-200');
        bar.append(btn('Yadda saxla', BTN_PRIMARY, function () {
            var c;
            try { c = collect(); } catch (e) { say(e.message, 'err'); return; }
            saveRow('exam', c.id, c.data, published.checked).then(function (x) {
                if (x.error) { say(dbErr(x.error), 'err'); return; }
                say('Yadda saxlandı. Dəyişiklik saytda dərhal görünür.');
                tab = 'exam'; render();
            });
        }), btn('Ləğv et', BTN_LIGHT, function () { say(''); render(); }));
        form.append(bar);
        view.replaceChildren(form);
        window.scrollTo({ top: 0 });
    }

    // =====================  XƏBƏRLƏR  =====================
    var TAGS = [['dim', 'DİM'], ['nazirlik', 'Nazirlik'], ['miq', 'MİQ'], ['cemiyyet', 'Cəmiyyət']];

    function renderNewsList() {
        listRows('news').then(function (r) {
            if (r.error) { view.replaceChildren(); say(dbErr(r.error), 'err'); return; }
            var rows = r.data || [];
            var wrap = h('div', 'space-y-4');
            var head = h('div', 'flex flex-wrap items-center justify-between gap-3');
            head.append(h('h2', 'text-lg font-black text-slate-900', 'Əl ilə əlavə olunan xəbərlər (' + rows.length + ')'),
                btn('+ Yeni xəbər', BTN_PRIMARY, function () { renderNewsEditor(null); }));
            wrap.append(head, h('p', 'text-xs text-slate-500', 'Bunlar avtomatik toplanan xəbərlərlə birlikdə lentdə tarixə görə sıralanır (ən yeni 10).'));
            var list = h('div', 'space-y-2');
            if (!rows.length) list.append(h('p', 'text-sm text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-4', 'Hələ xəbər əlavə edilməyib.'));
            rows.forEach(function (row) {
                var d = row.data || {};
                var card = h('div', 'bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap items-center gap-3');
                var info = h('div', 'flex-1 min-w-[200px]');
                info.append(h('div', 'font-bold text-sm text-slate-900', d.title || row.id),
                    h('div', 'text-xs text-slate-500', (d.date || '') + ' · ' + (d.source || '') + ' · ' + (row.published ? 'dərc olunub' : 'gizlidir')));
                var acts = h('div', 'flex flex-wrap gap-2');
                acts.append(btn('Redaktə', BTN_LIGHT, function () { renderNewsEditor(row); }),
                    btn(row.published ? 'Gizlət' : 'Dərc et', BTN_LIGHT, function () {
                        setPublished('news', row.id, !row.published).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else render(); });
                    }),
                    btn('Sil', BTN_DANGER, function () {
                        if (!confirm('Xəbər silinsin?')) return;
                        delRow('news', row.id).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else { say('Silindi.'); render(); } });
                    }));
                card.append(info, acts);
                list.append(card);
            });
            wrap.append(list);
            view.replaceChildren(wrap);
        });
    }

    function renderNewsEditor(row) {
        var d = row ? row.data || {} : {};
        var f = {
            title: inp(d.title, 'Xəbərin başlığı'),
            source: inp(d.source, 'məs. DİM'),
            date: inp(d.date || new Date().toISOString().slice(0, 10), '', 'date'),
            url: inp(d.url, 'https://…')
        };
        var tag = h('select', INPUT);
        TAGS.forEach(function (t) { var o = h('option', '', t[1]); o.value = t[0]; tag.append(o); });
        tag.value = d.tag || 'dim';
        var published = h('input'); published.type = 'checkbox'; published.checked = row ? !!row.published : true;

        var form = h('div', 'space-y-4 max-w-2xl');
        form.append(h('h2', 'text-lg font-black text-slate-900', row ? 'Xəbəri redaktə et' : 'Yeni xəbər'),
            field('Başlıq', f.title), field('Mənbə (lentdə görünən ad)', f.source), field('Rəng/kateqoriya', tag),
            field('Tarix', f.date), field('Keçid (https://)', f.url));
        var l = h('label', 'flex items-center gap-2 text-sm'); l.append(published, h('span', '', 'Dərc olunsun'));
        var actions = h('div', 'flex gap-3');
        form.append(l, actions);
        actions.append(btn('Yadda saxla', BTN_PRIMARY, function () {
            var title = f.title.value.trim(), url = f.url.value.trim(), date = f.date.value;
            if (!title) { say('Başlıq boş ola bilməz.', 'err'); return; }
            if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { say('Tarixi seçin.', 'err'); return; }
            if (url && !/^https:\/\//i.test(url)) { say('Keçid https:// ilə başlamalıdır.', 'err'); return; }
            var id = row ? row.id : 'n' + Date.now().toString(36);
            saveRow('news', id, { source: f.source.value.trim() || 'Xəbər', tag: tag.value, date: date, title: title, url: url }, published.checked)
                .then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else { say('Yadda saxlandı.'); render(); } });
        }), btn('Ləğv et', BTN_LIGHT, function () { say(''); render(); }));
        view.replaceChildren(form);
    }

    // =====================  GÜNÜN FAKTI  =====================
    var FACT_TAGS = ['Dünya', 'Azərbaycan', 'Kosmos', 'Coğrafiya'];

    function renderFactList() {
        listRows('fact').then(function (r) {
            if (r.error) { view.replaceChildren(); say(dbErr(r.error), 'err'); return; }
            var rows = r.data || [];
            var wrap = h('div', 'space-y-4');
            var head = h('div', 'flex flex-wrap items-center justify-between gap-3');
            head.append(h('h2', 'text-lg font-black text-slate-900', 'Əlavə etdiyiniz faktlar (' + rows.length + ')'),
                btn('+ Yeni fakt', BTN_PRIMARY, function () { renderFactEditor(null); }));
            wrap.append(head, h('p', 'text-xs text-slate-500', 'Saytda hər gün bir fakt göstərilir. Hazır faktlar (data/facts.json) və buradakılar növbə ilə dəyişir. Faktda tarix seçsəniz, həmin gün məhz o göstərilir.'));
            var list = h('div', 'space-y-2');
            if (!rows.length) list.append(h('p', 'text-sm text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-4', 'Hələ fakt əlavə edilməyib. Hazır faktlar saytda işləməyə davam edir.'));
            rows.forEach(function (row) {
                var d = row.data || {};
                var card = h('div', 'bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap items-center gap-3');
                var info = h('div', 'flex-1 min-w-[220px]');
                info.append(h('div', 'text-sm text-slate-900', d.text || row.id),
                    h('div', 'text-xs text-slate-500 mt-1', (d.tag || '') + (d.date ? ' · tarix: ' + d.date : ' · ümumi növbədə') + ' · ' + (row.published ? 'dərc olunub' : 'gizlidir')));
                var acts = h('div', 'flex flex-wrap gap-2');
                acts.append(btn('Redaktə', BTN_LIGHT, function () { renderFactEditor(row); }),
                    btn(row.published ? 'Gizlət' : 'Dərc et', BTN_LIGHT, function () {
                        setPublished('fact', row.id, !row.published).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else render(); });
                    }),
                    btn('Sil', BTN_DANGER, function () {
                        if (!confirm('Fakt silinsin?')) return;
                        delRow('fact', row.id).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else { say('Silindi.'); render(); } });
                    }));
                card.append(info, acts);
                list.append(card);
            });
            wrap.append(list);
            view.replaceChildren(wrap);
        });
    }

    function renderFactEditor(row) {
        var d = row ? row.data || {} : {};
        var text = area(d.text, 4, 'Faktın mətni (1-2 cümlə)');
        var tag = h('select', INPUT);
        FACT_TAGS.forEach(function (t) { var o = h('option', '', t); o.value = t; tag.append(o); });
        tag.value = d.tag || 'Dünya';
        var date = inp(d.date || '', '', 'date');
        var published = h('input'); published.type = 'checkbox'; published.checked = row ? !!row.published : true;
        var form = h('div', 'space-y-4 max-w-2xl');
        var l = h('label', 'flex items-center gap-2 text-sm'); l.append(published, h('span', '', 'Dərc olunsun'));
        var actions = h('div', 'flex gap-3');
        form.append(h('h2', 'text-lg font-black text-slate-900', row ? 'Faktı redaktə et' : 'Yeni fakt'),
            field('Fakt', text), field('Kateqoriya', tag),
            field('Konkret tarix (istəyə görə)', date, 'Boş buraxsanız fakt ümumi növbəyə qoşulur.'), l, actions);
        actions.append(btn('Yadda saxla', BTN_PRIMARY, function () {
            var t = text.value.trim();
            if (t.length < 15) { say('Fakt çox qısadır.', 'err'); return; }
            if (t.length > 400) { say('Fakt 400 simvoldan uzun olmasın.', 'err'); return; }
            var id = row ? row.id : 'f' + Date.now().toString(36);
            var data = { text: t, tag: tag.value };
            if (date.value) data.date = date.value;
            saveRow('fact', id, data, published.checked).then(function (x) {
                if (x.error) say(dbErr(x.error), 'err'); else { say('Yadda saxlandı.'); render(); }
            });
        }), btn('Ləğv et', BTN_LIGHT, function () { say(''); render(); }));
        view.replaceChildren(form);
    }

    boot();
})();
