import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { subjects } from '../src/courses.ts'
import { olLessons, subjectSi, units, workbook } from '../src/ol/index.ts'
import { writtenTask } from '../src/ol/practice.ts'
import { escape, font } from './ol-handouts.mjs'

// Balance the last page so no page has just one question.
function paginate(rows, size) {
  const count = Math.ceil(rows.length / size)
  const boundary = (i) => Math.ceil((i * rows.length) / count)
  return Array.from({ length: count }, (_, i) => rows.slice(boundary(i), boundary(i + 1)))
}

function block(l, key) {
  const task = writtenTask(l.id)
  const index = key ? 2 : 0
  return `<article data-no="${units[l.id].number}">
    <h2>${escape(l.title)} &nbsp; / &nbsp; <span lang="si">${escape(units[l.id].titleSi)}</span></h2>
    <div class="pair"><div>${escape(task[index])}</div><div lang="si">${escape(task[index + 1])}</div></div>
  </article>`
}

async function produce(page, subject, grade) {
  const id = subject.id
  const accent = { science: '#00685f', math: '#174ba5', history: '#8c3d24' }[id]
  const lessons = olLessons.filter((l) => l.subject === id && l.grade === grade)
  const practice = paginate(lessons, 3)
  const keyStart = practice.length + 1
  const sheets = [...practice, ...paginate(lessons, 4)].map((rows, i) => {
    const key = i >= practice.length
    return `<main class="${key ? 'answers' : 'practice'}">
      <header><h1>${subject.name} &nbsp; <span lang="si">${subjectSi[id]}</span></h1>
      <strong>${key ? 'Sample answers &nbsp; / &nbsp; ආදර්ශ පිළිතුරු' : 'Practice &nbsp; / &nbsp; අභ්‍යාස'}</strong></header>
      <section style="grid-template-rows:repeat(${rows.length},minmax(0,1fr))">
        ${rows.map((l) => block(l, key)).join('')}
      </section>
    </main>`
  })
  // Chrome shapes Sinhala text using the same embedded font as the lesson handouts.
  await page.setContent(`<!doctype html><meta charset="utf-8">
    <style>
      @font-face{font-family:Si;src:url(data:font/woff2;base64,${font});font-weight:100 900}
      @page{size:A4;margin:0}
      *{box-sizing:border-box} body{margin:0;font:16px/1.5 Arial,Si,sans-serif;color:#172d43}
      main{width:210mm;height:295mm;padding:17mm 14mm 13mm;break-after:page;display:flex;flex-direction:column}
      header{display:flex;justify-content:space-between;align-items:center;height:20mm;color:${accent}}
      h1{font-size:25px;line-height:1.4} span[lang=si]{font-size:.89em}
      section{flex:1;display:grid;min-height:0} article{padding-top:15px}
      h2{font-size:17px;margin:0 0 10px 42px;color:${accent}}
      .pair{display:grid;grid-template-columns:1fr 1.1fr;gap:26px;text-wrap:pretty}
      .pair [lang=si]{font-size:.92em;line-height:1.72}
    </style>${sheets.join('')}`)
  const layout = await page.evaluate(async () => {
    await document.fonts.ready
    return [...document.querySelectorAll('main')].map((sheet) => {
      const top = sheet.getBoundingClientRect().top
      return [...sheet.querySelectorAll('article')].map((item) => {
        const pair = item.querySelector('.pair')
        const space = () => item.getBoundingClientRect().bottom - pair.getBoundingClientRect().bottom
        const reserve = sheet.classList.contains('answers') ? 12 : 83
        for (let size = 16; space() < reserve && size >= 14; size -= 0.5)
          pair.style.fontSize = size + 'px'
        if (space() < reserve || item.scrollWidth > item.clientWidth)
          throw Error('Check layout at ' + item.querySelector('h2').textContent)
        const rect = item.getBoundingClientRect()
        return [
          item.dataset.no,
          rect.top - top,
          pair.getBoundingClientRect().bottom - top,
          rect.bottom - top,
        ]
      })
    })
  })
  const file = workbook(id, grade)
  await page.pdf({ path: '.tmp/workbooks/' + file, preferCSSPageSize: true, printBackground: true })
  execFileSync(process.env.PYTHON || 'python', ['scripts/workbook.py'], {
    input: JSON.stringify({ file, layout, accent, grade, keyStart, subject: subject.name }),
    stdio: ['pipe', 'inherit', 'inherit'],
  })
}

mkdirSync('.tmp/workbooks', { recursive: true })
mkdirSync('public/study', { recursive: true })
const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' })
try {
  const page = await browser.newPage()
  await page.emulateMedia({ media: 'print' })
  for (const s of subjects.filter((s) => subjectSi[s.id]))
    for (const grade of [10, 11]) await produce(page, s, grade)
} finally {
  await browser.close()
}
