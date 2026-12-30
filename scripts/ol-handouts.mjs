import { readFileSync } from 'node:fs'
import { labels, units, subjectSi } from '../src/ol/index.ts'
export const font = readFileSync(
  'node_modules/@fontsource-variable/noto-sans-sinhala/files/noto-sans-sinhala-sinhala-wght-normal.woff2',
).toString('base64')
export const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const format = (s) => escape(s).replace(/\[([^\]]+)\]/, '<b>$1</b>')
export async function olHandout(page, subject, lesson, exam) {
  const u = units[lesson.id]
  const accent = { science: '#00685f', math: '#174ba5', history: '#8c3d24' }[lesson.subject]
  const sections = u.pairs
    .map(
      (pair, i) =>
        '<section>' +
        pair
          .map(
            (s, j) =>
              '<div lang="' +
              (j ? 'si' : 'en') +
              '"><h3>' +
              labels[i][j] +
              '</h3>' +
              format(s) +
              '</div>',
          )
          .join('') +
        '</section>',
    )
    .join('')
  const practice = exam.questions
    .map((q) => '<li>' + escape(q.prompt).replace('\n', '<br>') + '</li>')
    .join('')
  const answers = exam.questions
    .map((q, i) => '<span>' + (i + 1) + '. ' + escape(q.answer.split('|')[0]) + '</span>')
    .join('')
  await page.setContent(`<!doctype html><meta charset="utf-8"><title>${escape(lesson.title)}</title>
<style>
@font-face{font-family:Si;src:url(data:font/woff2;base64,${font});font-weight:100 900}
@page{size:A4;margin:0}
*{box-sizing:border-box} body{margin:0;color:#182b43;font:15px/1.55 Arial,Si,sans-serif;--ink:${accent}}
main{padding:13mm 14mm 11mm;width:209mm;height:293mm;display:flex;flex-direction:column}
header,footer{display:flex;justify-content:space-between;align-items:center;color:var(--ink);font-size:13px}
header{border-bottom:3px solid;padding-bottom:13px}header strong{letter-spacing:2px;font-size:18px}
h1{font-size:29px;line-height:1.2;margin:21px 0 4px}h2{font-size:19px;font-weight:600;margin:0 0 15px;color:var(--ink)}
section{display:grid;grid-template-columns:1fr 1.1fr;gap:26px;border-top:1px solid #d4dae4;padding:13px 0}
section [lang=si]{font-size:0.92em;line-height:1.72}
h3{margin:0 0 4px;font-size:1em;color:var(--ink)}b{color:var(--ink)}
aside{padding:15px 18px;background:#f1f5f8;border-left:4px solid var(--ink);margin:8px 0 15px;font-size:0.92em}
ol{padding-left:1.4em;margin:7px 0 0}li{padding:4px}
.key{font-size:.86em;display:flex;flex-wrap:wrap;gap:4px 20px}
footer{margin-top:auto;border-top:1px solid #d4dae4;padding-top:12px;font-size:12px}a{color:inherit}
</style><main>
<header><strong>ASHEMU</strong><span>O/L &nbsp; · &nbsp; ${subject.name} / ${subjectSi[subject.id]} &nbsp; · &nbsp; Grade ${lesson.grade} &nbsp; · &nbsp; Unit ${String(u.number).padStart(2, '0')}</span></header>
<h1>${escape(lesson.title)}</h1><h2 lang="si">${escape(u.titleSi)}</h2>
${sections}
<aside><h3>Fill the gaps &nbsp; / &nbsp; හිස්තැන් පුරවන්න</h3><ol>${practice}</ol></aside>
<h3>Answers &nbsp; / &nbsp; පිළිතුරු</h3><div class="key">${answers}</div>
<footer>Ashemu Studio &nbsp; · &nbsp; Independent revision notes <div>e-thaksalawa &nbsp; <a href="${u.enUrl}">English</a> &nbsp; <a href="${u.siUrl}">සිංහල</a></div></footer>
</main>`)
  await page.evaluate(async () => {
    await document.fonts.ready
    const main = document.querySelector('main')
    for (let size = 15; size >= 12; size -= 0.5) {
      main.style.fontSize = size + 'px'
      const gap =
        main.querySelector('footer').getBoundingClientRect().top -
        main.querySelector('.key').getBoundingClientRect().bottom
      if (gap >= 30) return
    }
    throw new Error('Content does not fit on one page: ' + document.title)
  })
  await page.pdf({ path: 'public/study/' + lesson.pdf, format: 'A4', printBackground: true })
}
