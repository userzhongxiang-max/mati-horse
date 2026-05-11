import { questions } from '../data/questions'
import { results } from '../data/results'

export const STORAGE_KEYS = {
  answers: 'mag16_answers',
  currentIndex: 'mag16_current_index',
  result: 'mag16_result'
}

export const scoreKeys = ['rush', 'lie', 'noisy', 'hidden', 'crazy', 'pretend', 'boom', 'cold']

export const dimensions = [
  {
    id: 'action',
    leftKey: 'rush',
    rightKey: 'lie',
    leftCode: '冲',
    rightCode: '躺',
    leftTitle: '开冲马',
    rightTitle: '躺尸马',
    leftDesc: '遇事先动起来，边跑边想。',
    rightDesc: '不是不想做，是灵魂正在加载。'
  },
  {
    id: 'social',
    leftKey: 'noisy',
    rightKey: 'hidden',
    leftCode: '吵',
    rightCode: '消',
    leftTitle: '显眼马',
    rightTitle: '消失马',
    leftDesc: '群聊气氛组，现实弹幕机。',
    rightDesc: '社交电量低，擅长人间蒸发。'
  },
  {
    id: 'mind',
    leftKey: 'crazy',
    rightKey: 'pretend',
    leftCode: '癫',
    rightCode: '装',
    leftTitle: '发疯马',
    rightTitle: '装稳马',
    leftDesc: '脑洞起飞，精神状态随机刷新。',
    rightDesc: '内心已经地震，表面还在“嗯嗯好的”。'
  },
  {
    id: 'mood',
    leftKey: 'boom',
    rightKey: 'cold',
    leftCode: '炸',
    rightCode: '冷',
    leftTitle: '炸毛马',
    rightTitle: '冷脸马',
    leftDesc: '情绪来得快，反应也快。',
    rightDesc: '外表淡定，情绪折叠，懒得解释。'
  }
]

export function createEmptyScores() {
  return scoreKeys.reduce((scores, key) => {
    scores[key] = 0
    return scores
  }, {})
}

export function readStoredJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function calculateScores(answers) {
  const scores = createEmptyScores()

  answers.forEach((optionIndex, questionIndex) => {
    const option = questions[questionIndex]?.options?.[optionIndex]

    if (!option) {
      return
    }

    Object.entries(option.score).forEach(([key, value]) => {
      scores[key] += value
    })
  })

  return scores
}

export function getResultCode(scores) {
  return dimensions
    .map((dimension) =>
      scores[dimension.leftKey] >= scores[dimension.rightKey]
        ? dimension.leftCode
        : dimension.rightCode
    )
    .join('')
}

export function getDimensionBreakdown(scores) {
  return dimensions.map((dimension) => {
    const leftScore = scores[dimension.leftKey] || 0
    const rightScore = scores[dimension.rightKey] || 0
    const total = leftScore + rightScore || 1
    const winnerIsLeft = leftScore >= rightScore
    const leftPercent = Math.round((leftScore / total) * 100)

    return {
      ...dimension,
      leftScore,
      rightScore,
      leftPercent,
      rightPercent: 100 - leftPercent,
      winnerCode: winnerIsLeft ? dimension.leftCode : dimension.rightCode,
      winnerTitle: winnerIsLeft ? dimension.leftTitle : dimension.rightTitle,
      winnerDesc: winnerIsLeft ? dimension.leftDesc : dimension.rightDesc
    }
  })
}

export function calculateResult(answers) {
  const scores = calculateScores(answers)
  const code = getResultCode(scores)

  return {
    code,
    scores,
    result: results[code],
    dimensions: getDimensionBreakdown(scores)
  }
}

export function createMentalIndex() {
  return Math.floor(Math.random() * 25) + 75
}
