// Təhsil xəbərləri lenti (index.html)
// Xəbərlər data/news.json faylından oxunur və avtomatik yenilənir.
(function () {
    'use strict';

    const SOURCE = 'data/news.json';
    const REFRESH_MS = 5 * 60 * 1000;   // 5 dəqiqədən bir yoxla
    const MAX_ITEMS = 10;
    const SPEED_PX_PER_SEC = 55;        // lentin sürəti
    const NEW_BADGE_HOURS = 72;         // "YENİ" nişanı neçə saat görünsün

    const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];

    const root = document.getElementById('news-ticker');
    if (!root) return;
    const track = root.querySelector('[data-ticker-track]');
    const toggleBtn = root.querySelector('[data-ticker-toggle]');
    if (!track) return;

    let lastSnapshot = '';
    let userPaused = false;

    function formatDate(iso) {
        const d = new Date(iso + 'T00:00:00');
        if (isNaN(d)) return '';
        return d.getDate() + ' ' + MONTHS[d.getMonth()];
    }

    function isNew(iso) {
        const d = new Date(iso + 'T00:00:00');
        return !isNaN(d) && (Date.now() - d.getTime()) < NEW_BADGE_HOURS * 3600 * 1000;
    }

    function safeUrl(url) {
        if (typeof url !== 'string') return 'news.html';
        if (/^https?:\/\//i.test(url) || /^[\w\-./]+\.html(#.*)?$/.test(url)) return url;
        return 'news.html';
    }

    function buildItem(item) {
        const a = document.createElement('a');
        a.href = safeUrl(item.url);
        a.className = 'ticker-item inline-flex items-baseline gap-1.5 px-5 text-sm text-slate-100 hover:text-amber-300 hover:underline transition whitespace-nowrap';
        if (/^https?:\/\//i.test(a.href) && a.host !== location.host) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
        }

        // Yalnız mətn: [YENİ] Mənbə, tarix: başlıq
        if (isNew(item.date)) {
            const badge = document.createElement('strong');
            badge.className = 'text-rose-400 font-black text-xs';
            badge.textContent = 'YENİ';
            a.appendChild(badge);
        }

        const src = document.createElement('strong');
        src.className = 'text-amber-300 font-bold';
        const date = formatDate(item.date);
        src.textContent = (item.source || 'Xəbər') + (date ? ', ' + date + ':' : ':');
        a.appendChild(src);

        const title = document.createElement('span');
        title.textContent = item.title;
        a.appendChild(title);

        const sep = document.createElement('span');
        sep.className = 'text-slate-600 pl-3';
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '•';
        a.appendChild(sep);

        return a;
    }

    function render(items) {
        const group = document.createElement('div');
        group.className = 'ticker-group flex items-center shrink-0';
        items.forEach(it => group.appendChild(buildItem(it)));

        // Eyni siyahının surəti: fasiləsiz dövrə üçün lazımdır (ekran oxuyucudan gizlədilir)
        const clone = group.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));

        track.replaceChildren(group, clone);

        // Sürəti məzmunun enindən hesabla: mətn uzundursa, lent yavaşlamasın
        requestAnimationFrame(() => {
            const width = group.getBoundingClientRect().width;
            const seconds = Math.max(20, Math.round(width / SPEED_PX_PER_SEC));
            track.style.setProperty('--ticker-duration', seconds + 's');
        });
        root.hidden = false;
    }

    async function load() {
        try {
            const res = await fetch(SOURCE + '?t=' + Date.now(), { cache: 'no-store' });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            let extra = [];
            try { if (window.siteContent) extra = await window.siteContent.load('news'); } catch (e) { /* statik lent qalır */ }
            const items = (Array.isArray(data.items) ? data.items : []).concat(extra)
                .filter(it => it && it.title && it.date)
                .sort((a, b) => String(b.date).localeCompare(String(a.date)))
                .slice(0, MAX_ITEMS);
            if (!items.length) return;

            const snapshot = JSON.stringify(items);
            if (snapshot === lastSnapshot) return;   // dəyişiklik yoxdursa lenti sıfırlama
            lastSnapshot = snapshot;
            render(items);
        } catch (err) {
            // Şəbəkə xətası: əvvəlki lent qalır, ilk yükləmədə isə lent gizli qalır
            console.warn('Xəbər lenti yenilənmədi:', err);
        }
    }

    // Dayandır / davam et
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            userPaused = !userPaused;
            root.classList.toggle('ticker-paused', userPaused);
            toggleBtn.setAttribute('aria-pressed', String(userPaused));
            toggleBtn.setAttribute('aria-label', userPaused ? 'Xəbər lentini davam etdir' : 'Xəbər lentini dayandır');
            const icon = toggleBtn.querySelector('[data-icon]');
            if (icon) {
                icon.textContent = userPaused ? '▶' : '❚❚';
            }
            const label = toggleBtn.querySelector('[data-label]');
            if (label) {
                label.textContent = userPaused ? 'Davam et' : 'Dayandır';
            }
        });
    }

    load();
    setInterval(load, REFRESH_MS);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') load();
    });
})();
