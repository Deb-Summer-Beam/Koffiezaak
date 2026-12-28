import sys
import markdown
import subprocess
from pathlib import Path

md_pad = Path(sys.argv[1]).resolve()

script_map = Path(__file__).resolve().parent
html_pad = (script_map / "test.html").resolve()

with open(md_pad, encoding="utf-8", mode='r') as file:
    content = file.read()

# Markdown omzetten naar HTML, met een inhoudsopgave van hoofdstukken (##) en paragrafen (###)
md = markdown.Markdown(extensions=["extra", "toc"], extension_configs={"toc": {"toc_depth": "2-3"}})
html = md.convert(content)

# Inhoudsopgave alleen bij minstens 3 hoofdstukken, geplaatst vóór het eerste hoofdstuk
if len(md.toc_tokens) >= 3:
    inhoudsopgave = f'<nav class="inhoudsopgave"><p class="toc-titel">Inhoudsopgave</p>{md.toc}</nav>'
    html = html.replace("<h2", inhoudsopgave + "<h2", 1)

title = md_pad.stem.capitalize()

pagina = f"""<!DOCTYPE html>
<html lang="nl">  
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@300;400;700&display=swap">
    <link rel="stylesheet" href="cozybrew.css">
    <title>{title}</title>
</head>
<body>
    <header>
      <img src="../../../images/cozybrew_logo.webp" alt="Logo van CozyBrew" class="logo">
      <p class="tagline">Koffie, gebak & gezelligheid</p>
    </header>
    <main>

        {html}
    </main>
</body>
</html>
"""

with open(html_pad, encoding="utf-8", mode='w') as file:
    file.write(pagina)

print("Markdown file converted to HTML successfully.")

edge = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
pdf_pad = md_pad.with_suffix(".pdf")

subprocess.run([edge, "--headless", "--no-pdf-header-footer", f"--print-to-pdf={pdf_pad}", html_pad])

print("PDF gegenereerd met succes.")