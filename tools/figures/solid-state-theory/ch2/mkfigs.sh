#!/bin/bash
S=${NOTES:?set NOTES to the notes folder}/Contents/Part1.tex
mk() { { cat pre.tex; cat "$2"; printf '%s\n' '\end{document}'; } > $1.tex; }
sed -n '1657,1697p' $S > b1.tex; mk fig2-1 b1.tex
sed -n '1785,1803p' $S > b2.tex; mk fig2-2 b2.tex
for pair in "3 1839 1861 1866 1902" "4 1941 1956 1961 1995" "5 2038 2062 2067 2107"; do set -- $pair
  { printf '%s\n' '\begin{minipage}[b]{4.6cm}\centering'; sed -n "$2,$3p" $S; printf '%s\n' '\end{minipage}\hspace{0.6cm}%' '\begin{minipage}[b]{9.6cm}\centering'; sed -n "$4,$5p" $S; printf '%s\n' '\end{minipage}'; } > b$1.tex; mk fig2-$1 b$1.tex; done
sed -n '2131,2153p' $S > b6.tex; mk fig2-6 b6.tex
for i in 1 2 3 4 5 6; do pdflatex -interaction=nonstopmode -halt-on-error fig2-$i.tex > /dev/null || { echo FAIL $i; grep -A5 "^!" fig2-$i.log; }; done
