#!/usr/bin/env python3
"""Coğrafiya AI bilik bazası üçün SQL hazırlayır: supabase/knowledge_seed.sql

Mənbələr:
  1) data/articles.json  - məqalələr
  2) data/lessons.json   - videodərslərin təsviri
  3) knowledge/kitablar/*.txt (və .md) - dərsliklər. Fayl adı = mənbə adı, məs: "9-cu-sinif-cografiya.txt"
     Mətndə ayrıca sətirdə "# Mövzunun adı" yazsanız, parçalar həmin başlıq altında saxlanır.

İstifadə:  python3 supabase/build_seed.py
Sonra knowledge_seed.sql faylının məzmununu Supabase SQL Editor-a yapışdırıb Run edin.
Skript təkrar işə salına bilər: köhnə sətirlər silinib yenidən yazılır.
"""
import glob, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAX = 1200  # parçanın maksimum uzunluğu (simvol)


def q(s):
    return "'" + s.replace("'", "''") + "'"


def chunks(text, title):
    """Mətni abzaslara görə ~MAX simvolluq parçalara bölür."""
    paras = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]
    cur, out = "", []
    for p in paras:
        while len(p) > MAX:  # çox uzun abzası cümlələrə görə kəs
            cut = p.rfind(". ", 0, MAX)
            cut = cut + 1 if cut > 300 else MAX
            if cur:
                out.append(cur); cur = ""
            out.append(p[:cut].strip()); p = p[cut:].strip()
        if len(cur) + len(p) + 2 > MAX and cur:
            out.append(cur); cur = p
        else:
            cur = (cur + "\n\n" + p) if cur else p
    if cur:
        out.append(cur)
    return out


rows = []  # (source, title, url, content)

# 1) məqalələr
try:
    arts = json.load(open(os.path.join(ROOT, "data/articles.json"), encoding="utf-8"))["items"]
except Exception:
    arts = []
for a in arts:
    parts = [a.get("summary", "")]
    for b in a.get("blocks") or []:
        if b.get("type") == "list":
            parts.append("\n".join("- " + i for i in b.get("items", [])))
        elif b.get("text"):
            parts.append(b["text"])
    if not a.get("blocks") and a.get("body"):
        parts.append(a["body"])
    text = re.sub(r"\*\*", "", "\n\n".join(p for p in parts if p))
    for c in chunks(text, a["title"]):
        rows.append(("meqale", a["title"], "articles.html", c))

# 2) videodərslər
try:
    les = json.load(open(os.path.join(ROOT, "data/lessons.json"), encoding="utf-8"))["items"]
except Exception:
    les = []
for l in les:
    if l.get("summary"):
        rows.append(("video", l["title"], l.get("youtube"), l["summary"]))

# 3) dərsliklər
for path in sorted(glob.glob(os.path.join(ROOT, "knowledge/kitablar/*.txt")) + glob.glob(os.path.join(ROOT, "knowledge/kitablar/*.md"))):
    name = os.path.splitext(os.path.basename(path))[0].replace("-", " ").replace("_", " ")
    raw = open(path, encoding="utf-8").read()
    sections, title, buf = [], name, []
    for line in raw.splitlines():
        m = re.match(r"^#{1,3}\s+(.+)$", line)
        if m:
            if buf: sections.append((title, "\n".join(buf)))
            title, buf = m.group(1).strip(), []
        else:
            buf.append(line)
    if buf: sections.append((title, "\n".join(buf)))
    for t, body in sections:
        for c in chunks(body, t):
            if len(c) > 40:
                rows.append(("kitab:" + name, t, None, c))

out = ["-- Avtomatik yaradılıb: python3 supabase/build_seed.py", "-- Əvvəlcə ai_knowledge.sql işə salınmalıdır.",
       "delete from public.ai_knowledge where source in ('meqale','video') or source like 'kitab:%';"]
for i in range(0, len(rows), 100):
    vals = ",\n".join(f"({q(s)}, {q(t)}, {q(u) if u else 'null'}, {q(c)})" for s, t, u, c in rows[i:i + 100])
    out.append(f"insert into public.ai_knowledge (source, title, url, content) values\n{vals};")
dst = os.path.join(ROOT, "supabase/knowledge_seed.sql")
open(dst, "w", encoding="utf-8").write("\n".join(out) + "\n")
print(f"{len(rows)} parça yazıldı -> {dst} ({os.path.getsize(dst)//1024} KB)")
