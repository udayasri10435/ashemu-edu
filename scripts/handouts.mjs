import { chromium } from '@playwright/test'
import { subjects, lessons, exams } from '../src/courses.ts'
import { maxMarks } from '../src/core.ts'
import { mkdirSync } from 'node:fs'
import { units } from '../src/ol/index.ts'
import { olHandout } from './ol-handouts.mjs'
const onlyOL = process.argv.includes('--ol')
mkdirSync('public/study', { recursive: true })
const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' })
const page = await browser.newPage()
async function pdf(s, title, content, file) {
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>
body{font:16px/1.6 'Segoe UI',sans-serif;color:#122952;margin:0}header{color:#1459ec;font-weight:bold;border-bottom:2px solid;padding-bottom:14px;letter-spacing:1px}
h1{line-height:1.1;margin:12px 0 26px;letter-spacing:-1px}h3,strong{color:#154aba}section{break-inside:avoid;margin:0 0 16px}aside{padding:16px;background:#edf5ff;border-left:4px solid #219fee;margin-bottom:24px}footer{font-size:12px;color:#63738e;margin-top:30px}</style>
<header>ASHEMU &nbsp; / &nbsp; ACHIEVE YOUR GOAL</header><p>${s.level} &nbsp; · &nbsp; ${s.name}</p><h1>${title}</h1>${content}
<footer>Independent revision material &nbsp; · &nbsp; © 2026 Ashemu Studio. All Rights Reserved.</footer>`)
  await page.pdf({
    path: 'public/study/' + file,
    format: 'A4',
    margin: { top: '18mm', bottom: '18mm', left: '19mm', right: '19mm' },
    printBackground: true,
  })
}
for (const s of subjects) {
  for (const l of lessons.filter((l) => l.subject === s.id)) {
    const exam = exams.find((x) => x.id === l.id)
    if (units[l.id]) {
      await olHandout(page, s, l, exam)
      continue
    }
    if (onlyOL) continue
    await pdf(
      s,
      l.title,
      'Grade ' +
        l.grade +
        '<p>' +
        l.note +
        '</p><aside>' +
        l.diagram +
        '</aside><h3>Worked example</h3>' +
        l.example +
        '<h3>Test yourself</h3>' +
        exam.questions
          .slice(0, 2)
          .map((q) => '<p>' + q.prompt + '<br>' + (q.options || []).join(' &nbsp; / &nbsp; ') + '</p>')
          .join('') +
        '<h3>Answers</h3>' +
        exam.questions
          .slice(0, 2)
          .map((q) => q.answer.split('|')[0])
          .join(' &nbsp; · &nbsp; '),
      l.pdf,
    )
  }
  if (onlyOL) continue
  const exam = exams.find((x) => x.id === s.id)
  for (const key of [false, true])
    await pdf(
      s,
      key ? 'Revision answer key' : 'Revision paper',
      '<aside>20 minutes &nbsp; · &nbsp; 10 marks &nbsp; · &nbsp; Answer all questions on separate paper.</aside>' +
        exam.questions
          .map(
            (q, i) =>
              '<section><strong>' +
              (i + 1) +
              '. ' +
              q.topic +
              ' (' +
              maxMarks(q) +
              ')</strong><br>' +
              (key
                ? q.answer.replaceAll('|', ' / ') + '<br>' + q.why
                : q.prompt + '<br>' + (q.options || []).join(' &nbsp; / &nbsp; ')) +
              '</section>',
          )
          .join(''),
      s.id + (key ? '-key' : '') + '.pdf',
    )
}
await browser.close()
