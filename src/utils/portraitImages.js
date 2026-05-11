const portraitModules = import.meta.glob('../assets/images/*.png', {
  eager: true,
  import: 'default'
})

export function getPortraitImageSrc(code, name) {
  const filename = `${code}：${name}.png`
  return portraitModules[`../assets/images/${filename}`] || ''
}
