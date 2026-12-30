import { subjects, lessons } from './courses.ts'
import type { Paper } from './core.ts'
import { subjectSi, units, workbook } from './ol/index.ts'
const external = [
  ['math', '2024', 'English', '68016', '1/eol_mat_pp_p12_ans_2024.pdf'],
  ['math', '2019', 'Sinhala', '5364', '1/SM_Math_I%2CII%20pp_2019.PDF'],
  ['science', '2019', 'Sinhala', '9390', '1/SM_Sci_I%2CII%20pp_2019.pdf'],
  ['english', '2019', 'English', '4739', '1/GCE-OL-English-Paper-with-Answers-%E2%80%93-2019.pdf'],
  ['ict', '2019', 'Sinhala', '8846', '1/SM_ICT_I%2CII%20pp_2019.pdf'],
  ['sinhala', '2019', 'Sinhala', '9701', '1/SM_Sin_I%2CII%20pp_2019.pdf'],
  ['history', '2019', 'Sinhala', '4076', '3/2019-OL-History-Past-Paper-Sinhala-Medium.pdf'],
  ['buddhism', '2019', 'English', '46155', '1/EM_Bud_I%2CII%20pp_2019.PDF'],
  ['business', '2019', 'Sinhala', '7720', '1/SM_Bus_I%2CII%20pp_2019.pdf'],
  ['geo', '2019', 'Sinhala', '10041', '1/SM_Geo_I%2CII%20pp_2019.pdf'],
  ['geo', '2019', 'English', '46198', '1/EM_Geo_I%2CII%20pp_2019.PDF'],
  ['health', '2019', 'Sinhala', '10157', '1/SM_Hea_I%2CII%20pp_2019.pdf'],
  ['health', '2019', 'English', '46265', '1/EM_Hea_I%2CII%20pp_2019.PDF'],
  ['tamil', '2020', 'Tamil', '11429', '1/2020-GCE-OL-Tamil-Language.pdf'],
  ['combined', '2019', 'Sinhala', '5175', '1/Com%20Math_I%2CII%20pp_2019_AL.PDF'],
  ['combined', '2020', 'Sinhala', '5159', '1/combine%20maths%20i.pdf'],
  ['physics', '2019', 'Sinhala', '4561', '1/Phy_I%2CII%20pp_2019_AL.PDF'],
  ['physics', '2024', 'English', '51563', '1/eal_phy_pp_p12_ans_2024.pdf'],
  ['physics', '2024', 'Sinhala', '51658', '1/sal_phy_pp_p12_ans_2024.pdf'],
  ['chem', '2019', 'Sinhala', '5064', '1/Chem_I%2CII%20pp_2019_AL.PDF'],
  ['chem', '2020', 'Sinhala', '5058', '1/chemistry%20i.pdf'],
  ['bio', '2019', 'Sinhala', '3907', '2/Bio_I%2CII%20pp_2019_AL.PDF'],
  ['accounting', '2020', 'Sinhala', '5340', '1/accounting%20i.pdf'],
  ['bs', '2019', 'Sinhala', '5606', '1/Buss_I%2CII%20pp_2019_AL.PDF'],
  ['econ', '2019', 'Sinhala', '6157', '1/Econ_I%2CII%20pp_2019_AL.pdf'],
  ['econ', '2020', 'Sinhala', '6085', '1/economics%20i.pdf'],
  ['alsin', '2024', 'Sinhala', '51524', '2/sal_sin_pp_p12_ans_2024.pdf'],
  ['politics', '2019', 'Sinhala', '8538', '1/Poli%20Sci_I%2CII%20pp_2019_AL.PDF'],
  ['algeo', '2024', 'English', '51487', '1/eal_geo_pp_p12_ans_2024.pdf'],
  ['alhist', '2019', 'Sinhala', '7239', '1/His_I%2CII%20pp_2019_AL.PDF'],
  ['media', '2020', 'Sinhala', '7897', '1/communication%20%20media%20studies%20ii.pdf'],
  ['et', '2019', 'Sinhala', '5662', '1/Eng%20Tech_I%2CII%20pp_2019_AL.PDF'],
  ['sft', '2019', 'Sinhala', '5839', '1/Sci%20for%20tech_%20I%2CII%20pp%202019%20AL.PDF'],
  ['sft', '2024', 'English', '51502', '1/eal_sci_tec_pp_p12_2024.pdf'],
  ['alict', '2019', 'Sinhala', '3738', '2/ICT_I%2CII%20pp_2019_AL.PDF'],
]
export const papers: Paper[] = external.map(([subject, year, language, id, file]) => ({
  id,
  subject,
  year,
  language,
  type: 'Past paper',
  title:
    'G.C.E. ' +
    year +
    (file.includes('_ans_')
      ? ' with answers'
      : year === '2020' && id !== '11429'
        ? ' · Paper ' + (id === '7897' ? 'II' : 'I')
        : ''),
  source: 'Ministry of Education · e-thaksalawa',
  file: 'https://e-thaksalawa.moe.gov.lk/lcms/pluginfile.php/' + id + '/mod_resource/content/' + file,
}))
papers.push({
  id: '43334',
  subject: 'civic',
  year: '2020',
  language: 'English',
  type: 'Past paper',
  title: 'G.C.E. 2020 · Papers I & II',
  source: 'Ministry of Education · e-thaksalawa',
  file: 'https://e-thaksalawa.moe.gov.lk/lcms/mod/resource/view.php?id=43334',
})
for (const paper of [...papers]) {
  if (paper.file.includes('_ans_'))
    papers.push({
      ...paper,
      id: paper.id + 'ms',
      type: 'Marking scheme',
      title: paper.year + ' · Included with paper',
    })
}
for (const s of subjects) {
  const subject = s.id,
    source = 'Ashemu Studio',
    year = '',
    language = 'English'
  for (const l of lessons.filter((l) => l.subject === subject))
    papers.push({
      id: l.id,
      subject,
      year,
      language: units[l.id] ? 'English & Sinhala' : language,
      source,
      type: 'Study notes',
      file: l.pdf!,
      title: units[l.id] ? 'Grade ' + l.grade + ' · ' + l.title + ' · ' + units[l.id].titleSi : l.title,
    })
  if (subjectSi[subject]) {
    for (const grade of [10, 11]) {
      papers.push({
        id: subject + '-workbook-' + grade,
        subject,
        year,
        language: 'English & Sinhala',
        source,
        type: 'Study notes',
        file: workbook(subject, grade),
        title:
          'Grade ' +
          grade +
          ' · ' +
          s.name +
          ' workbook with answers · ' +
          subjectSi[subject] +
          ' වැඩපොත සහ පිළිතුරු',
      })
    }
  }
  papers.push(
    {
      id: subject + '-model',
      subject,
      year,
      language,
      source,
      type: 'Model paper',
      file: subject + '.pdf',
      title: 'Revision paper',
    },
    {
      id: subject + '-key',
      subject,
      year,
      language,
      source,
      type: 'Marking scheme',
      file: subject + '-key.pdf',
      title: 'Revision answer key',
    },
  )
}
