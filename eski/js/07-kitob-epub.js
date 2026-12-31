/* Kitob o'qish: EPUB fayllarni brauzerning o'zida ochish (ZIP + OPF/NCX + XHTML -> bloklar va virtual betlar)
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";

  /* Tashqi kutubxonasiz EPUB o'quvchi:
     - ZIP arxivdan fayllar ro'yxatini o'qiydi (DecompressionStream + zaxira RFC-1951 inflate - eski iPhone'da ham ishlaydi);
     - container.xml -> .opf -> spine (boblar tartibi) va mundarija (nav / toc.ncx);
     - XHTML boblarni toza xatboshi, sarlavha, iqtibos va rasm bloklariga ajratadi, virtual betlar (1..N) biriktiradi;
     - 07-kitob-matn.js dagi mavjud matn oynasi, sozlamalar, xatcho'p, qidiruv va kirill->lotin bilan birga ishlaydi. */

  var KE_FIXED_L = null, KE_FIXED_D = null;
  var KE_LBASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
  var KE_LEXT = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var KE_DBASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  var KE_DEXT = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  var KE_CLORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

  function keBuildTree(lens) {
    var maxB = 0, i, bl = [], next = [], tree = {};
    for (i = 0; i < lens.length; i++) { if (lens[i] > maxB) { maxB = lens[i]; } }
    if (!maxB) { return { t: tree, m: 1 }; }
    for (i = 0; i <= maxB; i++) { bl[i] = 0; }
    for (i = 0; i < lens.length; i++) { if (lens[i]) { bl[lens[i]]++; } }
    var code = 0;
    bl[0] = 0;
    for (i = 1; i <= maxB; i++) { code = (code + bl[i - 1]) << 1; next[i] = code; }
    for (i = 0; i < lens.length; i++) {
      var ln = lens[i];
      if (ln) {
        var c = next[ln]++, rev = 0, b;
        for (b = 0; b < ln; b++) { rev = (rev << 1) | ((c >> b) & 1); }
        tree[(ln << 16) | rev] = i;
      }
    }
    return { t: tree, m: maxB };
  }

  function keInflateSync(src, outLen) {
    if (!KE_FIXED_L) {
      var fl = [], fd = [], i;
      for (i = 0; i <= 287; i++) { fl[i] = i <= 143 ? 8 : i <= 255 ? 9 : i <= 279 ? 7 : 8; }
      for (i = 0; i < 32; i++) { fd[i] = 5; }
      KE_FIXED_L = keBuildTree(fl);
      KE_FIXED_D = keBuildTree(fd);
    }
    var out = new Uint8Array(outLen || Math.max(256, src.length * 3)), op = 0;
    var grow = function (need) {
      if (op + need <= out.length) { return; }
      var nx = new Uint8Array(Math.max(out.length * 2, op + need));
      nx.set(out.subarray(0, op));
      out = nx;
    };
    var pos = 0, bitBuf = 0, bitCnt = 0;
    var bits = function (n) {
      if (pos > src.length + 8) { throw new Error("tugadi"); }      // buzuq fayl - cheksiz aylanib, xotirani to'ldirmasin
      while (bitCnt < n) {
        if (pos >= src.length) { pos++; bitCnt += 8; continue; }
        bitBuf |= src[pos++] << bitCnt;
        bitCnt += 8;
      }
      var v = bitBuf & ((1 << n) - 1);
      bitBuf >>>= n;
      bitCnt -= n;
      return v;
    };
    var sym = function (tr) {
      var cur = 0, ln;
      for (ln = 1; ln <= tr.m; ln++) {
        cur |= bits(1) << (ln - 1);
        var v = tr.t[(ln << 16) | cur];
        if (v !== undefined) { return v; }
      }
      throw new Error("huff");
    };
    var bfinal = 0;
    while (!bfinal) {
      bfinal = bits(1);
      var btype = bits(2);
      if (btype === 0) {
        bitBuf = 0; bitCnt = 0;
        var ln0 = src[pos] | (src[pos + 1] << 8);
        pos += 4;
        grow(ln0);
        out.set(src.subarray(pos, pos + ln0), op);
        op += ln0; pos += ln0;
      } else if (btype === 1 || btype === 2) {
        var lt = KE_FIXED_L, dt = KE_FIXED_D;
        if (btype === 2) {
          var hlit = bits(5) + 257, hdist = bits(5) + 1, hclen = bits(4) + 4, cl = [], j;
          for (j = 0; j < 19; j++) { cl[j] = 0; }
          for (j = 0; j < hclen; j++) { cl[KE_CLORD[j]] = bits(3); }
          var ct = keBuildTree(cl), all = [], tot = hlit + hdist;
          while (all.length < tot) {
            var s = sym(ct);
            if (s < 16) { all.push(s); }
            else if (s === 16) { var r1 = bits(2) + 3, pv = all[all.length - 1] || 0; while (r1--) { all.push(pv); } }
            else if (s === 17) { var r2 = bits(3) + 3; while (r2--) { all.push(0); } }
            else { var r3 = bits(7) + 11; while (r3--) { all.push(0); } }
          }
          lt = keBuildTree(all.slice(0, hlit));
          dt = keBuildTree(all.slice(hlit));
        }
        for (;;) {
          var c = sym(lt);
          if (c === 256) { break; }
          if (c < 256) {
            if (op >= out.length) { grow(1); }
            out[op++] = c;
          } else {
            var li = c - 257, length = KE_LBASE[li] + (KE_LEXT[li] ? bits(KE_LEXT[li]) : 0);
            var di = sym(dt), dist = KE_DBASE[di] + (KE_DEXT[di] ? bits(KE_DEXT[di]) : 0);
            grow(length);
            var k, from = op - dist;
            for (k = 0; k < length; k++) { out[op++] = out[from + k]; }
          }
        }
      } else {
        throw new Error("btype");
      }
    }
    return op === out.length ? out : out.subarray(0, op);
  }

  function keInflate(bytes, uncompSize) {
    if (window.DecompressionStream && window.Response) {
      try {
        var ds = new window.DecompressionStream("deflate-raw");
        var bl = new Blob([bytes]);
        var st = bl.stream().pipeThrough(ds);
        return new window.Response(st).arrayBuffer().then(function (ab) { return new Uint8Array(ab); },
          function () { return keInflateSync(bytes, uncompSize); });
      } catch (e) {}
    }
    return Promise.resolve(keInflateSync(bytes, uncompSize));
  }

  function keNormPath(p) {
    var parts = String(p || "").replace(/\\/g, "/").split("/"), out = [], i;
    for (i = 0; i < parts.length; i++) {
      var seg = parts[i];
      if (!seg || seg === ".") { continue; }
      if (seg === "..") { out.pop(); } else { out.push(seg); }
    }
    return out.join("/");
  }

  function keDir(p) {
    var i = p.lastIndexOf("/");
    return i >= 0 ? p.slice(0, i + 1) : "";
  }

  function keJoin(baseDir, href) {
    var h = String(href || "").split("#")[0].split("?")[0];
    try { h = decodeURIComponent(h); } catch (e) {}
    return keNormPath((h.charAt(0) === "/" ? "" : baseDir) + h);
  }

  function keZipOpen(ab) {
    var u8 = new Uint8Array(ab), dv = new window.DataView(ab), len = u8.length;
    var eocd = -1, minP = Math.max(0, len - 65558), i;
    for (i = len - 22; i >= minP; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) { throw new Error("bad_zip"); }
    var cdCount = dv.getUint16(eocd + 10, true), cdOff = dv.getUint32(eocd + 16, true);
    var dec = new TextDecoder("utf-8"), entries = {}, mapLower = {}, pos = cdOff;
    for (i = 0; i < cdCount && pos + 46 <= len; i++) {
      if (dv.getUint32(pos, true) !== 0x02014b50) { break; }
      var method = dv.getUint16(pos + 10, true);
      var comp = dv.getUint32(pos + 20, true);
      var uncomp = dv.getUint32(pos + 24, true);
      var nLen = dv.getUint16(pos + 28, true), xLen = dv.getUint16(pos + 30, true), cLen = dv.getUint16(pos + 32, true);
      var lOff = dv.getUint32(pos + 42, true);
      var fname = keNormPath(dec.decode(u8.subarray(pos + 46, pos + 46 + nLen)));
      entries[fname] = { m: method, c: comp, u: uncomp, o: lOff };
      mapLower[fname.toLowerCase()] = fname;
      pos += 46 + nLen + xLen + cLen;
    }
    var findEntry = function (p) {
      var np = keNormPath(p);
      if (entries[np]) { return entries[np]; }
      var lw = mapLower[np.toLowerCase()];
      return lw ? entries[lw] : null;
    };
    var readBytes = function (p) {
      var en = findEntry(p);
      if (!en) { return Promise.resolve(null); }
      var o = en.o;
      if (o + 30 > len || dv.getUint32(o, true) !== 0x04034b50) { return Promise.resolve(null); }
      var nl = dv.getUint16(o + 26, true), xl = dv.getUint16(o + 28, true);
      var start = o + 30 + nl + xl;
      var raw = u8.subarray(start, start + en.c);
      if (en.m === 0) { return Promise.resolve(raw); }
      if (en.m === 8) { return keInflate(raw, en.u); }
      return Promise.resolve(null);
    };
    var readText = function (p) {
      return readBytes(p).then(function (b) { return b ? dec.decode(b) : null; });
    };
    return { entries: entries, has: function (p) { return !!findEntry(p); }, bytes: readBytes, text: readText };
  }

  // HTML belgilari (&nbsp; &mdash; ...) XML da xato beradi, HTML tahlilchi esa <title/> dan keyingi hamma matnni yutib yuboradi -
  // shuning uchun ular oldindan oddiy harfga aylantiriladi
  function keBelgi(str) {
    var ta = null;
    return String(str || "").replace(/&([A-Za-z][A-Za-z0-9]*);/g, function (m, n) {
      if (/^(amp|lt|gt|quot|apos)$/.test(n)) { return m; }
      ta = ta || document.createElement("textarea");
      ta.innerHTML = m;
      return ta.value === m ? "" : ta.value;
    });
  }

  function keXml(str, htmlFallback) {
    var dp = new window.DOMParser();
    str = keBelgi(str);
    var doc = dp.parseFromString(str || "", htmlFallback ? "text/html" : "application/xml");
    if (!htmlFallback && doc && doc.getElementsByTagName("parsererror").length) {
      doc = dp.parseFromString(str || "", "text/html");
    }
    return doc;
  }

  function keAttr(el, a) {
    if (!el || !el.getAttribute) { return ""; }
    return el.getAttribute(a) || el.getAttribute("xlink:" + a) || "";
  }

  function keTags(root, local) {
    var out = [], all = root.getElementsByTagName("*"), lw = local.toLowerCase(), i;
    for (i = 0; i < all.length; i++) {
      var nm = (all[i].localName || all[i].tagName || "").toLowerCase();
      var cl = nm.indexOf(":") >= 0 ? nm.split(":").pop() : nm;
      if (cl === lw) { out.push(all[i]); }
    }
    return out;
  }

  /* XHTML bobni toza bloklarga ajratish: {k: "h"|"p"|"c"|"q"|"img", id, ids:[], parts:[{s,i}], path, src} */
  var KE_SKIP = { head: 1, style: 1, script: 1, title: 1, meta: 1, link: 1, noscript: 1 };
  var KE_HEAD = { h1: 1, h2: 1, h3: 1, h4: 1, h5: 1, h6: 1 };
  var KE_BLK = { p: 1, div: 1, section: 1, article: 1, header: 1, aside: 1, main: 1, body: 1,
                 blockquote: 1, ul: 1, ol: 1, li: 1, figure: 1, figcaption: 1, table: 1, tr: 1, td: 1, th: 1, pre: 1, hr: 1 };
  var KE_ITAL = { i: 1, em: 1, cite: 1, dfn: 1 };

  function keParseChapter(xhtml, chapDir, zip, blobMap) {
    var doc = keXml(xhtml, false);
    var body = keTags(doc, "body")[0] || doc.documentElement;
    var blocks = [], pendingIds = [];
    var curParts = null, curKind = "p", curIds = null;

    var flush = function () {
      if (!curParts) { return; }
      var joined = [], j;
      for (j = 0; j < curParts.length; j++) {
        var pt = curParts[j];
        if (!pt.s) { continue; }
        if (joined.length && joined[joined.length - 1].i === pt.i) { joined[joined.length - 1].s += pt.s; }
        else { joined.push({ s: pt.s, i: pt.i }); }
      }
      var full = joined.map(function (x) { return x.s; }).join("").replace(/\s+/g, " ").trim();
      if (full) {
        // Bosh va oxirgi bo'shliqlarni tartiblash
        joined.forEach(function (x) { x.s = x.s.replace(/[\r\n\t]+/g, " ").replace(/ {2,}/g, " "); });
        joined[0].s = joined[0].s.replace(/^\s+/, "");
        joined[joined.length - 1].s = joined[joined.length - 1].s.replace(/\s+$/, "");
        var ids = (pendingIds.concat(curIds || [])).filter(Boolean);
        pendingIds = [];
        blocks.push({ k: curKind, parts: joined, text: full, ids: ids });
      } else if (curIds && curIds.length) {
        pendingIds = pendingIds.concat(curIds);
      }
      curParts = null; curIds = null; curKind = "p";
    };

    var pushImg = function (src, ids) {
      flush();
      var fullPath = keJoin(chapDir, src);
      if (!fullPath || !zip.has(fullPath)) { return; }
      var allIds = pendingIds.concat(ids || []).filter(Boolean);
      pendingIds = [];
      blocks.push({ k: "img", imgPath: fullPath, ratio: 0.67, ids: allIds, text: "" });
    };

    var hasChildBlock = function (el) {
      var ch = el.children || el.childNodes, i;
      for (i = 0; i < ch.length; i++) {
        if (ch[i].nodeType !== 1) { continue; }
        var tg = (ch[i].localName || ch[i].tagName || "").toLowerCase().split(":").pop();
        if (KE_HEAD[tg] || KE_BLK[tg]) { return true; }
      }
      return false;
    };

    var walkInline = function (node, italic) {
      if (!node) { return; }
      if (node.nodeType === 3 || node.nodeType === 4) {
        var v = node.nodeValue;
        if (v) {
          if (!curParts) { curParts = []; }
          curParts.push({ s: v, i: !!italic });
        }
        return;
      }
      if (node.nodeType !== 1) { return; }
      var tg = (node.localName || node.tagName || "").toLowerCase().split(":").pop();
      if (KE_SKIP[tg]) { return; }
      var nid = keAttr(node, "id") || keAttr(node, "name");
      if (nid) { if (curIds) { curIds.push(nid); } else { pendingIds.push(nid); } }
      if (tg === "br") {
        if (curParts && curParts.length) { curParts.push({ s: " ", i: !!italic }); }
        return;
      }
      if (tg === "img" || tg === "image") {
        var isrc = keAttr(node, "src") || keAttr(node, "href");
        if (isrc) { pushImg(isrc, nid ? [nid] : []); }
        return;
      }
      var nextIt = italic || !!KE_ITAL[tg] || /\bital/i.test(keAttr(node, "class") + " " + keAttr(node, "style"));
      var ch = node.childNodes, i;
      for (i = 0; i < ch.length; i++) { walkInline(ch[i], nextIt); }
    };

    var walk = function (node, inQuote) {
      if (!node) { return; }
      if (node.nodeType === 3 || node.nodeType === 4) {
        if ((node.nodeValue || "").trim()) {
          if (!curParts) { curParts = []; curKind = inQuote ? "q" : "p"; curIds = []; }
          curParts.push({ s: node.nodeValue, i: false });
        }
        return;
      }
      if (node.nodeType !== 1) { return; }
      var tg = (node.localName || node.tagName || "").toLowerCase().split(":").pop();
      if (KE_SKIP[tg]) { return; }
      var nid = keAttr(node, "id") || keAttr(node, "name");
      if (tg === "img" || tg === "image") {
        var isrc = keAttr(node, "src") || keAttr(node, "href");
        if (isrc) { pushImg(isrc, nid ? [nid] : []); }
        return;
      }
      if (tg === "svg") {
        var imgs = keTags(node, "image");
        if (imgs.length) {
          var h2 = keAttr(imgs[0], "href");
          if (h2) { pushImg(h2, nid ? [nid] : []); }
        }
        return;
      }
      var q = inQuote || tg === "blockquote";
      if (KE_HEAD[tg]) {
        flush();
        curParts = []; curKind = "h"; curIds = nid ? [nid] : [];
        walkInline(node, false);
        flush();
        return;
      }
      if (KE_BLK[tg]) {
        flush();
        if (nid) { pendingIds.push(nid); }
        if (hasChildBlock(node)) {
          var ch = node.childNodes, i;
          for (i = 0; i < ch.length; i++) { walk(ch[i], q); }
          flush();
        } else {
          var cls = (keAttr(node, "class") + " " + keAttr(node, "align") + " " + keAttr(node, "style")).toLowerCase();
          curParts = [];
          curKind = q ? "q" : (/center/.test(cls) ? "c" : "p");
          curIds = [];
          walkInline(node, false);
          flush();
        }
        return;
      }
      // Inline konteyner body ichida bevosita turgan bo'lsa
      if (!curParts) { curParts = []; curKind = q ? "q" : "p"; curIds = []; }
      walkInline(node, false);
    };

    walk(body, false);
    flush();
    if (pendingIds.length && blocks.length) {
      blocks[blocks.length - 1].ids = (blocks[blocks.length - 1].ids || []).concat(pendingIds);
    }

    // Rasmlarni Blob URL ga aylantirish va o'lcham nisbatini aniqlash
    var imgBlocks = blocks.filter(function (b) { return b.k === "img" && b.imgPath; });
    if (!imgBlocks.length) { return Promise.resolve(blocks); }
    return Promise.all(imgBlocks.map(function (b) {
      if (blobMap[b.imgPath]) {
        b.url = blobMap[b.imgPath].url;
        b.ratio = blobMap[b.imgPath].ratio;
        return Promise.resolve();
      }
      return zip.bytes(b.imgPath).then(function (bytes) {
        if (!bytes) { return; }
        var ext = b.imgPath.split(".").pop().toLowerCase();
        var mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : ext === "gif" ? "image/gif" : ext === "svg" ? "image/svg+xml" : "image/jpeg";
        var url = URL.createObjectURL(new Blob([bytes], { type: mime }));
        return new Promise(function (res) {
          var im = new Image();
          im.onload = function () {
            var r = (im.naturalWidth > 0 && im.naturalHeight > 0) ? (im.naturalWidth / im.naturalHeight) : 0.67;
            blobMap[b.imgPath] = { url: url, ratio: r };
            b.url = url; b.ratio = r;
            res();
          };
          im.onerror = function () {
            blobMap[b.imgPath] = { url: url, ratio: 0.67 };
            b.url = url; b.ratio = 0.67;
            res();
          };
          im.src = url;
        });
      });
    })).then(function () { return blocks; });
  }

  function keReadToc(zip, opfDoc, opfDir, manifest, byId) {
    var navPath = null, ncxPath = null, k;
    for (k in manifest) {
      if (!Object.prototype.hasOwnProperty.call(manifest, k)) { continue; }
      var it = manifest[k];
      if (/\bnav\b/.test(it.props)) { navPath = it.full; }
      if (/dtbncx/i.test(it.type) || /\.ncx$/i.test(it.full)) { ncxPath = it.full; }
    }
    var sp = keTags(opfDoc, "spine")[0];
    if (!ncxPath && sp) {
      var tid = keAttr(sp, "toc");
      if (tid && byId[tid]) { ncxPath = byId[tid].full; }
    }
    if (navPath) {
      return zip.text(navPath).then(function (txt) {
        if (!txt) { return []; }
        var doc = keXml(txt, false), navs = keTags(doc, "nav"), nav = navs[0], i;
        for (i = 0; i < navs.length; i++) {
          var et = keAttr(navs[i], "epub:type") || keAttr(navs[i], "type") || "";
          if (/toc/i.test(et)) { nav = navs[i]; break; }
        }
        var links = nav ? keTags(nav, "a") : [], nd = keDir(navPath), out = [];
        for (i = 0; i < links.length; i++) {
          var hr = keAttr(links[i], "href"), lb = (links[i].textContent || "").replace(/\s+/g, " ").trim();
          if (hr && lb) {
            out.push({ t: lb, path: keJoin(nd, hr), hash: hr.indexOf("#") >= 0 ? hr.split("#")[1] : "" });
          }
        }
        return out;
      });
    }
    if (ncxPath) {
      return zip.text(ncxPath).then(function (txt) {
        if (!txt) { return []; }
        var doc = keXml(txt, false), pts = keTags(doc, "navPoint"), nd = keDir(ncxPath), out = [], i;
        for (i = 0; i < pts.length; i++) {
          var tx = keTags(pts[i], "text")[0], ct = keTags(pts[i], "content")[0];
          var lb = tx ? (tx.textContent || "").replace(/\s+/g, " ").trim() : "";
          var hr = ct ? keAttr(ct, "src") : "";
          if (hr && lb) {
            out.push({ t: lb, path: keJoin(nd, hr), hash: hr.indexOf("#") >= 0 ? hr.split("#")[1] : "" });
          }
        }
        return out;
      });
    }
    return Promise.resolve([]);
  }

  function keLoad(url) {
    return window.fetch(url).then(function (r) {
      if (!r.ok) { throw new Error("http_" + r.status); }
      return r.arrayBuffer();
    }).then(function (ab) {
      var zip = keZipOpen(ab);
      return zip.text("META-INF/container.xml").then(function (cxml) {
        if (!cxml) { throw new Error("no_container"); }
        var cdoc = keXml(cxml, false), rfs = keTags(cdoc, "rootfile");
        var opfPath = rfs.length ? keNormPath(keAttr(rfs[0], "full-path")) : "";
        if (!opfPath) { throw new Error("no_opf"); }
        var opfDir = keDir(opfPath);
        return zip.text(opfPath).then(function (oxml) {
          if (!oxml) { throw new Error("empty_opf"); }
          var odoc = keXml(oxml, false), items = keTags(odoc, "item"), refs = keTags(odoc, "itemref");
          var manifest = {}, byId = {}, i;
          for (i = 0; i < items.length; i++) {
            var id = keAttr(items[i], "id"), href = keAttr(items[i], "href");
            if (!id || !href) { continue; }
            var obj = { id: id, full: keJoin(opfDir, href), type: keAttr(items[i], "media-type"), props: keAttr(items[i], "properties") };
            manifest[obj.full] = obj;
            byId[id] = obj;
          }
          var spine = [];
          for (i = 0; i < refs.length; i++) {
            if (keAttr(refs[i], "linear") === "no") { continue; }
            var it = byId[keAttr(refs[i], "idref")];
            if (it && zip.has(it.full)) { spine.push(it.full); }
          }
          if (!spine.length) { throw new Error("empty_spine"); }
          var blobMap = {};
          return Promise.all([
            keReadToc(zip, odoc, opfDir, manifest, byId),
            Promise.all(spine.map(function (spPath) {
              return zip.text(spPath).then(function (xh) {
                return keParseChapter(xh || "", keDir(spPath), zip, blobMap).then(function (blks) {
                  return { path: spPath, blocks: blks };
                });
              });
            }))
          ]).then(function (pair) {
            var rawToc = pair[0] || [], chaps = pair[1] || [];
            // Virtual betlar (har ~1600 belgi = 1 bet; har yangi spine fayli yangi betdan boshlanadi)
            var page = 0, allBlocks = [], pageBlocks = {}, pathPage = {}, anchorPage = {}, kirSon = 0, harfSon = 0;
            chaps.forEach(function (ch) {
              if (!ch.blocks.length) { return; }
              page++;
              pathPage[ch.path] = page;
              var acc = 0;
              ch.blocks.forEach(function (b) {
                if (acc >= 1600) { page++; acc = 0; }
                b.p = page;
                (b.ids || []).forEach(function (aid) { anchorPage[ch.path + "#" + aid] = b.p; });
                var len = (b.text || "").length;
                acc += b.k === "img" ? 900 : Math.max(40, len);
                harfSon += len;
                if (kirSon < 120 && len) { kirSon += (b.text.match(/[\u0400-\u04ff]/g) || []).length; }
                allBlocks.push(b);
                if (!pageBlocks[page]) { pageBlocks[page] = []; }
                pageBlocks[page].push(b);
              });
            });
            var totalPages = Math.max(1, page);
            // Mundarijani virtual betlarga bog'lash
            var tocList = [];
            rawToc.forEach(function (t) {
              var tp = (t.hash && anchorPage[t.path + "#" + t.hash]) || pathPage[t.path];
              if (tp) { tocList.push({ t: t.t, p: tp }); }
            });
            if (!tocList.length) {
              allBlocks.forEach(function (b) {
                if (b.k === "h" && b.text && b.text.length < 120) { tocList.push({ t: b.text, p: b.p }); }
              });
            }
            tocList.sort(function (a, b) { return a.p - b.p; });
            var dedup = [];
            tocList.forEach(function (a) {
              if (!dedup.length || dedup[dedup.length - 1].p !== a.p) { dedup.push(a); }
            });
            return {
              isEpub: true,
              numPages: totalPages,
              hasText: harfSon > 40 || allBlocks.length > 0,
              kirill: kirSon > 40,
              outline: dedup,
              allBlocks: allBlocks,
              pageBlocks: pageBlocks,
              destroy: function () {
                Object.keys(blobMap).forEach(function (k) {
                  try { URL.revokeObjectURL(blobMap[k].url); } catch (e) {}
                });
                blobMap = {};
              }
            };
          });
        });
      });
    });
  }
