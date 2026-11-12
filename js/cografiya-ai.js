/* Coğrafiya.org - "Coğrafiya AI" v2 (premium) - sağ-alt künc çat köməkçisi.
   Sual -> Supabase Edge Function "cografiya-ai" -> bilik bazası + LLM -> CANLI (streaming) cavab.
   Gizli açar brauzerdə yoxdur. Server köhnə JSON rejimini də dəstəkləyir (geriyə uyğunluq). */
(function () {
    'use strict';
    if (window.__cgAi) return; window.__cgAi = true;

    var ENDPOINT = 'https://rhdfijmephdocxksfsix.supabase.co/functions/v1/cografiya-ai';
    var STORE = 'cgai:chat';
    var SUGGEST = [
        { t: 'Litosfer nədir?', i: 'globe' },
        { t: 'Azərbaycanın iqlim tipləri', i: 'sun' },
        { t: 'Miqyas necə hesablanır?', i: 'compass' },
        { t: 'Fəsillər niyə əmələ gəlir?', i: 'orbit' }
    ];
    var P = {
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
        orbit: '<circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/>',
        copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
        check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
        redo: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
        send: '<path d="M5 12l14-7-5 14-2.5-5.5z"/>',
        stop: '<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',
        expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
        shrink: '<path d="M20 10h-6V4M4 14h6v6M14 10l7-7M3 21l7-7"/>',
        trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
        x: '<path d="M6 6l12 12M18 6L6 18"/>',
        down: '<path d="M6 9l6 6 6-6"/>',
        chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
        arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
    };
    function svg(n, sz) { return '<svg viewBox="0 0 24 24" width="' + (sz || 18) + '" height="' + (sz || 18) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>'; }

    var css = '' +
    '#cgai-btn,#cgai-panel{--g1:#064e3b;--g2:#047857;--g3:#10b981;--ink:#0b1220;--mut:#64748b;--line:rgba(15,23,42,.09);--card:#fff;--bg:#f6f8fb;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '#cgai-btn{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:45;display:flex;align-items:center;gap:9px;padding:11px 18px 11px 12px;border:0;border-radius:999px;background:linear-gradient(135deg,var(--g2),var(--g1));color:#fff;font:700 14px/1 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(4,120,87,.45),inset 0 1px 0 rgba(255,255,255,.25);cursor:pointer;transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s}' +
    '#cgai-btn:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 14px 36px rgba(4,120,87,.55),inset 0 1px 0 rgba(255,255,255,.3)}#cgai-btn:active{transform:scale(.97)}' +
    '#cgai-btn .o{position:relative;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16)}' +
    '#cgai-btn .o:after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid rgba(255,255,255,.35);animation:cgai-pulse 2.6s ease-out infinite}' +
    '@keyframes cgai-pulse{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.5);opacity:0}}' +
    '.cgai-lbl{display:inline-grid;align-items:center}.cgai-lbl i{grid-area:1/1;font-style:normal;white-space:nowrap;animation:cgai-sw 4s ease-in-out infinite both}.cgai-lbl i:nth-child(2){animation-delay:2s}' +
    '@keyframes cgai-sw{0%{opacity:0;transform:translateY(7px)}10%,40%{opacity:1;transform:none}50%,100%{opacity:0;transform:translateY(-7px)}}' +

    '#cgai-panel{position:fixed;right:16px;bottom:16px;z-index:46;width:392px;max-width:calc(100vw - 24px);height:620px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);display:none;flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:22px;box-shadow:0 30px 80px rgba(2,12,27,.35),0 0 0 1px rgba(255,255,255,.4) inset;overflow:hidden;font-size:14px;line-height:1.55;transform-origin:100% 100%}' +
    '#cgai-panel.open{display:flex;animation:cgai-in .28s cubic-bezier(.2,.9,.25,1)}#cgai-panel.wide{width:560px;height:min(760px,calc(100dvh - 32px))}' +
    '@keyframes cgai-in{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}' +

    '#cgai-head{position:relative;display:flex;align-items:center;gap:11px;padding:14px 12px 14px 16px;color:#fff;background:radial-gradient(120% 160% at 0% 0%,#10b981 0%,transparent 55%),linear-gradient(135deg,#065f46,#022c22);overflow:hidden}' +
    '#cgai-head:before{content:"";position:absolute;right:-40px;top:-60px;width:170px;height:170px;border-radius:50%;border:1px solid rgba(255,255,255,.14);box-shadow:0 0 0 26px rgba(255,255,255,.04),0 0 0 54px rgba(255,255,255,.025)}' +
    '.cgai-av{position:relative;flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);backdrop-filter:blur(6px)}' +
    '.cgai-av:after{content:"";position:absolute;right:-2px;bottom:-2px;width:11px;height:11px;border-radius:50%;background:#34d399;border:2px solid #064e3b}' +
    '#cgai-head .t{position:relative;flex:1;min-width:0}#cgai-head b{display:block;font-size:15.5px;letter-spacing:.1px}#cgai-head small{display:block;opacity:.8;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.cgai-hb{position:relative;display:flex;gap:2px}.cgai-hb button{background:transparent;border:0;color:#fff;cursor:pointer;width:34px;height:34px;display:grid;place-items:center;border-radius:10px;opacity:.85;transition:background .15s,opacity .15s}.cgai-hb button:hover{background:rgba(255,255,255,.18);opacity:1}' +
    '@media(max-width:480px){#cgai-expand{display:none}}' +

    '#cgai-msgs{position:relative;flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px 14px 8px;display:flex;flex-direction:column;gap:14px;scroll-behavior:smooth}' +
    '#cgai-msgs::-webkit-scrollbar{width:8px}#cgai-msgs::-webkit-scrollbar-thumb{background:rgba(100,116,139,.3);border-radius:8px}' +
    '.cgai-row{display:flex;gap:9px;align-items:flex-start;animation:cgai-up .3s ease both}.cgai-row.u{justify-content:flex-end}' +
    '@keyframes cgai-up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' +
    '.cgai-mini{flex:none;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#10b981,#047857);box-shadow:0 4px 10px rgba(4,120,87,.3);margin-top:2px}' +
    '.cgai-m{max-width:calc(100% - 38px);padding:10px 13px;border-radius:16px;word-wrap:break-word;overflow-wrap:anywhere}' +
    '.cgai-m p{margin:0 0 7px}.cgai-m p:last-child{margin:0}.cgai-m ul,.cgai-m ol{margin:4px 0 8px;padding-left:19px}.cgai-m li{margin:2px 0}.cgai-m li::marker{color:#10b981;font-weight:700}' +
    '.cgai-m strong{font-weight:700}.cgai-m code{padding:1px 6px;border-radius:6px;background:rgba(16,185,129,.12);font:12.5px ui-monospace,Menlo,monospace}.cgai-m h4{margin:6px 0 4px;font-size:14px;font-weight:800}' +
    '.cgai-u{background:linear-gradient(135deg,#059669,#047857);color:#fff;border-bottom-right-radius:5px;box-shadow:0 6px 16px rgba(4,120,87,.28);max-width:86%}' +
    '.cgai-a{background:var(--card);border:1px solid var(--line);border-bottom-left-radius:5px;box-shadow:0 2px 10px rgba(15,23,42,.05)}' +
    '.cgai-e{background:#fef2f2;border:1px solid #fecaca;color:#991b1b;border-bottom-left-radius:5px}.cgai-e button{margin-top:6px;border:1px solid #fca5a5;background:#fff;color:#991b1b;border-radius:999px;padding:4px 12px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer}' +
    '.cgai-wrap{display:flex;flex-direction:column;min-width:0;max-width:calc(100% - 38px)}.cgai-wrap .cgai-m{max-width:100%}' +
    '.cgai-cur:after{content:"";display:inline-block;width:7px;height:15px;margin-left:2px;vertical-align:-2px;border-radius:2px;background:#10b981;animation:cgai-blink .9s steps(2) infinite}@keyframes cgai-blink{50%{opacity:0}}' +
    '.cgai-src{margin-top:9px;padding-top:8px;border-top:1px dashed var(--line);display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:11.5px;color:var(--mut)}' +
    '.cgai-src a{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;background:rgba(16,185,129,.1);color:#047857;font-weight:600;text-decoration:none;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cgai-src a:hover{background:rgba(16,185,129,.2)}' +
    '.cgai-act{display:flex;gap:2px;margin:3px 0 0 4px}.cgai-act button{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;color:var(--mut);font:600 11.5px Inter,system-ui,sans-serif;padding:4px 8px;border-radius:8px;cursor:pointer}.cgai-act button:hover{background:rgba(100,116,139,.14);color:var(--ink)}' +
    '.cgai-rel{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 0 4px}' +
    '.cgai-chip{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(16,185,129,.35);background:rgba(16,185,129,.08);color:#065f46;border-radius:999px;padding:6px 11px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;transition:all .15s;text-align:left}.cgai-chip:hover{background:rgba(16,185,129,.18);transform:translateY(-1px)}' +

    '.cgai-hero{display:flex;flex-direction:column;gap:12px;animation:cgai-up .35s ease both}' +
    '.cgai-hero .h{display:flex;gap:12px;align-items:center;padding:14px;border-radius:18px;background:linear-gradient(135deg,rgba(16,185,129,.14),rgba(4,120,87,.04));border:1px solid rgba(16,185,129,.25)}' +
    '.cgai-hero .h .cgai-mini{width:42px;height:42px;border-radius:14px}.cgai-hero h3{margin:0;font-size:15.5px;font-weight:800}.cgai-hero p{margin:2px 0 0;font-size:12.5px;color:var(--mut)}' +
    '.cgai-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.cgai-card{display:flex;flex-direction:column;align-items:flex-start;gap:8px;text-align:left;padding:11px 12px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 12.5px/1.35 Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(15,23,42,.04);transition:all .18s}' +
    '.cgai-card svg{color:#059669}.cgai-card:hover{transform:translateY(-2px);border-color:rgba(16,185,129,.5);box-shadow:0 10px 22px rgba(4,120,87,.14)}' +

    '.cgai-dots{display:inline-flex;gap:4px;padding:3px 0}.cgai-dots span{width:7px;height:7px;border-radius:50%;background:#10b981;animation:cgai-b 1.1s infinite}.cgai-dots span:nth-child(2){animation-delay:.15s}.cgai-dots span:nth-child(3){animation-delay:.3s}@keyframes cgai-b{0%,80%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1.1)}}' +
    '#cgai-down{position:absolute;right:16px;bottom:128px;z-index:3;display:none;width:36px;height:36px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);box-shadow:0 6px 18px rgba(15,23,42,.2);cursor:pointer;place-items:center}#cgai-down.on{display:grid}' +

    '#cgai-bar{padding:8px 12px 10px;background:linear-gradient(to top,var(--bg) 70%,transparent)}' +
    '#cgai-form{display:flex;align-items:flex-end;gap:8px;padding:6px 6px 6px 14px;border:1px solid var(--line);border-radius:18px;background:var(--card);box-shadow:0 6px 22px rgba(15,23,42,.08);transition:box-shadow .2s,border-color .2s}' +
    '#cgai-form:focus-within{border-color:#10b981;box-shadow:0 0 0 4px rgba(16,185,129,.16),0 6px 22px rgba(15,23,42,.08)}' +
    '#cgai-in{flex:1;resize:none;max-height:96px;padding:7px 0;border:0;font:14px/1.45 Inter,system-ui,sans-serif;color:var(--ink);background:transparent;outline:none}#cgai-in::placeholder{color:#94a3b8}' +
    '#cgai-send{flex:none;width:38px;height:38px;border:0;border-radius:13px;display:grid;place-items:center;background:linear-gradient(135deg,#10b981,#047857);color:#fff;cursor:pointer;box-shadow:0 6px 14px rgba(4,120,87,.35);transition:transform .15s,opacity .15s}#cgai-send:hover{transform:scale(1.06)}#cgai-send:active{transform:scale(.94)}#cgai-send:disabled{opacity:.4;cursor:default;box-shadow:none;transform:none}#cgai-send.stop{background:linear-gradient(135deg,#475569,#1e293b)}' +
    '#cgai-note{display:flex;justify-content:space-between;padding:6px 6px 0;font-size:10.5px;color:#94a3b8}#cgai-cnt{font-variant-numeric:tabular-nums}#cgai-cnt.w{color:#dc2626;font-weight:700}' +

    'html.dark #cgai-btn,html.dark #cgai-panel{--ink:#e5edf6;--mut:#94a3b8;--line:rgba(148,163,184,.16);--card:#162033;--bg:#0b1322}' +
    'html.dark #cgai-panel{box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.06) inset}' +
    'html.dark .cgai-a{box-shadow:none}html.dark .cgai-chip{color:#6ee7b7}html.dark .cgai-src a{color:#6ee7b7;background:rgba(16,185,129,.14)}html.dark .cgai-e{background:#3b1313;border-color:#7f1d1d;color:#fecaca}html.dark .cgai-e button{background:#1f0a0a;color:#fecaca;border-color:#7f1d1d}' +
    '@media(max-width:480px){#cgai-panel,#cgai-panel.wide{left:0;right:0;bottom:0;width:100%;max-width:100%;height:86vh;height:86dvh;max-height:calc(100dvh - 24px);border-radius:22px 22px 0 0;border-bottom:0;padding-bottom:env(safe-area-inset-bottom,0px)}#cgai-in{font-size:16px}#cgai-btn{padding:10px 15px 10px 10px}}' +
    '@media(prefers-reduced-motion:reduce){#cgai-panel.open,.cgai-row,.cgai-hero,.cgai-lbl i,#cgai-btn .o:after{animation:none!important}.cgai-lbl i:nth-child(2){display:none}#cgai-msgs{scroll-behavior:auto}}';

    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    // Bağlantını əvvəlcədən qur (TLS/DNS) - ilk sual daha tez gedir
    try { var pc = document.createElement('link'); pc.rel = 'preconnect'; pc.href = new URL(ENDPOINT).origin; pc.crossOrigin = ''; document.head.appendChild(pc); } catch (e) {}

    var btn = document.createElement('button');
    btn.id = 'cgai-btn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Coğrafiya AI ilə söhbət');
    btn.innerHTML = '<span class="o">' + svg('globe', 18) + '</span><span class="cgai-lbl"><i>Sual ver</i><i>Coğrafiya Aİ</i></span>';

    var panel = document.createElement('div');
    panel.id = 'cgai-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Coğrafiya AI');
    panel.innerHTML =
        '<div id="cgai-head"><div class="cgai-av">' + svg('globe', 22) + '</div>' +
        '<div class="t"><b>Coğrafiya AI</b><small>Dərslik və məqalələrə əsaslanır</small></div>' +
        '<div class="cgai-hb"><button type="button" id="cgai-expand" title="Genişləndir" aria-label="Genişləndir">' + svg('expand', 17) + '</button>' +
        '<button type="button" id="cgai-clear" title="Yeni söhbət" aria-label="Yeni söhbət">' + svg('trash', 17) + '</button>' +
        '<button type="button" id="cgai-x" aria-label="Bağla">' + svg('x', 19) + '</button></div></div>' +
        '<div id="cgai-msgs" aria-live="polite"></div>' +
        '<button type="button" id="cgai-down" aria-label="Ən aşağı">' + svg('down', 18) + '</button>' +
        '<div id="cgai-bar"><form id="cgai-form"><textarea id="cgai-in" rows="1" maxlength="500" placeholder="Coğrafiya sualınızı yazın..." aria-label="Sual"></textarea>' +
        '<button id="cgai-send" type="submit" aria-label="Göndər">' + svg('send', 18) + '</button></form>' +
        '<div id="cgai-note"><span>AI səhv edə bilər - vacib məlumatı dərslikdən yoxlayın.</span><span id="cgai-cnt"></span></div></div>';

    document.body.appendChild(btn); document.body.appendChild(panel);

    var box = panel.querySelector('#cgai-msgs'), input = panel.querySelector('#cgai-in'), send = panel.querySelector('#cgai-send'),
        down = panel.querySelector('#cgai-down'), cnt = panel.querySelector('#cgai-cnt');
    var hist = []; try { hist = JSON.parse(sessionStorage.getItem(STORE) || '[]'); } catch (e) {}
    var busy = false, ctl = null, mem = {}, lastWarm = 0;

    // ---------- köməkçilər ----------
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function inline(s) {
        return s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
    }
    // Təhlükəsiz mini-markdown (əvvəlcə escape): **qalın**, *kursiv*, `kod`, "- " və "1." siyahıları, #başlıq, abzas
    function md(t) {
        var out = '', mode = '';
        function close() { if (mode) { out += '</' + mode + '>'; mode = ''; } }
        esc(t).split('\n').forEach(function (l) {
            var ul = /^\s*[-*•]\s+(.*)$/.exec(l), ol = /^\s*\d+[.)]\s+(.*)$/.exec(l), h = /^\s*#{1,4}\s+(.*)$/.exec(l);
            if (ul) { if (mode !== 'ul') { close(); out += '<ul>'; mode = 'ul'; } out += '<li>' + inline(ul[1]) + '</li>'; return; }
            if (ol) { if (mode !== 'ol') { close(); out += '<ol>'; mode = 'ol'; } out += '<li>' + inline(ol[1]) + '</li>'; return; }
            close();
            if (h) out += '<h4>' + inline(h[1]) + '</h4>';
            else if (l.trim()) out += '<p>' + inline(l) + '</p>';
        });
        close(); return out;
    }
    function save() { try { sessionStorage.setItem(STORE, JSON.stringify(hist.slice(-12))); } catch (e) {} }
    function nearBottom() { return box.scrollHeight - box.scrollTop - box.clientHeight < 90; }
    function toBottom(force) { if (force || nearBottom()) box.scrollTop = box.scrollHeight; }
    function srcHtml(src) {
        if (!src || !src.length) return '';
        return '<div class="cgai-src"><span>Mənbə:</span>' + src.map(function (s) {
            var u = /^(https?:\/\/|[\w.\/-]+\.html)/.test(s.url || '') ? s.url : '#';
            return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(s.title || 'Mənbə') + '</a>';
        }).join('') + '</div>';
    }
    function userRow(text) {
        var r = document.createElement('div'); r.className = 'cgai-row u';
        r.innerHTML = '<div class="cgai-m cgai-u">' + esc(text) + '</div>'; box.appendChild(r); return r;
    }
    function aiRow() {
        var r = document.createElement('div'); r.className = 'cgai-row';
        r.innerHTML = '<div class="cgai-mini">' + svg('globe', 15) + '</div><div class="cgai-wrap"><div class="cgai-m cgai-a"></div></div>';
        box.appendChild(r); return { row: r, wrap: r.querySelector('.cgai-wrap'), bub: r.querySelector('.cgai-m') };
    }
    function finishRow(o, entry, isLast) {
        o.bub.classList.remove('cgai-cur');
        o.bub.innerHTML = md(entry.content) + srcHtml(entry.sources);
        var act = document.createElement('div'); act.className = 'cgai-act';
        var cp = document.createElement('button'); cp.type = 'button'; cp.innerHTML = svg('copy', 14) + 'Kopyala';
        cp.onclick = function () {
            var done = function () { cp.innerHTML = svg('check', 14) + 'Kopyalandı'; setTimeout(function () { cp.innerHTML = svg('copy', 14) + 'Kopyala'; }, 1600); };
            try { navigator.clipboard.writeText(entry.content).then(done); } catch (e) {}
        };
        act.appendChild(cp);
        if (isLast) {
            var rg = document.createElement('button'); rg.type = 'button'; rg.innerHTML = svg('redo', 14) + 'Yenidən';
            rg.onclick = function () { regen(); }; act.appendChild(rg);
        }
        o.wrap.appendChild(act);
        if (isLast && entry.related && entry.related.length) {
            var rel = document.createElement('div'); rel.className = 'cgai-rel';
            entry.related.slice(0, 3).forEach(function (t) {
                var c = document.createElement('button'); c.type = 'button'; c.className = 'cgai-chip';
                c.innerHTML = svg('arrow', 13) + esc(t.length > 38 ? t.slice(0, 36) + '…' : t);
                c.onclick = function () { ask(t + ' haqqında izah et'); }; rel.appendChild(c);
            });
            o.wrap.appendChild(rel);
        }
    }

    function render() {
        box.innerHTML = '';
        if (!hist.length) {
            var h = document.createElement('div'); h.className = 'cgai-hero';
            h.innerHTML = '<div class="h"><div class="cgai-mini">' + svg('globe', 22) + '</div><div><h3>Salam! Mən Coğrafiya AI-yam</h3><p>Dərslik və məqalələrə əsasən sualınızı cavablandırıram.</p></div></div><div class="cgai-grid"></div>';
            var g = h.querySelector('.cgai-grid');
            SUGGEST.forEach(function (s) {
                var b = document.createElement('button'); b.type = 'button'; b.className = 'cgai-card';
                b.innerHTML = svg(s.i, 20) + '<span>' + esc(s.t) + '</span>'; b.onclick = function () { ask(s.t); }; g.appendChild(b);
            });
            box.appendChild(h);
        }
        hist.forEach(function (m, i) {
            if (m.role === 'user') { userRow(m.content); return; }
            var o = aiRow(); finishRow(o, m, i === hist.length - 1);
        });
        toBottom(true);
    }

    // ---------- şəbəkə ----------
    function warm() {
        var n = Date.now(); if (n - lastWarm < 240000) return; lastWarm = n;
        try { fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"warm":true}', keepalive: true }).catch(function () {}); } catch (e) {}
    }
    function setBusy(v) {
        busy = v; send.classList.toggle('stop', v); send.disabled = false;
        send.innerHTML = svg(v ? 'stop' : 'send', 18); send.setAttribute('aria-label', v ? 'Dayandır' : 'Göndər');
    }
    function key(arr) { return arr.length === 1 ? arr[0].content.toLowerCase().replace(/\s+/g, ' ').trim() : ''; }

    function ask(text, silent) {
        text = (text || '').trim();
        if (!text || busy) return;
        input.value = ''; input.style.height = 'auto'; cnt.textContent = '';
        var hero = box.querySelector('.cgai-hero'); if (hero) hero.remove();
        if (!silent) { hist.push({ role: 'user', content: text }); save(); userRow(text); }
        run();
    }
    function regen() {
        if (busy) return;
        while (hist.length && hist[hist.length - 1].role === 'assistant') hist.pop();
        if (!hist.length) return; save(); render(); run();
    }
    function showErr(msg) {
        var r = document.createElement('div'); r.className = 'cgai-row';
        r.innerHTML = '<div class="cgai-mini" style="background:#dc2626;box-shadow:none">!</div><div class="cgai-m cgai-e">' + esc(msg) + '<br><button type="button">Yenidən cəhd et</button></div>';
        r.querySelector('button').onclick = function () { r.remove(); run(); };
        box.appendChild(r); toBottom(true);
    }

    function run() {
        var payload = hist.slice(-6).map(function (m) { return { role: m.role, content: m.content }; });
        var k = key(payload), o = aiRow(), entry = { role: 'assistant', content: '', sources: [], related: [] };
        o.bub.innerHTML = '<span class="cgai-dots"><span></span><span></span><span></span></span>'; toBottom(true);
        setBusy(true);

        // Ani yaddaş: eyni sual bu sessiyada təkrar veriləndə şəbəkəyə çıxmır
        if (k && mem[k]) {
            entry = JSON.parse(JSON.stringify(mem[k])); entry.content = entry.content;
            return typeOut(o, entry, k);
        }

        ctl = new AbortController();
        var ft = setTimeout(function () { ctl.abort(); }, 25000), aborted = false, started = false, raf = 0;
        function paint() { raf = 0; o.bub.innerHTML = md(entry.content); toBottom(false); }
        function sched() { if (!raf) raf = requestAnimationFrame(paint); }
        function fail(msg) {
            clearTimeout(ft); if (raf) cancelAnimationFrame(raf);
            o.row.remove();
            if (entry.content) { hist.push(entry); save(); var o2 = aiRow(); finishRow(o2, entry, true); }
            else { hist.pop(); save(); showErr(msg); }
            setBusy(false);
        }
        function end() {
            clearTimeout(ft); if (raf) cancelAnimationFrame(raf);
            if (!entry.content.trim()) return fail('Cavab alınmadı. Yenidən cəhd edin.');
            entry.content = entry.content.trim(); hist.push(entry); save(); if (k) mem[k] = JSON.parse(JSON.stringify(entry));
            o.row.remove(); var o2 = aiRow(); finishRow(o2, entry, true); toBottom(true); setBusy(false); input.focus();
        }

        fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: payload, stream: true }), signal: ctl.signal })
            .then(function (r) {
                var ct = r.headers.get('content-type') || '';
                if (ct.indexOf('text/event-stream') < 0 || !r.body) { // JSON (xəta və ya köhnə rejim)
                    return r.json().catch(function () { return {}; }).then(function (j) {
                        if (!r.ok || !j.reply) return fail(j.error || 'Xəta baş verdi. Bir az sonra yenə cəhd edin.');
                        entry.content = j.reply; entry.sources = j.sources || []; entry.related = j.related || []; end();
                    });
                }
                var rd = r.body.getReader(), dec = new TextDecoder(), buf = '';
                function pump() {
                    return rd.read().then(function (x) {
                        if (x.done) return end();
                        buf += dec.decode(x.value, { stream: true });
                        var i;
                        while ((i = buf.indexOf('\n\n')) >= 0) {
                            var line = buf.slice(0, i).trim(); buf = buf.slice(i + 2);
                            if (line.indexOf('data:') !== 0) continue;
                            var e; try { e = JSON.parse(line.slice(5)); } catch (_) { continue; }
                            if (e.t === 'meta') { entry.sources = e.sources || []; entry.related = e.related || []; }
                            else if (e.t === 'd') { if (!started) { started = true; clearTimeout(ft); o.bub.classList.add('cgai-cur'); } entry.content += e.x; sched(); }
                            else if (e.t === 'err') { return fail(e.x || 'Axın kəsildi.'); }
                            else if (e.t === 'done') { return end(); }
                        }
                        return pump();
                    });
                }
                return pump();
            })
            .catch(function (err) {
                if (aborted || (err && err.name === 'AbortError' && ctl.__user)) { aborted = true; if (entry.content) { entry.content = entry.content.trim(); end(); } else { clearTimeout(ft); o.row.remove(); hist.pop(); save(); setBusy(false); } return; }
                fail(err && err.name === 'AbortError' ? 'AI gec cavab verdi. Yenidən cəhd edin.' : 'Bağlantı alınmadı. İnterneti yoxlayıb yenidən cəhd edin.');
            });
        ctl.__stop = function () { ctl.__user = true; aborted = true; try { ctl.abort(); } catch (e) {} };
    }

    // Keşdən gələn cavabı "yazılır" effekti ilə göstər (sürətli)
    function typeOut(o, entry, k) {
        var full = entry.content, n = 0, step = Math.max(8, Math.ceil(full.length / 40));
        o.bub.classList.add('cgai-cur');
        (function tick() {
            n = Math.min(full.length, n + step); o.bub.innerHTML = md(full.slice(0, n)); toBottom(false);
            if (n < full.length) return setTimeout(tick, 16);
            hist.push(entry); save(); o.row.remove(); var o2 = aiRow(); finishRow(o2, entry, true); toBottom(true); setBusy(false); input.focus();
        })();
    }

    // ---------- UI hadisələri ----------
    var vv = window.visualViewport;
    function fit() {
        if (!panel.classList.contains('open')) return;
        if (!vv || window.innerWidth > 480) { panel.style.height = panel.style.bottom = ''; return; }
        var kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
        panel.style.bottom = kb + 'px';
        panel.style.height = Math.min(vv.height - 12, window.innerHeight * 0.86) + 'px';
        toBottom(true);
    }
    if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }

    function open(v) {
        panel.classList.toggle('open', v); btn.style.display = v ? 'none' : 'flex';
        var mob = window.innerWidth <= 480;
        document.documentElement.style.overflow = (v && mob) ? 'hidden' : '';
        if (v) { warm(); render(); fit(); if (!mob) setTimeout(function () { input.focus(); }, 60); }
        else { panel.style.height = panel.style.bottom = ''; }
    }
    ['pointerenter', 'touchstart', 'focus'].forEach(function (ev) { btn.addEventListener(ev, warm, { passive: true }); });
    btn.onclick = function () { open(true); };
    panel.querySelector('#cgai-x').onclick = function () { open(false); btn.focus(); };
    panel.querySelector('#cgai-clear').onclick = function () { if (busy && ctl && ctl.__stop) ctl.__stop(); hist = []; save(); setBusy(false); render(); };
    panel.querySelector('#cgai-expand').onclick = function () {
        var w = panel.classList.toggle('wide'); this.innerHTML = svg(w ? 'shrink' : 'expand', 17); this.title = w ? 'Kiçilt' : 'Genişləndir'; setTimeout(function () { toBottom(true); }, 30);
    };
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
    panel.querySelector('#cgai-form').onsubmit = function (e) {
        e.preventDefault();
        if (busy) { if (ctl && ctl.__stop) ctl.__stop(); return; }
        ask(input.value);
    };
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) ask(input.value); } });
    input.addEventListener('input', function () {
        input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 96) + 'px';
        var n = input.value.length; cnt.textContent = n > 380 ? n + '/500' : ''; cnt.classList.toggle('w', n > 470);
    });
    box.addEventListener('scroll', function () { down.classList.toggle('on', !nearBottom() && box.scrollHeight > box.clientHeight + 200); }, { passive: true });
    down.onclick = function () { toBottom(true); };
    setBusy(false);
})();
