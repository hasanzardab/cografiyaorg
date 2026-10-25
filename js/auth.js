// Coğrafiya.org - giriş və qeydiyyat (Supabase)
// Aşağıdakı iki dəyəri Supabase panelindən götürün: Project Settings -> API.
// Yalnız "anon public" açarını yazın. "service_role" açarını heç vaxt saytda saxlamayın.
const SUPABASE_URL = 'https://rhdfijmephdocxksfsix.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Cari qovluğun tam ünvanı (e-poçt linklərinin qayıdacağı yer üçün)
const BASE_URL = location.origin + location.pathname.replace(/[^/]*$/, '');

// Xəta mətnlərini Azərbaycan dilinə çevirir
function authErr(error) {
    const m = ((error && error.message) || '').toLowerCase();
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
            desk.appendChild(el('span', 'max-w-[8rem] truncate px-3.5 py-2.5 text-sm font-bold text-geo-800 bg-geo-50 border border-geo-200 rounded-xl', first, { title: full }));
            const out = el('button', 'px-4 py-2.5 text-sm font-bold text-slate-700 border-2 border-slate-300 hover:bg-slate-100 rounded-xl transition', 'Çıxış', { type: 'button' });
            out.addEventListener('click', signOut);
            desk.appendChild(out);
        }
        if (mob) {
            mob.className = 'flex items-center justify-between gap-2 pt-3 mt-2 border-t border-slate-200';
            mob.appendChild(el('span', 'truncate text-sm font-semibold text-slate-700', full));
            const out = el('button', 'px-3 py-2 text-sm font-semibold text-slate-700 border border-slate-300 hover:bg-slate-100 rounded-xl transition', 'Çıxış', { type: 'button' });
            out.addEventListener('click', signOut);
            mob.appendChild(out);
        }
    } else {
        if (desk) {
            desk.appendChild(el('a', 'px-4 py-2.5 text-sm font-bold text-geo-700 border-2 border-geo-600 hover:bg-geo-50 rounded-xl transition', 'Giriş', { href: 'giris.html' }));
            desk.appendChild(el('a', 'px-4 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-ocean-600 to-geo-600 hover:from-ocean-700 hover:to-geo-700 rounded-xl shadow-sm hover:shadow-md transition', 'Qeydiyyat', { href: 'qeydiyyat.html' }));
        }
        if (mob) {
            mob.className = 'flex gap-2 pt-3 mt-2 border-t border-slate-200';
            mob.appendChild(el('a', 'flex-1 text-center px-3 py-3 text-sm font-bold text-geo-700 border-2 border-geo-600 hover:bg-geo-50 rounded-xl transition', 'Giriş', { href: 'giris.html' }));
            mob.appendChild(el('a', 'flex-1 text-center px-3 py-3 text-sm font-bold text-white bg-gradient-to-r from-ocean-600 to-geo-600 hover:from-ocean-700 hover:to-geo-700 rounded-xl shadow-sm transition', 'Qeydiyyat', { href: 'qeydiyyat.html' }));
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
