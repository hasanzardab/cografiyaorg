/* Coğrafiya.org - tünd / açıq mövzu düyməsi.
   Seçim brauzerdə saxlanır (localStorage "theme"); seçilməyibsə cihazın rejimi izlənir.
   <head>-də işləyir ki, səhifə yanıb-sönməsin; düymə səhifə yüklənəndə başlığa əlavə olunur. */
(function () {
    'use strict';
    var KEY = 'theme';
    var root = document.documentElement;
    var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function isDark() { var s = stored(); return s ? s === 'dark' : !!(mq && mq.matches); }

    function apply(dark) {
        root.classList.toggle('dark', dark);
        root.style.colorScheme = dark ? 'dark' : 'light';
        var btns = document.querySelectorAll('.theme-toggle');
        for (var i = 0; i < btns.length; i++) {
            btns[i].setAttribute('aria-pressed', dark ? 'true' : 'false');
            var t = dark ? 'Açıq rejimə keç' : 'Tünd rejimə keç';
            btns[i].setAttribute('aria-label', t);
            btns[i].title = t;
        }
    }

    apply(isDark());

    if (mq && mq.addEventListener) {
        mq.addEventListener('change', function () { if (!stored()) apply(isDark()); });
    }

    var ICONS =
        '<svg class="ti-moon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' +
        '<svg class="ti-sun" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

    function makeBtn(extra) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'theme-toggle inline-flex items-center justify-center p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition ' + (extra || '');
        b.innerHTML = ICONS;
        b.addEventListener('click', function () {
            var dark = !root.classList.contains('dark');
            try { localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch (e) {}
            apply(dark);
        });
        return b;
    }

    function mount() {
        var placed = false;
        var auth = document.getElementById('auth-menu');
        if (auth && auth.parentNode) { auth.parentNode.insertBefore(makeBtn(), auth); placed = true; }
        var mb = document.getElementById('mobile-menu-btn');
        if (mb && mb.parentNode) { mb.parentNode.insertBefore(makeBtn('mr-1'), mb); placed = true; }
        if (!placed) {
            document.body.appendChild(makeBtn('fixed bottom-4 left-4 z-50 bg-white border border-slate-200 shadow-lg'));
        }
        apply(root.classList.contains('dark'));
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
})();
