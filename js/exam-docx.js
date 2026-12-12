// İmtahanı Word (.docx) faylı kimi yükləmək. Kitabxana tələb etmir: sadə ZIP + WordprocessingML özü yaradılır.
// İstifadə: window.downloadExamDocx(window.EXAMS[id])
(function () {
    'use strict';

    // ---------- ZIP (saxlama üsulu, sıxmasız) ----------
    const CRC_TABLE = (function () {
        const t = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            t[n] = c >>> 0;
        }
        return t;
    })();
    function crc32(bytes) {
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        return (c ^ 0xFFFFFFFF) >>> 0;
    }
    function zip(files) { // files: [{name, data(Uint8Array)}]
        const enc = new TextEncoder();
        const parts = [], central = [];
        let offset = 0;
        const u16 = v => [v & 255, (v >>> 8) & 255];
        const u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
        files.forEach(f => {
            const name = enc.encode(f.name), crc = crc32(f.data), size = f.data.length;
            const local = new Uint8Array([0x50, 0x4B, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21),
                ...u32(crc), ...u32(size), ...u32(size), ...u16(name.length), ...u16(0)]);
            parts.push(local, name, f.data);
            central.push({ name, crc, size, offset });
            offset += local.length + name.length + size;
        });
        const cdStart = offset;
        central.forEach(c => {
            const h = new Uint8Array([0x50, 0x4B, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21),
                ...u32(c.crc), ...u32(c.size), ...u32(c.size), ...u16(c.name.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0),
                ...u32(0), ...u32(c.offset)]);
            parts.push(h, c.name);
            offset += h.length + c.name.length;
        });
        const cdSize = offset - cdStart;
        parts.push(new Uint8Array([0x50, 0x4B, 5, 6, ...u16(0), ...u16(0), ...u16(central.length), ...u16(central.length),
            ...u32(cdSize), ...u32(cdStart), ...u16(0)]));
        return new Blob(parts, { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    }

    // ---------- WordprocessingML ----------
    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
    }
    function runs(text, o) {
        o = o || {};
        const rpr = '<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>' +
            (o.b ? '<w:b/>' : '') + (o.i ? '<w:i/>' : '') + (o.color ? '<w:color w:val="' + o.color + '"/>' : '') + '<w:sz w:val="' + (o.sz || 24) + '"/></w:rPr>';
        return String(text).split('\n').map((line, i) =>
            line.split('\t').map((seg, j) =>
                '<w:r>' + rpr + (i && !j ? '<w:br/>' : '') + (j ? '<w:tab/>' : '') + '<w:t xml:space="preserve">' + esc(seg) + '</w:t></w:r>').join('')).join('');
    }
    function p(text, o) {
        o = o || {};
        const ppr = '<w:pPr>' + (o.keep ? '<w:keepNext/>' : '') + (o.keepLines ? '<w:keepLines/>' : '') +
            (o.line ? '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="4" w:color="000000"/></w:pBdr>' : '') +
            (o.tabRight ? '<w:tabs><w:tab w:val="right" w:pos="' + o.tabRight + '"/></w:tabs>' : '') +
            '<w:spacing w:before="' + (o.before || 0) + '" w:after="' + (o.after === undefined ? 80 : o.after) + '"/>' +
            (o.ind ? '<w:ind w:left="' + o.ind + '"' + (o.hang ? ' w:hanging="' + o.hang + '"' : '') + '/>' : '') + (o.center ? '<w:jc w:val="center"/>' : '') + '</w:pPr>';
        return '<w:p>' + ppr + runs(text, o) + '</w:p>';
    }
    function pageBreak() { return '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'; }
    function cell(text, w, o) {
        o = o || {};
        return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/></w:tcPr>' +
            '<w:p><w:pPr><w:spacing w:before="40" w:after="40"/>' + (o.center ? '<w:jc w:val="center"/>' : '') + '</w:pPr>' + runs(text, { b: o.b, sz: o.sz || 22 }) + '</w:p></w:tc>';
    }
    function table(widths, rows) { // rows: [[text|{t,b,center}]...]
        const b = '<w:top w:val="single" w:sz="4" w:color="000000"/><w:left w:val="single" w:sz="4" w:color="000000"/><w:bottom w:val="single" w:sz="4" w:color="000000"/><w:right w:val="single" w:sz="4" w:color="000000"/><w:insideH w:val="single" w:sz="4" w:color="000000"/><w:insideV w:val="single" w:sz="4" w:color="000000"/>';
        return '<w:tbl><w:tblPr><w:tblW w:w="' + widths.reduce((a, x) => a + x, 0) + '" w:type="dxa"/><w:tblBorders>' + b + '</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr>' +
            '<w:tblGrid>' + widths.map(w => '<w:gridCol w:w="' + w + '"/>').join('') + '</w:tblGrid>' +
            rows.map(r => '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + r.map((c, i) => {
                const o = (typeof c === 'object') ? c : { t: c };
                return cell(o.t, widths[i], o);
            }).join('') + '</w:tr>').join('') + '</w:tbl>';
    }

    function fmtTime(sec) { return sec ? Math.round(sec / 60) + ' dəqiqə' : 'məhdudiyyət yoxdur'; }
    function letter(i) { return String.fromCharCode(65 + i); }

    const TEXT_W = 9638;      // A4 - sol/sağ 1134 boşluq
    const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    const CARD_COLS = 15;     // bir cədvəl blokunda maksimum sual sayı

    // Başlıq məlumatları: ex.grade / ex.num varsa onlardan, yoxsa başlıq və koddan çıxarılır
    function examMeta(ex) {
        const gm = /(\d+)\s*-\s*(c[ıiuü])\s*sinif/i.exec(ex.title || '');
        const gradeNum = ex.grade ? parseInt(ex.grade, 10) : (gm ? parseInt(gm[1], 10) : 0);
        const gradeTxt = gradeNum ? (gm && +gm[1] === gradeNum ? gradeNum + '-' + gm[2].toLowerCase() : gradeNum + '-ci') + ' sinif' : '';
        const code = String(ex.code || '');
        const nm = /(\d+)\s*$/.exec(code);
        const num = ex.num ? String(ex.num) : (nm ? nm[1] : '');
        const base = code.replace(/\s*\d+\s*$/, '').trim() || code;
        return { gradeNum, gradeTxt, num, base };
    }

    function shadedCell(text, w, o) {
        o = o || {};
        return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' +
            (o.fill ? '<w:shd w:val="clear" w:color="auto" w:fill="' + o.fill + '"/>' : '') + '<w:vAlign w:val="center"/></w:tcPr>' +
            '<w:p><w:pPr><w:spacing w:before="20" w:after="20"/><w:jc w:val="center"/></w:pPr>' +
            (text === '' ? '' : runs(text, { b: o.b, color: o.color, sz: o.sz || 26 })) + '</w:p></w:tc>';
    }
    // Cavab kartı: Suallar | 1..N ; A..E sətirləri ; Bal sətri (15-dən çox sual olsa bloklara bölünür)
    function answerCard(ex) {
        const qs = ex.questions, n = qs.length;
        const maxOpts = Math.max.apply(null, qs.map(q => q.opts.length));
        const wFirst = 1100;
        const bd = '<w:top w:val="single" w:sz="6" w:color="000000"/><w:left w:val="single" w:sz="6" w:color="000000"/><w:bottom w:val="single" w:sz="6" w:color="000000"/><w:right w:val="single" w:sz="6" w:color="000000"/><w:insideH w:val="single" w:sz="4" w:color="000000"/><w:insideV w:val="single" w:sz="4" w:color="000000"/>';
        let x = '';
        for (let s0 = 0; s0 < n; s0 += CARD_COLS) {
            const idx = []; for (let i = s0; i < Math.min(n, s0 + CARD_COLS); i++) idx.push(i);
            const wCol = Math.min(800, Math.floor((TEXT_W - wFirst) / idx.length)); // az sual olanda cədvəl enə uzanır
            const widths = [wFirst].concat(idx.map(() => wCol));
            const row = cells => '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + cells.join('') + '</w:tr>';
            let rows = row([shadedCell('Suallar', wFirst, { fill: '0B1B4B', color: 'FFFFFF', b: true, sz: 28 })]
                .concat(idx.map(i => shadedCell(String(i + 1), wCol, { fill: '0B1B4B', color: 'FFFFFF', b: true, sz: 28 }))));
            for (let k = 0; k < maxOpts; k++) {
                rows += row([shadedCell(letter(k), wFirst, { b: true, sz: 28 })]
                    .concat(idx.map(i => shadedCell(k < qs[i].opts.length ? letter(k) : '', wCol, { color: '8EAADB', sz: 28 }))));
            }
            rows += row([shadedCell('Bal', wFirst, { b: true, sz: 28 })]
                .concat(idx.map(i => shadedCell(String(qs[i].pts != null ? qs[i].pts : 1), wCol, { b: true, sz: 28 }))));
            x += '<w:tbl><w:tblPr><w:tblW w:w="' + widths.reduce((a, v) => a + v, 0) + '" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders>' + bd + '</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr>' +
                '<w:tblGrid>' + widths.map(w => '<w:gridCol w:w="' + w + '"/>').join('') + '</w:tblGrid>' + rows + '</w:tbl>';
            x += '<w:p><w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr></w:p>';
        }
        return x;
    }

    function sectPr(kind) { // kind: 'intro' (1 sütun) | 'questions' (2 sütun, davamlı) | 'key' (1 sütun, yeni səhifə)
        const pg = '<w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/>';
        const hdr = '<w:headerReference w:type="default" r:id="rId1"/>';
        if (kind === 'intro') return '<w:sectPr>' + hdr + pg + '<w:cols w:num="1"/></w:sectPr>';
        if (kind === 'questions') return '<w:sectPr>' + hdr + '<w:type w:val="continuous"/>' + pg + '<w:cols w:num="2" w:sep="1" w:space="567"/></w:sectPr>';
        return '<w:sectPr>' + hdr + '<w:type w:val="nextPage"/>' + pg + '<w:cols w:num="1"/></w:sectPr>';
    }

    // Sonuncu sectPr sənəd gövdəsinin sonunda (buildDocx-də) əlavə olunur
    function buildBody(ex) {
        const m = examMeta(ex);
        const codeLabel = m.base + (m.num ? ' № ' + m.num : '');
        let x = '';
        // 1) başlıq xətti
        x += p(['Coğrafiya', m.gradeTxt, codeLabel].filter(Boolean).join(' • '), { b: true, center: true, sz: 28, after: 120, line: true });
        // 2) əsas başlıq
        const mainTitle = String(ex.kind || '').toLocaleUpperCase('az') + (m.num ? ' № ' + m.num : '') + ' - ' +
            (m.gradeNum ? 'COĞRAFİYA ' + (ROMAN[m.gradeNum] || m.gradeNum) + ' SİNİF' : String(ex.title || 'Coğrafiya').toLocaleUpperCase('az'));
        x += p(mainTitle, { b: true, center: true, sz: 28, before: 160, after: 200 });
        // 3) KSQ № | Sinif  ...  Tarix
        const isMiq = /^M[İI]Q/i.test(m.base);
        const left = m.base + (m.num ? ' №: ' + m.num : '') + (isMiq ? '' : ' | Sinif : ' + (m.gradeTxt || '________'));
        x += p(left + '\tTarix: ______________', { sz: 28, tabRight: TEXT_W, after: 100 });
        // 4) şagird
        x += p('Şagirdin soyadı, adı: ______________________________', { sz: 28, after: 200 });
        // 5) cavab kartı və bal bölgüsü
        x += p('CAVAB KARTI VƏ BAL BÖLGÜSÜ CƏDVƏLİ', { b: true, center: true, sz: 28, before: 60, after: 100 });
        x += answerCard(ex);
        // 1 sütunlu bölmənin sonu
        x += '<w:p><w:pPr><w:spacing w:before="0" w:after="0"/>' + sectPr('intro') + '</w:pPr></w:p>';
        // 6) suallar (2 sütun, sütun ayırıcı xətt ilə)
        ex.questions.forEach((q, i) => {
            const num = (i + 1) + '.';
            x += '<w:p><w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="120" w:after="40"/><w:ind w:left="340" w:hanging="340"/></w:pPr>' +
                runs(num + ' ', { b: true, sz: 24 }) + runs(q.q, { sz: 24 }) + '</w:p>';
            if (q.img) x += p('(Bu sual şəkil/xəritə ilə bağlıdır; şəkli saytda görə bilərsiniz.)', { i: true, sz: 20, ind: 340, keep: true });
            q.opts.forEach((o, k) => { x += p(letter(k) + ') ' + o, { ind: 680, hang: 340, after: 20, keep: k < q.opts.length - 1, keepLines: true }); });
        });
        x += '<w:p><w:pPr><w:spacing w:before="0" w:after="0"/>' + sectPr('questions') + '</w:pPr></w:p>';
        // 7) Cavab açarı (ayrı səhifə, 1 sütun)
        x += p('CAVAB AÇARI (müəllim üçün)', { b: true, center: true, sz: 28, after: 160 });
        const kr = [[{ t: '№', b: true, center: true }, { t: 'Cavab', b: true, center: true }, { t: 'İzah', b: true }]];
        ex.questions.forEach((q, i) => kr.push([{ t: String(i + 1), center: true }, { t: letter(q.ans), center: true, b: true }, { t: q.exp || '' }]));
        x += table([700, 900, 7400], kr);
        return x;
    }

    // Su nişanı: hər səhifədə diaqonal "Coğrafiya.org" (Word WordArt su nişanı)
    function buildHeader() {
        return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
            '<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w10="urn:schemas-microsoft-com:office:word">' +
            '<w:p><w:pPr><w:spacing w:after="0"/></w:pPr><w:r><w:rPr><w:noProof/></w:rPr><w:pict>' +
            '<v:shapetype id="_x0000_t136" coordsize="21600,21600" o:spt="136" adj="10800" path="m@7,l@8,m@5,21600l@6,21600e">' +
            '<v:formulas><v:f eqn="sum #0 0 10800"/><v:f eqn="prod #0 2 1"/><v:f eqn="sum 21600 0 @1"/><v:f eqn="sum 0 0 @2"/><v:f eqn="sum 21600 0 @3"/><v:f eqn="if @0 @3 0"/><v:f eqn="if @0 21600 @1"/><v:f eqn="if @0 0 @2"/><v:f eqn="if @0 @4 21600"/><v:f eqn="mid @5 @6"/><v:f eqn="mid @8 @5"/><v:f eqn="mid @7 @8"/><v:f eqn="mid @6 @7"/><v:f eqn="sum @6 0 @5"/></v:formulas>' +
            '<v:path textpathok="t" o:connecttype="custom" o:connectlocs="@9,0;@10,10800;@11,21600;@12,10800" o:connectangles="270,180,90,0"/>' +
            '<v:textpath on="t" fitshape="t"/><v:handles><v:h position="#0,bottomRight" xrange="6629,14971"/></v:handles><o:lock v:ext="edit" text="t" shapetype="t"/></v:shapetype>' +
            '<v:shape id="PowerPlusWaterMarkObject1" o:spid="_x0000_s2049" type="#_x0000_t136" style="position:absolute;margin-left:0;margin-top:0;width:470pt;height:110pt;rotation:315;z-index:-251658752;mso-position-horizontal:center;mso-position-horizontal-relative:margin;mso-position-vertical:center;mso-position-vertical-relative:margin" o:allowincell="f" fillcolor="#c8c8c8" stroked="f">' +
            '<v:fill opacity=".5"/><v:textpath style="font-family:&quot;Times New Roman&quot;;font-size:1pt" string="Coğrafiya.org"/><w10:wrap anchorx="margin" anchory="margin"/></v:shape>' +
            '</w:pict></w:r></w:p></w:hdr>';
    }

    function buildDocx(ex) {
        const enc = new TextEncoder();
        const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
        const doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ' + W + '><w:body>' + buildBody(ex) +
            sectPr('key') + '</w:body></w:document>';
        const types = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
        const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
        const docRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/></Relationships>';
        return zip([
            { name: '[Content_Types].xml', data: enc.encode(types) },
            { name: '_rels/.rels', data: enc.encode(rels) },
            { name: 'word/document.xml', data: enc.encode(doc) },
            { name: 'word/_rels/document.xml.rels', data: enc.encode(docRels) },
            { name: 'word/header1.xml', data: enc.encode(buildHeader()) }
        ]);
    }

    function slug(s) {
        const map = { 'ə': 'e', 'Ə': 'E', 'ı': 'i', 'İ': 'I', 'ö': 'o', 'Ö': 'O', 'ü': 'u', 'Ü': 'U', 'ç': 'c', 'Ç': 'C', 'ş': 's', 'Ş': 'S', 'ğ': 'g', 'Ğ': 'G' };
        return String(s).replace(/[əƏıİöÖüÜçÇşŞğĞ]/g, c => map[c]).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'imtahan';
    }

    window.buildExamDocx = buildDocx;
    window.downloadExamDocx = function (ex) {
        if (!ex || !Array.isArray(ex.questions)) return;
        const blob = buildDocx(ex);
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'cografiya-org-' + slug(ex.title) + '.docx';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    };
})();
