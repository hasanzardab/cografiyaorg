// Coğrafiya.org - idarə paneli (admin.html). Məzmun Supabase-dəki site_content cədvəlinə yazılır.
// İmtahan, məqalə, videodərs, xəbər və günün faktı idarə olunur; sayt statistikası (site_stats) yalnız burada görünür.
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
        if (m.includes('site_content_kind_check')) return 'supabase/games.sql faylını da SQL Editor-də işə salın. Bazada yeni məzmun növləri (məqalə, videodərs, yaddaş kartı) hələ açılmayıb: supabase/admin.sql və supabase/cards.sql fayllarını SQL Editor-də işə salın.';
        if (m.includes('bucket not found')) return 'Şəkil anbarı yoxdur: supabase/cards.sql faylını SQL Editor-də işə salın.';
        if (m.includes('mime type')) return 'Yalnız PNG, JPG, WEBP və ya GIF şəkli yükləmək olar.';
        if (m.includes('exceeded') && m.includes('size')) return 'Şəkil çox böyükdür (maksimum 10 MB).';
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
        ({ exam: renderExamList, article: renderArticleList, lesson: renderLessonList, card: renderCardList, news: renderNewsList, fact: renderFactList, stats: renderStats, game: function () { window.renderGameAdmin({ view: view, h: h, btn: btn, field: field, inp: inp, area: area, say: say, dbErr: dbErr, saveRow: saveRow, delRow: delRow, listRows: listRows, INPUT: INPUT, PRIMARY: BTN_PRIMARY, LIGHT: BTN_LIGHT, DANGER: BTN_DANGER }); } })[tab]();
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

    function killStatic(id, title) { return saveRow('exam', id, { tombstone: true, title: title || id }, true); }

    // ---------- çoxlu seçim və silmə ----------
    // element: { id, title, row (bazadakı sətir), isStatic (saytın fayllarında var), keep, before }
    // cfg.purgeKind verilibsə "koddan da silmək" düyməsi görünür
    function bulkTools(kind, purgeKind, idOf) {
        var picks = [], busy = false;
        var bar = h('div', 'flex flex-wrap items-center gap-2 bg-white border border-slate-200 rounded-xl p-3');
        var count = h('span', 'text-sm font-bold text-slate-700 flex-1', 'Seçilib: 0');
        var del = btn('Seçilənləri sil', BTN_DANGER, function () { run(false); });
        bar.append(count, del);
        var purge = null;
        if (purgeKind) {
            purge = btn('Birdəfəlik sil (koddan da)', BTN + 'bg-rose-600 hover:bg-rose-700 text-white', function () { run(true); });
            bar.append(purge);
        }
        function chosen() { return picks.filter(function (p) { return p.box.checked; }).map(function (p) { return p.item; }); }
        function update() {
            var n = chosen().length;
            count.textContent = 'Seçilib: ' + n;
            del.disabled = busy || !n;
            if (purge) purge.disabled = busy || !n;
            del.style.opacity = del.disabled ? '.5' : '1';
            if (purge) purge.style.opacity = purge.disabled ? '.5' : '1';
        }
        function box(item) {
            var c = h('input', 'w-4 h-4 shrink-0');
            c.type = 'checkbox';
            c.setAttribute('aria-label', 'Seç: ' + item.title);
            c.addEventListener('change', update);
            picks.push({ box: c, item: item });
            return c;
        }
        // yalnız verilmiş blokun içindəkiləri seçir
        function all(scope) {
            var l = h('label', 'flex items-center gap-3 px-3 py-1 text-sm font-bold text-slate-600 cursor-pointer');
            var c = h('input', 'w-4 h-4'); c.type = 'checkbox';
            c.addEventListener('change', function () {
                picks.forEach(function (p) { if (scope.contains(p.box)) p.box.checked = c.checked; });
                update();
            });
            l.append(c, h('span', '', 'Hamısını seç'));
            return l;
        }
        function hideRow(it, extra) {
            return saveRow(kind, it.id, Object.assign({ hidden: true, tombstone: true, title: it.title }, it.keep || {}, extra || {}), true);
        }
        function check(x) { if (x.error) throw x.error; }
        function run(forever) {
            var items = chosen();
            if (!items.length || busy) return;
            var names = items.slice(0, 5).map(function (i) { return '• ' + i.title; }).join('\n') + (items.length > 5 ? '\n…' : '');
            if (!confirm(items.length + ' element ' + (forever ? 'BİRDƏFƏLİK silinsin? Saytın fayllarından da silinəcək və paneldən bərpa olunmayacaq.' : 'silinsin?') + '\n\n' + names)) return;
            busy = true; update();
            var ok = 0;
            var start = forever
                ? window.adminRepo.remove(purgeKind, items.map(function (i) { return i.id; }), idOf)
                : Promise.resolve({});
            start.then(function (found) {
                return items.reduce(function (chain, it) {
                    return chain.then(function () {
                        var job;
                        // fayldan silinən element sayt yenilənənə qədər "purged" qeydi ilə gizlədilir
                        if (forever && (found[it.id] || it.isStatic)) job = hideRow(it, { purged: true });
                        else if (!forever && it.isStatic) job = hideRow(it);
                        else job = delRow(kind, it.id);
                        return job.then(function (x) {
                            check(x); ok++;
                            if (it.before && (forever || !it.isStatic)) it.before();
                            if (forever && kind === 'exam') delete (window.EXAMS || {})[it.id];
                        });
                    });
                }, Promise.resolve());
            }).then(function () {
                render();
                say(ok + ' element silindi.' + (forever ? ' Sayt bir neçə dəqiqəyə yenilənəcək.' : ''));
            }).catch(function (e) {
                busy = false; update();
                say(ok + ' element silindi, sonra xəta baş verdi. ' + dbErr(e), 'err');
            });
        }
        update();
        return { bar: bar, box: box, all: all };
    }

    // =====================  İMTAHANLAR  =====================
    function renderExamList() {
        listRows('exam').then(function (r) {
            if (r.error) { view.replaceChildren(); say(dbErr(r.error), 'err'); return; }
            var all = r.data || [];
            var rows = all.filter(function (x) { return !(x.data || {}).tombstone; });
            var gone = all.filter(function (x) { return (x.data || {}).tombstone && !x.data.purged; });
            var wrap = h('div', 'space-y-6');
            var bulk = bulkTools('exam', 'exam');
            var isStatic = function (id) { return !!(window.EXAMS || {})[id]; };

            var head = h('div', 'flex flex-wrap items-center justify-between gap-3');
            head.append(h('h2', 'text-lg font-black text-slate-900', 'Admin imtahanları (' + rows.length + ')'),
                btn('+ Yeni imtahan', BTN_PRIMARY, function () { renderExamEditor(null, rows); }));
            wrap.append(head, bulk.bar);

            var list = h('div', 'space-y-2');
            if (rows.length) list.append(bulk.all(list));
            if (!rows.length) list.append(h('p', 'text-sm text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-4', 'Hələ imtahan yoxdur. "Yeni imtahan" düyməsi ilə əlavə edin.'));
            rows.forEach(function (row) {
                var d = row.data || {};
                var card = h('div', 'bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap items-center gap-3');
                var info = h('div', 'flex-1 min-w-[200px]');
                info.append(h('div', 'font-bold text-sm text-slate-900', d.title || row.id),
                    h('div', 'text-xs text-slate-500', row.id + ' · ' + ((d.questions || []).length) + ' sual · ' + (row.published ? 'dərc olunub' : (d.draft ? 'qaralama' : 'gizlidir'))));
                var acts = h('div', 'flex flex-wrap gap-2');
                acts.append(
                    btn('Redaktə', BTN_LIGHT, function () { renderExamEditor(row, rows); }),
                    (d.draft ? h('span', 'text-xs text-amber-700 self-center', 'Dərc üçün redaktə edib saxlayın') : btn(row.published ? 'Gizlət' : 'Dərc et', BTN_LIGHT, function () {
                        setPublished('exam', row.id, !row.published).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else render(); });
                    })),
                    btn('Önə çıxar', BTN_LIGHT, function () {
                        bringFront('exam', row.id, rows).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else render(); });
                    }),
                    (function () { var a = h('a', BTN_LIGHT, 'Bax'); a.href = 'quizzes.html?exam=' + encodeURIComponent(row.id); a.target = '_blank'; a.rel = 'noopener'; return a; })(),
                    btn('Sil', BTN_DANGER, function () {
                        if (!confirm('"' + (d.title || row.id) + '" imtahanı həmişəlik silinsin?')) return;
                        ((window.EXAMS || {})[row.id] ? killStatic(row.id, d.title) : delRow('exam', row.id)).then(function (x) { if (x.error) say(dbErr(x.error), 'err'); else { say('Silindi.'); render(); } });
                    }));
                card.append(bulk.box({ id: row.id, title: d.title || row.id, isStatic: isStatic(row.id) }), info, acts);
                list.append(card);
            });
            wrap.append(list);

            // Statik imtahanları bazaya köçürmək (redaktə etmək üçün)
            var have = {};
            all.forEach(function (x) { have[x.id] = true; });
            var statics = Object.values(window.EXAMS || {}).filter(function (ex) { return !have[ex.id]; });
            if (statics.length) {
                var box = h('details', 'bg-white border border-slate-200 rounded-xl p-3');
                box.append(h('summary', 'text-sm font-bold text-slate-700 cursor-pointer', 'Saytdakı köhnə (statik) imtahanlar (' + statics.length + ') - redaktə üçün bazaya köçürün'));
                var sl = h('div', 'mt-3 space-y-2');
                sl.append(bulk.all(sl));
                statics.forEach(function (ex) {
                    var line = h('div', 'flex flex-wrap items-center gap-3');
                    line.append(bulk.box({ id: ex.id, title: ex.title, isStatic: true }), h('span', 'flex-1 min-w-[180px] text-sm', ex.title + ' (' + ex.id + ')'),
                        btn('Köçür və aç', BTN_LIGHT, function () {
                            var copy = JSON.parse(JSON.stringify(ex));
                            renderExamEditor({ id: ex.id, data: copy, published: false, isCopy: true }, rows);
                        }),
                        btn('Sil', BTN_DANGER, function () {
                            if (!confirm('"' + ex.title + '" testi saytdan silinsin?')) return;
                            killStatic(ex.id, ex.title).then(function (x) { done(x, 'Silindi.'); });
                        }));
                    sl.append(line);
                });
                box.append(sl, h('p', 'text-[11px] text-slate-400 mt-2', 'Köçürülmüş imtahan dərc edildikdə statik versiyanın yerinə keçir (eyni id).'));
                wrap.append(box);
            }
            if (gone.length) {
                var bin = h('details', 'bg-white border border-slate-200 rounded-xl p-3');
                bin.append(h('summary', 'text-sm font-bold text-slate-700 cursor-pointer', 'Silinmiş köhnə testlər (' + gone.length + ')'));
                bin.append(bulk.all(bin));
                gone.forEach(function (row) {
                    var line = h('div', 'flex items-center gap-3 mt-2');
                    line.append(bulk.box({ id: row.id, title: row.data.title || row.id, isStatic: true }), h('span', 'flex-1 text-sm', (row.data.title || row.id)),
                        btn('Bərpa et', BTN_LIGHT, function () { delRow('exam', row.id).then(function (x) { done(x, 'Bərpa edildi.'); }); }));
                    bin.append(line);
                });
                wrap.append(bin);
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
        questions.forEach(function (q) { while (q.opts.length < 2) q.opts.push(''); });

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
        var published = h('input'); published.type = 'checkbox'; published.checked = row ? (d.draft ? true : !!row.published) : true;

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

                var img = inp(q.img, 'https://img.cografiya.org/miq1/sual1.png (istəyə görə)');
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

        function collect(draft) {
            var id = f.id.value.trim();
            if (!/^[A-Za-z0-9_-]{1,60}$/.test(id)) throw new Error('ID yalnız latın hərfləri, rəqəm, _ və - ola bilər (məs. bsq3_7).');
            if (isNew && allRows.some(function (x) { return x.id === id; })) throw new Error('Bu ID artıq mövcuddur.');
            var title = f.title.value.trim();
            if (!title) throw new Error('Başlıq boş ola bilməz.');
            if (draft) {
                // qaralama: suallar yarımçıq ola bilər, olduğu kimi saxlanılır
                var dq = questions.map(function (q) {
                    var o = { q: q.q, opts: q.opts.map(String), ans: q.ans };
                    if (q.img.trim()) o.img = q.img.trim();
                    if (q.exp.trim()) o.exp = q.exp.trim();
                    return o;
                });
                var dp = parseInt(f.pass.value, 10), dm = parseInt(f.time.value || '0', 10);
                return { id: id, data: {
                    code: f.code.value.trim(), kind: f.kind.value.trim(), title: title, level: level.value,
                    icon: f.icon.value.trim() || '📘', desc: f.desc.value.trim(), pass: dp >= 0 ? dp : 0,
                    time: (dm >= 0 && dm <= 600 ? dm : 0) * 60, shuffle: shuffle.checked,
                    passMsg: f.passMsg.value.trim(), failMsg: f.failMsg.value.trim(), questions: dq, draft: true
                } };
            }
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
        }), btn('Qaralama kimi saxla', BTN_LIGHT, function () {
            var c;
            try { c = collect(true); } catch (e) { say(e.message, 'err'); return; }
            saveRow('exam', c.id, c.data, false).then(function (x) {
                if (x.error) { say(dbErr(x.error), 'err'); return; }
                say('Qaralama saxlandı (saytda görünmür). Siyahıdan "Redaktə" ilə davam edə bilərsiniz.');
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
            var bulk = bulkTools('news');
            var head = h('div', 'flex flex-wrap items-center justify-between gap-3');
            head.append(h('h2', 'text-lg font-black text-slate-900', 'Əl ilə əlavə olunan xəbərlər (' + rows.length + ')'),
                btn('+ Yeni xəbər', BTN_PRIMARY, function () { renderNewsEditor(null); }));
            wrap.append(head, h('p', 'text-xs text-slate-500', 'Bunlar avtomatik toplanan xəbərlərlə birlikdə lentdə tarixə görə sıralanır (ən yeni 10).'));
            var list = h('div', 'space-y-2');
            if (rows.length) { wrap.append(bulk.bar); list.append(bulk.all(list)); }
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
                card.append(bulk.box({ id: row.id, title: d.title || row.id }), info, acts);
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


    // ---------- statistika (yalnız adminlər oxuya bilir: site_stats RLS) ----------
    function fmtN(n) { return Number(n || 0).toLocaleString('az'); }
    // ---------- Android tətbiq statistikası (kind = 'app'; tətbiq hit_stat ilə yazır) ----------
    function dayKey(d) {
        var m = d.getMonth() + 1, day = d.getDate();
        return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
    }
    function dataTable(title, heads, body) {
        var box = h('div', 'bg-white border border-slate-200 rounded-xl overflow-hidden');
        box.append(h('div', 'px-4 py-3 border-b border-slate-200 text-sm font-bold text-slate-900', title));
        var scroll = h('div', 'overflow-x-auto');
        var t = h('table', 'w-full text-sm');
        var tr = h('tr', 'text-left text-xs text-slate-500 bg-slate-50');
        heads.forEach(function (x, i) { tr.append(h('th', 'px-4 py-2 font-bold' + (i ? ' text-right' : ''), x)); });
        var th = h('thead'); th.append(tr); t.append(th);
        var tb = h('tbody', 'divide-y divide-slate-100');
        body.forEach(function (r) {
            var row = h('tr');
            r.forEach(function (c, i) { row.append(h('td', 'px-4 py-2 ' + (i ? 'text-right font-black text-slate-900' : 'text-slate-700'), c)); });
            tb.append(row);
        });
        t.append(tb); scroll.append(t); box.append(scroll);
        return box;
    }
    function appSection(appRows) {
        var map = {};
        appRows.forEach(function (r) { map[r.key] = Number(r.count) || 0; });
        var sec = h('div', 'space-y-3');
        sec.append(h('h2', 'text-lg font-black text-slate-900 pt-2', 'Android tətbiqi'),
            h('p', 'text-xs text-slate-500', 'Hər cihaz gündə bir dəfə sayılır (anonim, cihaz identifikatoru yoxdur). Debug quraşdırmalar sayılmır. Ətraflı demoqrafik məlumat üçün Firebase Console-a baxın.'));
        if (!appRows.length) {
            sec.append(h('p', 'text-sm text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-4', 'Hələ məlumat yoxdur. Yeni APK-nı quraşdırıb açın, sonra yeniləyin.'));
            return sec;
        }
        var days = [], total7 = 0, i, d;
        for (i = 0; i < 14; i++) {
            d = new Date(); d.setDate(d.getDate() - i);
            var k = dayKey(d), n = map['dau-' + k] || 0;
            days.push([k, fmtN(n)]);
            if (i < 7) total7 += n;
        }
        var cards = h('div', 'grid grid-cols-2 sm:grid-cols-4 gap-3');
        [['Bu gün aktiv cihaz', map['dau-' + dayKey(new Date())] || 0], ['Son 7 gün (günlük cəmi)', total7],
         ['Cəmi cihaz', map['first-seen'] || 0], ['Bitirilən test', map['test-done'] || 0]].forEach(function (x) {
            var c = h('div', 'bg-white border border-slate-200 rounded-xl p-4 text-center');
            c.append(h('div', 'text-2xl font-black text-slate-900', fmtN(x[1])), h('div', 'text-xs text-slate-500 mt-1', x[0]));
            cards.append(c);
        });
        var vers = appRows.filter(function (r) { return r.key.indexOf('ver-') === 0; })
            .sort(function (a, b) { return Number(b.count) - Number(a.count); })
            .map(function (r) { return [r.key.slice(4).replace(/-/g, '.'), fmtN(r.count)]; });
        sec.append(cards, dataTable('Son 14 gün: aktiv cihazlar', ['Tarix', 'Cihaz'], days));
        if (vers.length) sec.append(dataTable('Versiyalar üzrə cihazlar', ['Versiya', 'Cihaz'], vers));
        return sec;
    }

    function renderStats() {
        Promise.all([
            sb.from('site_stats').select('kind,key,count'),
            sb.from('site_content').select('kind,id,data').in('kind', ['article', 'lesson']),
            fetch('data/articles.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
            fetch('data/lessons.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
        ]).then(function (res) {
            var st = res[0];
            if (st.error) { view.replaceChildren(); say(dbErr(st.error) + ' (Statistika üçün supabase/stats.sql faylını da işə salın.)', 'err'); return; }
            var titles = { article: {}, video: {} };
            ((res[2] && res[2].items) || []).forEach(function (a) { if (a.id) titles.article[a.id] = a.title; });
            ((res[3] && res[3].items) || []).forEach(function (l) { if (l.id) titles.video[l.id] = l.title; });
            (res[1].data || []).forEach(function (r) {
                var t = r.data && r.data.title;
                if (t) titles[r.kind === 'lesson' ? 'video' : 'article'][r.id] = t;
            });
            var rows = st.data || [];
            var visits = 0;
            rows.forEach(function (r) { if (r.kind === 'site' && r.key === 'visits') visits += Number(r.count) || 0; });
            function list(kind) {
                return rows.filter(function (r) { return r.kind === kind; })
                    .sort(function (a, b) { return Number(b.count) - Number(a.count); });
            }
            var arts = list('article'), vids = list('video');
            function sum(a) { return a.reduce(function (t, r) { return t + (Number(r.count) || 0); }, 0); }

            var wrap = h('div', 'space-y-5');
            wrap.append(h('h2', 'text-lg font-black text-slate-900', 'Sayt statistikası'),
                h('p', 'text-xs text-slate-500', 'Bu rəqəmlər saytda göstərilmir, yalnız admin hesabı görür. Eyni brauzerdən təkrar giriş 30 dəq, məqalə/video 24 saat ərzində bir dəfə sayılır.'));
            var cards = h('div', 'grid grid-cols-1 sm:grid-cols-3 gap-3');
            [['Sayta giriş', visits], ['Məqalə oxunması', sum(arts)], ['Video baxışı', sum(vids)]].forEach(function (x) {
                var c = h('div', 'bg-white border border-slate-200 rounded-xl p-4 text-center');
                c.append(h('div', 'text-2xl font-black text-slate-900', fmtN(x[1])), h('div', 'text-xs text-slate-500 mt-1', x[0]));
                cards.append(c);
            });
            wrap.append(cards);

            function table(title, kind, data) {
                var box = h('div', 'bg-white border border-slate-200 rounded-xl overflow-hidden');
                box.append(h('div', 'px-4 py-3 border-b border-slate-200 text-sm font-bold text-slate-900', title + ' (' + data.length + ')'));
                if (!data.length) { box.append(h('p', 'px-4 py-3 text-sm text-slate-500', 'Hələ məlumat yoxdur.')); return box; }
                var ul = h('ul', 'divide-y divide-slate-100');
                data.forEach(function (r) {
                    var li = h('li', 'px-4 py-2 flex items-center justify-between gap-3 text-sm');
                    var left = h('div', 'min-w-0');
                    left.append(h('div', 'text-slate-900 truncate', titles[kind][r.key] || r.key));
                    if (titles[kind][r.key]) left.append(h('div', 'text-[11px] text-slate-400 truncate', r.key));
                    li.append(left, h('span', 'font-black text-slate-900 shrink-0', fmtN(r.count)));
                    ul.append(li);
                });
                box.append(ul);
                return box;
            }
            wrap.append(table('Məqalələr üzrə oxunma', 'article', arts), table('Videolar üzrə baxış', 'video', vids));
            wrap.append(appSection(list('app')));
            wrap.append(btn('Yenilə', BTN_LIGHT, render));
            view.replaceChildren(wrap);
        });
    }

    function renderFactList() {
        listRows('fact').then(function (r) {
            if (r.error) { view.replaceChildren(); say(dbErr(r.error), 'err'); return; }
            var rows = r.data || [];
            var wrap = h('div', 'space-y-4');
            var bulk = bulkTools('fact');
            var head = h('div', 'flex flex-wrap items-center justify-between gap-3');
            head.append(h('h2', 'text-lg font-black text-slate-900', 'Əlavə etdiyiniz faktlar (' + rows.length + ')'),
                btn('+ Yeni fakt', BTN_PRIMARY, function () { renderFactEditor(null); }));
            wrap.append(head, h('p', 'text-xs text-slate-500', 'Saytda hər gün bir fakt göstərilir. Hazır faktlar (data/facts.json) və buradakılar növbə ilə dəyişir. Faktda tarix seçsəniz, həmin gün məhz o göstərilir.'));
            var list = h('div', 'space-y-2');
            if (rows.length) { wrap.append(bulk.bar); list.append(bulk.all(list)); }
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
                card.append(bulk.box({ id: row.id, title: d.text || row.id }), info, acts);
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

    // =====================  MƏQALƏLƏR VƏ VİDEODƏRSLƏR  =====================
    // Növlər: article, lesson. data/articles.json və data/lessons.json fayllarına toxunulmur:
    // admin məzmunu onların üzərinə əlavə olunur (eyni id / eyni video olarsa admin versiyası əvəz edir).
    // data.hidden = true -> element saytda göstərilmir; data.tombstone = true -> yalnız statik elementi gizlədir.
    var COLORS = [['geo', 'Yaşıl'], ['ocean', 'Mavi'], ['amber', 'Narıncı'], ['purple', 'Bənövşəyi']];
    var BLOCK_TYPES = [['p', 'Abzas'], ['h', 'Alt başlıq'], ['list', 'Siyahı'], ['table', 'Cədvəl'], ['image', 'Şəkil'], ['gallery', 'Qalereya']];

    function pad2(n) { return (n < 10 ? '0' : '') + n; }
    function todayStr() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
    function slugH(s) { return slug(s).replace(/_/g, '-').replace(/^-+|-+$/g, ''); }
    function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }); }
    function clone(x) { return JSON.parse(JSON.stringify(x)); }
    function okSrc(u) { return /^https:\/\//i.test(u) || (/^[\w\-./%]+$/.test(u) && u.indexOf('//') !== 0); }

    function selectEl(opts, value, fn) {
        var s = h('select', INPUT);
        opts.forEach(function (o) { var op = h('option', '', o[1]); op.value = o[0]; s.append(op); });
        s.value = value || '';
        if (fn) s.addEventListener('change', function () { fn(s.value); });
        return s;
    }
    function checkbox(checked) { var c = h('input'); c.type = 'checkbox'; c.checked = !!checked; return c; }
    function tagInp(value, tags, id) {
        var i = inp(value, 'məs. Kartoqrafiya');
        var dl = h('datalist'); dl.id = id;
        uniq(tags).forEach(function (t) { var o = h('option'); o.value = t; dl.append(o); });
        i.setAttribute('list', id);
        var w = h('div'); w.append(i, dl); w.input = i;
        return w;
    }
    function fetchStatic(file) {
        return fetch('data/' + file + '?t=' + Date.now(), { cache: 'no-store' })
            .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .then(function (d) { return Array.isArray(d.items) ? d.items : []; })
            .catch(function () { return []; });
    }
    function toggleHidden(kind, row) {
        var data = Object.assign({}, row.data || {});
        if (data.hidden) delete data.hidden; else data.hidden = true;
        return saveRow(kind, row.id, data, true);
    }
    function done(x, okMsg) {
        if (x.error) say(dbErr(x.error), 'err');
        else { if (okMsg) say(okMsg); render(); }
    }

    // Ortaq siyahı: bazadakı elementlər + saytdakı statik (JSON) elementlər
    function renderContentList(cfg) {
        Promise.all([listRows(cfg.kind), fetchStatic(cfg.file)]).then(function (res) {
            var r = res[0];
            if (r.error) { view.replaceChildren(); say(dbErr(r.error), 'err'); return; }
            var rows = (r.data || []).slice().sort(function (a, b) {
                return String((b.data || {}).date || '').localeCompare(String((a.data || {}).date || ''));
            });
            var statics = res[1].map(function (it) { return { item: it, id: cfg.staticId(it) }; }).filter(function (s) { return s.id; });
            var byId = {}, have = {};
            statics.forEach(function (s) { byId[s.id] = s; });
            rows.forEach(function (x) { have[x.id] = true; });
            var ctx = { rows: rows, statics: statics };
            var real = rows.filter(function (x) { return !(x.data || {}).tombstone; });
            rows = rows.filter(function (x) { return !(x.data || {}).purged; });
            var bulk = bulkTools(cfg.kind, cfg.kind, cfg.staticId);
            function itemOf(row) {
                var d = row.data || {};
                return { id: row.id, title: d.title || row.id, isStatic: !!byId[row.id],
                    keep: cfg.keep ? cfg.keep(d) : {}, before: cfg.beforeDelete ? function () { cfg.beforeDelete(row); } : null };
            }

            var wrap = h('div', 'space-y-6');
            var head = h('div', 'flex flex-wrap items-center justify-between gap-3');
            var headBtns = h('div', 'flex flex-wrap items-center gap-2');
            if (cfg.headExtra) headBtns.append(cfg.headExtra(ctx));
            headBtns.append(btn(cfg.newLabel, BTN_PRIMARY, function () { cfg.edit(null, ctx); }));
            head.append(h('h2', 'text-lg font-black text-slate-900', cfg.title + ' (' + real.length + ')'), headBtns);
            wrap.append(head, h('p', 'text-xs text-slate-500', cfg.note), bulk.bar);

            var list = h('div', 'space-y-2');
            if (rows.length) list.append(bulk.all(list));
            if (!rows.length) list.append(h('p', 'text-sm text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-4', cfg.emptyText));
            rows.forEach(function (row) {
                var d = row.data || {};
                var card = h('div', 'bg-white border border-slate-200 rounded-xl p-3 flex flex-wrap items-center gap-3');
                var info = h('div', 'flex-1 min-w-[200px]');
                var acts = h('div', 'flex flex-wrap gap-2');
                if (d.tombstone) {
                    info.append(h('div', 'font-bold text-sm text-slate-900', d.title || row.id),
                        h('div', 'text-xs text-amber-700', 'Saytdakı statik element gizlədilib'));
                    acts.append(btn('Yenidən göstər', BTN_LIGHT, function () { delRow(cfg.kind, row.id).then(function (x) { done(x, 'Element yenidən saytda görünür.'); }); }));
                } else {
                    var overrides = !!byId[row.id];
                    info.append(h('div', 'font-bold text-sm text-slate-900', d.title || row.id),
                        h('div', 'text-xs text-slate-500', cfg.rowMeta(row) + ' · ' + (d.draft ? 'qaralama' : d.hidden ? 'gizlidir' : 'dərc olunub') + (overrides ? ' · statik versiyanı əvəz edir' : '')));
                    var a = h('a', BTN_LIGHT, 'Bax'); a.href = cfg.viewHref; a.target = '_blank'; a.rel = 'noopener';
                    acts.append(
                        btn('Redaktə', BTN_LIGHT, function () { cfg.edit(row, ctx); }),
                        (d.draft ? h('span', 'text-xs text-amber-700 self-center', 'Dərc üçün redaktə edib saxlayın') : btn(d.hidden ? 'Göstər' : 'Gizlət', BTN_LIGHT, function () { toggleHidden(cfg.kind, row).then(function (x) { done(x); }); })),
                        a,
                        btn('Sil', BTN_DANGER, function () {
                            var extra = overrides ? '\nSaytdakı köhnə (statik) versiya yenidən görünəcək.' : '';
                            if (!confirm('"' + (d.title || row.id) + '" həmişəlik silinsin?' + extra)) return;
                            if (cfg.beforeDelete) cfg.beforeDelete(row);
                            delRow(cfg.kind, row.id).then(function (x) { done(x, 'Silindi.'); });
                        }));
                }
                card.append(bulk.box(itemOf(row)), info, acts);
                list.append(card);
            });
            wrap.append(list);

            var rest = statics.filter(function (s) { return !have[s.id]; });
            if (rest.length) {
                var box = h('details', 'bg-white border border-slate-200 rounded-xl p-3');
                box.append(h('summary', 'text-sm font-bold text-slate-700 cursor-pointer', cfg.staticTitle + ' (' + rest.length + ')'));
                var sl = h('div', 'mt-3 space-y-2');
                sl.append(bulk.all(sl));
                rest.forEach(function (s) {
                    var line = h('div', 'flex flex-wrap items-center gap-3');
                    var t = h('div', 'flex-1 min-w-[200px]');
                    t.append(h('div', 'text-sm text-slate-900', cfg.itemTitle(s.item)), h('div', 'text-[11px] text-slate-400', cfg.itemMeta(s.item)));
                    line.append(bulk.box({ id: s.id, title: cfg.itemTitle(s.item), isStatic: true, keep: cfg.keep ? cfg.keep(s.item) : {} }), t,
                        btn('Köçür və aç', BTN_LIGHT, function () { cfg.edit({ id: s.id, data: clone(s.item), isCopy: true }, ctx); }),
                        btn('Saytdan gizlət', BTN_DANGER, function () {
                            if (!confirm('"' + cfg.itemTitle(s.item) + '" saytdan gizlədilsin? (Sonra "Yenidən göstər" ilə qaytarmaq olar.)')) return;
                            saveRow(cfg.kind, s.id, Object.assign({ hidden: true, tombstone: true, title: cfg.itemTitle(s.item) }, cfg.keep ? cfg.keep(s.item) : {}), true).then(function (x) { done(x, 'Gizlədildi.'); });
                        }));
                    sl.append(line);
                });
                box.append(sl, h('p', 'text-[11px] text-slate-400 mt-2', 'Köçürülən element yadda saxlandıqda saytdakı JSON versiyasının yerinə keçir (eyni id). "Birdəfəlik sil" seçilənləri JSON faylından da silir.'));
                wrap.append(box);
            }
            view.replaceChildren(wrap);
        });
    }

    // ---------- məqalələr ----------
    function renderArticleList() {
        renderContentList({
            kind: 'article', file: 'articles.json', title: 'Məqalələr', newLabel: '+ Yeni məqalə', viewHref: 'articles.html',
            note: 'Burada əlavə etdiyiniz məqalələr data/articles.json-dakı məqalələrlə birlikdə, tarixə görə (ən yenisi əvvəldə) göstərilir.',
            emptyText: 'Hələ məqalə əlavə edilməyib. "Yeni məqalə" düyməsi ilə başlayın.',
            staticTitle: 'Saytdakı hazır (JSON) məqalələr', edit: renderArticleEditor,
            staticId: function (a) { return a && a.title && /^[A-Za-z0-9_-]{1,60}$/.test(a.id || '') ? a.id : ''; },
            itemTitle: function (a) { return a.title; },
            itemMeta: function (a) { return (a.date || '') + ' · ' + (a.tag || '') + ' · ' + a.id; },
            rowMeta: function (row) { var d = row.data || {}; return (d.date || '') + ' · ' + (d.tag || '') + ' · ' + row.id; }
        });
    }

    // Sadə mətn -> bloklar: boş sətirlə ayrılmış hissələr; "## Başlıq", "- maddə", "1. maddə"
    function textToBlocks(text) {
        var out = [];
        String(text).replace(/\r/g, '').split(/\n{2,}/).forEach(function (chunk) {
            var lines = chunk.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
            while (lines.length && /^#{1,4}\s+\S/.test(lines[0])) out.push({ type: 'h', text: lines.shift().replace(/^#{1,4}\s+/, '') });
            if (!lines.length) return;
            if (lines.every(function (l) { return /^[-•*]\s+/.test(l); })) {
                out.push({ type: 'list', items: lines.map(function (l) { return l.replace(/^[-•*]\s+/, ''); }) });
            } else if (lines.every(function (l) { return /^\d+[.)]\s+/.test(l); })) {
                out.push({ type: 'list', ordered: true, items: lines.map(function (l) { return l.replace(/^\d+[.)]\s+/, ''); }) });
            } else out.push({ type: 'p', text: lines.join(' ') });
        });
        return out;
    }
    function blankBlock(type) {
        return ({
            p: { type: 'p', text: '' }, h: { type: 'h', text: '' },
            list: { type: 'list', items: [] }, table: { type: 'table', headers: [], rows: [] },
            image: { type: 'image', src: '', alt: '', caption: '' }, gallery: { type: 'gallery', images: [] }
        })[type];
    }
    function splitCells(s) { return String(s).split('|').map(function (x) { return x.trim(); }); }

    function renderArticleEditor(row, ctx) {
        var d = row ? clone(row.data || {}) : {};
        var blocks = (Array.isArray(d.blocks) ? d.blocks : []).filter(function (b) { return b && typeof b === 'object'; });
        blocks.forEach(function (b) { if (!BLOCK_TYPES.some(function (t) { return t[0] === b.type; })) b.type = 'p'; });
        if (!blocks.length && d.body) blocks = textToBlocks(d.body);

        var tags = ctx.rows.map(function (x) { return (x.data || {}).tag; }).concat(ctx.statics.map(function (s) { return s.item.tag; }));
        var f = {
            id: inp(row ? row.id : '', 'məs. relyef-formalari'),
            title: inp(d.title, 'Məqalənin başlığı'),
            date: inp(d.date || todayStr(), '', 'date'),
            read: inp(d.read != null ? d.read : '', 'oxuma dəqiqəsi', 'number'),
            summary: area(d.summary, 3, 'Kartda görünən qısa təsvir (1-3 cümlə)'),
            image: inp(d.image, 'https://… və ya images/sekil.jpg (kartın üz qabığı, istəyə görə)'),
            alt: inp(d.alt, 'Şəklin təsviri (istəyə görə)')
        };
        f.id.disabled = !!row; f.id.classList.add('font-mono');
        if (!row) f.title.addEventListener('blur', function () { if (!f.id.value.trim()) f.id.value = slugH(f.title.value).slice(0, 60); });
        var tagW = tagInp(d.tag, tags, 'art-tags');
        var color = selectEl(COLORS, COLORS.some(function (c) { return c[0] === d.color; }) ? d.color : 'geo');
        var shown = checkbox(row ? (d.draft ? true : !d.hidden) : true);

        // ----- blok redaktoru -----
        var bBox = h('div', 'space-y-3');
        function blockBody(b) {
            var box = h('div', 'space-y-2');
            var i;
            if (b.type === 'p') {
                i = area(b.text, 4, 'Abzasın mətni. **qalın** yazmaq üçün ulduzlardan istifadə edin.');
                i.addEventListener('input', function () { b.text = i.value; });
                box.append(i);
            } else if (b.type === 'h') {
                i = inp(b.text, 'Alt başlıq');
                i.addEventListener('input', function () { b.text = i.value; });
                box.append(i);
            } else if (b.type === 'list') {
                i = area((b.items || []).join('\n'), 4, 'Hər sətir bir maddə');
                i.addEventListener('input', function () { b.items = i.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); });
                var ord = checkbox(b.ordered);
                ord.addEventListener('change', function () { b.ordered = ord.checked; });
                var ol = h('label', 'flex items-center gap-2 text-sm'); ol.append(ord, h('span', '', 'Nömrələnmiş siyahı'));
                box.append(i, ol);
            } else if (b.type === 'table') {
                var hd = inp((b.headers || []).join(' | '), 'Başlıqlar: Ad | Sahə | Əhali');
                hd.addEventListener('input', function () { b.headers = splitCells(hd.value).filter(Boolean); });
                var rw = area((b.rows || []).map(function (r) { return (Array.isArray(r) ? r : [r]).join(' | '); }).join('\n'), 5, 'Hər sətir bir cərgə, xanalar | ilə ayrılır');
                rw.classList.add('font-mono', 'text-xs');
                rw.addEventListener('input', function () {
                    b.rows = rw.value.split('\n').filter(function (s) { return s.trim(); }).map(splitCells);
                });
                var cp = inp(b.caption, 'Cədvəlin alt yazısı (istəyə görə)');
                cp.addEventListener('input', function () { b.caption = cp.value; });
                box.append(field('Başlıq cərgəsi', hd), field('Cərgələr', rw), field('Alt yazı', cp));
            } else if (b.type === 'image') {
                var src = inp(b.src, 'https://… və ya images/sekil.jpg');
                src.addEventListener('input', function () { b.src = src.value; });
                var alt = inp(b.alt, 'Şəklin təsviri'); alt.addEventListener('input', function () { b.alt = alt.value; });
                var cap = inp(b.caption, 'Alt yazı (istəyə görə)'); cap.addEventListener('input', function () { b.caption = cap.value; });
                var al = selectEl([['', 'Mərkəzdə'], ['left', 'Solda (mətn ətrafında)'], ['right', 'Sağda (mətn ətrafında)']], b.align, function (v) { b.align = v; });
                var sz = selectEl([['', 'Tam en'], ['sm', 'Kiçik'], ['md', 'Orta'], ['lg', 'Böyük']], b.size, function (v) { b.size = v; });
                var g = h('div', 'grid sm:grid-cols-2 gap-3');
                g.append(field('Şəklin ünvanı', src), field('Təsvir (alt)', alt), field('Alt yazı', cap), field('Yerləşmə', al), field('Ölçü', sz));
                box.append(g);
            } else if (b.type === 'gallery') {
                i = area((b.images || []).map(function (x) { return (x.src || '') + (x.caption ? ' | ' + x.caption : ''); }).join('\n'), 4, 'Hər sətir bir şəkil: ünvan | alt yazı');
                i.classList.add('font-mono', 'text-xs');
                i.addEventListener('input', function () {
                    b.images = i.value.split('\n').filter(function (s) { return s.trim(); }).map(function (s) {
                        var p = splitCells(s); var o = { src: p[0] }; if (p.slice(1).join(' | ')) o.caption = p.slice(1).join(' | '); return o;
                    });
                });
                box.append(i);
            }
            return box;
        }
        function paintBlocks() {
            bBox.replaceChildren();
            if (!blocks.length) bBox.append(h('p', 'text-sm text-slate-500 bg-white border border-dashed border-slate-300 rounded-xl p-4', 'Hələ blok yoxdur. Aşağıdakı düymələrlə əlavə edin və ya mətni yapışdırıb bloklara çevirin.'));
            blocks.forEach(function (b, bi) {
                var card = h('div', 'bg-white border border-slate-200 rounded-xl p-3 space-y-2');
                var top = h('div', 'flex flex-wrap items-center justify-between gap-2');
                var typeSel = selectEl(BLOCK_TYPES, b.type, function (v) {
                    var nb = blankBlock(v);
                    if (b.text != null && 'text' in nb) nb.text = b.text;
                    blocks[bi] = nb; paintBlocks();
                });
                typeSel.style.width = 'auto';
                var tools = h('div', 'flex gap-1.5');
                tools.append(
                    btn('↑', BTN_LIGHT, function () { if (bi > 0) { blocks.splice(bi - 1, 0, blocks.splice(bi, 1)[0]); paintBlocks(); } }),
                    btn('↓', BTN_LIGHT, function () { if (bi < blocks.length - 1) { blocks.splice(bi + 1, 0, blocks.splice(bi, 1)[0]); paintBlocks(); } }),
                    btn('Sil', BTN_DANGER, function () { blocks.splice(bi, 1); paintBlocks(); }));
                top.append(typeSel, tools);
                card.append(top, blockBody(b));
                bBox.append(card);
            });
        }
        paintBlocks();
        var addBar = h('div', 'flex flex-wrap gap-2');
        BLOCK_TYPES.forEach(function (t) { addBar.append(btn('+ ' + t[1], BTN_LIGHT, function () { blocks.push(blankBlock(t[0])); paintBlocks(); })); });

        // mətndən bloklar
        var paste = area('', 6, 'Mətni buraya yapışdırın. Boş sətir = yeni abzas. "## Başlıq" = alt başlıq, "- maddə" = siyahı.');
        var pasteBox = h('details', 'bg-white border border-slate-200 rounded-xl p-3');
        var pasteIn = h('div', 'mt-3 space-y-2');
        pasteIn.append(paste, btn('Bloklara çevir və əlavə et', BTN_LIGHT, function () {
            var nb = textToBlocks(paste.value);
            if (!nb.length) { say('Yapışdırılan mətn boşdur.', 'err'); return; }
            nb.forEach(function (b) { blocks.push(b); });
            paste.value = ''; paintBlocks();
            say(nb.length + ' blok əlavə edildi. Yadda saxlamağı unutmayın.');
        }));
        pasteBox.append(h('summary', 'text-sm font-bold text-slate-700 cursor-pointer', 'Mətndən bloklar yarat (yapışdır)'), pasteIn);

        // JSON görünüşü
        var jsonArea = area('', 8); jsonArea.classList.add('font-mono', 'text-xs');
        var jsonBox = h('details', 'bg-white border border-slate-200 rounded-xl p-3');
        var jsonIn = h('div', 'mt-3 space-y-2');
        jsonIn.append(jsonArea, btn('JSON-u tətbiq et', BTN_LIGHT, function () {
            try {
                var arr = JSON.parse(jsonArea.value);
                if (!Array.isArray(arr) || !arr.every(function (x) { return x && typeof x === 'object'; })) throw new Error('obyektlərdən ibarət massiv olmalıdır');
                arr.forEach(function (b) { if (!BLOCK_TYPES.some(function (t) { return t[0] === b.type; })) b.type = 'p'; });
                blocks = arr; paintBlocks(); say('Bloklar yeniləndi.');
            } catch (e) { say('JSON xətası: ' + e.message, 'err'); }
        }));
        jsonBox.append(h('summary', 'text-sm font-bold text-slate-700 cursor-pointer', 'Bloklara JSON kimi bax / redaktə et (əlavə)'), jsonIn);
        jsonBox.addEventListener('toggle', function () { if (jsonBox.open) jsonArea.value = JSON.stringify(blocks, null, 2); });

        function cleanBlocks(lenient) {
            var out = [];
            blocks.forEach(function (b, i) {
                var n = 'Blok ' + (i + 1) + ': ', o = Object.assign({}, b), t;
                if (b.type === 'p') {
                    t = String(b.text || '').trim();
                    if (!t && !b.image) return;
                    if (t) o.text = t; else delete o.text;
                } else if (b.type === 'h') {
                    t = String(b.text || '').trim(); if (!t) return; o.text = t;
                } else if (b.type === 'list') {
                    o.items = (b.items || []).map(String).map(function (s) { return s.trim(); }).filter(Boolean);
                    if (!o.items.length) return;
                    if (b.ordered) o.ordered = true; else delete o.ordered;
                } else if (b.type === 'table') {
                    o.headers = (b.headers || []).map(String).map(function (s) { return s.trim(); }).filter(Boolean);
                    o.rows = (b.rows || []).filter(function (r) { return Array.isArray(r) && r.some(function (c) { return String(c).trim(); }); });
                    if (!o.rows.length) return;
                    if (!o.headers.length) delete o.headers;
                    if (!String(b.caption || '').trim()) delete o.caption; else o.caption = b.caption.trim();
                } else if (b.type === 'image') {
                    t = String(b.src || '').trim();
                    if (!t) return;
                    if (!lenient && !okSrc(t)) throw new Error(n + 'şəkil ünvanı https:// ilə başlamalı və ya saytdakı qovluq yolu olmalıdır.');
                    o.src = t;
                    ['alt', 'caption', 'align', 'size'].forEach(function (k) { if (!String(b[k] || '').trim()) delete o[k]; else o[k] = String(b[k]).trim(); });
                } else if (b.type === 'gallery') {
                    o.images = (b.images || []).filter(function (x) { return x && String(x.src || '').trim(); });
                    o.images.forEach(function (x) { if (!lenient && !okSrc(String(x.src).trim())) throw new Error(n + 'qalereyada yanlış şəkil ünvanı: ' + x.src); x.src = String(x.src).trim(); });
                    if (!o.images.length) return;
                }
                out.push(o);
            });
            return out;
        }

        function collect(draft) {
            var id = f.id.value.trim();
            if (!/^[A-Za-z0-9_-]{1,60}$/.test(id)) throw new Error('ID yalnız latın hərfləri, rəqəm, _ və - ola bilər (maks. 60).');
            if (!row) {
                if (ctx.rows.some(function (x) { return x.id === id; })) throw new Error('Bu ID artıq mövcuddur.');
                if (ctx.statics.some(function (s) { return s.id === id; })) throw new Error('Bu ID saytdakı hazır məqalədə var. Onu redaktə etmək üçün siyahıda "Köçür və aç" istifadə edin.');
            }
            var title = f.title.value.trim();
            if (!title) throw new Error('Başlıq boş ola bilməz.');
            var dateOk = /^\d{4}-\d{2}-\d{2}$/.test(f.date.value);
            if (!dateOk && !draft) throw new Error('Tarixi seçin.');
            var read = f.read.value === '' ? 0 : parseInt(f.read.value, 10);
            if (!(read >= 0 && read <= 300)) { if (!draft) throw new Error('Oxuma müddəti 0-300 dəqiqə arası olmalıdır.'); read = 0; }
            var img = f.image.value.trim();
            if (img && !draft && !okSrc(img)) throw new Error('Üz qabığı şəkli https:// ilə başlamalı və ya saytdakı qovluq yolu olmalıdır (məs. images/avrasiya/sekil.jpg).');
            var bl = cleanBlocks(draft);
            if (!bl.length && !draft) throw new Error('Məqalənin ən azı bir məzmun bloku olmalıdır.');
            var firstP = bl.filter(function (b) { return b.type === 'p' && b.text; })[0];
            var data = Object.assign({}, d, {
                date: dateOk ? f.date.value : todayStr(), tag: tagW.input.value.trim(), color: color.value, title: title,
                summary: f.summary.value.trim(), body: firstP ? firstP.text : (f.summary.value.trim() || title), blocks: bl
            });
            if (read) data.read = read; else delete data.read;
            if (img) data.image = img; else delete data.image;
            if (f.alt.value.trim()) data.alt = f.alt.value.trim(); else delete data.alt;
            if (draft) { data.hidden = true; data.draft = true; }
            else { if (shown.checked) delete data.hidden; else data.hidden = true; delete data.draft; }
            delete data.tombstone;
            return { id: id, data: data };
        }

        var form = h('div', 'space-y-5');
        var grid = h('div', 'grid sm:grid-cols-2 gap-4');
        grid.append(
            field('Başlıq', f.title),
            field('ID (dəyişmir)', f.id, row ? (row.isCopy ? 'Hazır məqalə ilə eyni ID: yadda saxlasanız onu əvəz edir' : '') : 'Avtomatik başlıqdan yaranır. Saytda hit sayğacı üçün istifadə olunur.'),
            field('Tarix', f.date), field('Oxuma müddəti (dəq)', f.read),
            field('Mövzu / etiket', tagW), field('Rəng', color));
        form.append(h('h2', 'text-lg font-black text-slate-900', row ? 'Redaktə: ' + (d.title || row.id) : 'Yeni məqalə'), grid,
            field('Qısa təsvir', f.summary),
            (function () { var g = h('div', 'grid sm:grid-cols-2 gap-4'); g.append(field('Üz qabığı şəkli (https və ya images/...)', f.image), field('Üz qabığı təsviri', f.alt)); return g; })());
        var l = h('label', 'flex items-center gap-2 text-sm'); l.append(shown, h('span', '', 'Saytda göstərilsin'));
        form.append(l, h('h3', 'text-base font-black text-slate-900 pt-2', 'Məqalənin məzmunu'), bBox, addBar, pasteBox, jsonBox);

        var bar = h('div', 'flex flex-wrap gap-3 pt-2 sticky bottom-0 bg-slate-50/95 py-3 border-t border-slate-200');
        bar.append(btn('Yadda saxla', BTN_PRIMARY, function () {
            var c;
            try { c = collect(); } catch (e) { say(e.message, 'err'); return; }
            saveRow('article', c.id, c.data, true).then(function (x) {
                if (x.error) { say(dbErr(x.error), 'err'); return; }
                say('Yadda saxlandı. Dəyişiklik saytda dərhal görünür.');
                tab = 'article'; render();
            });
        }), btn('Qaralama kimi saxla', BTN_LIGHT, function () {
            var c;
            try { c = collect(true); } catch (e) { say(e.message, 'err'); return; }
            saveRow('article', c.id, c.data, true).then(function (x) {
                if (x.error) { say(dbErr(x.error), 'err'); return; }
                say('Qaralama saxlandı (saytda görünmür). Siyahıdan "Redaktə" ilə davam edə bilərsiniz.');
                tab = 'article'; render();
            });
        }), btn('Ləğv et', BTN_LIGHT, function () { say(''); render(); }));
        form.append(bar);
        view.replaceChildren(form);
        window.scrollTo({ top: 0 });
    }

    // ---------- videodərslər ----------
    var ID_RE = /^[\w-]{11}$/, LIST_RE = /^[\w-]{10,64}$/;
    function toUrl(s) { try { return new URL(s); } catch (e) { return null; } }
    function ytVideoId(raw) {
        var s = String(raw == null ? '' : raw).trim();
        if (ID_RE.test(s)) return s;
        var u = toUrl(s);
        if (!u) return null;
        var host = u.hostname.replace(/^(www|m)\./, ''), id = null, m;
        if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
        else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
            if (u.pathname === '/watch') id = u.searchParams.get('v');
            else { m = /^\/(?:embed|shorts|live|v)\/([\w-]{11})/.exec(u.pathname); if (m) id = m[1]; }
        }
        return id && ID_RE.test(id) ? id : null;
    }
    function ytListId(raw) {
        var s = String(raw == null ? '' : raw).trim();
        if (!s) return null;
        if (LIST_RE.test(s)) return s;
        var u = toUrl(s);
        var id = u && /(^|\.)youtube\.com$/.test(u.hostname) ? u.searchParams.get('list') : null;
        return id && LIST_RE.test(id) ? id : null;
    }
    // Eyni açar = eyni dərs (video ID, yalnız playlist olarsa pl-ID)
    function lessonKey(l) {
        var v = ytVideoId(l && l.youtube);
        if (v) return v;
        var p = ytListId(l && l.playlist) || ytListId(l && l.youtube);
        return p ? 'pl-' + p : '';
    }
    function lessonRowId(l) { var k = lessonKey(l); return k ? ('l_' + k).slice(0, 60) : ''; }

    function renderLessonList() {
        renderContentList({
            kind: 'lesson', file: 'lessons.json', title: 'Videodərslər', newLabel: '+ Yeni videodərs', viewHref: 'articles.html#dersler',
            note: 'Burada əlavə etdiyiniz videodərslər data/lessons.json-dakı dərslərlə birlikdə, tarixə görə (ən yenisi əvvəldə) göstərilir. Eyni video iki dəfə çıxmır.',
            emptyText: 'Hələ videodərs əlavə edilməyib. "Yeni videodərs" düyməsi ilə başlayın.',
            staticTitle: 'Saytdakı hazır (JSON) videodərslər', edit: renderLessonEditor,
            staticId: function (l) { return l && l.title ? lessonRowId(l) : ''; },
            keep: function (l) { var o = { youtube: l.youtube }; if (l.playlist) o.playlist = l.playlist; return o; },
            itemTitle: function (l) { return l.title; },
            itemMeta: function (l) { return (l.date || '') + ' · ' + (l.tag || '') + (l.duration ? ' · ' + l.duration + ' dəq' : ''); },
            rowMeta: function (row) { var d = row.data || {}; return (d.date || '') + ' · ' + (d.tag || '') + (d.duration ? ' · ' + d.duration + ' dəq' : ''); }
        });
    }

    function renderLessonEditor(row, ctx) {
        var d = row ? clone(row.data || {}) : {};
        var tags = ctx.rows.map(function (x) { return (x.data || {}).tag; }).concat(ctx.statics.map(function (s) { return s.item.tag; }));
        var f = {
            title: inp(d.title, 'Videodərsin başlığı'),
            youtube: inp(d.youtube, 'https://youtu.be/XXXXXXXXXXX və ya 11 simvollu video ID'),
            playlist: inp(d.playlist, 'Playlist linki və ya ID (istəyə görə)'),
            date: inp(d.date || todayStr(), '', 'date'),
            duration: inp(d.duration != null ? d.duration : '', 'dəqiqə', 'number'),
            start: inp(d.start != null ? d.start : '', 'saniyə (istəyə görə)', 'number'),
            summary: area(d.summary, 3, 'Qısa təsvir (2-3 cümlə)')
        };
        var tagW = tagInp(d.tag, tags, 'les-tags');
        var color = selectEl(COLORS, COLORS.some(function (c) { return c[0] === d.color; }) ? d.color : 'geo');
        var shown = checkbox(row ? (d.draft ? true : !d.hidden) : true);
        var hint = h('span', 'block text-[11px] mt-1');
        function paintHint() {
            var v = ytVideoId(f.youtube.value);
            if (v) { hint.textContent = 'Video tapıldı: ' + v; hint.className = 'block text-[11px] mt-1 text-emerald-700'; }
            else if (f.youtube.value.trim() || f.playlist.value.trim()) {
                var p = ytListId(f.playlist.value) || ytListId(f.youtube.value);
                hint.textContent = p ? 'Yalnız playlist tapıldı: ' + p : 'YouTube linki tanınmadı';
                hint.className = 'block text-[11px] mt-1 ' + (p ? 'text-emerald-700' : 'text-rose-600');
            } else hint.textContent = '';
        }
        f.youtube.addEventListener('input', paintHint); f.playlist.addEventListener('input', paintHint);
        paintHint();

        function collect(draft) {
            var title = f.title.value.trim();
            if (!title) throw new Error('Başlıq boş ola bilməz.');
            var yt = f.youtube.value.trim(), pl = f.playlist.value.trim();
            var probe = { youtube: yt, playlist: pl };
            var key = lessonKey(probe);
            if (!key && !draft) throw new Error('Düzgün YouTube video linki (və ya ID) yazın.');
            if (!draft && yt && !ytVideoId(yt) && !ytListId(yt)) throw new Error('YouTube linki tanınmadı.');
            if (!draft && pl && !ytListId(pl)) throw new Error('Playlist linki/ID-si tanınmadı.');
            var dateOk = /^\d{4}-\d{2}-\d{2}$/.test(f.date.value);
            if (!dateOk && !draft) throw new Error('Tarixi seçin.');
            var dur = f.duration.value === '' ? 0 : parseInt(f.duration.value, 10);
            if (!(dur >= 0 && dur <= 600)) { if (!draft) throw new Error('Müddət 0-600 dəqiqə arası olmalıdır.'); dur = 0; }
            var st = f.start.value === '' ? 0 : parseInt(f.start.value, 10);
            if (!(st >= 0 && st <= 86400)) { if (!draft) throw new Error('Başlanğıc saniyəsi yanlışdır.'); st = 0; }
            var id = row ? row.id : (lessonRowId(probe) || 'd' + Date.now().toString(36));
            if (!row) {
                if (ctx.rows.some(function (x) { return x.id === id; })) throw new Error('Bu video artıq əlavə edilib.');
                if (ctx.statics.some(function (s) { return s.id === id; })) throw new Error('Bu video saytdakı hazır siyahıda var. Onu redaktə etmək üçün siyahıda "Köçür və aç" istifadə edin.');
            }
            var data = Object.assign({}, d, {
                date: dateOk ? f.date.value : todayStr(), tag: tagW.input.value.trim(), color: color.value, title: title,
                summary: f.summary.value.trim(), youtube: yt || pl
            });
            if (pl && yt) data.playlist = pl; else delete data.playlist;
            if (dur) data.duration = dur; else delete data.duration;
            if (st) data.start = st; else delete data.start;
            if (draft) { data.hidden = true; data.draft = true; }
            else { if (shown.checked) delete data.hidden; else data.hidden = true; delete data.draft; }
            delete data.tombstone;
            return { id: id, data: data };
        }

        var form = h('div', 'space-y-5');
        var grid = h('div', 'grid sm:grid-cols-2 gap-4');
        var ytField = field('YouTube linki', f.youtube); ytField.append(hint);
        grid.append(field('Başlıq', f.title), ytField,
            field('Tarix', f.date), field('Müddət (dəq)', f.duration),
            field('Mövzu / etiket', tagW), field('Rəng', color),
            field('Playlist (istəyə görə)', f.playlist, 'Video və playlist birlikdə yazılarsa video playlist daxilində açılır.'),
            field('Başlanğıc saniyə (istəyə görə)', f.start));
        var l = h('label', 'flex items-center gap-2 text-sm'); l.append(shown, h('span', '', 'Saytda göstərilsin'));
        form.append(h('h2', 'text-lg font-black text-slate-900', row ? 'Redaktə: ' + (d.title || row.id) : 'Yeni videodərs'), grid, field('Qısa təsvir', f.summary), l);

        var bar = h('div', 'flex flex-wrap gap-3 pt-2 sticky bottom-0 bg-slate-50/95 py-3 border-t border-slate-200');
        bar.append(btn('Yadda saxla', BTN_PRIMARY, function () {
            var c;
            try { c = collect(); } catch (e) { say(e.message, 'err'); return; }
            saveRow('lesson', c.id, c.data, true).then(function (x) {
                if (x.error) { say(dbErr(x.error), 'err'); return; }
                say('Yadda saxlandı. Dəyişiklik saytda dərhal görünür.');
                tab = 'lesson'; render();
            });
        }), btn('Qaralama kimi saxla', BTN_LIGHT, function () {
            var c;
            try { c = collect(true); } catch (e) { say(e.message, 'err'); return; }
            saveRow('lesson', c.id, c.data, true).then(function (x) {
                if (x.error) { say(dbErr(x.error), 'err'); return; }
                say('Qaralama saxlandı (saytda görünmür). Siyahıdan "Redaktə" ilə davam edə bilərsiniz.');
                tab = 'lesson'; render();
            });
        }), btn('Ləğv et', BTN_LIGHT, function () { say(''); render(); }));
        form.append(bar);
        view.replaceChildren(form);
        window.scrollTo({ top: 0 });
    }

    // ---------- yaddaş kartları (kind = 'card'; şəkillər Supabase Storage-də "cards" anbarında) ----------
    var CARD_BUCKET = 'cards';
    var CARD_MAX = 10 * 1024 * 1024;
    var CARD_TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
    var R2_CARDS = 'https://img.cografiya.org/kartlar/';

    function cardPublicUrl(path) { return sb.storage.from(CARD_BUCKET).getPublicUrl(path).data.publicUrl; }
    // Yalnız bizim anbardakı şəkillər silinə bilər (R2 və başqa ünvanlara toxunulmur)
    function cardStoragePath(url) {
        var base = cardPublicUrl('x').slice(0, -1);
        return typeof url === 'string' && url.indexOf(base) === 0 ? decodeURIComponent(url.slice(base.length).split('?')[0]) : '';
    }
    function cardSrc(v) {
        v = String(v || '').trim();
        if (!v) return '';
        return /^(https?:)?\/\//i.test(v) || v.charAt(0) === '/' ? v : R2_CARDS + encodeURI(v);
    }
    function checkCardFile(file) {
        if (!CARD_TYPES[file.type]) return '"' + file.name + '": yalnız PNG, JPG, WEBP və ya GIF olar.';
        if (file.size > CARD_MAX) return '"' + file.name + '": 10 MB-dan böyükdür.';
        return '';
    }
    function uploadCard(file) {
        var base = slugH(file.name.replace(/\.[^.]+$/, '')) || 'kart';
        var path = Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + '-' + base.slice(0, 40) + '.' + CARD_TYPES[file.type];
        return sb.storage.from(CARD_BUCKET).upload(path, file, { contentType: file.type, cacheControl: '31536000', upsert: false })
            .then(function (r) {
                if (r.error) throw r.error;
                return { path: path, url: cardPublicUrl(path) };
            });
    }
    function removeCardFile(url) {
        var path = cardStoragePath(url);
        if (path) sb.storage.from(CARD_BUCKET).remove([path]);
    }
    function imageSize(src) {
        return new Promise(function (res) {
            var i = new Image();
            i.onload = function () { res({ w: i.naturalWidth, h: i.naturalHeight }); };
            i.onerror = function () { res({ w: 0, h: 0 }); };
            i.src = src;
        });
    }
    function humanTitle(name) {
        var s = name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
        return s ? s.charAt(0).toUpperCase() + s.slice(1) : 'Yeni kart';
    }
    function cardId() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }

    function renderCardList() {
        renderContentList({
            kind: 'card', file: 'cards.json', title: 'Yaddaş kartları', newLabel: '+ Yeni kart', viewHref: 'yaddas-kartlari.html',
            note: 'Burada yüklədiyiniz kartlar data/cards.json-dakı kartlarla birlikdə, tarixə görə (ən yenisi əvvəldə) göstərilir. Şəkli kompüterdən yükləyə və ya R2 ünvanını yaza bilərsiniz.',
            emptyText: 'Hələ kart əlavə edilməyib. "Yeni kart" və ya "Çoxlu şəkil yüklə" ilə başlayın.',
            staticTitle: 'Saytdakı hazır (JSON) kartlar', edit: renderCardEditor,
            staticId: function (c) { return c && c.title && c.image && /^[A-Za-z0-9_-]{1,60}$/.test(c.id || '') ? c.id : ''; },
            keep: function (c) { return { image: c.image }; },
            itemTitle: function (c) { return c.title; },
            itemMeta: function (c) { return (c.date || '') + ' · ' + (c.tag || '') + ' · ' + c.id; },
            rowMeta: function (row) { var d = row.data || {}; return (d.date || '') + ' · ' + (d.tag || '') + (d.group ? ' · qrup: ' + d.group + (d.cover ? ' (üz qabığı)' : '') : '') + ' · ' + row.id; },
            beforeDelete: function (row) { removeCardFile((row.data || {}).image); },
            headExtra: function () {
                var file = h('input'); file.type = 'file'; file.multiple = true; file.accept = 'image/png,image/jpeg,image/webp,image/gif'; file.hidden = true;
                var b = btn('Çoxlu şəkil yüklə', BTN_LIGHT, function () { file.click(); });
                file.addEventListener('change', function () {
                    var files = Array.prototype.slice.call(file.files || []);
                    file.value = '';
                    if (!files.length) return;
                    var bad = files.map(checkCardFile).filter(Boolean);
                    if (bad.length) { say(bad.join(' '), 'err'); return; }
                    b.disabled = true;
                    var ok = 0, failed = [];
                    var chain = Promise.resolve();
                    files.forEach(function (f, i) {
                        chain = chain.then(function () {
                            b.textContent = 'Yüklənir… ' + (i + 1) + '/' + files.length;
                            var local = URL.createObjectURL(f);
                            return Promise.all([uploadCard(f), imageSize(local)]).then(function (r) {
                                URL.revokeObjectURL(local);
                                var data = { date: todayStr(), tag: '', title: humanTitle(f.name), image: r[0].url, alt: '', hidden: true, draft: true };
                                if (r[1].w) { data.w = r[1].w; data.h = r[1].h; }
                                return saveRow('card', cardId(), data, true).then(function (x) {
                                    if (x.error) { removeCardFile(r[0].url); throw x.error; }
                                    ok++;
                                });
                            }).catch(function (e) { failed.push(f.name + ' (' + dbErr(e) + ')'); });
                        });
                    });
                    chain.then(function () {
                        b.disabled = false; b.textContent = 'Çoxlu şəkil yüklə';
                        if (failed.length) say(ok + ' kart yükləndi, alınmayanlar: ' + failed.join('; '), 'err');
                        else say(ok + ' şəkil qaralama kimi yükləndi. Hər birini "Redaktə" ilə adlandırıb dərc edin.');
                        render();
                    });
                });
                var w = h('span'); w.append(b, file);
                return w;
            }
        });
    }

    function renderCardEditor(row, ctx) {
        var d = row ? clone(row.data || {}) : {};
        var tags = ctx.rows.map(function (x) { return (x.data || {}).tag; }).concat(ctx.statics.map(function (s) { return s.item.tag; }));
        var f = {
            title: inp(d.title, 'Kartın başlığı'),
            date: inp(d.date || todayStr(), '', 'date'),
            alt: inp(d.alt, 'Şəklin qısa təsviri (istəyə görə)'),
            url: inp(d.image, 'https://… və ya R2-dəki fayl adı (məs. sekil.png)')
        };
        var tagW = tagInp(d.tag, tags, 'card-tags');
        var groups = ctx.rows.map(function (x) { return (x.data || {}).group; }).concat(ctx.statics.map(function (s) { return s.item.group; }));
        var groupW = tagInp(d.group, groups, 'card-groups');
        groupW.input.placeholder = 'məs. ekzogen-relyef (qrupsuz kart üçün boş saxlayın)';
        var isCover = checkbox(!!d.cover);
        var shown = checkbox(row ? (d.draft ? true : !d.hidden) : true);
        var pending = null;      // seçilmiş, hələ yüklənməmiş fayl
        var pendingUrl = '';     // onun brauzerdəki önizləmə ünvanı
        var dims = { w: +d.w || 0, h: +d.h || 0 };

        var file = h('input'); file.type = 'file'; file.accept = 'image/png,image/jpeg,image/webp,image/gif';
        file.className = 'block w-full text-sm text-slate-600 file:mr-3 file:rounded-xl file:border-0 file:bg-geo-600 file:px-3.5 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-geo-700';
        var prev = h('img', 'max-h-72 max-w-full rounded-xl border border-slate-200 bg-slate-100');
        prev.alt = 'Önizləmə';
        var prevBox = h('div', 'mt-3'); prevBox.hidden = true;
        var prevInfo = h('div', 'text-[11px] text-slate-400 mt-1');
        prevBox.append(prev, prevInfo);
        prev.addEventListener('load', function () {
            prevBox.hidden = false;
            dims = { w: prev.naturalWidth, h: prev.naturalHeight };
            prevInfo.textContent = dims.w + ' × ' + dims.h + ' px';
        });
        prev.addEventListener('error', function () { prevBox.hidden = false; prevInfo.textContent = 'Şəkil açılmadı. Ünvanı və ya R2-də faylın olduğunu yoxlayın.'; });
        function paintPreview() {
            var src = pending ? pendingUrl : cardSrc(f.url.value);
            if (!src) { prevBox.hidden = true; return; }
            prev.src = src;
        }
        file.addEventListener('change', function () {
            var fl = file.files && file.files[0];
            if (pendingUrl) { URL.revokeObjectURL(pendingUrl); pendingUrl = ''; }
            pending = null;
            if (!fl) { paintPreview(); return; }
            var bad = checkCardFile(fl);
            if (bad) { file.value = ''; say(bad, 'err'); paintPreview(); return; }
            say('');
            pending = fl; pendingUrl = URL.createObjectURL(fl);
            if (!f.title.value.trim()) f.title.value = humanTitle(fl.name);
            paintPreview();
        });
        var urlTimer;
        f.url.addEventListener('input', function () {
            clearTimeout(urlTimer);
            urlTimer = setTimeout(function () { if (!pending) paintPreview(); }, 400);
        });
        paintPreview();

        // Yeni şəkil yüklənirsə, əvvəlki (bizim anbardakı) şəkil dəyişiklik yadda saxlandıqdan sonra silinir
        function collect(draft) {
            var title = f.title.value.trim();
            if (!title) throw new Error('Başlıq boş ola bilməz.');
            var dateOk = /^\d{4}-\d{2}-\d{2}$/.test(f.date.value);
            if (!dateOk && !draft) throw new Error('Tarixi seçin.');
            var urlVal = f.url.value.trim();
            if (!pending && !urlVal && !draft) throw new Error('Şəkil yükləyin və ya şəkil ünvanı yazın.');
            if (urlVal && !pending && !okSrc(urlVal)) throw new Error('Şəkil ünvanı yanlışdır (https://… və ya fayl adı olmalıdır).');
            var id = row ? row.id : cardId();
            var data = Object.assign({}, d, {
                date: dateOk ? f.date.value : todayStr(), tag: tagW.input.value.trim(), title: title, alt: f.alt.value.trim()
            });
            if (draft) { data.hidden = true; data.draft = true; }
            else { if (shown.checked) delete data.hidden; else data.hidden = true; delete data.draft; }
            delete data.tombstone;
            var grp = slugH(groupW.input.value);
            if (grp) { data.group = grp.slice(0, 40); if (isCover.checked) data.cover = true; else delete data.cover; }
            else { delete data.group; delete data.cover; }
            return { id: id, data: data, urlVal: urlVal };
        }
        function persist(draft, okMsg) {
            var c;
            try { c = collect(draft); } catch (e) { say(e.message, 'err'); return; }
            var oldImage = d.image;
            var uploaded = pending ? uploadCard(pending) : Promise.resolve(null);
            uploaded.then(function (up) {
                if (up) { c.data.image = up.url; }
                else if (c.urlVal) { c.data.image = c.urlVal; }
                else delete c.data.image;
                if (dims.w > 0 && dims.h > 0) { c.data.w = dims.w; c.data.h = dims.h; } else { delete c.data.w; delete c.data.h; }
                return saveRow('card', c.id, c.data, true).then(function (x) {
                    if (x.error) { if (up) removeCardFile(up.url); throw x.error; }
                    if (oldImage && oldImage !== c.data.image) removeCardFile(oldImage);
                    say(okMsg);
                    tab = 'card'; render();
                });
            }).catch(function (e) { say(dbErr(e), 'err'); });
        }

        var form = h('div', 'space-y-5');
        var grid = h('div', 'grid sm:grid-cols-2 gap-4');
        grid.append(field('Başlıq', f.title), field('Mövzu / etiket', tagW), field('Tarix', f.date),
            field('Təsvir (alt mətn)', f.alt),
            field('Qrup (istəyə görə)', groupW, 'Eyni qrup adı yazılan kartlar üz qabığı kartının altında, ona klikləyəndə açılır.'));
        var cl = h('label', 'flex items-center gap-2 text-sm self-end pb-2'); cl.append(isCover, h('span', '', 'Bu, qrupun üz qabığıdır (qrupda yalnız biri)'));
        grid.append(cl);
        var imgBox = h('div', 'rounded-2xl border border-slate-200 bg-white p-4 space-y-3');
        imgBox.append(h('div', 'text-sm font-bold text-slate-800', 'Kartın şəkli'),
            field('Kompüterdən yüklə (PNG, JPG, WEBP, GIF; maks. 10 MB)', file),
            field('və ya şəkil ünvanı', f.url, 'Fayl adı yazsanız şəkil ' + R2_CARDS + ' qovluğundan götürülür. Yeni şəkil seçilsə, bu sahə nəzərə alınmır.'),
            prevBox);
        var l = h('label', 'flex items-center gap-2 text-sm'); l.append(shown, h('span', '', 'Saytda göstərilsin'));
        form.append(h('h2', 'text-lg font-black text-slate-900', row ? 'Redaktə: ' + (d.title || row.id) : 'Yeni yaddaş kartı'), grid, imgBox, l);

        var bar = h('div', 'flex flex-wrap gap-3 pt-2 sticky bottom-0 bg-slate-50/95 py-3 border-t border-slate-200');
        bar.append(btn('Yadda saxla', BTN_PRIMARY, function () { persist(false, 'Yadda saxlandı. Dəyişiklik saytda dərhal görünür.'); }),
            btn('Qaralama kimi saxla', BTN_LIGHT, function () { persist(true, 'Qaralama saxlandı (saytda görünmür).'); }),
            btn('Ləğv et', BTN_LIGHT, function () { if (pendingUrl) URL.revokeObjectURL(pendingUrl); say(''); render(); }));
        form.append(bar);
        view.replaceChildren(form);
        window.scrollTo({ top: 0 });
    }

    boot();
})();
