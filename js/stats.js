/* Coğrafiya.org - avtomatik statistika (Supabase): sayta giriş, məqalə oxunması, video baxışı.
   Saytda heç bir say göstərilmir: rəqəmlər yalnız admin paneldə (admin.html -> Statistika) görünür.
   Əvvəlcə supabase/admin.sql, sonra supabase/stats.sql faylını Supabase SQL Editor-də bir dəfə işə salın.
   Eyni brauzerdən təkrar sayılmanın qarşısı: giriş - 30 dəq, məqalə/video - 24 saat. */
(function () {
    'use strict';
    var URL_ = 'https://rhdfijmephdocxksfsix.supabase.co';
    var KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';
    var HEAD = { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' };
    var TTL = { site: 30 * 60e3, article: 24 * 3600e3, video: 24 * 3600e3 };

    function safeKey(k) { return typeof k === 'string' && /^[A-Za-z0-9_-]{1,100}$/.test(k); }
    function recent(kind, key) {
        try {
            var t = +localStorage.getItem('cgs:' + kind + ':' + key);
            return t && Date.now() - t < TTL[kind];
        } catch (e) { return false; }
    }
    function mark(kind, key) { try { localStorage.setItem('cgs:' + kind + ':' + key, String(Date.now())); } catch (e) {} }

    // Hadisəni say (nəticə qaytarılmır, heç yerdə göstərilmir)
    function hit(kind, key) {
        if (!safeKey(key) || recent(kind, key)) return Promise.resolve();
        mark(kind, key);
        return fetch(URL_ + '/rest/v1/rpc/hit_stat', {
            method: 'POST', headers: HEAD, body: JSON.stringify({ p_kind: kind, p_key: key })
        })
            .then(function (r) { if (!r.ok) throw 0; })
            .catch(function () { try { localStorage.removeItem('cgs:' + kind + ':' + key); } catch (e) {} });
    }

    window.CgStats = { hit: hit };

    // Sayta giriş
    hit('site', 'visits');
})();
