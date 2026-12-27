// Admin panel: statik məzmunu GitHub repozitoriyasındakı fayllardan birdəfəlik silmək.
// Token yalnız bu brauzer pəncərəsində (sessionStorage) saxlanır, heç vaxt fayllara yazılmır.
(function () {
    'use strict';
    var REPO = 'hasanzardab/cografiyaorg';
    var BRANCH = 'main';
    var KEY = 'cografiya-gh-token';
    var API = 'https://api.github.com/repos/' + REPO;

    function token() {
        var t = sessionStorage.getItem(KEY);
        if (!t) {
            t = (prompt('GitHub tokeni (fine-grained, yalnız ' + REPO + ', Contents: Read and write):') || '').trim();
            if (!t) throw new Error('Token daxil edilmədi, heç nə silinmədi.');
            sessionStorage.setItem(KEY, t);
        }
        return t;
    }
    function call(path, opts) {
        opts = opts || {};
        return fetch(API + path, {
            method: opts.method || 'GET',
            cache: 'no-store',
            headers: { Authorization: 'Bearer ' + token(), Accept: opts.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json' },
            body: opts.body ? JSON.stringify(opts.body) : undefined
        }).then(function (r) {
            if (r.status === 401 || r.status === 403) { sessionStorage.removeItem(KEY); throw new Error('GitHub tokeni yanlışdır və ya yazma icazəsi yoxdur.'); }
            if (!r.ok) throw new Error('GitHub: HTTP ' + r.status);
            return opts.raw ? r.text() : r.json();
        });
    }

    // Hər dəyişdirici: (mətn, id-lər, tapılanlar) -> yeni mətn
    function fromExams(text, ids, found) {
        var m = text.match(/window\.EXAMS\s*=\s*/);
        if (!m) throw new Error('exams-data.js formatı tanınmadı.');
        var a = m.index + m[0].length, b = text.lastIndexOf('}') + 1;
        var data = JSON.parse(text.slice(a, b));
        ids.forEach(function (id) { if (Object.prototype.hasOwnProperty.call(data, id)) { delete data[id]; found[id] = true; } });
        return text.slice(0, a) + JSON.stringify(data, null, 1) + text.slice(b);
    }
    function fromItems(idOf) {
        return function (text, ids, found) {
            var data = JSON.parse(text);
            data.items = data.items.filter(function (it) {
                var id = idOf(it);
                if (ids.indexOf(id) < 0) return true;
                found[id] = true;
                return false;
            });
            return JSON.stringify(data, null, 2) + '\n';
        };
    }

    // Seçilən id-ləri fayllardan silib BİR commit edir. Qaytarır: { id: true } (kodda tapılanlar)
    function remove(kind, ids, idOf) {
        var files = kind === 'exam'
            ? [['js/exams-data.js', fromExams], ['data/tests.json', fromItems(function (it) { return it.id; })]]
            : [['data/' + { article: 'articles', lesson: 'lessons', card: 'cards' }[kind] + '.json', fromItems(idOf)]];
        var found = {}, head;
        return Promise.resolve().then(function () { return call('/git/ref/heads/' + BRANCH); }).then(function (ref) {
            head = ref.object.sha;
            return Promise.all(files.map(function (f) {
                return call('/contents/' + f[0] + '?ref=' + head, { raw: true }).then(function (text) {
                    var hit = {};
                    var next = f[1](text, ids, hit);
                    Object.assign(found, hit);
                    return Object.keys(hit).length ? { path: f[0], mode: '100644', type: 'blob', content: next } : null;
                });
            }));
        }).then(function (res) {
            var tree = res.filter(Boolean);
            if (!tree.length) return found;
            return call('/git/commits/' + head).then(function (c) {
                return call('/git/trees', { method: 'POST', body: { base_tree: c.tree.sha, tree: tree } });
            }).then(function (t) {
                return call('/git/commits', { method: 'POST', body: { message: 'Admin: ' + Object.keys(found).length + ' məzmun silindi (' + kind + ')', tree: t.sha, parents: [head] } });
            }).then(function (c) {
                return call('/git/refs/heads/' + BRANCH, { method: 'PATCH', body: { sha: c.sha } });
            }).then(function () { return found; });
        });
    }
    window.adminRepo = { remove: remove };
})();
