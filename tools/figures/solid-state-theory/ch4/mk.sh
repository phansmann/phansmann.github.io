#!/bin/bash
# usage: mk.sh name startline endline
SRC=${NOTES:?set NOTES to the notes folder}
n=$1
{
cat <<'PRE'
\documentclass[11pt]{article}
\usepackage[a4paper,textwidth=15.5cm,textheight=24cm]{geometry}
\usepackage[usenames,svgnames,table]{xcolor}
\usepackage{amsmath,amssymb}
\usepackage{physics}
\usepackage{dsfont}
\usepackage{tikz}
\usetikzlibrary{arrows.meta,math,backgrounds,calc,angles,quotes}
\pagestyle{empty}
PRE
echo "\\input{$SRC/Colors.tex}"
echo '\begin{document}'
sed -n "$2,$3p" $SRC/Contents/Part4.tex
echo '\end{document}'
} > $n.tex
pdflatex -interaction=nonstopmode $n.tex > /dev/null || { grep -n "^!" -A3 $n.log; exit 1; }
pdfcrop --margins 4 $n.pdf $n-c.pdf > /dev/null
pdftocairo -svg $n-c.pdf $n.svg
pdftocairo -png -r 110 -singlefile $n-c.pdf $n-prev
ls -la $n.svg
