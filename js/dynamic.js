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
    // Yalnız imtahan səhifəsində (quizzes.html) window.EXAMS-ı birləşdiririk
    window.examsReady = !document.getElementById('exam-hub') ? Promise.resolve(0) : load('exam').then(mergeExams).then(function (n) {
        document.dispatchEvent(new CustomEvent('exams-dynamic', { detail: { count: n } }));
        return n;
    }).catch(function () { return 0; });
})();
