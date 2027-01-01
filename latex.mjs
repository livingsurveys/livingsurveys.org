import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { articles, date, hash } from './collection.mjs';

const tex = String.raw;
const special = {
  '\\': '\\textbackslash{}',
  '~': '\\textasciitilde{}',
  '^': '\\textasciicircum{}',
  '<': '\\textless{}',
  '>': '\\textgreater{}',
  '−': '\\ensuremath{-}',
};
function escape(s) {
  return s.replace(/[\\&_%$#{}~^<>−]/g, (c) => special[c] || '\\' + c);
}
function inline(s) {
  return s
    .split(/(\x60[^\x60]+\x60|\[\d+\])/g)
    .map((part, i) => {
      if (i % 2 === 0)
        return escape(part).replace(/(Figure|Section|Table|Equation) (\d+)/g, '$1~$2');
      const number = part.slice(1, -1);
      if (part[0] === '[') return '\\hyperlink{ref' + number + '}{[' + number + ']}';
      return '\\texttt{' + escape(number) + '}';
    })
    .join('');
}
function table({ columns, rows, caption, wide, targets }) {
  const env = wide ? 'table*' : 'table';
  const position = wide ? 't' : 'htb';
  const spec = targets
    ? 'L{.182\\linewidth}L{.093\\linewidth}YYY'
    : columns.length === 3
      ? 'L{.248\\linewidth}L{.329\\linewidth}Y'
      : 'Y'.repeat(columns.length);
  const heading = columns.map((c) => '\\textbf{' + escape(c) + '}').join(' & ');
  const line = (row, i) =>
    row
      .map((cell, j) =>
        j === 0 && targets ? tex`\hyperlink{study-${targets[i]}}{${inline(cell)}}` : inline(cell),
      )
      .join(' & ') + ' \\\\';
  return tex`\begin{${env}}[${position}]
\caption[]{${inline(caption)}}
\centering\fontsize{8.3}{10.25}\selectfont
\setlength{\tabcolsep}{3pt}\renewcommand{\arraystretch}{1.13}
\begin{tabularx}{\linewidth}{@{}${spec}@{}}
\toprule
${heading}\\
\midrule
${rows.map(line).join('\n\\addlinespace[2.5pt]\n')}
\bottomrule
\end{tabularx}
\end{${env}}`;
}
function figure({ steps, caption }) {
  const parts = steps.map(
    (s, i) => tex`\node[stage] (s${i}) at (0,${-i * 1.2}) {\textbf{${escape(s.title)}}};
\node[description] at (1.74,${-i * 1.2}) {${inline(s.detail)}};
${i ? tex`\draw[-{Stealth[length=1.6mm]},ink,semithick] (s${i - 1}) -- (s${i});` : ''}`,
  );
  return tex`\begin{figure}[htb]
\centering
\begin{tikzpicture}[stage/.style={font=\sffamily\fontsize{8.2}{9.8}\selectfont,draw=ink!55,fill=shade,minimum height=.84cm,text width=2.88cm,align=center,inner xsep=2pt},description/.style={anchor=west,inner sep=0pt,font=\fontsize{8.65}{10.1}\selectfont,text width=5.22cm,align=left}]
${parts.join('\n')}
\end{tikzpicture}
\caption[]{${inline(caption)}}
\Description{${escape(steps.map((s) => s.title + '. ' + s.detail).join(' '))}}
\end{figure}`;
}
function block(b) {
  if (typeof b === 'string') return inline(b) + '\\par';
  if (b.study)
    return tex`\smallskip\noindent\hypertarget{study-${b.study}}{\textbf{${escape(b.name)}}}~${inline(b.text)}\par`;
  if (b.equation) {
    const math = escape(b.equation)
      .replaceAll('∩', '\\cap')
      .replaceAll('∪', '\\cup')
      .replaceAll('≥', '\\geq')
      .replaceAll('max(', '\\max(');
    return tex`\[${math}\]`;
  }
  if (b.heading) return tex`\subsection{${escape(b.heading)}}`;
  if (b.table) return table(b.table);
  if (b.figure) return figure(b.figure);
  if (b.code && !b.code.includes('\\end'))
    return tex`\par\smallskip\noindent\begin{minipage}{\linewidth}
\begin{lstlisting}
${b.code}
\end{lstlisting}
\end{minipage}\par`;
  throw new Error('Invalid survey block');
}
function reference(r, i) {
  // Hyperref reads a literal tilde in a URL. A text glyph macro leaves braces in the PDF link.
  const url = r.url.split('~').map(escape).join('~');
  const authors = r.authors.length ? escape(r.authors.join(', ')) + '. ' : '';
  const venue = r.venue === 'arXiv preprint' ? 'arXiv ' + r.url.split('/').at(-1) : r.venue;
  const year = r.year ? r.year + '. ' : '';
  const title = escape(r.title) + (/[.!?]$/.test(r.title) ? '' : '.');
  return tex`\item[\hypertarget{ref${i + 1}}{[${i + 1}]}] ${authors}${year}\href{${url}}{${title}} \emph{${escape(venue)}}.`;
}
function source(a) {
  const title = escape(a.title);
  const revised = date(a.date);
  const credit = escape(a.editors.map((e) => e.given + ' ' + e.family).join(', '));
  return tex`\documentclass[sigconf,nonacm,screen]{acmart}
\usepackage{tikz,tabularx,listings,balance,refcount}
\usetikzlibrary{arrows.meta}
\settopmatter{printacmref=false,printccs=false,printfolios=true}
\setcopyright{none}
\definecolor{ink}{HTML}{233A49}
\definecolor{shade}{HTML}{F1F3F5}
\newcolumntype{L}[1]{>{\raggedright\arraybackslash}p{#1}}
\newcolumntype{Y}{>{\raggedright\arraybackslash}X}
\lstset{language=SQL,basicstyle=\ttfamily\fontsize{8.6}{10.4}\selectfont,keywordstyle=\bfseries,
columns=fullflexible,keepspaces=true,backgroundcolor=\color{shade},frame=tb,
framerule=.35pt,framesep=4pt,xleftmargin=4pt,xrightmargin=4pt,showstringspaces=false}
\hypersetup{pdftitle={${title}},pdfauthor={},pdfsubject={Living Surveys, edited by ${credit}. Last updated ${revised}},colorlinks=true,urlcolor=ink,linkcolor=ink}
\fancypagestyle{survey}{\fancyhf{}
\fancyhead[L]{\small\sffamily ${title}}
\fancyhead[R]{\small\sffamily ${revised}\qquad\textbf{\thepage}}
\renewcommand{\headrulewidth}{.35pt}\renewcommand{\footrulewidth}{0pt}}
\setlength{\emergencystretch}{1.35em}
\setlength{\textfloatsep}{10pt plus 2pt minus 1pt}
\setlength{\intextsep}{10pt plus 2pt minus 1pt}
\renewcommand{\topfraction}{.89}
\renewcommand{\bottomfraction}{.83}
\renewcommand{\textfraction}{.09}
\setcounter{topnumber}{3}
% Balance only the last page. A bibliography can span several complete pages.
\AddToHook{shipout/after}{%
  \ifnum\getpagerefnumber{survey-end}=\numexpr\value{page}+1\relax\balance\fi}
\begin{document}
\hypersetup{urlcolor=ink,linkcolor=ink,citecolor=ink}
\pagestyle{survey}
\raggedbottom
\twocolumn[{
  \noindent{\small\sffamily\bfseries LIVING SURVEYS\hfill
   \normalfont\small\sffamily Last updated ${revised}}\par
  \vspace{4pt}\hrule height .65pt
  \vspace{12pt}
  \begin{center}
   {\sffamily\bfseries\fontsize{21}{24}\selectfont ${title}\par}
  \end{center}
  \vspace{5pt}
  \begin{minipage}{\textwidth}
  \leftskip=15pt\rightskip=15pt
  \fontsize{9.6}{12.2}\selectfont
  \noindent\textbf{Abstract.}\enspace ${inline(a.abstract)}\par
  \vspace{5pt}
  \noindent\textbf{Keywords.}\enspace ${a.keywords.map(escape).join(', ')}\par
  \end{minipage}
  \par\vspace{11pt}\hrule height .35pt\vspace{9pt}
}]
\thispagestyle{empty}
\begingroup
\renewcommand{\thefootnote}{}
\footnotetext{\emph{Edited by} ${credit}.\par
\noindent\emph{AI disclosure.} ${escape(a.aiDisclosure)}}
\endgroup
${a.sections
  .map(
    (s) => tex`\section{${escape(s.title)}}
${s.blocks.map(block).join('\n\n')}`,
  )
  .join('\n\n')}
${a.disclosure ? tex`\smallskip{\raggedright\noindent\emph{Editorial disclosure.} ${escape(a.disclosure)}\par}` : ''}
\section*{References}
\begingroup
\raggedright\fontsize{8.3}{9.85}\selectfont\interlinepenalty=500
\begin{list}{}{\setlength{\leftmargin}{17pt}\setlength{\labelwidth}{15pt}\setlength{\labelsep}{2pt}\setlength{\parsep}{0pt}\setlength{\itemsep}{1.4pt minus 0.55pt}}
${a.references.map(reference).join('\n')}
\end{list}\label{survey-end}
\endgroup
\end{document}
`;
}

function compile(article) {
  const cwd = mkdtempSync(join(tmpdir(), 'ls-typeset-'));
  try {
    writeFileSync(join(cwd, 'survey.tex'), source(article));
    const args = ['--untrusted', 'survey.tex'];
    if (process.env.SURVEY_TEX_ONLINE !== '1') args.unshift('--only-cached');
    const result = spawnSync('tectonic', args, { cwd, encoding: 'utf8', maxBuffer: 8_000_000 });
    const log = result.stdout + '\n' + result.stderr;
    if (result.status !== 0) throw new Error(result.error?.message || log.slice(-1600));
    const errors = log
      .split('\n')
      .filter((l) => /Overfull \\[hv]box|Missing character:|undefined references/.test(l));
    if (errors.length) throw new Error(errors.join('\n'));
    const pdf = readFileSync(join(cwd, 'survey.pdf'));
    const record = {
      date: article.date,
      contentSha256: hash(JSON.stringify(article)),
      pdfSha256: hash(pdf),
    };
    return { slug: article.slug, pdf, record };
  } finally {
    rmSync(cwd, { force: true, recursive: true });
  }
}

// Compile both before replacing either existing publication.
const prepared = (await articles()).map(compile);
for (const { slug, pdf, record } of prepared) {
  mkdirSync(slug, { recursive: true });
  writeFileSync(join(slug, 'survey.pdf'), pdf);
  writeFileSync(join(slug, 'publication.json'), JSON.stringify(record, null, 2) + '\n');
}
