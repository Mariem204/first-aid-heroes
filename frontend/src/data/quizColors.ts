/** Couleurs « autocollant » des quiz : fond pastel, couleur vive et ombre. */
export type QuizColor = { soft: string; strong: string; shade: string }

const quizColors: QuizColor[] = [
  { soft: '#ffe0d9', strong: '#ef5b4c', shade: '#c23a2e' },
  { soft: '#ffedb0', strong: '#eda31b', shade: '#b97609' },
  { soft: '#d8f3cd', strong: '#4aa84a', shade: '#2f7a33' },
  { soft: '#ecdfff', strong: '#9264d8', shade: '#6b41ac' },
  { soft: '#ffdcec', strong: '#e0609a', shade: '#b03d74' },
  { soft: '#ccf2e8', strong: '#22a08a', shade: '#127264' },
]

export function getQuizColor(index: number) {
  return quizColors[((index % quizColors.length) + quizColors.length) % quizColors.length]
}
