"""Compose the writing space, section markers and page numbers with the bilingual text."""
import json
import sys
from io import BytesIO
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from reportlab.lib import colors
from reportlab.pdfgen.canvas import Canvas


book = json.load(sys.stdin)
file = book["file"]
text = PdfReader(Path(".tmp/workbooks") / file)
writer = PdfWriter()
title = f"ASHEMU Grade {book['grade']} {book['subject']} workbook"
writer.add_metadata({"/Title": title, "/Author": "Ashemu Studio"})
accent = colors.HexColor(book["accent"])
muted = colors.HexColor("#485e73")
rule = colors.HexColor("#aec0ce")
total = len(text.pages)
first_answer = book["keyStart"]

for number, (source, blocks) in enumerate(zip(text.pages, book["layout"], strict=True), 1):
    width, height = float(source.mediabox.width), float(source.mediabox.height)
    left, right = 40, width - 40
    layer = BytesIO()
    c = Canvas(layer, pagesize=(width, height))
    c.setFillColor(accent)
    c.setFont("Helvetica-Bold", 10)
    c.drawString(left, height - 37, "ASHEMU    /    G.C.E. O/L")
    c.drawRightString(right, height - 37, f"GRADE   {book['grade']}")
    c.setStrokeColor(accent)
    c.setLineWidth(1.6)
    c.line(left, height - 47, right, height - 47)
    c.setStrokeColor(rule)
    c.setLineWidth(0.55)
    for unit, start, end, bottom in blocks:
        # Layout coordinates are CSS pixels from the top of the page.
        y = height - start * 0.75
        c.line(left, y, right, y)
        c.setFillColor(accent)
        c.roundRect(left, y - 31, 23, 21, 4, stroke=0, fill=1)
        c.setFillColor(colors.white)
        c.setFont("Helvetica-Bold", 11)
        c.drawCentredString(left + 11.5, y - 24, unit.zfill(2))
        if number < first_answer:
            last = height - bottom * 0.75 + 13
            lines = int(((bottom - end) * 0.75 - 13) // 21)
            for i in range(lines):
                c.line(left, last + i * 21, right, last + i * 21)
    c.setFillColor(muted)
    c.setFont("Helvetica", 9)
    c.drawString(left, 27, title)
    if number < first_answer:
        c.drawCentredString(width * 0.6, 27, f"Answers from page {first_answer}")
    c.drawRightString(right, 27, f"{number}   /   {total}")
    c.save()
    page = writer.add_page(source)
    page.merge_page(PdfReader(layer).pages[0])

writer.add_outline_item("Practice", 0)
writer.add_outline_item("Sample answers", first_answer - 1)
writer.write(Path("public/study") / file)
print(title, total, "pages")
