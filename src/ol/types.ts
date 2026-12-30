// One marked recall term per language in each pair. Keep the order of the English and Sinhala terms aligned.
export type Chapter = [
  id: string,
  title: string,
  sinhala: string,
  principle: string,
  principleSi: string,
  explanation: string,
  explanationSi: string,
  example: string,
  exampleSi: string,
]
