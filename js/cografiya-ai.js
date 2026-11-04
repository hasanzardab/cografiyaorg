/* Coğrafiya.org - "Coğrafiya AI" çat köməkçisi (sağ-alt künc).
   Sual -> Supabase Edge Function "cografiya-ai" -> saytın bilik bazası + Gemini -> cavab.
   Gizli açar brauzerdə yoxdur; yalnız Edge Function-un ünvanı lazımdır. */
(function () {
    'use strict';
    if (window.__cgAi) return; window.__cgAi = true;

    var ENDPOINT = 'https://rhdfijmephdocxksfsix.supabase.co/functions/v1/cografiya-ai';
    var STORE = 'cgai:chat';
    var SUGGEST = ['Litosfer nədir?', 'Azərbaycanın iqlim tipləri', 'Miqyas necə hesablanır?', 'Fəsillər niyə əmələ gəlir?'];

    var css = '' +
    '#cgai-btn{position:fixed;right:16px;bottom:16px;z-index:45;display:flex;align-items:center;gap:8px;padding:12px 16px;border:0;border-radius:999px;background:#059669;color:#fff;font:700 14px Inter,system-ui,sans-serif;box-shadow:0 8px 24px rgba(5,150,105,.45);cursor:pointer;transition:transform .15s,background .15s}' +
    '#cgai-btn:hover{background:#047857;transform:translateY(-2px)}' +
    '#cgai-btn svg{width:20px;height:20px;flex:none}' +
    '.cgai-lbl{display:inline-grid;align-items:center}' +
    '.cgai-lbl i{grid-area:1/1;font-style:normal;white-space:nowrap;animation:cgai-sw 4s ease-in-out infinite both}' +
    '.cgai-lbl i:nth-child(2){animation-delay:2s}' +
    '@keyframes cgai-sw{0%{opacity:0;transform:translateY(7px)}10%,40%{opacity:1;transform:none}50%,100%{opacity:0;transform:translateY(-7px)}}' +
    '@media(prefers-reduced-motion:reduce){.cgai-lbl i{animation:none}.cgai-lbl i:nth-child(2){display:none}}' +
    '#cgai-panel{position:fixed;right:16px;bottom:16px;z-index:46;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);display:none;flex-direction:column;background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 24px 60px rgba(15,23,42,.3);overflow:hidden;font:14px/1.5 Inter,system-ui,sans-serif}' +
    '#cgai-panel.open{display:flex}' +
    '#cgai-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:#047857;color:#fff}' +
    '#cgai-head b{font-size:15px}#cgai-head small{display:block;opacity:.85;font-size:11px}' +
    '#cgai-head button{background:transparent;border:0;color:#fff;cursor:pointer;font-size:22px;line-height:1;padding:4px 8px;border-radius:8px}' +
    '#cgai-head button:hover{background:rgba(255,255,255,.18)}' +
    '#cgai-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f8fafc}' +
    '.cgai-m{max-width:88%;padding:9px 12px;border-radius:14px;word-wrap:break-word;overflow-wrap:anywhere}' +
    '.cgai-m p{margin:0 0 6px}.cgai-m p:last-child{margin:0}.cgai-m ul{margin:4px 0 6px;padding-left:18px}' +
    '.cgai-u{align-self:flex-end;background:#059669;color:#fff;border-bottom-right-radius:4px}' +
    '.cgai-a{align-self:flex-start;background:#fff;border:1px solid #e2e8f0;border-bottom-left-radius:4px}' +
    '.cgai-e{align-self:flex-start;background:#fef2f2;border:1px solid #fecaca;color:#991b1b}' +
    '.cgai-src{margin-top:6px;padding-top:6px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b}' +
    '.cgai-src a{color:#047857;font-weight:600}' +
    '.cgai-chips{display:flex;flex-wrap:wrap;gap:6px}' +
    '.cgai-chips button{border:1px solid #a7f3d0;background:#ecfdf5;color:#065f46;border-radius:999px;padding:6px 10px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer}' +
    '.cgai-chips button:hover{background:#d1fae5}' +
    '.cgai-dots span{display:inline-block;width:7px;height:7px;margin-right:3px;border-radius:50%;background:#94a3b8;animation:cgai-b 1s infinite}' +
    '.cgai-dots span:nth-child(2){animation-delay:.15s}.cgai-dots span:nth-child(3){animation-delay:.3s}' +
    '@keyframes cgai-b{0%,80%,100%{opacity:.3}40%{opacity:1}}' +
    '#cgai-form{display:flex;gap:8px;padding:10px;border-top:1px solid #e2e8f0;background:#fff}' +
    '#cgai-in{flex:1;resize:none;max-height:90px;padding:9px 12px;border:1px solid #cbd5e1;border-radius:12px;font:14px Inter,system-ui,sans-serif;color:#0f172a;background:#fff;outline:none}' +
    '#cgai-in:focus{border-color:#059669;box-shadow:0 0 0 3px rgba(16,185,129,.2)}' +
    '#cgai-send{border:0;border-radius:12px;background:#059669;color:#fff;padding:0 14px;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}' +
    '#cgai-send:disabled{opacity:.5;cursor:default}' +
    '#cgai-note{padding:0 12px 8px;background:#fff;font-size:10px;color:#94a3b8;text-align:center}' +
    'html.dark #cgai-panel{background:#0f172a;color:#e2e8f0;border-color:#334155}' +
    'html.dark #cgai-msgs{background:#020617}' +
    'html.dark .cgai-a{background:#1e293b;border-color:#334155;color:#e2e8f0}' +
    'html.dark .cgai-src{border-color:#334155;color:#94a3b8}html.dark .cgai-src a{color:#34d399}' +
    'html.dark #cgai-form,html.dark #cgai-note{background:#0f172a;border-color:#334155}' +
    'html.dark #cgai-in{background:#1e293b;border-color:#475569;color:#e2e8f0}' +
    '@media(max-width:480px){#cgai-panel{left:0;right:0;bottom:0;width:100%;max-width:100%;height:82vh;height:82dvh;max-height:calc(100vh - 48px);max-height:calc(100dvh - 48px);border-radius:18px 18px 0 0;border-bottom:0}#cgai-in{font-size:16px}#cgai-btn{padding:11px 14px}}';

    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    var ICON = '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/><path d=\"M8 9h8\"/><path d=\"M8 13h5\"/></svg>';

    var btn = document.createElement('button');
    btn.id = 'cgai-btn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Coğrafiya AI ilə söhbət'); btn.innerHTML = ICON + '<span class="cgai-lbl"><i>Sual ver</i><i>Coğrafiya Aİ</i></span>';

    var panel = document.createElement('div');
    panel.id = 'cgai-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Coğrafiya AI');
    panel.innerHTML =
        '<div id="cgai-head"><div><b>Coğrafiya AI</b><small>Dərslik və məqalələrə əsaslanır</small></div>' +
        '<div><button type="button" id="cgai-clear" title="Yeni söhbət" aria-label="Yeni söhbət" style="font-size:15px">↺</button>' +
        '<button type="button" id="cgai-x" aria-label="Bağla">×</button></div></div>' +
        '<div id="cgai-msgs" aria-live="polite"></div>' +
        '<form id="cgai-form"><textarea id="cgai-in" rows="1" maxlength="500" placeholder="Sualınızı yazın..." aria-label="Sual"></textarea>' +
        '<button id="cgai-send" type="submit">Göndər</button></form>' +
        '<div id="cgai-note">AI səhv edə bilər - vacib məlumatı dərslikdən yoxlayın.</div>';

    document.body.appendChild(btn); document.body.appendChild(panel);

    var box = panel.querySelector('#cgai-msgs'), input = panel.querySelector('#cgai-in'), send = panel.querySelector('#cgai-send');
    var hist = []; try { hist = JSON.parse(sessionStorage.getItem(STORE) || '[]'); } catch (e) {}
    var busy = false;

    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    // Təhlükəsiz mini-markdown: **qalın**, "- " siyahı, abzas
    function md(t) {
        var lines = esc(t).split('\n'), out = '', inList = false;
        lines.forEach(function (l) {
            var li = /^\s*[-*•]\s+(.*)$/.exec(l);
            if (li) { if (!inList) { out += '<ul>'; inList = true; } out += '<li>' + li[1] + '</li>'; return; }
            if (inList) { out += '</ul>'; inList = false; }
            if (l.trim()) out += '<p>' + l + '</p>';
        });
        if (inList) out += '</ul>';
        return out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    }
    function add(cls, html) {
        var d = document.createElement('div'); d.className = 'cgai-m ' + cls; d.innerHTML = html;
        box.appendChild(d); box.scrollTop = box.scrollHeight; return d;
    }
    function save() { try { sessionStorage.setItem(STORE, JSON.stringify(hist.slice(-12))); } catch (e) {} }
    function srcHtml(src) {
        if (!src || !src.length) return '';
        return '<div class="cgai-src">Mənbə: ' + src.map(function (s) {
            var u = /^(https?:\/\/|[\w.\/-]+\.html)/.test(s.url || '') ? s.url : '#';
            return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(s.title || 'Mənbə') + '</a>';
        }).join(' · ') + '</div>';
    }

    function render() {
        box.innerHTML = '';
        add('cgai-a', '<p>Salam! Mən Coğrafiya AI-yam. Dərslik və məqalələrə əsasən coğrafiya suallarınızı cavablandırıram.</p>');
        if (!hist.length) {
            var c = document.createElement('div'); c.className = 'cgai-chips';
            SUGGEST.forEach(function (s) {
                var b = document.createElement('button'); b.type = 'button'; b.textContent = s;
                b.onclick = function () { ask(s); }; c.appendChild(b);
            });
            box.appendChild(c);
        }
        hist.forEach(function (m) { add(m.role === 'user' ? 'cgai-u' : 'cgai-a', m.role === 'user' ? esc(m.content) : md(m.content) + srcHtml(m.sources)); });
    }

    function ask(text) {
        text = (text || '').trim();
        if (!text || busy) return;
        busy = true; send.disabled = true; input.value = ''; input.style.height = 'auto';
        var chips = box.querySelector('.cgai-chips'); if (chips) chips.remove();
        hist.push({ role: 'user', content: text }); save();
        add('cgai-u', esc(text));
        var wait = add('cgai-a cgai-dots', '<span></span><span></span><span></span>');
        var payload = hist.slice(-8).map(function (m) { return { role: m.role, content: m.content }; });
        var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 30000);
        fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: payload }), signal: ctl.signal })
            .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
            .then(function (x) {
                wait.remove();
                if (!x.ok || !x.j.reply) { hist.pop(); save(); add('cgai-e', esc(x.j.error || 'Xəta baş verdi. Bir az sonra yenə cəhd edin.')); return; }
                hist.push({ role: 'assistant', content: x.j.reply, sources: x.j.sources || [] }); save();
                add('cgai-a', md(x.j.reply) + srcHtml(x.j.sources));
            })
            .catch(function () { wait.remove(); hist.pop(); save(); add('cgai-e', 'Bağlantı alınmadı. İnterneti yoxlayıb yenidən cəhd edin.'); })
            .then(function () { clearTimeout(to); busy = false; send.disabled = false; input.focus(); });
    }

    // Mobil: klaviatura açılanda panel görünən sahəyə sığsın (başlıq yuxarı qaçmasın)
    var vv = window.visualViewport;
    function fit() {
        if (!panel.classList.contains('open')) return;
        if (!vv || window.innerWidth > 480) { panel.style.height = panel.style.bottom = ''; return; }
        var kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
        panel.style.bottom = kb + 'px';
        panel.style.height = Math.min(vv.height - 12, window.innerHeight * 0.82) + 'px';
        box.scrollTop = box.scrollHeight;
    }
    if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }

    function open(v) {
        panel.classList.toggle('open', v); btn.style.display = v ? 'none' : 'flex';
        var mob = window.innerWidth <= 480;
        document.documentElement.style.overflow = (v && mob) ? 'hidden' : '';
        if (v) { render(); fit(); if (!mob) setTimeout(function () { input.focus(); }, 50); }
        else { panel.style.height = panel.style.bottom = ''; }
    }
    btn.onclick = function () { open(true); };
    panel.querySelector('#cgai-x').onclick = function () { open(false); btn.focus(); };
    panel.querySelector('#cgai-clear').onclick = function () { hist = []; save(); render(); };
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
    panel.querySelector('#cgai-form').onsubmit = function (e) { e.preventDefault(); ask(input.value); };
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(input.value); } });
    input.addEventListener('input', function () { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 90) + 'px'; });
})();
