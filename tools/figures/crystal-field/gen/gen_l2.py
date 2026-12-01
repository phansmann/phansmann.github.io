s=open('solids.txt').read().split('% ')
blocks={}
for b in s[1:]:
    head,_,body=b.partition('\n'); blocks[head.split(':')[0]]=body
hdr=r"""% target: content/education/atoms-and-ions-in-lower-symmetry/02-point-groups/l2-point-groups.svg
\documentclass[border=4pt]{standalone}
\input{figstyle}
% Figure 1 of lesson 02: point groups of the first kind, C3, D4, T, O, with principal axes.
% Orthographic view from polar angle 72 deg, azimuth 118 deg (tikz-3dplot convention).
% Hidden edges were determined from the outward face normals (face visible if n.v > 0,
% v = (sin t sin p, -sin t cos p, cos t)), back edges are dashed.
% C3: pyramid of height 2 on an equilateral triangle (circumradius 1).
% D4: square prism 1.24 x 1.24 x 1.7.  T: regular tetrahedron (edge sqrt(3)*1.05).
% O: regular octahedron (vertices at distance 1, turned by 40 deg about z).
\tdplotsetmaincoords{72}{118}
\tikzset{
  solidfill/.style={fill=fblue!9},
  front/.style={black!85, line width=0.7pt},
  back/.style={black!55, dashed, line width=0.5pt},
  axin/.style={fred, dashed, line width=0.9pt},
  axout/.style={fred, line width=0.9pt, -{Stealth[length=2.6mm]}},
  axlab/.style={fred, right, font=\large},
  name/.style={font=\large},
}
\begin{document}
\begin{tikzpicture}[scale=1.15]
"""
def panel(x, key, axfrom, axto, axtop, lab, name, below=None):
    out=[rf"% ---- {key}", rf"\begin{{scope}}[xshift={x}cm]", r"\begin{scope}[tdplot_main_coords]", blocks[key].strip()]
    out.append(rf"\draw[axin] (0,0,{axfrom}) -- (0,0,{axto});")
    out.append(rf"\draw[axout] (0,0,{axto}) -- (0,0,{axtop}) node[axlab] {{${lab}$}};")
    if below is not None:
        out.append(rf"\draw[fred, line width=0.9pt] (0,0,{axfrom}) -- (0,0,{below});")
    out.append(r"\end{scope}")
    out.append(rf"\node[name] at (0,-1.6) {{${name}$}};")
    out.append(r"\end{scope}")
    return "\n".join(out)
body=[panel(0,'C3 pyramid',0,2.0,2.5,'C_3','C_3'),
      panel(3.1,'D4 prism',0,1.7,2.25,'C_4','D_4'),
      panel(6.2,'T tetrahedron',0,1.485,2.05,'C_3','T'),
      panel(9.3,'O octahedron',-1,1,1.6,'C_4','O',below=-1.35)]
open(__import__('os').path.join(__import__('os').path.dirname(__file__), '..', 'l2-point-groups.tex'),'w').write(hdr+"\n".join(body)+"\n\\end{tikzpicture}\n\\end{document}\n")
