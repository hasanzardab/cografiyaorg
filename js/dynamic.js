// Coğrafiya.org - dinamik məzmun (Supabase site_content). admin.html-də əlavə edilən imtahanlar və xəbərlər buradan gəlir.
// Supabase əlçatmazdırsa sayt köhnə statik fayllarla (exams-data.js, data/*.json) olduğu kimi işləyir.
(function () {
    'use strict';
    var URL_ = 'https://rhdfijmephdocxksfsix.supabase.co';
    var KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';
    var HEAD = { apikey: KEY, Authorization: 'Bearer ' + KEY };

    // kind üçün dərc olunmuş sətirlər: [{id, ...data}], ən yenisi əvvəldə
    function load(kind) {
        var u = URL_ + '/rest/v1/site_content?kind=eq.' + encodeURIComponent(kind) +
            '&published=eq.true&select=id,data&order=sort.desc,created_at.desc&limit=200';
        return fetch(u, { headers: HEAD, cache: 'no-store' })
            .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .then(function (rows) {
                return rows.filter(function (x) { return x && x.data && typeof x.data === 'object'; })
                    .map(function (x) { return Object.assign({}, x.data, { id: x.id }); });
            });
    }
    window.siteContent = { load: load };

    // ---- İmtahanlar: window.EXAMS-ı yerində yeniləyirik (exams.js eyni obyektə istinad edir) ----
    function validExam(ex) {
        return ex && typeof ex.title === 'string' && Array.isArray(ex.questions) && ex.questions.length &&
            ex.questions.every(function (q) {
                return q && typeof q.q === 'string' && Array.isArray(q.opts) && q.opts.length >= 2 &&
                    Number.isInteger(q.ans) && q.ans >= 0 && q.ans < q.opts.length;
            });
    }
    function mergeExams(list) {
        var E = window.EXAMS = window.EXAMS || {};
        var fresh = {};
        // admin paneldə silinmiş statik testlər
        list.filter(function (ex) { return ex.tombstone; }).forEach(function (ex) { delete E[ex.id]; });
        list.filter(validExam).forEach(function (ex) {
            if (!/^[A-Za-z0-9_-]+$/.test(ex.id)) return;
            fresh[ex.id] = Object.assign({ code: '', kind: '', level: 'Orta', icon: '📘', desc: '', pass: 0, time: 0, shuffle: true }, ex);
        });
        var old = Object.assign({}, E);
        Object.keys(E).forEach(function (k) { delete E[k]; });
        Object.keys(fresh).forEach(function (k) { E[k] = fresh[k]; });   // admin imtahanları öndə
        Object.keys(old).forEach(function (k) { if (!(k in E)) E[k] = old[k]; });
        return Object.keys(fresh).length;
    }
    // ---- Ortaq məzmun (cografiya-content): testlərin əsas mənbəyi. Əlçatmazdırsa exams-data.js qalır ----
    var CONTENT = 'https://raw.githubusercontent.com/hasanzardab/cografiya-content/main/app/src/main/assets/';
    function getJson(name) {
        return fetch(CONTENT + name, { cache: 'no-cache' })
            .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    }
    // Tətbiq məzmunu: dərc tarixi (config.publish) çatmayan elementlər göstərilmir
    window.appContent = {
        base: CONTENT,
        list: function (file, key) {
            return Promise.all([getJson(file), getJson('config.json').catch(function () { return {}; })]).then(function (r) {
                var publish = r[1].publish || {};
                return (r[0][key] || []).filter(function (x) { return x && (publish[x.id] || '') <= today(); })
                    .map(function (x) { return publish[x.id] ? Object.assign({ date: publish[x.id] }, x) : x; });
            }).catch(function () { return []; });
        },
        url: function (u) { return typeof u === 'string' ? u.replace('file:///android_asset/', CONTENT) : u; }
    };
    function today() {
        var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
    }
    function applyContent(res) {
        var tests = res[0] && res[0].tests, publish = (res[1] && res[1].publish) || {};
        if (!Array.isArray(tests) || !tests.length) return;
        var E = window.EXAMS = window.EXAMS || {}, next = {};
        tests.forEach(function (t) {
            if ((publish[t.id] || '') > today()) return;   // gizli və ya tarixi çatmayıb
            var old = E[t.id] || {};
            var num = String(t.code || '').match(/(\d+)\s*$/);
            next[t.id] = Object.assign({ icon: '📘', shuffle: true, kind: t.kind, grade: Number(t.grade) || undefined, num: num ? Number(num[1]) : undefined }, old, {
                id: t.id, code: t.code || '', title: t.title, level: t.level || 'Orta', desc: t.desc || '',
                pass: t.passScore || 0, time: t.timeSec || 0,
                questions: (t.questions || []).map(function (q) {
                    var x = { q: q.text, opts: q.options, ans: q.answer, pts: q.points || 1 };
                    if (q.explanation) x.exp = q.explanation;
                    if (q.figure && q.figure.src) x.img = q.figure.src.replace('file:///android_asset/', CONTENT);
                    return x;
                })
            });
        });
        var order = Object.keys(next).filter(function (k) { return !(k in E); })
            .concat(Object.keys(E).filter(function (k) { return k in next; }));
        Object.keys(E).forEach(function (k) { delete E[k]; });
        order.forEach(function (k) { E[k] = next[k]; });
    }

    // Yalnız imtahan səhifəsində (quizzes.html) window.EXAMS-ı birləşdiririk
    window.examsReady = !document.getElementById('exam-hub') ? Promise.resolve(0) : Promise.all([
        Promise.all([getJson('tests.json'), getJson('config.json').catch(function () { return {}; })]).catch(function () { return null; }),
        load('exam').catch(function () { return []; })
    ]).then(function (res) {
        if (res[0]) applyContent(res[0]);
        var n = mergeExams(res[1]);   // admin.html dəyişiklikləri üstdə qalır
        document.dispatchEvent(new CustomEvent('exams-dynamic', { detail: { count: n } }));
        return n;
    }).catch(function () { return 0; });
})();
