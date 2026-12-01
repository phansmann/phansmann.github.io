import re, pathlib, sys
src = pathlib.Path(sys.argv[1]).read_text().splitlines()
out = pathlib.Path(sys.argv[2])
src = src[:1400]
pre = r"""\documentclass[11pt]{article}
\usepackage[a4paper,textwidth=15cm,textheight=24cm]{geometry}
\usepackage[usenames,svgnames,table]{xcolor}
\usepackage{amsmath,amssymb}
\usepackage{physics}
\usepackage{tikz}
\usetikzlibrary{arrows.meta,math,backgrounds,calc,angles,quotes}
\usepackage{caption}
\usepackage{subcaption}
\renewcommand\thesubfigure{\alph{subfigure}}
\DeclareCaptionLabelFormat{subcustom}{\textbf{\textcolor{maincolor}{(#2)}}}
\captionsetup[sub]{labelformat=subcustom}
\input{%s/Colors.tex}
\pagestyle{empty}
%s
\begin{document}
\begin{figure}[h]
""" 
post = "\n\\end{figure}\n\\end{document}\n"
tvb = sys.argv[3]
# cell macros
txt = "\n".join(src)
m = re.search(r"(\\newcommand\{\\cell\}.*?)\n\n\n", txt, re.S)
macros = m.group(1)
blocks = []
i = 0
while i < len(src):
    if src[i].startswith(r"\begin{figure}"):
        j = i
        while not src[j].startswith(r"\end{figure}"): j += 1
        blocks.append(src[i+1:j]); i = j
    i += 1
print(len(blocks))
def clean(b):
    keep = []
    skip = False
    for l in b:
        if l.startswith("    \\vspace{1cm}"): skip = True
        if skip:
            if "\\end{insight}" in l: skip = False
            continue
        if l.startswith("  \\caption{") or l.strip().startswith("\\label"): continue
        keep.append(l)
    return "\n".join(keep)
names = ["fig1-1","fig1-2","fig1-3","fig1-4","fig1-5","fig1-6","CSNA","fig1-9","fig1-10"]
for name, b in zip(names, blocks):
    if name == "CSNA":
        body = "\n".join(b)
        tz = re.findall(r"(\\tikzset\{.*?\}%)", body, re.S)[0]
        pics = re.findall(r"(\\begin\{tikzpicture\}.*?\\end\{tikzpicture\})", body, re.S)
        for nm, p in zip(["fig1-7","fig1-8"], pics):
            (out/f"{nm}.tex").write_text(pre % (tvb, macros) + "\\centering\n" + tz + "\n" + p + post)
        continue
    (out/f"{name}.tex").write_text(pre % (tvb, macros) + clean(b) + post)
