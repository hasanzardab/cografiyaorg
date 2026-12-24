/* Oyunun altında istifadəçi sayı. Əvvəlcə supabase/game_stats.sql faylını bir dəfə işə salın.
   Oyunçu səhifədə ilk dəfə oyuna toxunanda sayılır (brauzer üzrə: ümumi 1 dəfə, bu gün 1 dəfə). */
(function () {
    'use strict';
    var URL_ = 'https://rhdfijmephdocxksfsix.supabase.co';
    var KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';
    var game = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
    var area = document.getElementById('ga') || document.querySelector('#main-content');
    if (!/^oyun-[a-z-]+$/.test(game) || !area) return;

    var box = document.createElement('p');
    box.className = 'text-center text-sm font-semibold text-slate-500 px-4 py-4';
    box.hidden = true;
    document.getElementById('main-content').appendChild(box);

    var day = new Date(Date.now() + 4 * 3600e3).toISOString().slice(0, 10); // Bakı vaxtı
    function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

    function call(isNew, isToday) {
        return fetch(URL_ + '/rest/v1/rpc/game_stat', {
            method: 'POST',
            headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ p_game: game, p_new: isNew, p_today: isToday })
        }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (d) {
              box.textContent = '👥 Bu oyunu oynayanlar: ' + Number(d.total).toLocaleString('az') +
                  ' · Bu gün: ' + Number(d.today).toLocaleString('az');
              box.hidden = false;
          });
    }

    call(false, false).catch(function (e) { console.warn('[game-stats]', e.message); });

    function played(e) {
        if (!e.target.closest('button, path, canvas, input')) return;
        area.removeEventListener('click', played, true);
        var isNew = !get('cgg:' + game), isToday = get('cgg:' + game) !== day;
        if (!isToday) return;
        call(isNew, isToday).then(function () { set('cgg:' + game, day); }).catch(function () {});
    }
    area.addEventListener('click', played, true);
})();
