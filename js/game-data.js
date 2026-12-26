// Admin paneldə saxlanmış oyun suallarını yükləyir. Baza əlçatmazdırsa oyundakı standart suallar qalır.
window.gameData = function (id, apply) {
    var KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';
    fetch('https://rhdfijmephdocxksfsix.supabase.co/rest/v1/site_content?kind=eq.game&published=eq.true&select=data&id=eq.' + id,
        { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY }, cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : []; })
        .then(function (rows) {
            var items = rows[0] && rows[0].data && rows[0].data.items;
            if (Array.isArray(items) && items.length) apply(items);
        })
        .catch(function () {});
};
