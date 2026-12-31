// Coğrafiya.org - giriş və qeydiyyat (Supabase)
// Aşağıdakı iki dəyəri Supabase panelindən götürün: Project Settings -> API.
// Yalnız "anon public" açarını yazın. "service_role" açarını heç vaxt saytda saxlamayın.
const SUPABASE_URL = 'https://rhdfijmephdocxksfsix.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// E-poçt linklərinin (təsdiq, parol yeniləmə) qayıdacağı ünvan.
// Real saytda həmişə https://cografiya.org olur (workers.dev və s. ünvanlardan qeydiyyat olsa da),
// yalnız lokal sınaqda cari ünvan götürülür. Bu ünvan Supabase-də Redirect URLs siyahısında olmalıdır.
const SITE_URL = 'https://cografiya.org/';
const IS_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const BASE_URL = IS_LOCAL
    ? location.origin + location.pathname.replace(/[^/]*$/, '')
    : SITE_URL;

// Xəta mətnlərini Azərbaycan dilinə çevirir
function authErr(error) {
    const m = ((error && error.message) || '').toLowerCase();
    // Real xətanı brauzer konsolunda (F12) göstər, səbəbi tapmaq üçün
    if (typeof console !== 'undefined') console.warn('[auth]', error && error.status, error && error.message);
    if (m.includes('error sending') || m.includes('sending confirmation') || m.includes('sending recovery')) return 'Təsdiq məktubu göndərilə bilmədi. Bir az sonra yenidən yoxlayın.';
    if (m.includes('invalid login credentials')) return 'E-poçt və ya parol yanlışdır.';
    if (m.includes('email not confirmed')) return 'E-poçt hələ təsdiqlənməyib. Gələn qutudakı təsdiq linkinə keçin.';
    if (m.includes('already registered')) return 'Bu e-poçt ilə artıq qeydiyyatdan keçilib.';
    if (m.includes('at least')) return 'Parol ən azı 8 simvol olmalıdır.';
    if (m.includes('rate limit') || m.includes('too many')) return 'Çox cəhd edildi. Bir az gözləyib yenidən yoxlayın.';
    if (m.includes('different from the old') || m.includes('same password')) return 'Yeni parol köhnə paroldan fərqli olmalıdır.';
    if (m.includes('network') || m.includes('fetch')) return 'İnternet bağlantısını yoxlayın.';
    return 'Xəta baş verdi. Yenidən cəhd edin.';
}

const MSG_CLASS = {
    err: 'mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700',
    ok: 'mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800'
};

function showMsg(el, text, type) {
    el.textContent = text;
    el.className = MSG_CLASS[type];
    el.hidden = false;
}

function setBusy(btn, busy, text) {
    if (busy) {
        btn.dataset.label = btn.textContent;
        btn.textContent = text;
        btn.disabled = true;
    } else {
        btn.textContent = btn.dataset.label || btn.textContent;
        btn.disabled = false;
    }
}

// Google ilə giriş. Google-dan sonra istifadəçi giris.html-ə qayıdır, oradan da istədiyi səhifəyə keçir.
async function googleSignIn(btn, msgEl) {
    setBusy(btn, true, 'Google açılır…');
    const { error } = await sb.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: BASE_URL + 'giris.html?oauth=1&next=' + encodeURIComponent(safeNext()) }
    });
    if (error) {
        setBusy(btn, false);
        showMsg(msgEl, authErr(error), 'err');
    }
}

// Girişdən sonra qayıdılacaq səhifə: yalnız sayt daxilindəki .html faylı
function safeNext() {
    const n = new URLSearchParams(location.search).get('next');
    return n && /^[A-Za-z0-9_-]+\.html$/.test(n) ? n : 'index.html';
}

function el(tag, cls, text, attrs) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    if (attrs) Object.keys(attrs).forEach(k => node.setAttribute(k, attrs[k]));
    return node;
}

// Kiçik xətt ikonları (lucide ilə eyni üslub); düymə mətninin rəngini miras alır
const ICON_PATHS = {
    login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
    userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'
};
function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = ICON_PATHS[name];
    return svg;
}
function authBtn(tag, variant, iconName, label, attrs) {
    const node = el(tag, 'auth-btn' + (variant ? ' auth-btn--' + variant : ''), null, attrs);
    node.appendChild(icon(iconName));
    node.appendChild(document.createTextNode(label));
    return node;
}
function authChip(full, first, avatar) {
    const chip = el('a', 'auth-chip', null, { href: 'profil.html', title: 'Profilim: ' + full, 'aria-label': 'Profilim: ' + full });
    const av = el('span', 'auth-chip__avatar', String(first).charAt(0));
    if (typeof avatar === 'string' && /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+\/=]+$/.test(avatar)) {
        av.textContent = '';
        av.appendChild(el('img', null, null, { src: avatar, alt: '' }));
    }
    chip.appendChild(av);
    chip.appendChild(el('span', 'auth-chip__name', first));
    return chip;
}

// Menyudakı #auth-menu (masaüstü) və #auth-menu-mobile (mobil) bloklarını doldurur
async function renderAuthMenu() {
    const desk = document.getElementById('auth-menu');
    const mob = document.getElementById('auth-menu-mobile');
    if (!desk && !mob) return;

    let session = null;
    try {
        const { data } = await sb.auth.getSession();
        session = data && data.session;
    } catch (e) { /* sessiya oxunmadısa, qonaq kimi göstər */ }

    if (desk) desk.textContent = '';
    if (mob) mob.textContent = '';

    if (session) {
        const meta = session.user.user_metadata || {};
        const full = meta.full_name || session.user.email;
        const first = String(full).split(/\s+/)[0];

        const signOut = async () => {
            await sb.auth.signOut();
            location.reload();
        };

        if (desk) {
            desk.appendChild(authChip(full, first, meta.avatar));
            const out = authBtn('button', '', 'logout', 'Çıxış', { type: 'button' });
            out.addEventListener('click', signOut);
            desk.appendChild(out);
        }
        if (mob) {
            mob.className = 'flex items-center gap-2 pt-3 mt-2 border-t border-slate-200';
            mob.appendChild(authChip(full, first, meta.avatar));
            const out = authBtn('button', '', 'logout', 'Çıxış', { type: 'button' });
            out.addEventListener('click', signOut);
            mob.appendChild(out);
        }
    } else {
        if (desk) {
            desk.appendChild(authBtn('a', '', 'login', 'Giriş', { href: 'giris.html' }));
            desk.appendChild(authBtn('a', 'primary', 'userPlus', 'Qeydiyyat', { href: 'qeydiyyat.html' }));
        }
        if (mob) {
            mob.className = 'flex gap-2 pt-3 mt-2 border-t border-slate-200';
            mob.appendChild(authBtn('a', '', 'login', 'Giriş', { href: 'giris.html' }));
            mob.appendChild(authBtn('a', 'primary', 'userPlus', 'Qeydiyyat', { href: 'qeydiyyat.html' }));
        }
    }
}

// supabase-js tələbinə görə: callback daxilində birbaşa async çağırış etmirik
sb.auth.onAuthStateChange(() => setTimeout(renderAuthMenu, 0));
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAuthMenu);
} else {
    renderAuthMenu();
}
