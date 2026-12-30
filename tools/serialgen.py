#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Serial qismlari rasmlari (egasi, 2026-12-23): har qismga bitta qahramon posteri, yozuvi filmlardagidek (widegen).

    python3 tools/serialgen.py <posterlar papkasi: harry.jpg, hermione.jpg ... (1080x1350)>

NATIJA (img/serial/):
    s1e<N>.jpg        - yozuvsiz, ilova uchun (qism sahifasi, karta, ro'yxat; nomni ilovaning o'zi yozadi)
    s1e<N>_<til>.jpg  - 1280x720, nomi va raqami bilan: Telegram'dagi video muqovasi va xabar rasmi

Qism nomi e'lon qilingach NOM ga yozib, qayta ishga tushiring (hozir faqat 1 va 2 ma'lum).
1- va 2-qism rasmlari bu yerda YASALMAYDI (egasi, 2026-12-25): ular Gemini chizgan sahnalar, Telegram muqovasi 1280x582
(video nisbatida). Yangi qismga ham shunday sahna tayyorlansa SAHNA ga qo'shing.
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFilter

import widegen as w

OUT = os.path.join(w.ROOT, "img", "serial")
SAHNA = (1, 2)
QAHRAMON = ["harry", "hermione", "ron", "snape", "draco", "mcgonagall", "hagrid", "dumbledore"]
RANG = (227, 196, 138)
BREND = {"uz": "Garri Potter", "ru": "Гарри Поттер", "en": "Harry Potter"}
NOM = {
    1: {"uz": ["TIRIK QOLGAN", "BOLA"], "ru": ["МАЛЬЧИК,", "КОТОРЫЙ ВЫЖИЛ"], "en": ["THE BOY", "WHO LIVED"]},
    2: {"uz": ["SARALOVCHI", "QALPOQ"], "ru": ["РАСПРЕДЕЛЯЮЩАЯ", "ШЛЯПА"], "en": ["THE SORTING", "HAT"]},
}
TARTIB = {
    "uz": ["BIRINCHI", "IKKINCHI", "UCHINCHI", "TO‘RTINCHI", "BESHINCHI", "OLTINCHI", "YETTINCHI", "SAKKIZINCHI"],
    "ru": ["ПЕРВАЯ", "ВТОРАЯ", "ТРЕТЬЯ", "ЧЕТВЁРТАЯ", "ПЯТАЯ", "ШЕСТАЯ", "СЕДЬМАЯ", "ВОСЬМАЯ"],
    "en": ["ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT"],
}


def nom(n, til):
    if n in NOM:
        return NOM[n][til]
    t = TARTIB[til][n - 1]
    return ["EPISODE", t] if til == "en" else [t, "СЕРИЯ" if til == "ru" else "QISM"]


def keng(p):
    """Poster chapda, o'ngga qarab qorong'ilikka erib ketadi. Posterdagi yozuvlar (tepasi va pasti) kesiladi."""
    eni = 850
    a = p.resize((eni, round(p.height * eni / p.width)), Image.LANCZOS)
    y = round((a.height - w.H) * .24)
    a = a.crop((0, y, eni, y + w.H))
    m = Image.new("L", (eni, w.H), 255)
    d = ImageDraw.Draw(m)
    for x in range(round(eni * .56), eni):
        k = 1 - (x - eni * .56) / (eni * .44)
        d.line((x, 0, x, w.H), fill=round(255 * k * k * (3 - 2 * k)))
    o = Image.new("RGB", (w.W, w.H), (6, 7, 10))
    o.paste(a, (0, 0), m)
    return o


def main():
    papka = os.path.expanduser(sys.argv[1])
    for n, q in enumerate(QAHRAMON, 1):
        if n in SAHNA:
            continue
        p = Image.open(os.path.join(papka, q + ".jpg")).convert("RGB")
        k = p.width / 1080
        kadr = p.crop((0, round(75 * k), p.width, round(1035 * k))).resize((900, 800), Image.LANCZOS)
        kadr.save(os.path.join(OUT, "s1e%d.jpg" % n), quality=84, optimize=True, progressive=True)
        kadr.save(os.path.join(OUT, "s1e%d.webp" % n), quality=80, method=6)      # ilova shuni ochadi (js/07-serial.js)
        fon = os.path.join(OUT, ".fon.png")
        keng(p).save(fon)
        for til in w.TILLAR:
            w.yozuv(fon, BREND[til], nom(n, til), str(n), RANG, max_eni=430).convert("RGB").save(
                os.path.join(OUT, "s1e%d_%s.jpg" % (n, til)), quality=w.SIFAT, optimize=True, progressive=True)
        os.remove(fon)


if __name__ == "__main__":
    main()
