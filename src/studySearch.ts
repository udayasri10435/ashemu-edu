// Match keyboard input such as H2SO4 against H₂SO₄, and Sinhala with or without joiners.
export function normalize(text: string) {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u200b-\u200d]/g, '')
    .replace(/[’‘]/g, "'")
    .replace(/[−–]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
}

// Students often type E=mc^2 for an expression printed as E = mc².
export function formulaKey(text: string) {
  return normalize(text).replace(/[\s^]/g, '')
}
