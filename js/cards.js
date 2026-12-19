// Yaddaş kartları: data/cards.json-dan oxunur (şəkillər Cloudflare R2-də saxlanılır).
// Yeni kart: şəkli R2-də "kartlar/" qovluğuna yükləyin, data/cards.json-un "items" siyahısına blok əlavə edin:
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
    var visible = [];    // filtrdən keçənlər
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

    function cardEl(c, idx) {
        var btn = el('button', 'cards-item group mb-5 block w-full break-inside-avoid text-left bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition focus:outline-none focus:ring-2 focus:ring-geo-500');
        btn.type = 'button';
        btn.setAttribute('aria-label', c.title + ' kartını böyüt');
        btn.dataset.index = String(idx);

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
        var zoom = el('span', 'absolute bottom-3 right-3 bg-slate-900/70 text-white rounded-xl p-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition');
        var zi = document.createElement('i'); zi.setAttribute('data-lucide', 'zoom-in'); zi.className = 'w-4 h-4';
        zoom.appendChild(zi);
        wrap.appendChild(zoom);
        btn.appendChild(wrap);

        var info = el('div', 'p-4');
        if (c.tag) info.appendChild(el('span', 'inline-block text-[10px] font-black uppercase tracking-wider text-geo-700 bg-geo-50 px-2 py-0.5 rounded-md mb-2', c.tag));
        info.appendChild(el('h3', 'text-sm font-extrabold text-slate-900 leading-snug', c.title));
        var d = fmtDate(c.date);
        if (d) info.appendChild(el('p', 'text-[11px] text-slate-400 mt-1', d));
        btn.appendChild(info);
        return btn;
    }

    function render() {
        var q = norm(search.value);
        visible = cards.filter(function (c) {
            if (activeTag !== ALL && c.tag !== activeTag) return false;
            return !q || norm(c.title).indexOf(q) !== -1 || norm(c.tag).indexOf(q) !== -1 || norm(c.alt).indexOf(q) !== -1;
        });
        grid.textContent = '';
        visible.forEach(function (c, i) { grid.appendChild(cardEl(c, i)); });
        emptyEl.hidden = visible.length > 0;
        grid.hidden = visible.length === 0;
        if (countEl) countEl.textContent = cards.length ? String(visible.length) : '';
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

    function openBox(i) {
        lastFocus = document.activeElement;
        lb.classList.remove('hidden');
        lb.classList.add('flex');
        document.body.style.overflow = 'hidden';
        show(i);
        lbClose.focus();
    }
    function closeBox() {
        if (lb.classList.contains('hidden')) return;
        lb.classList.add('hidden');
        lb.classList.remove('flex');
        document.body.style.overflow = '';
        lbImg.removeAttribute('src');
        if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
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
    grid.addEventListener('click', function (e) {
        var b = e.target.closest('.cards-item');
        if (b) openBox(parseInt(b.dataset.index, 10));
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

    lbClose.addEventListener('click', closeBox);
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
        if (!id) return;
        var i = visible.findIndex(function (c) { return c.id === id; });
        if (i === -1) {
            // filtr/axtarış gizlədibsə, sıfırla
            activeTag = ALL; search.value = ''; buildChips(); render();
            i = visible.findIndex(function (c) { return c.id === id; });
        }
        if (i !== -1) openBox(i);
    }

    // Səhifə açıq ikən keçid (#id) dəyişərsə, həmin kartı aç
    window.addEventListener('hashchange', function () {
        var id = decodeURIComponent((location.hash || '').slice(1));
        if (!cards.length) return;
        if (!id) { closeBox(); return; }
        if (isOpen() && visible[current] && visible[current].id === id) return;
        openFromHash();
    });

    // ---------- Yükləmə ----------
    fetch('data/cards.json', { cache: 'no-cache' }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
    }).then(function (data) {
        var base = data.base || '';
        cards = (data.items || []).filter(function (x) { return x && x.id && x.image && x.title && !x.hidden; }).map(function (x) {
            return {
                id: String(x.id), date: x.date || '', tag: x.tag || '', title: x.title,
                alt: x.alt || '', w: +x.w || 0, h: +x.h || 0, src: srcOf(x, base)
            };
        }).sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
        buildChips();
        render();
        openFromHash();
    }).catch(function () {
        grid.hidden = true;
        emptyEl.hidden = false;
        emptyEl.querySelector('p').textContent = 'Kartlar yüklənmədi. Zəhmət olmasa səhifəni yeniləyin.';
    });
})();
