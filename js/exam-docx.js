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
            (o.b ? '<w:b/>' : '') + (o.i ? '<w:i/>' : '') + '<w:sz w:val="' + (o.sz || 24) + '"/></w:rPr>';
        return String(text).split('\n').map((line, i) =>
            '<w:r>' + rpr + (i ? '<w:br/>' : '') + '<w:t xml:space="preserve">' + esc(line) + '</w:t></w:r>').join('');
    }
    function p(text, o) {
        o = o || {};
        const ppr = '<w:pPr>' + (o.keep ? '<w:keepNext/>' : '') + '<w:spacing w:before="' + (o.before || 0) + '" w:after="' + (o.after === undefined ? 80 : o.after) + '"/>' +
            (o.ind ? '<w:ind w:left="' + o.ind + '"/>' : '') + (o.center ? '<w:jc w:val="center"/>' : '') + '</w:pPr>';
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

    function buildBody(ex) {
        const n = ex.questions.length;
        let x = '';
        x += p(ex.title.toLocaleUpperCase('az'), { b: true, center: true, sz: 28, after: 60 });
        x += p(ex.kind + ' · ' + ex.code, { center: true, sz: 24, after: 200 });
        x += p('Şagirdin soyadı, adı: ______________________________    Sinif: ________    Tarix: ____________', { sz: 22, after: 120 });
        x += p('Sual sayı: ' + n + '   |   Vaxt: ' + fmtTime(ex.time) + '   |   Keçid balı: ' + ex.pass + ' / ' + n, { i: true, sz: 21, after: 240 });
        ex.questions.forEach((q, i) => {
            x += p((i + 1) + '. ' + q.q, { b: true, keep: true, before: 120, after: 60 });
            if (q.img) x += p('(Bu sual şəkil/xəritə ilə bağlıdır; şəkli saytda görə bilərsiniz.)', { i: true, sz: 20, ind: 360 });
            q.opts.forEach((o, k) => { x += p(letter(k) + ') ' + o, { ind: 360, after: 30 }); });
        });
        // Cavab kartı
        x += pageBreak();
        x += p('CAVAB KARTI', { b: true, center: true, sz: 28, after: 160 });
        x += p('Düzgün cavabın hərfini dairəyə alın.', { i: true, center: true, sz: 21, after: 160 });
        const maxOpts = Math.max.apply(null, ex.questions.map(q => q.opts.length));
        const wN = 900, wL = 900;
        const widths = [wN].concat(Array(maxOpts).fill(wL));
        const hdr = [{ t: '№', b: true, center: true }].concat(Array.from({ length: maxOpts }, (_, k) => ({ t: letter(k), b: true, center: true })));
        const rows = [hdr];
        ex.questions.forEach((q, i) => {
            rows.push([{ t: String(i + 1), center: true }].concat(Array.from({ length: maxOpts }, (_, k) => ({ t: k < q.opts.length ? '○' : '', center: true }))));
        });
        x += table(widths, rows);
        // Cavab açarı
        x += pageBreak();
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
            '<w:sectPr><w:headerReference w:type="default" r:id="rId1"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>';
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
