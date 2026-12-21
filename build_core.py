# Builds assets/core.js from the app, so the website and app show wishes identically.
import re, pathlib
src = pathlib.Path("/home/claude/peacewise-ios/www/index.html").read_text()
def cut(a, b): i = src.index(a); return src[i:src.index(b, i)]
parts = [
  cut("const ST = {", "const ENTRY"),
  cut("const pills =", "\n", ),
  cut("const filled =", "\n"),
  cut("const SUM = {", "/* ---------- views"),
  cut("const SI =", "function vWill(){"),
]
js = "/* Generated from the app by build_core.py. Do not edit by hand. */\n" + "\n".join(parts)
# On the website a gap is plain text, not a jump to a question.
js = re.sub(r'const blank = .*?;\n', 'const blank = (txt) => `<span class="blank">${esc(txt)}</span>`;\n', js, count=1)
pathlib.Path("assets/core.js").write_text(js)
print(len(js), "bytes")
