import { getPortraitImageSrc } from './portraitImages'

const POSTER_WIDTH = 1080
const CARD_X = 58
const CARD_Y = 64
const CARD_WIDTH = 964
const INNER_X = 112
const INNER_WIDTH = 856
const CARD_BOTTOM_PADDING = 92

export function isWechatBrowser() {
  return /micromessenger/i.test(navigator.userAgent || '')
}

export async function createResultPoster(payload) {
  const measureCanvas = document.createElement('canvas')
  const measureContext = measureCanvas.getContext('2d')
  const layout = createPosterLayout(measureContext, payload)
  const portraitImage = await loadPortraitImage(payload)

  const canvas = document.createElement('canvas')
  canvas.width = POSTER_WIDTH
  canvas.height = layout.height

  const ctx = canvas.getContext('2d')
  drawPoster(ctx, payload, layout, portraitImage)

  const blob = await canvasToBlob(canvas)
  const file = new File([blob], `MAG-16-${payload.code}.png`, { type: 'image/png' })
  const dataUrl = canvas.toDataURL('image/png')

  return {
    blob,
    file,
    dataUrl,
    url: URL.createObjectURL(blob)
  }
}

export async function tryNativeImageShare(file, payload) {
  const shareData = {
    files: [file],
    title: `我的 MAG-16 马格：${payload.result.name}`,
    text: `我是 ${payload.code} ${payload.result.name}，今日精神状态指数 ${payload.energy}%`
  }

  if (!navigator.canShare || !navigator.share || !navigator.canShare({ files: [file] })) {
    return false
  }

  await navigator.share(shareData)
  return true
}

export function downloadPoster(url, filename = 'MAG-16-result.png') {
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
}

function createPosterLayout(ctx, payload) {
  const description = Array.isArray(payload.result.description)
    ? payload.result.description
    : [payload.result.description]

  const layout = {
    height: 0,
    headerY: 150,
    kickerY: 264,
    titleY: 368,
    codePillY: 404,
    horseY: 508,
    horseHeight: 642,
    tags: [],
    summary: {},
    description: {},
    energy: {},
    dimensions: {},
    footerY: 0
  }

  let y = layout.horseY + layout.horseHeight + 84

  layout.tags = measureTags(ctx, payload.result.tags, y)
  y += layout.tags.height + 94

  ctx.font = '900 46px "PingFang SC", sans-serif'
  const summaryLines = wrapLines(ctx, payload.result.summary, 744)
  layout.summary = {
    y,
    lines: summaryLines,
    height: Math.max(204, 88 + summaryLines.length * 68 + 54)
  }
  y += layout.summary.height + 92

  ctx.font = '500 32px "PingFang SC", sans-serif'
  const descriptionBlocks = description.map((paragraph, index) => {
    const lines = wrapLines(ctx, paragraph, 744)
    return {
      index,
      lines,
      height: 96 + lines.length * 62 + 58
    }
  })
  layout.description = {
    y,
    blocks: descriptionBlocks,
    titleHeight: 78,
    gap: 34,
    height:
      78 +
      descriptionBlocks.reduce((total, block) => total + block.height, 0) +
      Math.max(0, descriptionBlocks.length - 1) * 34
  }
  y += layout.description.height + 96

  layout.energy = {
    y,
    height: 140
  }
  y += layout.energy.height + 92

  layout.dimensions = {
    y,
    itemHeight: 230,
    gap: 36,
    height: payload.dimensions.length * 230 + Math.max(0, payload.dimensions.length - 1) * 36
  }
  y += layout.dimensions.height + 110

  layout.footerY = y
  layout.height = Math.ceil(layout.footerY + CARD_BOTTOM_PADDING)

  return layout
}

function drawPoster(ctx, payload, layout, portraitImage) {
  drawBackground(ctx, layout.height)
  drawCard(ctx, CARD_X, CARD_Y, CARD_WIDTH, layout.height - CARD_Y * 2, 34)
  drawHeader(ctx, payload, layout)
  drawResult(ctx, payload, layout)
  drawHorse(ctx, payload, INNER_X, layout.horseY, INNER_WIDTH, layout.horseHeight, portraitImage)
  drawTags(ctx, layout.tags)
  drawSummary(ctx, payload, layout.summary)
  drawDescription(ctx, layout.description)
  drawEnergy(ctx, payload, layout.energy)
  drawDimensions(ctx, payload, layout.dimensions)
  drawFooter(ctx, layout)
}

function drawBackground(ctx, height) {
  const bg = ctx.createLinearGradient(0, 0, POSTER_WIDTH, height)
  bg.addColorStop(0, '#f6eee9')
  bg.addColorStop(0.34, '#e8f1ee')
  bg.addColorStop(0.68, '#edf0fb')
  bg.addColorStop(1, '#f4e6ed')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, POSTER_WIDTH, height)

  drawGlow(ctx, 230, 220, 260, 'rgba(139, 184, 176, 0.2)')
  drawGlow(ctx, 900, 420, 340, 'rgba(201, 130, 147, 0.18)')
  drawGlow(ctx, 520, height * 0.52, 460, 'rgba(215, 183, 121, 0.12)')
  drawGlow(ctx, 780, height - 360, 380, 'rgba(126, 122, 161, 0.12)')

  drawHorsePattern(ctx, height)

  ctx.strokeStyle = 'rgba(39,49,58,0.045)'
  ctx.lineWidth = 2
  for (let y = 0; y < height; y += 42) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(POSTER_WIDTH, y)
    ctx.stroke()
  }
}

function drawCard(ctx, x, y, width, height, radius) {
  const gradient = ctx.createLinearGradient(x, y, x + width, y + height)
  gradient.addColorStop(0, 'rgba(255,255,255,0.72)')
  gradient.addColorStop(0.54, 'rgba(255,255,255,0.62)')
  gradient.addColorStop(1, 'rgba(250,247,241,0.72)')

  roundRect(ctx, x, y, width, height, radius)
  ctx.fillStyle = gradient
  ctx.fill()
  ctx.strokeStyle = 'rgba(39,49,58,0.12)'
  ctx.lineWidth = 3
  ctx.stroke()

  roundRect(ctx, x + 22, y + 22, width - 44, height - 44, 22)
  ctx.strokeStyle = 'rgba(39,49,58,0.08)'
  ctx.lineWidth = 2
  ctx.stroke()
}

function drawHorsePattern(ctx, height) {
  ctx.save()
  ctx.fillStyle = 'rgba(39,49,58,0.075)'
  ctx.font = '700 126px Georgia, "Times New Roman", serif'
  ctx.translate(876, 250)
  ctx.rotate(-0.16)
  ctx.fillText('♘', 0, 0)
  ctx.restore()

  ctx.save()
  ctx.fillStyle = 'rgba(39,49,58,0.055)'
  ctx.font = '700 104px Georgia, "Times New Roman", serif'
  ctx.translate(30, height - 260)
  ctx.rotate(0.18)
  ctx.fillText('♘', 0, 0)
  ctx.restore()

  ctx.fillStyle = 'rgba(39,49,58,0.045)'
  for (let y = 360; y < height - 240; y += 220) {
    drawHoof(ctx, 54, y)
    drawHoof(ctx, 990, y + 88)
  }
}

function drawHoof(ctx, x, y) {
  ctx.beginPath()
  ctx.ellipse(x - 8, y, 8, 15, -0.35, 0, Math.PI * 2)
  ctx.ellipse(x + 10, y + 8, 8, 15, -0.35, 0, Math.PI * 2)
  ctx.fill()
}

function drawHeader(ctx, payload, layout) {
  ctx.fillStyle = 'rgba(46,56,66,0.6)'
  ctx.font = '900 30px Arial, sans-serif'
  ctx.fillText('MAG-16 PERSONALITY REPORT', INNER_X, layout.headerY)

  ctx.fillStyle = '#d7b779'
  ctx.textAlign = 'right'
  ctx.fillText(payload.code, 968, layout.headerY)
  ctx.textAlign = 'left'
}

function drawResult(ctx, payload, layout) {
  ctx.fillStyle = '#8bb8b0'
  ctx.font = '900 38px "PingFang SC", sans-serif'
  ctx.fillText('你的马格', INNER_X, layout.kickerY)

  const titleGradient = ctx.createLinearGradient(INNER_X, 288, 820, 372)
  titleGradient.addColorStop(0, '#27313a')
  titleGradient.addColorStop(0.46, '#b97886')
  titleGradient.addColorStop(1, '#5f9690')
  ctx.fillStyle = titleGradient
  ctx.font = '1000 88px "PingFang SC", sans-serif'
  fitText(ctx, payload.result.name, INNER_X, layout.titleY, 820)

  drawPill(ctx, INNER_X, layout.codePillY, 276, 78, payload.code, '#d7b779', 'rgba(215,183,121,0.1)')
}

function drawHorse(ctx, payload, x, y, width, height, portraitImage) {
  const panel = ctx.createLinearGradient(x, y, x + width, y + height)
  panel.addColorStop(0, 'rgba(139,184,176,0.1)')
  panel.addColorStop(0.52, 'rgba(123,118,151,0.12)')
  panel.addColorStop(1, 'rgba(201,130,147,0.12)')
  roundRect(ctx, x, y, width, height, 30)
  ctx.fillStyle = panel
  ctx.fill()
  ctx.strokeStyle = 'rgba(139,184,176,0.18)'
  ctx.lineWidth = 3
  ctx.stroke()

  if (portraitImage) {
    drawImageCover(ctx, portraitImage, x, y, width, height, 30)
  } else {
    drawPortraitFallback(ctx, payload, x, y, width, height)
  }

  const shade = ctx.createLinearGradient(x, y + height * 0.68, x, y + height)
  shade.addColorStop(0, 'rgba(39,49,58,0)')
  shade.addColorStop(1, 'rgba(39,49,58,0.28)')
  roundRect(ctx, x, y, width, height, 30)
  ctx.fillStyle = shade
  ctx.fill()

  drawPill(ctx, x + 30, y + height - 88, 238, 58, payload.code, '#27313a', 'rgba(255,255,255,0.72)')

  ctx.strokeStyle = 'rgba(255,255,255,0.62)'
  ctx.lineWidth = 3
  roundRect(ctx, x + 10, y + 10, width - 20, height - 20, 24)
  ctx.stroke()
}

function drawImageCover(ctx, image, x, y, width, height, radius) {
  const sourceWidth = image.naturalWidth || image.width
  const sourceHeight = image.naturalHeight || image.height
  const sourceRatio = sourceWidth / sourceHeight
  const targetRatio = width / height
  let sx = 0
  let sy = 0
  let sw = sourceWidth
  let sh = sourceHeight

  if (sourceRatio > targetRatio) {
    sw = sourceHeight * targetRatio
    sx = (sourceWidth - sw) / 2
  } else {
    sh = sourceWidth / targetRatio
    sy = (sourceHeight - sh) / 2
  }

  ctx.save()
  roundRect(ctx, x, y, width, height, radius)
  ctx.clip()
  ctx.drawImage(image, sx, sy, sw, sh, x, y, width, height)
  ctx.restore()
}

function drawPortraitFallback(ctx, payload, x, y, width, height) {
  drawGlow(ctx, x + width * 0.34, y + height * 0.36, 220, 'rgba(139,184,176,0.16)')
  drawGlow(ctx, x + width * 0.74, y + height * 0.62, 260, 'rgba(201,130,147,0.14)')

  ctx.fillStyle = 'rgba(255,255,255,0.62)'
  ctx.font = '900 34px "PingFang SC", sans-serif'
  ctx.fillText('马格画像加载中', x + 44, y + 88)

  ctx.fillStyle = '#27313a'
  ctx.font = '1000 78px "PingFang SC", sans-serif'
  fitText(ctx, payload.result.name, x + 44, y + height * 0.55, width - 88)
}

function measureTags(ctx, tags, startY) {
  const rows = []
  let x = INNER_X
  let y = startY

  tags.forEach((tag) => {
    const text = `# ${tag}`
    ctx.font = '900 34px "PingFang SC", sans-serif'
    const width = ctx.measureText(text).width + 54
    if (x + width > INNER_X + INNER_WIDTH && x > INNER_X) {
      x = INNER_X
      y += 92
    }
    rows.push({ x, y, width, text })
    x += width + 20
  })

  return {
    rows,
    height: rows.length ? rows[rows.length - 1].y - startY + 66 : 0
  }
}

function drawTags(ctx, tagsLayout) {
  tagsLayout.rows.forEach((tag) => {
    drawPill(ctx, tag.x, tag.y, tag.width, 66, tag.text, 'rgba(39,49,58,0.88)', 'rgba(255,255,255,0.46)')
  })
}

function drawSummary(ctx, payload, layout) {
  ctx.fillStyle = 'rgba(255,255,255,0.58)'
  roundRect(ctx, INNER_X, layout.y, INNER_WIDTH, layout.height, 28)
  ctx.fill()
  ctx.strokeStyle = 'rgba(39,49,58,0.1)'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.fillStyle = '#c98293'
  roundRect(ctx, INNER_X + 34, layout.y + 52, 8, layout.height - 104, 4)
  ctx.fill()

  ctx.fillStyle = '#27313a'
  ctx.font = '900 46px "PingFang SC", sans-serif'
  drawLines(ctx, layout.lines, INNER_X + 70, layout.y + 96, 68)
}

function drawDescription(ctx, layout) {
  ctx.fillStyle = '#8bb8b0'
  ctx.font = '900 38px "PingFang SC", sans-serif'
  ctx.fillText('马格解析', INNER_X + 4, layout.y + 44)

  let y = layout.y + layout.titleHeight
  layout.blocks.forEach((block) => {
    ctx.fillStyle = 'rgba(255,255,255,0.52)'
    roundRect(ctx, INNER_X, y, INNER_WIDTH, block.height, 28)
    ctx.fill()
    ctx.strokeStyle = 'rgba(39,49,58,0.1)'
    ctx.lineWidth = 2
    ctx.stroke()

    ctx.fillStyle = '#d7b779'
    ctx.font = '900 28px "PingFang SC", sans-serif'
    ctx.fillText(`PART ${String(block.index + 1).padStart(2, '0')}`, INNER_X + 42, y + 52)

    ctx.fillStyle = 'rgba(39,49,58,0.82)'
    ctx.font = '500 32px "PingFang SC", sans-serif'
    drawLines(ctx, block.lines, INNER_X + 42, y + 108, 62)

    y += block.height + layout.gap
  })
}

function drawEnergy(ctx, payload, layout) {
  ctx.fillStyle = 'rgba(255,255,255,0.58)'
  roundRect(ctx, INNER_X, layout.y, INNER_WIDTH, layout.height, 28)
  ctx.fill()
  ctx.strokeStyle = 'rgba(39,49,58,0.1)'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.fillStyle = '#d7b779'
  ctx.font = '900 36px "PingFang SC", sans-serif'
  ctx.fillText('今日精神状态指数', INNER_X + 44, layout.y + 84)

  ctx.textAlign = 'right'
  ctx.fillStyle = '#27313a'
  ctx.font = '1000 64px Arial, sans-serif'
  ctx.fillText(`${payload.energy}%`, INNER_X + INNER_WIDTH - 44, layout.y + 92)
  ctx.textAlign = 'left'
}

function drawDimensions(ctx, payload, layout) {
  payload.dimensions.forEach((item, index) => {
    const top = layout.y + index * (layout.itemHeight + layout.gap)

    ctx.fillStyle = 'rgba(255,255,255,0.52)'
    roundRect(ctx, INNER_X, top, INNER_WIDTH, layout.itemHeight, 28)
    ctx.fill()
    ctx.strokeStyle = 'rgba(39,49,58,0.1)'
    ctx.lineWidth = 2
    ctx.stroke()

    ctx.fillStyle = '#8bb8b0'
    ctx.font = '1000 46px "PingFang SC", sans-serif'
    ctx.fillText(item.winnerCode, INNER_X + 42, top + 66)

    ctx.fillStyle = 'rgba(39,49,58,0.88)'
    ctx.font = '900 34px "PingFang SC", sans-serif'
    ctx.fillText(item.winnerTitle, INNER_X + 106, top + 63)

    ctx.fillStyle = 'rgba(39,49,58,0.62)'
    ctx.font = '500 26px "PingFang SC", sans-serif'
    fitText(ctx, item.winnerDesc, INNER_X + 42, top + 112, 770)

    const barX = INNER_X + 42
    const barY = top + 148
    const barWidth = 772
    roundRect(ctx, barX, barY, barWidth, 24, 12)
    ctx.fillStyle = 'rgba(39,49,58,0.1)'
    ctx.fill()

    const fillWidth = Math.max(18, (barWidth * item.leftPercent) / 100)
    roundRect(ctx, barX, barY, fillWidth, 24, 12)
    ctx.fillStyle = createBarGradient(ctx, barX, barWidth)
    ctx.fill()

    const labelY = top + 206
    ctx.fillStyle = 'rgba(46,56,66,0.72)'
    ctx.font = '900 28px "PingFang SC", sans-serif'
    ctx.fillText(`${item.leftCode} ${item.leftScore}`, barX, labelY)
    ctx.textAlign = 'right'
    ctx.fillText(`${item.rightScore} ${item.rightCode}`, barX + barWidth, labelY)
    ctx.textAlign = 'left'
  })
}

function drawFooter(ctx, layout) {
  ctx.fillStyle = 'rgba(46,56,66,0.52)'
  ctx.font = '800 26px "PingFang SC", sans-serif'
  ctx.fillText('测测你是哪匹精神状态小马', INNER_X, layout.footerY)

  ctx.textAlign = 'right'
  ctx.fillStyle = '#d7b779'
  ctx.font = '1000 30px Arial, sans-serif'
  ctx.fillText('MAG-16', INNER_X + INNER_WIDTH, layout.footerY)
  ctx.textAlign = 'left'
}

function getTraits(code) {
  return {
    rush: code[0] === '冲',
    lie: code[0] === '躺',
    noisy: code[1] === '吵',
    hidden: code[1] === '消',
    crazy: code[2] === '癫',
    pretend: code[2] === '装',
    boom: code[3] === '炸',
    cold: code[3] === '冷'
  }
}

function drawGlow(ctx, x, y, radius, color) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
  gradient.addColorStop(0, color)
  gradient.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = gradient
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
}

function drawBubble(ctx, x, y, width, height) {
  ctx.fillStyle = 'rgba(13,15,31,0.6)'
  ctx.strokeStyle = '#8bb8b0'
  ctx.lineWidth = 7
  roundRect(ctx, x, y, width, height, 24)
  ctx.fill()
  ctx.stroke()

  ctx.strokeStyle = 'rgba(255,255,255,0.72)'
  ctx.lineWidth = 7
  ctx.beginPath()
  ctx.moveTo(x + 34, y + 42)
  ctx.lineTo(x + width - 42, y + 42)
  ctx.moveTo(x + 34, y + 76)
  ctx.lineTo(x + width - 74, y + 76)
  ctx.stroke()
}

function drawHood(ctx, x, y, width, height) {
  ctx.fillStyle = 'rgba(13,15,31,0.62)'
  ctx.strokeStyle = '#8bb8b0'
  ctx.lineWidth = 7
  ctx.beginPath()
  ctx.moveTo(x, y + 44)
  ctx.bezierCurveTo(x + 54, y - 18, x + width - 54, y - 18, x + width, y + 44)
  ctx.lineTo(x + width, y + height)
  ctx.bezierCurveTo(x + width * 0.62, y + height - 22, x + width * 0.36, y + height - 22, x, y + height)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
}

function drawEar(ctx, x, y, width, height) {
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x + width, y - height)
  ctx.lineTo(x + width * 1.9, y + 4)
  ctx.closePath()
  ctx.fill()
}

function drawLeg(ctx, x1, y1, x2, y2) {
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
}

function drawStar(ctx, x, y, size, color) {
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(x, y - size)
  ctx.lineTo(x + size * 0.24, y - size * 0.24)
  ctx.lineTo(x + size, y)
  ctx.lineTo(x + size * 0.24, y + size * 0.24)
  ctx.lineTo(x, y + size)
  ctx.lineTo(x - size * 0.24, y + size * 0.24)
  ctx.lineTo(x - size, y)
  ctx.lineTo(x - size * 0.24, y - size * 0.24)
  ctx.closePath()
  ctx.fill()
}

function drawSpiral(ctx, x, y) {
  ctx.strokeStyle = '#8bb8b0'
  ctx.lineWidth = 8
  ctx.beginPath()
  for (let angle = 0; angle < Math.PI * 4; angle += 0.2) {
    const radius = 7 + angle * 4
    const px = x + Math.cos(angle) * radius
    const py = y + Math.sin(angle) * radius
    if (angle === 0) {
      ctx.moveTo(px, py)
    } else {
      ctx.lineTo(px, py)
    }
  }
  ctx.stroke()
}

function drawMask(ctx, x, y) {
  ctx.fillStyle = 'rgba(255,255,255,0.18)'
  ctx.strokeStyle = '#d7b779'
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x - 38, y + 72)
  ctx.lineTo(x + 22, y + 118)
  ctx.lineTo(x + 82, y + 68)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
}

function drawBurst(ctx, x, y) {
  ctx.fillStyle = 'rgba(201,130,147,0.12)'
  ctx.strokeStyle = '#c98293'
  ctx.lineWidth = 7
  ctx.beginPath()
  for (let i = 0; i < 16; i += 1) {
    const angle = (Math.PI * 2 * i) / 16
    const radius = i % 2 === 0 ? 88 : 44
    const px = x + Math.cos(angle) * radius
    const py = y + Math.sin(angle) * radius
    if (i === 0) {
      ctx.moveTo(px, py)
    } else {
      ctx.lineTo(px, py)
    }
  }
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
}

function drawSnow(ctx, x, y) {
  ctx.strokeStyle = '#d7b779'
  ctx.lineWidth = 7
  ;[0, Math.PI / 3, (Math.PI * 2) / 3].forEach((angle) => {
    ctx.beginPath()
    ctx.moveTo(x + Math.cos(angle) * 58, y + Math.sin(angle) * 58)
    ctx.lineTo(x - Math.cos(angle) * 58, y - Math.sin(angle) * 58)
    ctx.stroke()
  })
}

function drawPill(ctx, x, y, width, height, text, color, fillStyle) {
  ctx.fillStyle = fillStyle
  roundRect(ctx, x, y, width, height, height / 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(39,49,58,0.12)'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.fillStyle = color
  ctx.font = `900 ${Math.min(34, height * 0.42)}px "PingFang SC", sans-serif`
  ctx.fillText(text, x + 24, y + height * 0.64)
}

function drawLines(ctx, lines, x, y, lineHeight) {
  lines.forEach((line, index) => {
    ctx.fillText(line, x, y + index * lineHeight)
  })
}

function wrapLines(ctx, text, maxWidth) {
  const chars = String(text).split('')
  const lines = []
  let line = ''

  chars.forEach((char) => {
    const testLine = line + char
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line)
      line = char
    } else {
      line = testLine
    }
  })

  if (line) {
    lines.push(line)
  }

  return lines
}

function fitText(ctx, text, x, y, maxWidth) {
  const source = String(text)
  let output = source

  while (output.length > 1 && ctx.measureText(output).width > maxWidth) {
    output = `${output.slice(0, -2)}…`
  }

  ctx.fillText(output, x, y)
}

function createBarGradient(ctx, x, width) {
  const gradient = ctx.createLinearGradient(x, 0, x + width, 0)
  gradient.addColorStop(0, '#b77a88')
  gradient.addColorStop(0.5, '#b98f59')
  gradient.addColorStop(1, '#7fa39d')
  return gradient
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2)
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + width - r, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + r)
  ctx.lineTo(x + width, y + height - r)
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  ctx.lineTo(x + r, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

async function loadPortraitImage(payload) {
  const src = getPortraitImageSrc(payload.code, payload.result.name)

  if (!src) {
    return null
  }

  try {
    return await loadImage(src)
  } catch {
    return null
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob)
      } else {
        reject(new Error('海报图片生成失败'))
      }
    }, 'image/png')
  })
}
