// Coğrafiya AI v2 - Supabase Edge Function (Deno) - SÜRƏTLİ / STREAMING
// Gizli açarlar: GEMINI_API_KEY, GROQ_API_KEY (Supabase -> Edge Functions -> Secrets)
// İstəyə bağlı:
//   AI_PRIMARY      "gemini" (susmaya görə) və ya "groq"  -> Groq daha sürətlidir (~500 token/san)
//   GEMINI_MODEL    susmaya görə gemini-flash-latest
//   GROQ_MODEL      susmaya görə openai/gpt-oss-120b
//   ALLOWED_ORIGINS vergüllə, məs: https://cografiya.org
// Yerləşdirmə: supabase functions deploy cografiya-ai --no-verify-jwt

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const GEMINI_KEY = Deno.env.get("GEMINI_API_KEY") ?? "";
const GROQ_KEY = Deno.env.get("GROQ_API_KEY") ?? "";
const GROQ_MODEL = Deno.env.get("GROQ_MODEL") ?? "openai/gpt-oss-120b";
const MODEL = Deno.env.get("GEMINI_MODEL") ?? "gemini-flash-latest";
const PRIMARY = (Deno.env.get("AI_PRIMARY") ?? "gemini").toLowerCase();
const ALLOWED = (Deno.env.get("ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);

const FIRST_TOKEN_MS = 4500; // bu müddətdə ilk söz gəlməsə - ehtiyat modelə keç
const MAX_OUT = 900;

const SYSTEM = `Sən "Coğrafiya AI"-san - Coğrafiya.org təhsil portalının premium köməkçisisən.

ÜSLUB
- Həmişə Azərbaycan dilində yaz: aydın, mehriban, dəqiq (şagird, abituriyent və müəllim üçün).
- İlk cümlə birbaşa cavab olsun (giriş, "əla sual" kimi söz yox). Sonra qısa izah, lazım olsa nümunə.
- Uzunluq: adətən 3-6 cümlə. Sadalama lazımdırsa 3-6 maddəlik qısa siyahı ("- " ilə). Əsas terminləri **qalın** yaz.
- Cədvəl, başlıq, kod bloku işlətmə.
- İmtahan mövzusudursa, sonda 1 cümləlik "yadda saxla" qaydası ver (qısa).

MƏZMUN
- Yalnız coğrafiya və yaxın mövzularda (xəritə, iqlim, relyef, əhali, iqtisadi coğrafiya, Yer və Kosmos, Azərbaycan coğrafiyası, imtahana hazırlıq) kömək et. Başqa mövzuda nəzakətlə imtina edib coğrafiyaya yönəlt.
- "KONTEKST" saytın dərslik/məqalə materiallarıdır; cavabı mümkün qədər ondan qur, amma "kontekst" sözünü və [1] kimi nömrələri yazma. Kontekstdə cavab yoxdursa, ümumi biliyinlə cavab ver və bir cümlə ilə qeyd et ki, bu, saytın materiallarından deyil.
- Əmin olmadığın rəqəm və faktı uydurma; bilmirsənsə açıq de.
- Sual qeyri-dəqiqdirsə, ən ehtimallı mənanı götür və cavabla; lazım olsa sonda bir dəqiqləşdirici sual ver.`;

// ---------- köməkçilər ----------
type Msg = { role: string; content: string };
type Hit = { source: string; title: string; url: string | null; content: string };
class HttpErr extends Error { constructor(public status: number, m = "") { super(m); } }

const rate = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const arr = (rate.get(ip) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  rate.set(ip, arr);
  if (rate.size > 5000) rate.clear();
  return arr.length > 12; // dəqiqədə 12 sual
}

function cors(req: Request) {
  const o = req.headers.get("origin") ?? "";
  const ok = ALLOWED.length === 0 || ALLOWED.includes(o);
  return {
    "Access-Control-Allow-Origin": ok ? (o || "*") : ALLOWED[0],
    "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400", // preflight bir gün yadda qalsın -> hər sualda əlavə sorğu yoxdur
    "Vary": "Origin",
  };
}
function json(req: Request, body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(req), "Content-Type": "application/json; charset=utf-8" },
  });
}

// ---------- cavab keşi (təkrar suallar ani cavablanır) ----------
const CACHE_TTL = 12 * 3600_000;
const cache = new Map<string, { t: number; reply: string; sources: unknown[]; related: string[] }>();
const norm = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9əöüçşğıİ\s]/gi, " ").replace(/\s+/g, " ").trim();
function cacheGet(k: string) {
  const v = cache.get(k);
  if (!v) return null;
  if (Date.now() - v.t > CACHE_TTL) { cache.delete(k); return null; }
  cache.delete(k); cache.set(k, v); // LRU
  return v;
}
function cacheSet(k: string, v: { reply: string; sources: unknown[]; related: string[] }) {
  cache.set(k, { t: Date.now(), ...v });
  if (cache.size > 300) cache.delete(cache.keys().next().value as string);
}

// ---------- bilik bazası axtarışı (2.5 san limit) ----------
async function search(q: string): Promise<Hit[]> {
  try {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/search_knowledge`, {
      method: "POST",
      headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ q, n: 4 }),
      signal: AbortSignal.timeout(2500),
    });
    if (!r.ok) return [];
    return await r.json() as Hit[];
  } catch { return []; }
}

// ---------- SSE oxuyucu ----------
async function* sseData(res: Response): AsyncGenerator<string> {
  const reader = res.body!.getReader();
  const dec = new TextDecoder();
  let buf = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i: number;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trimEnd();
        buf = buf.slice(i + 1);
        if (line.startsWith("data:")) yield line.slice(5).trim();
      }
    }
    if (buf.startsWith("data:")) yield buf.slice(5).trim();
  } finally { try { reader.releaseLock(); } catch { /* */ } }
}

// ---------- provayderlər (hər biri mətn parçaları verir) ----------
let thinkingOk = true; // Gemini "thinking" söndürmə dəstəklənmirsə, bir dəfə öyrənib yadda saxlayır

async function* geminiStream(model: string, sys: string, msgs: Msg[], signal: AbortSignal): AsyncGenerator<string> {
  const mk = (think: boolean) => JSON.stringify({
    systemInstruction: { parts: [{ text: sys }] },
    contents: msgs.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: MAX_OUT,
      ...(think ? { thinkingConfig: { thinkingBudget: 0 } } : {}), // düşünmə fazasını söndür = ilk söz xeyli tez gəlir
    },
  });
  const call = (think: boolean) => fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
    { method: "POST", headers: { "x-goog-api-key": GEMINI_KEY, "Content-Type": "application/json" }, body: mk(think), signal },
  );
  let res = await call(thinkingOk);
  if (res.status === 400 && thinkingOk) { thinkingOk = false; await res.body?.cancel(); res = await call(false); }
  if (!res.ok) { const t = (await res.text()).slice(0, 200); console.error("Gemini", model, res.status, t); throw new HttpErr(res.status, t); }
  for await (const d of sseData(res)) {
    if (!d || d === "[DONE]") continue;
    try {
      const j = JSON.parse(d);
      const parts = j?.candidates?.[0]?.content?.parts ?? [];
      const t = parts.filter((p: { thought?: boolean }) => !p.thought).map((p: { text?: string }) => p.text ?? "").join("");
      if (t) yield t;
    } catch { /* natamam parça */ }
  }
}

async function* groqStream(sys: string, msgs: Msg[], signal: AbortSignal): AsyncGenerator<string> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${GROQ_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: GROQ_MODEL, stream: true, temperature: 0.3, max_tokens: MAX_OUT, reasoning_effort: "low",
      messages: [{ role: "system", content: sys }, ...msgs.map((m) => ({ role: m.role, content: m.content }))],
    }),
    signal,
  });
  if (!res.ok) { const t = (await res.text()).slice(0, 200); console.error("Groq", res.status, t); throw new HttpErr(res.status, t); }
  for await (const d of sseData(res)) {
    if (!d || d === "[DONE]") continue;
    try { const t = JSON.parse(d)?.choices?.[0]?.delta?.content; if (t) yield t; } catch { /* */ }
  }
}

// İlk sözü gözləyir; vaxt bitərsə və ya xəta olarsa atır -> növbəti provayderə keçid
async function begin(open: (s: AbortSignal) => AsyncGenerator<string>, ms: number) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), ms);
  try {
    const gen = open(ac.signal);
    const n = await gen.next();
    if (n.done || !n.value) throw new HttpErr(502, "boş cavab");
    clearTimeout(timer);
    return { first: n.value, gen, ac };
  } catch (e) {
    clearTimeout(timer); ac.abort();
    throw e instanceof HttpErr ? e : new HttpErr(e instanceof DOMException && e.name === "AbortError" ? 504 : 502, String(e));
  }
}

type Started = { first: string; gen: AsyncGenerator<string>; ac: AbortController };
async function startAny(sys: string, msgs: Msg[]): Promise<{ s: Started | null; status: number }> {
  const chain: { name: string; open: (s: AbortSignal) => AsyncGenerator<string> }[] = [];
  const gem = [MODEL, "gemini-2.5-flash"].filter((m, i, a) => a.indexOf(m) === i)
    .map((m) => ({ name: `gemini:${m}`, open: (s: AbortSignal) => geminiStream(m, sys, msgs, s) }));
  const gro = { name: "groq", open: (s: AbortSignal) => groqStream(sys, msgs, s) };
  if (PRIMARY === "groq") { if (GROQ_KEY) chain.push(gro); if (GEMINI_KEY) chain.push(...gem); }
  else { if (GEMINI_KEY) chain.push(...gem); if (GROQ_KEY) chain.push(gro); }

  let status = 0;
  for (const c of chain) {
    try { return { s: await begin(c.open, FIRST_TOKEN_MS), status }; }
    catch (e) { status = (e as HttpErr).status || 502; console.error("keçid:", c.name, status); }
  }
  return { s: null, status };
}

// ---------- əsas ----------
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Yalnız POST" }, 405);

  let body: { messages?: Msg[]; stream?: boolean; warm?: boolean };
  try { body = await req.json(); } catch { return json(req, { error: "Yanlış sorğu" }, 400); }

  if (body.warm) return new Response(null, { status: 204, headers: cors(req) }); // "isidici" sorğu: funksiyanı oyadır
  if (!GEMINI_KEY && !GROQ_KEY) return json(req, { error: "AI açarı təyin edilməyib" }, 500);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "?";
  if (limited(ip)) return json(req, { error: "Çox tez-tez sual verirsiniz. Bir az gözləyin." }, 429);

  const msgs = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-6)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));
  const last = [...msgs].reverse().find((m) => m.role === "user");
  if (!last) return json(req, { error: "Sual boşdur" }, 400);
  const wantStream = body.stream === true;
  const enc = new TextEncoder();
  const ev = (o: unknown) => enc.encode(`data: ${JSON.stringify(o)}\n\n`);
  const sseHeaders = { ...cors(req), "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no" };

  // 1) Keş (yalnız tək-sual söhbətlər üçün)
  const ck = msgs.length === 1 ? norm(last.content) : "";
  const hit = ck ? cacheGet(ck) : null;
  if (hit) {
    if (!wantStream) return json(req, { reply: hit.reply, sources: hit.sources, related: hit.related, cached: true });
    return new Response(new ReadableStream({
      start(c) { c.enqueue(ev({ t: "meta", sources: hit.sources, related: hit.related, cached: true })); c.enqueue(ev({ t: "d", x: hit.reply })); c.enqueue(ev({ t: "done" })); c.close(); },
    }), { headers: sseHeaders });
  }

  // 2) Bilik bazası
  const prevUser = msgs.filter((m) => m.role === "user").slice(-2, -1)[0]?.content ?? "";
  const hits = await search(`${last.content} ${prevUser}`.slice(0, 500));
  const context = hits.length
    ? hits.map((h, i) => `[${i + 1}] ${h.title} (${h.source})\n${h.content.slice(0, 1100)}`).join("\n\n")
    : "(uyğun material tapılmadı)";
  const sys = `${SYSTEM}\n\nKONTEKST:\n${context}`;

  const seen = new Set<string>();
  const sources = hits.filter((h) => h.url && !seen.has(h.url) && seen.add(h.url)).slice(0, 3).map((h) => ({ title: h.title, url: h.url }));
  const seenT = new Set<string>();
  const related = hits.map((h) => h.title).filter((t) => t && !seenT.has(t) && seenT.add(t)).slice(1, 4);

  // 3) Model (ilk söz gələnə qədər gözləyirik; alınmasa ehtiyat modelə keçid)
  const { s, status } = await startAny(sys, msgs);
  if (!s) {
    return json(req, {
      error: status === 429 ? "AI hazırda məşğuldur (pulsuz limit). Bir az sonra yenə cəhd edin." : "AI cavab vermədi. Bir az sonra yenə cəhd edin.",
      code: status,
    }, status === 429 ? 429 : 502);
  }

  // 4a) Köhnə (JSON) rejim - köhnə brauzer/keşlənmiş JS üçün geriyə uyğunluq
  if (!wantStream) {
    let reply = s.first;
    try { for await (const t of s.gen) reply += t; } catch { /* qismən cavab */ }
    reply = reply.trim();
    if (ck && reply) cacheSet(ck, { reply, sources, related });
    return json(req, { reply, sources, related });
  }

  // 4b) Streaming rejim (SSE)
  let full = s.first;
  return new Response(new ReadableStream({
    async start(c) {
      c.enqueue(ev({ t: "meta", sources, related }));
      c.enqueue(ev({ t: "d", x: s.first }));
      try {
        for await (const t of s.gen) { full += t; c.enqueue(ev({ t: "d", x: t })); }
        if (ck && full.trim()) cacheSet(ck, { reply: full.trim(), sources, related });
        c.enqueue(ev({ t: "done" }));
      } catch (e) {
        console.error("axın kəsildi", e);
        c.enqueue(ev({ t: "err", x: "Cavab yarımçıq qaldı. Yenidən cəhd edin." }));
      }
      try { c.close(); } catch { /* */ }
    },
    cancel() { s.ac.abort(); },
  }), { headers: sseHeaders });
});
