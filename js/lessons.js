// Videodərslər: data/lessons.json-dan oxunur, ən yeni dərs əvvəldə göstərilir.
// articles.html-də "Məqalələr" / "Dərslər" bölmələri arasında keçidi də bu fayl idarə edir.
// Yeni dərs: admin.html -> "Videodərslər" bölməsi (və ya data/lessons.json-a bir blok). Mütləq sahələr: title və youtube
// (video linki, məs. https://youtu.be/XXXXXXXXXXX, və ya 11 simvollu video ID).
(function () {
    'use strict';
    const grid = document.getElementById('lessons-grid');
    if (!grid) return;

    const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];
    // Tailwind sinifləri tam yazılır ki, CDN onları tapsın
    const BADGE = { geo: 'bg-geo-600', ocean: 'bg-ocean-600', amber: 'bg-amber-600', purple: 'bg-purple-600' };
    const BTN = { geo: 'hover:bg-geo-600', ocean: 'hover:bg-ocean-600', amber: 'hover:bg-amber-600', purple: 'hover:bg-purple-600' };
    const NEW_DAYS = 7;
    const TABS = ['meqaleler', 'dersler'];
    const SEARCH_HINT = {
        meqaleler: ['Məqalə axtar', 'Məqalə və ya açar söz axtar...'],
        dersler: ['Dərs axtar', 'Dərs və ya açar söz axtar...']
    };

    const state = { query: '', tag: '' };
    let opener = null;

    function el(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    }
    function icon(name, cls) {
        const i = document.createElement('i');
        i.setAttribute('data-lucide', name);
        i.className = cls;
        return i;
    }
    function parseDate(s) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
        return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
    }
    function fmtDate(s) {
        const d = parseDate(s);
        return d ? d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() : '';
    }
    function isNew(s) {
        const d = parseDate(s);
        if (!d) return false;
        const age = (Date.now() - d.getTime()) / 86400000;
        return age >= -1 && age <= NEW_DAYS;
    }
    function refreshIcons() { if (window.lucide) window.lucide.createIcons(); }

    // ---------- YouTube linkini / ID-ni təhlükəsiz oxuma ----------
    const ID_RE = /^[\w-]{11}$/;
    const LIST_RE = /^[\w-]{10,64}$/;
    function toUrl(s) { try { return new URL(s); } catch (e) { return null; } }
    function ytHost(u) { return u.hostname.replace(/^(www|m)\./, ''); }

    function videoId(raw) {
        const s = String(raw == null ? '' : raw).trim();
        if (ID_RE.test(s)) return s;
        const u = toUrl(s);
        if (!u) return null;
        const host = ytHost(u);
        let id = null;
        if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
        else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
            if (u.pathname === '/watch') id = u.searchParams.get('v');
            else { const m = /^\/(?:embed|shorts|live|v)\/([\w-]{11})/.exec(u.pathname); if (m) id = m[1]; }
        }
        return id && ID_RE.test(id) ? id : null;
    }
    function playlistId(raw) {
        const s = String(raw == null ? '' : raw).trim();
        if (!s) return null;
        if (LIST_RE.test(s)) return s;
        const u = toUrl(s);
        const id = u && /(^|\.)youtube\.com$/.test(u.hostname) ? u.searchParams.get('list') : null;
        return id && LIST_RE.test(id) ? id : null;
    }
    // linkdəki ?t=90 / &t=90s və ya "start": 90 sahəsi
    function startSeconds(l) {
        const n = Math.floor(Number(l.start));
        if (n > 0) return n;
        const u = toUrl(String(l.youtube || ''));
        const m = u && /^(\d+)s?$/.exec(u.searchParams.get('t') || u.searchParams.get('start') || '');
        return m ? +m[1] : 0;
    }
    function normalize(l) {
        if (!l || typeof l !== 'object' || !l.title) return null;
        const id = videoId(l.youtube);
        const list = playlistId(l.playlist) || playlistId(l.youtube);
        if (!id && !list) return null;
        const start = id ? startSeconds(l) : 0;
        let embed = 'https://www.youtube-nocookie.com/embed/' + (id || 'videoseries') + '?autoplay=1&rel=0&playsinline=1';
        if (list) embed += '&list=' + list;
        if (start) embed += '&start=' + start;
        const watch = id
            ? 'https://www.youtube.com/watch?v=' + id + (list ? '&list=' + list : '') + (start ? '&t=' + start + 's' : '')
            : 'https://www.youtube.com/playlist?list=' + list;
        return {
            id: id, title: String(l.title), summary: String(l.summary || ''), tag: String(l.tag || ''),
            color: BADGE[l.color] ? l.color : 'geo', date: l.date || '', duration: Number(l.duration) || 0,
            playlist: !!list && !id, embed: embed, watch: watch
        };
    }

    // ---------- video pəncərəsi ----------
    const modal = document.getElementById('video-modal');
    const frame = document.getElementById('video-frame');
    const closeBtn = document.getElementById('video-modal-close');

    function statKey(l) {
        if (l.id) return l.id;
        const m = /[?&]list=([\w-]+)/.exec(l.embed);
        return m ? 'pl-' + m[1] : '';
    }

    function openVideo(l, from) {
        if (!modal) return;
        if (window.CgStats && statKey(l)) window.CgStats.hit('video', statKey(l));
        opener = from || null;
        document.getElementById('video-modal-title').textContent = l.title;
        document.getElementById('video-modal-desc').textContent = l.summary;
        document.getElementById('video-modal-yt').href = l.watch;
        const f = document.createElement('iframe');
        f.src = l.embed;
        f.title = l.title;
        f.className = 'w-full h-full border-0';
        f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        f.allowFullscreen = true;
        f.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.replaceChildren(f);
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
        closeBtn.focus();
    }
    function closeVideo() {
        if (!modal || modal.classList.contains('hidden')) return;
        frame.replaceChildren(); // iframe silinir, video dayanır
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
        if (opener && document.contains(opener)) opener.focus();
        opener = null;
    }
    if (modal) {
        closeBtn.addEventListener('click', closeVideo);
        modal.addEventListener('click', e => { if (e.target === modal) closeVideo(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });
    }

    // ---------- dərs kartı ----------
    function card(l) {
        const art = el('article', 'lesson-card bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between');
        art.dataset.tag = l.tag;

        const thumb = el('button', 'group relative block w-full aspect-video bg-slate-800 overflow-hidden text-left');
        thumb.type = 'button';
        thumb.setAttribute('aria-label', 'Videonu izlə: ' + l.title);
        if (l.id) {
            const img = el('img', 'absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-300');
            img.loading = 'lazy'; img.alt = '';
            img.src = 'https://i.ytimg.com/vi/' + l.id + '/hqdefault.jpg';
            img.addEventListener('error', () => img.remove());
            thumb.appendChild(img);
        }
        const play = el('span', 'absolute inset-0 flex items-center justify-center');
        const disc = el('span', 'w-14 h-14 rounded-full bg-white/90 text-geo-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition');
        disc.appendChild(icon('play', 'w-6 h-6 ml-0.5 fill-current'));
        play.appendChild(disc);
        thumb.appendChild(play);
        if (l.tag) thumb.appendChild(el('span', 'absolute top-3 left-3 ' + BADGE[l.color] + ' text-white text-[10px] font-bold px-2.5 py-1 rounded-full', l.tag));
        if (isNew(l.date)) thumb.appendChild(el('span', 'absolute top-3 right-3 bg-rose-600 text-white text-[10px] font-black px-2 py-1 rounded-full', 'YENİ'));
        const dur = l.playlist ? 'Playlist' : (l.duration ? l.duration + ' dəq' : '');
        if (dur) thumb.appendChild(el('span', 'absolute bottom-2 right-2 bg-slate-950/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-md', dur));
        thumb.addEventListener('click', () => openVideo(l, thumb));

        const body = el('div', 'p-5 pb-3');
        const metaBox = el('div', 'text-[11px] text-slate-400 mb-2', fmtDate(l.date));
        if (window.CgStats && statKey(l)) metaBox.append(metaBox.textContent ? ' • ' : '', window.CgStats.badge('video', statKey(l), 'baxış'));
        if (metaBox.textContent || metaBox.childNodes.length) body.appendChild(metaBox);
        body.appendChild(el('h3', 'text-base font-bold text-slate-900 mb-2', l.title));
        if (l.summary) body.appendChild(el('p', 'text-xs text-slate-600 line-clamp-3', l.summary));

        const foot = el('div', 'px-5 pb-5 pt-2');
        const btn = el('button', 'w-full py-2 bg-slate-100 ' + BTN[l.color] + ' hover:text-white text-slate-700 font-bold text-xs rounded-xl transition', 'Dərsi izlə');
        btn.type = 'button';
        btn.addEventListener('click', () => openVideo(l, btn));
        foot.appendChild(btn);

        const top = el('div');
        top.append(thumb, body);
        art.append(top, foot);
        return art;
    }

    // ---------- süzgəc (mövzu + axtarış) ----------
    function applyFilter() {
        let shown = 0;
        grid.querySelectorAll('.lesson-card').forEach(c => {
            const ok = (!state.tag || c.dataset.tag === state.tag) &&
                (!state.query || c.textContent.toLocaleLowerCase('az').includes(state.query));
            c.style.display = ok ? 'flex' : 'none';
            if (ok) shown++;
        });
        let empty = document.getElementById('lessons-empty');
        if (!empty) {
            empty = el('p', 'hidden text-center text-sm text-slate-500 py-12', 'Heç bir dərs tapılmadı. Başqa açar söz və ya mövzu yoxlayın.');
            empty.id = 'lessons-empty';
            grid.after(empty);
        }
        empty.classList.toggle('hidden', shown > 0 || !grid.querySelector('.lesson-card'));
    }
    function renderToolbar(items, channel) {
        const bar = document.getElementById('lessons-toolbar');
        if (!bar) return;
        const nodes = [];
        const tags = [...new Set(items.map(l => l.tag).filter(Boolean))];
        if (tags.length > 1) {
            const chips = el('div', 'flex flex-wrap gap-2');
            chips.setAttribute('role', 'group');
            chips.setAttribute('aria-label', 'Mövzu üzrə süzgəc');
            [''].concat(tags).forEach(t => {
                const b = el('button', 'text-xs font-bold px-3 py-1.5 rounded-full border transition', t || 'Hamısı');
                b.type = 'button';
                const paint = () => {
                    const on = state.tag === t;
                    b.setAttribute('aria-pressed', String(on));
                    b.className = 'text-xs font-bold px-3 py-1.5 rounded-full border transition ' +
                        (on ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-300 hover:border-slate-500');
                };
                b.addEventListener('click', () => { state.tag = t; chips.querySelectorAll('button').forEach(x => x.paint()); applyFilter(); });
                b.paint = paint; paint();
                chips.appendChild(b);
            });
            nodes.push(chips);
        }
        if (channel) {
            const a = el('a', 'inline-flex items-center gap-1.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 px-3.5 py-2 rounded-xl ml-auto');
            a.href = channel; a.target = '_blank'; a.rel = 'noopener noreferrer';
            a.append(icon('youtube', 'w-4 h-4'), document.createTextNode('YouTube kanalı'));
            nodes.push(a);
        }
        bar.replaceChildren(...nodes);
    }

    // ---------- bölmələr: Məqalələr / Dərslər ----------
    const tabEls = Array.from(document.querySelectorAll('[data-tab]'));
    const input = document.getElementById('articles-search');

    function currentFromHash() { return location.hash === '#dersler' ? 'dersler' : 'meqaleler'; }
    function selectTab(name, opts) {
        opts = opts || {};
        tabEls.forEach(t => {
            const on = t.dataset.tab === name;
            t.setAttribute('aria-selected', String(on));
            t.tabIndex = on ? 0 : -1;
            if (on && opts.focus) t.focus();
        });
        TABS.forEach(n => {
            const p = document.getElementById('panel-' + n);
            if (p) p.hidden = n !== name;
        });
        if (input) {
            input.setAttribute('aria-label', SEARCH_HINT[name][0]);
            input.placeholder = SEARCH_HINT[name][1];
        }
        if (opts.updateHash !== false) {
            history.replaceState(null, '', name === 'dersler' ? '#dersler' : location.pathname + location.search);
        }
    }
    tabEls.forEach(t => {
        t.addEventListener('click', () => selectTab(t.dataset.tab));
        t.addEventListener('keydown', e => {
            const i = TABS.indexOf(t.dataset.tab);
            let next = -1;
            if (e.key === 'ArrowRight') next = (i + 1) % TABS.length;
            else if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length;
            else if (e.key === 'Home') next = 0;
            else if (e.key === 'End') next = TABS.length - 1;
            if (next < 0) return;
            e.preventDefault();
            selectTab(TABS[next], { focus: true });
        });
    });
    window.addEventListener('hashchange', () => selectTab(currentFromHash(), { updateHash: false }));
    selectTab(currentFromHash(), { updateHash: false });

    if (input) input.addEventListener('input', () => {
        state.query = input.value.trim().toLocaleLowerCase('az');
        applyFilter();
    });

    // Məqalə sayını göstərmək üçün articles.js-in kartları əlavə etməsini izləyirik
    const artGrid = document.getElementById('articles-grid');
    const artCount = document.getElementById('count-meqaleler');
    if (artGrid && artCount) {
        const count = () => { artCount.textContent = artGrid.querySelectorAll('.article-card').length || ''; };
        new MutationObserver(count).observe(artGrid, { childList: true });
        count();
    }

    // ---------- məlumat ----------
    function message(text) {
        grid.replaceChildren(el('p', 'text-sm text-slate-500 text-center py-8 col-span-full', text));
    }
    function emptyState() {
        const box = el('div', 'col-span-full flex flex-col items-center text-center py-14 px-4');
        const ring = el('div', 'w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4');
        ring.appendChild(icon('circle-play', 'w-7 h-7'));
        box.append(ring,
            el('h3', 'text-base font-bold text-slate-900 mb-1', 'Videodərslər tezliklə əlavə olunacaq'),
            el('p', 'text-xs text-slate-500 max-w-sm', 'Hələlik məqalələr bölməsinə baxa bilərsiniz.'));
        grid.replaceChildren(box);
    }

    // Eyni dərsi göstərən açar: video ID, yalnız playlist olarsa pl-ID
    function lessonKey(l) {
        const v = videoId(l && l.youtube);
        if (v) return v;
        const p = playlistId(l && l.playlist) || playlistId(l && l.youtube);
        return p ? 'pl-' + p : '';
    }
    // data/lessons.json + admin paneldən (Supabase, kind='lesson') əlavə edilənlər.
    // Eyni video olarsa admin versiyası JSON-dakını əvəz edir; hidden=true olanlar göstərilmir.
    const fromFile = fetch('data/lessons.json?t=' + Date.now(), { cache: 'no-store' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    const fromAdmin = (window.siteContent ? window.siteContent.load('lesson') : Promise.resolve([])).catch(() => []);

    Promise.allSettled([fromFile, fromAdmin])
        .then(([f, d]) => {
            const dyn = d.status === 'fulfilled' ? d.value : [];
            if (f.status === 'rejected' && !dyn.length) throw f.reason;
            const data = f.status === 'fulfilled' && f.value ? f.value : {};
            const stat = Array.isArray(data.items) ? data.items : [];
            const hidden = new Set(dyn.filter(l => l.hidden).map(lessonKey).filter(Boolean));
            const shown = dyn.filter(l => !l.hidden);
            const over = new Set(shown.map(lessonKey).filter(Boolean));
            const all = shown.concat(stat.filter(l => { const k = lessonKey(l); return !(k && (hidden.has(k) || over.has(k))); }));
            const items = all.map(normalize)
                .map((l, i) => ({ l: l, i: i })).filter(x => x.l)
                // ən yeni əvvəldə; tarixsiz və ya eyni tarixli dərslər siyahıdakı sıra ilə
                .sort((x, y) => ((parseDate(y.l.date) || 0) - (parseDate(x.l.date) || 0)) || (x.i - y.i))
                .map(x => x.l);
            const count = document.getElementById('count-dersler');
            if (count) count.textContent = items.length || '';
            if (!items.length) { emptyState(); refreshIcons(); return; }
            const channel = typeof data.channel === 'string' && /^https:\/\/(www\.)?youtube\.com\//i.test(data.channel) ? data.channel : '';
            grid.replaceChildren(...items.map(card));
            renderToolbar(items, channel);
            applyFilter();
            refreshIcons();
        })
        .catch(() => message('Dərslər yüklənmədi. Səhifəni yeniləyin.'));

    refreshIcons();
})();
