// Ana səhifə "Son Oyunlar": data/games.json-dakı bütün oyunlar, siyahının sonundakı birinci.
(function () {
    'use strict';
    const box = document.getElementById('home-games-list');

    // Hər mövzunun öz rəngi və təsviri (viewBox 0 0 120 80)
    const ART = {
        mountain: '<path d="M0 80L38 24l18 26 20-38 44 68z" fill="#fff" opacity=".22"/><path d="M76 12l11 17-8-3-6 6-7-4z" fill="#fff"/>',
        plain: '<circle cx="92" cy="22" r="13" fill="#fff" opacity=".75"/><path d="M0 58q30-18 62-4t58-6v32H0z" fill="#fff" opacity=".2"/><path d="M0 72q40-16 72-4t48-2v14H0z" fill="#fff" opacity=".25"/>',
        money: '<g fill="none" stroke="#fde68a" stroke-width="3"><circle cx="86" cy="34" r="24"/><circle cx="86" cy="34" r="16" opacity=".6"/></g><text x="86" y="42" text-anchor="middle" font-size="22" font-weight="900" fill="#fde68a">?</text>',
        wheel: '<g fill="none" stroke="#fff" stroke-width="3" opacity=".45"><circle cx="86" cy="34" r="28"/><path d="M86 6v56M58 34h56M66 14l40 40M106 14L66 54"/></g>',
        globe: '<g fill="none" stroke="#fff" stroke-width="1.5" opacity=".45"><circle cx="86" cy="42" r="34"/><ellipse cx="86" cy="42" rx="15" ry="34"/><path d="M52 42h68M58 24h56M58 60h56"/></g>'
    };
    const THEMES = {
        'milyoncu': ['money', 'linear-gradient(140deg,#3b1d8f,#1e1250)'],
        'milyoncu2': ['money', 'linear-gradient(140deg,#0369a1,#1e1250)'],
        'duzenlik-tapmaca': ['plain', 'linear-gradient(140deg,#c2410c,#854d0e)'],
        'dag-tapmaca': ['mountain', 'linear-gradient(140deg,#047857,#134e4a)'],
        'carx': ['wheel', 'linear-gradient(140deg,#be185d,#831843)'],
        'rayon-tapmaca': ['globe', 'linear-gradient(140deg,#0f766e,#155e75)'],
        'avropa-tapmaca': ['globe', 'linear-gradient(140deg,#1d4ed8,#1e3a8a)'],
        'asiya-tapmaca': ['globe', 'linear-gradient(140deg,#b91c1c,#7f1d1d)'],
        'afrika-tapmaca': ['plain', 'linear-gradient(140deg,#b45309,#7c2d12)'],
        'amerika-tapmaca': ['globe', 'linear-gradient(140deg,#6d28d9,#4c1d95)'],
        'simali-amerika-tapmaca': ['mountain', 'linear-gradient(140deg,#0369a1,#0c4a6e)'],
        'cenubi-amerika-tapmaca': ['globe', 'linear-gradient(140deg,#15803d,#14532d)']
    };
    const DEFAULT = ['globe', 'linear-gradient(140deg,#334155,#0f172a)'];

    function card(g, full) {
        const theme = THEMES[g.id] || DEFAULT;
        const a = document.createElement('a');
        a.href = /^[\w\-./]+\.html(#.*)?$/.test(g.url || '') ? g.url : 'tools.html#oyunlar';
        a.className = 'home-game';
        a.style.backgroundImage = theme[1];

        const art = document.createElement('span');
        art.className = 'home-game-art home-game-art--' + theme[0];
        art.setAttribute('aria-hidden', 'true');
        art.innerHTML = '<svg viewBox="0 0 120 80" preserveAspectRatio="xMaxYMax slice">' + ART[theme[0]] + '</svg>';

        const icon = document.createElement('span');
        icon.className = 'home-game-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = g.icon || '🎮';
        const h = document.createElement('h3');
        h.textContent = g.title;
        const extra = [];
        if (full && g.description) {
            const p = document.createElement('p');
            p.className = 'home-game-desc';
            p.textContent = g.description;
            extra.push(p);
        }
        const go = document.createElement('span');
        go.className = 'home-game-go';
        go.textContent = 'Oyuna başla';

        a.append(art, icon, h, ...extra, go);
        return a;
    }

    window.gameCard = card; // Oyunlar səhifəsi (js/games.js) də istifadə edir
    if (!box) return;

    function message(text) {
        const p = document.createElement('p');
        p.className = 'text-xs text-slate-500';
        p.textContent = text;
        box.replaceChildren(p);
    }

    fetch('data/games.json')
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(d => {
            const list = (d.items || []).slice().reverse();
            if (list.length) box.replaceChildren(...list.map(g => card(g)));
            else message('Hələ oyun yoxdur.');
        })
        .catch(() => message('Oyunlar yüklənmədi. Səhifəni yeniləyin.'));
})();
