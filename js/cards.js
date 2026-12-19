// Yaddaş kartları: data/cards.json + admin paneldən əlavə edilənlər (Supabase, kind='card'). Şəkillər Cloudflare R2-də və ya Supabase Storage-də saxlanılır.
// Yeni kart: şəkli R2-də "kartlar/" qovluğuna yükləyin, data/cards.json-un "items" siyahısına blok əlavə edin:
// Qrup: üz qabığı kartına "group": "qrup-adi", "cover": true; altındakı kartlara yalnız "group": "qrup-adi" yazın. Üz qabığına klikləyəndə qrupun kartları altında açılır.
// { "id": "unikal-ad", "date": "YYYY-MM-DD", "tag": "Mövzu", "title": "Başlıq", "image": "fayl-adi.png", "w": 2400, "h": 1800, "alt": "təsvir" }
// "image" tam https ünvanı da ola bilər; yoxsa "base" + fayl adı götürülür. "w"/"h" (piksel) istəyə görədir, səhifənin atlamasının qarşısını alır.
(function () {
    'use strict';
    var grid = document.getElementById('cards-grid');
    if (!grid) return;

    var chipsBox = document.getElementById('cards-chips');
    var search = document.getElementById('cards-search');
    var emptyEl = document.getElementById('cards-empty');
    var countEl = document.getElementById('cards-count');
    var lb = document.getElementById('card-lightbox');
    var lbImg = document.getElementById('lb-img');
    var lbTitle = document.getElementById('lb-title');
    var lbMeta = document.getElementById('lb-meta');
    var lbPos = document.getElementById('lb-pos');
    var lbClose = document.getElementById('lb-close');
    var lbPrev = document.getElementById('lb-prev');
    var lbNext = document.getElementById('lb-next');
    var lbOpen = document.getElementById('lb-open');
    var lbDl = document.getElementById('lb-download');
    var lbShare = document.getElementById('lb-share');
    var lbToast = document.getElementById('lb-toast');

    var MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
    var NEW_DAYS = 7;
    var ALL = 'Hamısı';

    var cards = [];      // bütün kartlar (tarixə görə)
    var byId = {};
    var childrenOf = {}; // qrup -> alt kartlar
    var tops = [];       // əsas siyahı: üz qabıqları və qrupsuz kartlar (filtrdən keçənlər)
    var coverOf = {};    // qrup -> üz qabığı kartı
    var openGroups = {}; // açıq qruplar
    var shownIds = {};   // hazırda göstərilən kartlar
    var visible = [];    // böyütmə pəncərəsində gəzilən siyahı
    var activeTag = ALL;
    var current = -1;    // visible massivindəki indeks
    var lastFocus = null;

    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    }
    function icons() { if (window.lucide && window.lucide.createIcons) window.lucide.createIcons(); }
    function parseDate(s) {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
        return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
    }
    function fmtDate(s) {
        var d = parseDate(s);
        return d ? d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() : '';
    }
    function isNew(s) {
        var d = parseDate(s);
        return !!d && (Date.now() - d.getTime()) / 86400000 <= NEW_DAYS && d.getTime() <= Date.now() + 86400000;
    }
    function norm(s) { return String(s || '').toLocaleLowerCase('az').trim(); }

    function srcOf(item, base) {
        var img = String(item.image || '');
        if (/^(https?:)?\/\//i.test(img) || img.charAt(0) === '/') return img;
        return (base || '') + encodeURI(img);
    }

    // ---------- Kartların qurulması ----------
    function buildChips() {
        chipsBox.textContent = '';
        var tags = [ALL];
        cards.forEach(function (c) { if (c.tag && tags.indexOf(c.tag) === -1) tags.push(c.tag); });
        tags.forEach(function (t) {
            var n = t === ALL ? cards.length : cards.filter(function (c) { return c.tag === t; }).length;
            var b = el('button', 'cards-chip', '');
            b.type = 'button';
            b.dataset.tag = t;
            b.setAttribute('aria-pressed', t === activeTag ? 'true' : 'false');
            b.appendChild(document.createTextNode(t + ' '));
            b.appendChild(el('span', 'cards-chip-n', String(n)));
            chipsBox.appendChild(b);
        });
        chipsBox.hidden = tags.length <= 2;
    }

    function cardEl(c, kidCount) {
        var btn = el('button', 'cards-item group block w-full text-left bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition focus:outline-none focus:ring-2 focus:ring-geo-500');
        btn.type = 'button';
        btn.dataset.id = c.id;
        if (kidCount) {
            btn.setAttribute('aria-expanded', 'false');
            btn.setAttribute('aria-label', c.title + ': ' + kidCount + ' kartı aç');
        } else {
            btn.setAttribute('aria-label', c.title + ' kartını böyüt');
        }

        var wrap = el('div', 'relative bg-slate-100');
        var img = el('img', 'w-full h-auto block');
        img.src = c.src;
        img.alt = c.alt || c.title;
        img.loading = 'lazy';
        img.decoding = 'async';
        if (c.w > 0 && c.h > 0) { img.width = c.w; img.height = c.h; }
        img.addEventListener('error', function () {
            var ph = el('div', 'flex flex-col items-center justify-center gap-2 text-slate-400 text-xs font-semibold py-12 px-4 text-center', 'Şəkil tapılmadı');
            wrap.replaceChild(ph, img);
        });
        wrap.appendChild(img);
        if (isNew(c.date)) wrap.appendChild(el('span', 'absolute top-3 left-3 bg-amber-500 text-white text-[10px] font-black tracking-wider px-2 py-1 rounded-lg shadow', 'YENİ'));
        if (!kidCount) {
            var zoom = el('span', 'absolute bottom-3 right-3 bg-slate-900/70 text-white rounded-xl p-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition');
            var zi = document.createElement('i'); zi.setAttribute('data-lucide', 'zoom-in'); zi.className = 'w-4 h-4';
            zoom.appendChild(zi);
            wrap.appendChild(zoom);
        }
        btn.appendChild(wrap);

        var info = el('div', 'p-4');
        if (c.tag) info.appendChild(el('span', 'inline-block text-[10px] font-black uppercase tracking-wider text-geo-700 bg-geo-50 px-2 py-0.5 rounded-md mb-2', c.tag));
        info.appendChild(el('h3', 'text-sm font-extrabold text-slate-900 leading-snug', c.title));
        var d = fmtDate(c.date);
        if (d) info.appendChild(el('p', 'text-[11px] text-slate-400 mt-1', d));
        if (kidCount) {
            var bar = el('div', 'mt-3 flex items-center justify-between gap-2 text-xs font-bold text-geo-700 bg-geo-50 rounded-xl px-3 py-2');
            var lbl = el('span', 'cards-grp-label', kidCount + ' kartı göstər');
            var ch = el('span', 'cards-grp-chev inline-block transition-transform', '▾');
            bar.append(lbl, ch);
            info.appendChild(bar);
        }
        btn.appendChild(info);
        return btn;
    }

    // Üz qabığı + qrupun kartları (klikləyəndə açılan panel)
    function groupEl(c, kids) {
        var box = el('div', 'relative');
        var cover = cardEl(c, kids.length);
        var panel = el('div', 'cards-panel mt-3 ml-2 pl-3 border-l-2 border-geo-200 space-y-4');
        panel.id = 'grp-' + c.group;
        panel.hidden = true;
        cover.setAttribute('aria-controls', panel.id);
        kids.forEach(function (k) { panel.appendChild(cardEl(k, 0)); });
        box.append(cover, panel);
        // Üz qabığının özünü böyütmək üçün ayrıca düymə
        var z = el('button', 'absolute top-3 right-3 z-10 bg-slate-900/70 hover:bg-slate-900 text-white rounded-xl p-2');
        z.type = 'button'; z.dataset.zoom = c.id; z.setAttribute('aria-label', c.title + ' üz qabığını böyüt');
        var zi = document.createElement('i'); zi.setAttribute('data-lucide', 'zoom-in'); zi.className = 'w-4 h-4';
        z.appendChild(zi);
        box.appendChild(z);
        setGroupOpen(box, !!openGroups[c.group]);
        return box;
    }
    function setGroupOpen(box, open) {
        var cover = box.querySelector('.cards-item'), panel = box.querySelector('.cards-panel');
        if (!cover || !panel) return;
        cover.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.hidden = !open;
        var n = panel.querySelectorAll('.cards-item').length;
        cover.querySelector('.cards-grp-label').textContent = open ? 'Bağla' : n + ' kartı göstər';
        cover.querySelector('.cards-grp-chev').style.transform = open ? 'rotate(180deg)' : '';
    }

    function matchesQ(c, q) {
        return !q || norm(c.title).indexOf(q) !== -1 || norm(c.tag).indexOf(q) !== -1 || norm(c.alt).indexOf(q) !== -1;
    }
    function matches(c, q) { return (activeTag === ALL || c.tag === activeTag) && matchesQ(c, q); }

    function render() {
        var q = norm(search.value);
        var filtering = !!q || activeTag !== ALL;
        tops = [];
        shownIds = {};
        var frag = document.createDocumentFragment();
        var matched = 0;
        cards.forEach(function (c) {
            if (isChild(c)) return;
            var el_ = null;
            if (c.cover && childrenOf[c.group] && childrenOf[c.group].length) {
                var all = childrenOf[c.group];
                var kids = all.filter(function (k) { return matches(k, q); });
                var self = matches(c, q);
                if (!self && !kids.length) return;
                if (!kids.length) kids = all;       // üz qabığı uyğundur, alt kartlar yox: hamısını göstər
                if (filtering && !openGroups[c.group] && (kids.length < all.length || !self)) openGroups[c.group] = true;
                el_ = groupEl(c, kids);
                kids.forEach(function (k) { shownIds[k.id] = true; });
                matched += kids.length;
            } else {
                if (!matches(c, q)) return;
                el_ = cardEl(c, 0);
            }
            tops.push(c);
            shownIds[c.id] = true;
            matched++;
            var wrap = el('div', 'mb-5 break-inside-avoid');
            wrap.appendChild(el_);
            frag.appendChild(wrap);
        });
        grid.textContent = '';
        grid.appendChild(frag);
        emptyEl.hidden = tops.length > 0;
        grid.hidden = tops.length === 0;
        if (countEl) countEl.textContent = cards.length ? String(matched) : '';
        icons();
    }

    // ---------- Böyütmə pəncərəsi ----------
    function toast(msg) {
        if (!lbToast) return;
        lbToast.textContent = msg;
        lbToast.hidden = false;
        clearTimeout(toast.t);
        toast.t = setTimeout(function () { lbToast.hidden = true; }, 2200);
    }

    function show(i) {
        if (!visible.length) return;
        current = (i + visible.length) % visible.length;
        var c = visible[current];
        lbImg.classList.add('opacity-0');
        lbImg.onload = function () { lbImg.classList.remove('opacity-0'); };
        lbImg.onerror = function () { lbImg.classList.remove('opacity-0'); toast('Şəkil yüklənmədi'); };
        lbImg.src = c.src;
        lbImg.alt = c.alt || c.title;
        lbTitle.textContent = c.title;
        lbMeta.textContent = [c.tag, fmtDate(c.date)].filter(Boolean).join(' · ');
        lbPos.textContent = (current + 1) + ' / ' + visible.length;
        lbOpen.href = c.src;
        var multi = visible.length > 1;
        lbPrev.hidden = !multi;
        lbNext.hidden = !multi;
        if (history.replaceState) history.replaceState(null, '', '#' + encodeURIComponent(c.id));
        // Qonşu şəkilləri əvvəlcədən yüklə
        if (multi) [1, -1].forEach(function (d) { new Image().src = visible[(current + d + visible.length) % visible.length].src; });
    }

    // list: gəzilən kartlar siyahısı, id: ilk açılan kart
    function openBox(list, id) {
        visible = list;
        var i = Math.max(0, list.findIndex(function (c) { return c.id === id; }));
        lastFocus = document.activeElement;
        lb.classList.remove('hidden');
        lb.classList.add('flex');
        document.body.style.overflow = 'hidden';
        show(i);
        lbClose.focus();
    }
    function closeBox(keepHash) {
        if (lb.classList.contains('hidden')) return;
        lb.classList.add('hidden');
        lb.classList.remove('flex');
        document.body.style.overflow = '';
        lbImg.removeAttribute('src');
        if (keepHash !== true && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function isOpen() { return !lb.classList.contains('hidden'); }

    function download() {
        var c = visible[current];
        if (!c) return;
        var ext = (/\.(png|jpe?g|webp|gif)(\?|$)/i.exec(c.src) || [0, 'png'])[1].toLowerCase();
        fetch(c.src, { mode: 'cors' }).then(function (r) {
            if (!r.ok) throw new Error('http');
            return r.blob();
        }).then(function (b) {
            var a = document.createElement('a');
            a.href = URL.createObjectURL(b);
            a.download = c.id + '.' + ext;
            document.body.appendChild(a);
            a.click();
            setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        }).catch(function () {
            // CORS icazə vermirsə, şəkli yeni tabda aç (orada saxlamaq olar)
            window.open(c.src, '_blank', 'noopener');
            toast('Şəkil yeni tabda açıldı');
        });
    }

    function share() {
        var c = visible[current];
        if (!c) return;
        var url = location.origin + location.pathname + '#' + encodeURIComponent(c.id);
        if (navigator.share) {
            navigator.share({ title: c.title + ' | Coğrafiya.org', text: c.title, url: url }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(function () { toast('Keçid kopyalandı'); }, function () { toast(url); });
        } else {
            toast(url);
        }
    }

    // ---------- Hadisələr ----------
    function listFor(c) {
        return isChild(c) ? (childrenOf[c.group] || []).filter(function (k) { return shownIds[k.id]; }) : tops;
    }
    grid.addEventListener('click', function (e) {
        var z = e.target.closest('[data-zoom]');
        if (z) { var zc = byId[z.dataset.zoom]; if (zc) openBox(listFor(zc), zc.id); return; }
        var b = e.target.closest('.cards-item');
        if (!b) return;
        var c = byId[b.dataset.id];
        if (!c) return;
        if (b.hasAttribute('aria-expanded')) {
            var box = b.parentNode;
            var open = b.getAttribute('aria-expanded') !== 'true';
            openGroups[c.group] = open;
            setGroupOpen(box, open);
            return;
        }
        openBox(listFor(c), c.id);
    });
    chipsBox.addEventListener('click', function (e) {
        var b = e.target.closest('.cards-chip');
        if (!b) return;
        activeTag = b.dataset.tag;
        chipsBox.querySelectorAll('.cards-chip').forEach(function (x) {
            x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        render();
    });
    search.addEventListener('input', render);

    lbClose.addEventListener('click', function () { closeBox(); });
    lbPrev.addEventListener('click', function () { show(current - 1); });
    lbNext.addEventListener('click', function () { show(current + 1); });
    lbDl.addEventListener('click', download);
    lbShare.addEventListener('click', share);
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.id === 'lb-stage') closeBox(); });
    document.addEventListener('keydown', function (e) {
        if (!isOpen()) return;
        if (e.key === 'Escape') closeBox();
        else if (e.key === 'ArrowLeft') show(current - 1);
        else if (e.key === 'ArrowRight') show(current + 1);
        else if (e.key === 'Tab') {
            // fokus pəncərədən çıxmasın
            var f = Array.prototype.filter.call(lb.querySelectorAll('button, a[href]'), function (x) { return !x.hidden && x.offsetParent !== null; });
            if (!f.length) return;
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });
    // Telefonda sürüşdürmə
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
        if (sx === null) return;
        var dx = e.changedTouches[0].clientX - sx;
        sx = null;
        if (Math.abs(dx) > 60) show(current + (dx < 0 ? 1 : -1));
    }, { passive: true });

    function openFromHash() {
        var id = decodeURIComponent((location.hash || '').slice(1));
        var c = byId[id];
        if (!c) return;
        if (!shownIds[id]) { activeTag = ALL; search.value = ''; buildChips(); }
        if (isChild(c)) openGroups[c.group] = true;
        render();
        openBox(listFor(c), c.id);
    }

    // Səhifə açıq ikən keçid (#id) dəyişərsə, həmin kartı aç
    window.addEventListener('hashchange', function () {
        var id = decodeURIComponent((location.hash || '').slice(1));
        if (!cards.length) return;
        if (!id) { closeBox(); return; }
        if (isOpen() && visible[current] && visible[current].id === id) return;
        if (isOpen()) closeBox(true);
        openFromHash();
    });

    // ---------- Yükləmə ----------
    // data/cards.json + admin paneldən (Supabase, kind='card') əlavə edilənlər.
    // Eyni id olarsa admin versiyası JSON-dakını əvəz edir; hidden=true olanlar (qaralama daxil) göstərilmir.
    var fromFile = fetch('data/cards.json', { cache: 'no-cache' }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
    });
    var fromAdmin = (window.siteContent ? window.siteContent.load('card') : Promise.resolve([])).catch(function () { return []; });

    function normalizeCard(x, base) {
        if (!x || !x.id || !x.image || !x.title) return null;
        return {
            id: String(x.id), date: x.date || '', tag: x.tag || '', title: String(x.title),
            alt: x.alt || '', w: +x.w || 0, h: +x.h || 0, src: srcOf(x, base),
            group: x.group ? String(x.group) : '', cover: !!x.cover
        };
    }
    function isChild(c) { return !!c.group && !c.cover && !!coverOf[c.group]; }

    Promise.allSettled([fromFile, fromAdmin]).then(function (res) {
        var f = res[0], a = res[1];
        var dyn = a.status === 'fulfilled' ? a.value : [];
        if (f.status === 'rejected' && !dyn.length) throw f.reason;
        var data = f.status === 'fulfilled' && f.value ? f.value : {};
        var base = data.base || '';
        var stat = Array.isArray(data.items) ? data.items : [];
        var dynIds = {};
        dyn.forEach(function (x) { dynIds[String(x.id)] = true; });
        var list = dyn.filter(function (x) { return !x.hidden; })
            .concat(stat.filter(function (x) { return x && !x.hidden && !dynIds[String(x.id)]; }));
        var seen = {};
        cards = list.map(function (x) { return normalizeCard(x, base); }).filter(function (c) {
            if (!c || seen[c.id]) return false;
            seen[c.id] = true;
            return true;
        }).sort(function (x, y) { return (y.date || '').localeCompare(x.date || ''); });
        cards.forEach(function (c) { byId[c.id] = c; if (c.cover && c.group && !coverOf[c.group]) coverOf[c.group] = c; });
        cards.forEach(function (c) { if (isChild(c)) (childrenOf[c.group] = childrenOf[c.group] || []).push(c); });
        buildChips();
        render();
        openFromHash();
    }).catch(function () {
        grid.hidden = true;
        emptyEl.hidden = false;
        emptyEl.querySelector('p').textContent = 'Kartlar yüklənmədi. Zəhmət olmasa səhifəni yeniləyin.';
    });
})();
