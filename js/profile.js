// Coğrafiya.org - istifadəçi profili (profil.html)
// Məlumatlar Supabase hesabının user_metadata sahəsində saxlanılır (ayrıca cədvəl və SQL tələb olunmur).
// Hər istifadəçi yalnız öz hesabını oxuyub dəyişə bilir.
(function () {
    'use strict';
    const FIELDS = ['full_name', 'birth_date', 'status', 'subject', 'grade', 'exam_group', 'region', 'institution', 'bio'];
    const $ = id => document.getElementById(id);
    const f = $('f'), msg = $('msg'), go = $('go');
    let saved = {};
    let avatar = '';          // data:image/... (kiçik, hesabın metadata sahəsində saxlanılır)
    const AV_RE = /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+\/=]+$/;
    // user_metadata giriş tokeninə də düşür və hər sorğu ilə gedir, ona görə şəkil çox kiçik saxlanılır
    const AV_MAX = 3200;      // data-URL üçün simvol limiti (~2,4 KB)

    // Köhnə qeydiyyatda sinif xanasında "Abituriyent" / "MİQ-ə hazırlaşıram" seçilə bilirdi: statusa köçürülür
    function migrate(meta) {
        const m = Object.assign({}, meta);
        if (m.grade === 'Abituriyent') { if (!m.status) m.status = 'Abituriyent'; m.grade = ''; }
        else if (m.grade === 'MİQ-ə hazırlaşıram') { if (!m.status) m.status = 'MİQ namizədi'; m.grade = ''; }
        return m;
    }

    function fill(meta) {
        FIELDS.forEach(k => {
            const node = $(k); if (!node) return;
            let v = meta[k] == null ? '' : String(meta[k]);
            // siyahıda olmayan dəyər itməsin
            if (node.tagName === 'SELECT' && v && ![].some.call(node.options, o => o.value === v || o.text === v)) {
                const o = document.createElement('option'); o.textContent = v; node.appendChild(o);
            }
            node.value = v;
        });
        $('bio-count').textContent = $('bio').value.length;
        avatar = AV_RE.test(String(meta.avatar || '')) ? meta.avatar : '';
        paintAvatar();
    }

    function paintAvatar() {
        const box = $('avatar');
        box.textContent = '';
        if (avatar) {
            const img = document.createElement('img');
            img.src = avatar; img.alt = ''; img.className = 'w-full h-full object-cover';
            box.appendChild(img);
        } else {
            box.textContent = String($('full_name').value || $('who').textContent || '?').trim().charAt(0);
        }
        $('av-del').hidden = !avatar;
    }

    // Şəkli mərkəzdən kvadrat kəsir, kiçildir və limitə sığana qədər keyfiyyəti azaldır
    async function makeAvatar(file) {
        const url = URL.createObjectURL(file);
        try {
            const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('bad')); i.src = url; });
            const side = Math.min(img.naturalWidth, img.naturalHeight);
            if (!side) throw new Error('bad');
            const sx = (img.naturalWidth - side) / 2, sy = (img.naturalHeight - side) / 2;
            for (const size of [96, 80, 64, 48]) {
                const c = document.createElement('canvas'); c.width = c.height = size;
                const ctx = c.getContext('2d');
                ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size);
                ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
                for (const q of [0.8, 0.65, 0.5, 0.35]) {
                    let out = c.toDataURL('image/webp', q);
                    if (!out.startsWith('data:image/webp')) out = c.toDataURL('image/jpeg', q);   // Safari webp yazmır
                    if (out.length <= AV_MAX && AV_RE.test(out)) return out;
                }
            }
            throw new Error('big');
        } finally { URL.revokeObjectURL(url); }
    }

    function read() {
        const o = {};
        FIELDS.forEach(k => { o[k] = $(k).value.trim(); });
        o.avatar = avatar;
        return o;
    }

    function validate(o) {
        if (!o.full_name) return 'Ad və soyadı yazın.';
        if (o.birth_date) {
            const d = new Date(o.birth_date + 'T00:00:00');
            if (isNaN(d) || d > new Date() || d.getFullYear() < 1920) return 'Doğum tarixi düzgün deyil.';
        }
        if (o.bio.length > 300) return 'Özünüz haqqında hissə 300 simvoldan çox olmamalıdır.';
        return '';
    }

    async function init() {
        let session = null;
        try { session = (await sb.auth.getSession()).data.session; } catch (e) { /* qonaq */ }
        if (!session) { location.replace('giris.html?next=profil.html'); return; }
        // Tətbiqdə edilən dəyişikliklər görünsün deyə məlumat serverdən təzələnir
        try { session = (await sb.auth.refreshSession()).data.session || session; } catch (e) { /* oflayn: yerli məlumat */ }
        const user = session.user;
        saved = migrate(user.user_metadata || {});
        $('who').textContent = user.email || '';
        fill(saved);
        $('loading').hidden = true;
        $('card').hidden = false;
    }

    $('bio').addEventListener('input', () => { $('bio-count').textContent = $('bio').value.length; });
    $('full_name').addEventListener('input', () => { if (!avatar) paintAvatar(); });
    $('av-pick').addEventListener('click', () => $('av-file').click());
    $('av-del').addEventListener('click', () => { avatar = ''; paintAvatar(); });
    $('av-file').addEventListener('change', async () => {
        const file = $('av-file').files && $('av-file').files[0];
        $('av-file').value = '';
        if (!file) return;
        if (!/^image\//.test(file.type) || file.size > 15 * 1024 * 1024) { showMsg(msg, 'Şəkil faylı seçin (15 MB-dan kiçik).', 'err'); return; }
        try { avatar = await makeAvatar(file); paintAvatar(); msg.hidden = true; }
        catch (e) { showMsg(msg, 'Şəkil oxunmadı. Başqa şəkil yoxlayın.', 'err'); }
    });
    $('undo').addEventListener('click', () => { fill(saved); msg.hidden = true; });

    f.addEventListener('submit', async e => {
        e.preventDefault();
        const o = read();
        const bad = validate(o);
        if (bad) { showMsg(msg, bad, 'err'); return; }
        setBusy(go, true, 'Yadda saxlanılır…');
        const { data, error } = await sb.auth.updateUser({ data: o });
        setBusy(go, false);
        if (error) { showMsg(msg, authErr(error), 'err'); return; }
        saved = migrate((data && data.user && data.user.user_metadata) || o);
        fill(saved);
        showMsg(msg, 'Profil yadda saxlanıldı.', 'ok');
    });

    init();
})();
