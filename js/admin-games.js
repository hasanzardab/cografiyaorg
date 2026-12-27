// Admin panel: oyun suallarını əlavə etmək, düzəltmək və silmək
(function () {
    'use strict';
    var GAMES = [
        { id: 'milyoncu', title: 'Milyonçu', type: 'mc', re: /const QUESTIONS = (\[[\s\S]*?\n\s*\]);/, q: 'q', a: 'a', c: 'c' },
        { id: 'milyoncu-atmosfer', title: 'Milyonçu: Atmosfer', type: 'mc', re: /const QUESTIONS = (\[[\s\S]*?\n\s*\]);/, q: 'q', a: 'a', c: 'c' },
        { id: 'carx', title: 'Test çarxı', type: 'mc', re: /const SEGMENTS = (\[[\s\S]*?\n\s*\]);/, q: 'q', a: 'options', c: 'correct', label: true },
        { id: 'dag', file: 'dag-tapmaca', title: 'Dağ tapmacası', type: 'map', re: /const D=([\s\S]*?);\s*\nconst sh=/ },
        { id: 'duzenlik', file: 'duzenlik-tapmaca', title: 'Düzənlik tapmacası', type: 'map', re: /const D=([\s\S]*?);\s*\nconst sh=/ },
        { id: 'lotoreya', file: 'sual-lotoreyasi', title: 'Sual lotoreyası', type: 'text', re: /(?:const|let) DEF=(`[\s\S]*?`);/ },
        { id: 'lovhe', title: 'Sual lövhəsi', type: 'text', re: /(?:const|let) DEF=(`[\s\S]*?`);/ }
    ];
    var current = 0, ticket = 0;

    // Standart suallar birbaşa oyunun öz səhifəsindən oxunur
    function defaults(g) {
        return fetch('oyun-' + (g.file || g.id) + '.html', { cache: 'no-store' })
            .then(function (r) { return r.text(); })
            .then(function (s) {
                var m = s.match(g.re);
                if (!m) throw new Error('Suallar tapılmadı');
                var v = new Function('return ' + m[1])();
                return g.type === 'text' ? v.split('\n').filter(function (l) { return l.trim(); }) : v;
            });
    }

    window.renderGameAdmin = function (k) {
        var h = k.h, btn = k.btn, g = GAMES[current], my = ++ticket;
        Promise.all([k.listRows('game'), defaults(g)]).then(function (res) {
            if (my !== ticket) return;
            if (res[0].error) { k.say(k.dbErr(res[0].error), 'err'); return; }
            var row = (res[0].data || []).filter(function (x) { return x.id === g.id; })[0];
            editor(JSON.parse(JSON.stringify(row ? row.data.items : res[1])), !!row);
        }).catch(function (e) { k.say(k.dbErr(e), 'err'); });

        function editor(items, changed) {
            var wrap = h('div', 'space-y-4'), box = h('div', 'space-y-3'), group = 0;
            var marked = new Set();
            var sel = h('select', k.INPUT);
            GAMES.forEach(function (x, i) { var o = h('option', '', x.title); o.value = i; sel.append(o); });
            sel.value = current;
            sel.onchange = function () { current = +sel.value; k.say(''); window.renderGameAdmin(k); };

            function bind(el, obj, key) { el.oninput = function () { obj[key] = el.value; }; return el; }
            function remove(list, i) {
                return btn('Sil', k.DANGER, function () {
                    if (confirm('Bu sual silinsin?')) { list.splice(i, 1); marked.clear(); paint(); }
                });
            }
            function card(title, del) {
                var c = h('div', 'bg-white border border-slate-200 rounded-xl p-3 space-y-2');
                var head = h('div', 'flex items-center gap-2');
                var i = box.querySelectorAll('input[data-pick]').length;
                var pick = h('input', 'w-4 h-4'); pick.type = 'checkbox'; pick.dataset.pick = i; pick.checked = marked.has(i);
                pick.setAttribute('aria-label', 'Seç: ' + title);
                pick.onchange = function () { if (pick.checked) marked.add(i); else marked.delete(i); };
                head.append(pick, h('b', 'text-sm flex-1', title), del);
                c.append(head);
                box.append(c);
                return c;
            }
            function paint() {
                box.replaceChildren();
                if (g.type === 'map') return paintMap();
                items.forEach(function (it, i) {
                    var c = card((i + 1) + '-ci sual', remove(items, i));
                    if (g.type === 'text') {
                        var t = k.area(it, 2);
                        t.oninput = function () { items[i] = t.value; };
                        c.append(t);
                        return;
                    }
                    if (g.label) c.append(k.field('Çarxdakı ad', bind(k.inp(it.label), it, 'label')));
                    c.append(k.field('Sual', bind(k.area(it[g.q], 2), it, g.q)));
                    it[g.a].forEach(function (opt, j) {
                        var line = h('label', 'flex items-center gap-2'), r = h('input');
                        r.type = 'radio'; r.name = 'q' + i; r.checked = it[g.c] === j;
                        r.onchange = function () { it[g.c] = j; };
                        line.append(r, bind(k.inp(opt, 'ABCD'[j] + ' variantı'), it[g.a], j));
                        c.append(line);
                    });
                });
            }
            function paintMap() {
                var cont = items[group], active = null;
                var tabs = h('div', 'flex flex-wrap gap-2');
                items.forEach(function (x, i) { tabs.append(btn(x.t, i === group ? k.PRIMARY : k.LIGHT, function () { group = i; marked.clear(); paint(); })); });
                var map = h('div', 'relative'), img = h('img', 'w-full block rounded-xl');
                img.src = cont.img;
                map.append(img);
                var dots = cont.p.map(function (p, j) {
                    var d = h('span', 'absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 pointer-events-none', String(j + 1));
                    d.style.left = p[1] + '%'; d.style.top = p[2] + '%';
                    map.append(d);
                    return d;
                });
                map.onclick = function (e) {
                    if (active === null) { k.say('Əvvəlcə "Yerini seç" düyməsini basın.', 'err'); return; }
                    var r = img.getBoundingClientRect(), p = cont.p[active];
                    p[1] = +((e.clientX - r.left) / r.width * 100).toFixed(1);
                    p[2] = +((e.clientY - r.top) / r.height * 100).toFixed(1);
                    dots[active].style.left = p[1] + '%'; dots[active].style.top = p[2] + '%';
                };
                box.append(tabs, map);
                cont.p.forEach(function (p, j) {
                    var c = card('Nöqtə ' + (j + 1), remove(cont.p, j));
                    var line = h('div', 'flex gap-2');
                    var pick = btn('Yerini seç', k.LIGHT + ' shrink-0', function () {
                        active = j;
                        k.say('İndi xəritədə nöqtə ' + (j + 1) + ' üçün yeri klikləyin.');
                        map.scrollIntoView({ block: 'center' });
                    });
                    line.append(bind(k.inp(p[0], 'Adı'), p, 0), pick);
                    c.append(line);
                });
            }
            function invalid() {
                if (g.type === 'map') return items.some(function (c) { return !c.p.length || c.p.some(function (p) { return !String(p[0]).trim(); }); });
                if (!items.length) return true;
                if (g.type === 'text') return items.some(function (t) { return !t.trim() || t.indexOf('\n') >= 0; });
                return items.some(function (it) {
                    return !String(it[g.q]).trim() || (g.label && !String(it.label).trim()) || it[g.a].some(function (o) { return !String(o).trim(); });
                });
            }

            var pickAll = btn('Hamısını seç', k.LIGHT, function () {
                var picks = box.querySelectorAll('input[data-pick]');
                var on = marked.size < picks.length;
                picks.forEach(function (p) { p.checked = on; p.onchange(); });
            });
            var delPicked = btn('Seçilənləri sil', k.DANGER, function () {
                if (!marked.size) { k.say('Əvvəlcə silinəcəkləri seçin.', 'err'); return; }
                if (!confirm(marked.size + ' element silinsin? (Sonra "Yadda saxla" basın.)')) return;
                var list = g.type === 'map' ? items[group].p : items;
                for (var i = list.length - 1; i >= 0; i--) if (marked.has(i)) list.splice(i, 1);
                marked.clear(); paint();
            });
            var add = btn('+ Sual əlavə et', k.LIGHT, function () {
                if (g.type === 'map') items[group].p.push(['', 50, 50]);
                else if (g.type === 'text') items.push('');
                else {
                    var n = {};
                    n[g.q] = ''; n[g.a] = ['', '', '', '']; n[g.c] = 0;
                    if (g.label) n.label = '';
                    items.push(n);
                }
                paint();
                box.lastElementChild.scrollIntoView({ block: 'center' });
            });
            var bar = h('div', 'flex flex-wrap gap-3 sticky bottom-0 bg-slate-50 py-3 border-t border-slate-200');
            bar.append(add, pickAll, delPicked, btn('Yadda saxla', k.PRIMARY, function () {
                if (invalid()) { k.say('Boş sual, ad və ya variant var (mətndə yeni sətir də olmasın). Hər bölmədə ən azı 1 sual qalmalıdır.', 'err'); return; }
                k.saveRow('game', g.id, { items: items }, true).then(function (x) {
                    k.say(x.error ? k.dbErr(x.error) : 'Yadda saxlandı.', x.error ? 'err' : '');
                });
            }));
            if (changed) bar.append(btn('Standart suallara qaytar', k.DANGER, function () {
                if (!confirm('Etdiyiniz dəyişikliklər silinsin?')) return;
                k.delRow('game', g.id).then(function (x) {
                    if (x.error) k.say(k.dbErr(x.error), 'err'); else window.renderGameAdmin(k);
                });
            }));
            wrap.append(k.field('Oyun', sel), box, bar);
            k.view.replaceChildren(wrap);
            paint();
        }
    };
})();
