// Coğrafiya AI - Supabase Edge Function (Deno)
// Gizli açar: GEMINI_API_KEY (Supabase -> Edge Functions -> Secrets). Brauzerə çıxmır.
// İstəyə bağlı: GEMINI_MODEL (susmaya görə gemini-flash-latest), ALLOWED_ORIGINS (vergüllə, məs: https://cografiya.org)

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const GEMINI_KEY = Deno.env.get("GEMINI_API_KEY") ?? "";
const MODEL = Deno.env.get("GEMINI_MODEL") ?? "gemini-flash-latest";
const ALLOWED = (Deno.env.get("ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);

const SYSTEM = `Sən "Coğrafiya AI"-san - Coğrafiya.org təhsil portalının köməkçisisən.
Qaydalar:
- Həmişə Azərbaycan dilində, sadə və aydın cavab ver (şagird, abituriyent və müəllim üçün).
- Yalnız coğrafiya və yaxın mövzularda (xəritə, iqlim, relyef, əhali, iqtisadi coğrafiya, Yer və Kosmos, Azərbaycan coğrafiyası, imtahana hazırlıq) kömək et. Başqa mövzuda nəzakətlə imtina edib coğrafiyaya yönəlt.
- Aşağıdakı "KONTEKST" bölməsi saytın dərslik/məqalə materiallarıdır. Cavabı mümkün qədər ondan götür. Kontekstdə cavab yoxdursa, ümumi biliyinlə cavab ver və qısaca qeyd et ki, bu, saytın dərsliklərindən deyil.
- Əmin olmadığın rəqəm və faktı uydurma; bilmirsənsə bunu de.
- Cavab qısa olsun (adətən 3-8 cümlə). Lazım olanda qısa siyahı işlət. Mürəkkəb markdown (cədvəl, başlıq) işlətmə.`;

const rate = new Map<string, number[]>(); // ip -> vaxtlar (sadə, instansiya daxili)
function limited(ip: string): boolean {
  const now = Date.now();
  const arr = (rate.get(ip) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  rate.set(ip, arr);
  if (rate.size > 5000) rate.clear();
  return arr.length > 8; // dəqiqədə 8 sual
}

function cors(req: Request) {
  const o = req.headers.get("origin") ?? "";
  const ok = ALLOWED.length === 0 || ALLOWED.includes(o);
  return {
    "Access-Control-Allow-Origin": ok ? (o || "*") : ALLOWED[0],
    "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function json(req: Request, body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(req), "Content-Type": "application/json; charset=utf-8" },
  });
}

async function search(q: string) {
  try {
    const r = await fetch(`${SB_URL}/rest/v1/rpc/search_knowledge`, {
      method: "POST",
      headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ q, n: 5 }),
    });
    if (!r.ok) return [];
    return await r.json() as { source: string; title: string; url: string | null; content: string }[];
  } catch { return []; }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Yalnız POST" }, 405);
  if (!GEMINI_KEY) return json(req, { error: "GEMINI_API_KEY təyin edilməyib" }, 500);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "?";
  if (limited(ip)) return json(req, { error: "Çox tez-tez sual verirsiniz. Bir az gözləyin." }, 429);

  let body: { messages?: { role: string; content: string }[] };
  try { body = await req.json(); } catch { return json(req, { error: "Yanlış sorğu" }, 400); }

  const msgs = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));
  const last = [...msgs].reverse().find((m) => m.role === "user");
  if (!last) return json(req, { error: "Sual boşdur" }, 400);

  // Axtarış: son sual + əvvəlki sualın sözləri (izləmə sualları üçün)
  const prevUser = msgs.filter((m) => m.role === "user").slice(-2, -1)[0]?.content ?? "";
  const hits = await search(`${last.content} ${prevUser}`.slice(0, 600));
  const context = hits.length
    ? hits.map((h, i) => `[${i + 1}] ${h.title} (${h.source})\n${h.content}`).join("\n\n")
    : "(uyğun material tapılmadı)";

  const contents = msgs.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const reqBody = JSON.stringify({
    systemInstruction: { parts: [{ text: `${SYSTEM}\n\nKONTEKST:\n${context}` }] },
    contents,
    generationConfig: { temperature: 0.3, maxOutputTokens: 2048 },
  });

  // Əsas model + ehtiyat modellər; 503/500 olarsa növbətisinə keçir
  const models = [MODEL, "gemini-2.5-flash", "gemini-2.0-flash"].filter((m, i, a) => a.indexOf(m) === i);
  let g: Response | null = null;
  let lastStatus = 0, lastText = "";
  for (const m of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      g = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: "POST",
        headers: { "x-goog-api-key": GEMINI_KEY, "Content-Type": "application/json" },
        body: reqBody,
      });
      if (g.ok) break;
      lastStatus = g.status; lastText = (await g.text()).slice(0, 400);
      console.error("Gemini xətası", m, lastStatus, lastText);
      if (![500, 503].includes(lastStatus)) break;       // müvəqqəti xəta deyil
      await new Promise((r) => setTimeout(r, 700));
    }
    if (g && g.ok) break;
    if (lastStatus === 400 || lastStatus === 401 || lastStatus === 403 || lastStatus === 429) break; // açar/limit problemi - modeli dəyişmək kömək etmir
  }

  if (!g || !g.ok) {
    const msg =
      lastStatus === 429 ? "AI hazırda məşğuldur (pulsuz limit). Bir az sonra yenə cəhd edin." :
      lastStatus === 400 || lastStatus === 401 || lastStatus === 403 ? "AI xidmətinin açarı/icazəsi işləmir (administrator yoxlamalıdır)." :
      lastStatus === 404 ? "AI modeli tapılmadı (administrator model adını yoxlamalıdır)." :
      "AI cavab vermədi.";
    return json(req, { error: msg, code: lastStatus }, lastStatus === 429 ? 429 : 502);
  }
  const data = await g.json();
  const reply = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("").trim();
  if (!reply) return json(req, { error: "Cavab boş gəldi, sualı fərqli yazın." }, 502);

  const seen = new Set<string>();
  const sources = hits
    .filter((h) => h.url && !seen.has(h.url) && seen.add(h.url))
    .slice(0, 3)
    .map((h) => ({ title: h.title, url: h.url }));

  return json(req, { reply, sources });
});
