export const stringToUint8Array = (str) => {
  const bytes = str.split('').map((_, idx) => [str.charCodeAt(idx)])

  return new Uint8Array(bytes)
}

export const supportSpeechRecognition = () => !!window.webkitSpeechRecognition || !!window.SpeechRecognition

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const randomIntFromInterval = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min)
}

export const shuffleArray = (array) => {
  if (!array) {
    return []
  }

  let currentIndex = array.length
  let randomIndex

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex--
    ;[array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]]
  }

  return array
}

export const isMobile = () => {
  const toMatch = [/Android/i, /webOS/i, /iPhone/i, /iPad/i, /iPod/i, /BlackBerry/i, /Windows Phone/i]

  return toMatch.some((item) => {
    return navigator.userAgent.match(item)
  })
}

export const replaceBetween = (str, replacement, start, end) => {
  return str.substring(0, start) + replacement + str.substring(end + 1)
}

export const getUniqueListBy = (arr, key) => {
  return [...new Map(arr.map((item) => [item[key], item])).values()]
}

export const isIOS = () => {
  return /iPad|iPhone|iPod/.test(navigator?.userAgentData?.platform || navigator?.platform)
}

export const groupBy = (arr, fn) =>
  arr.map(typeof fn === 'function' ? fn : (val) => val[fn]).reduce((acc, val, i) => {
    acc[val] = (acc[val] || []).concat(arr[i])
    return acc
  }, {})

export const downloadFile = async (fileName, url) => {
  const res = await fetch(url)
  const arrayBuffer = await res.arrayBuffer()
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' })
  const link = document.createElement('a')
  link.href = window.URL.createObjectURL(blob)
  link.setAttribute('download', fileName)
  document.body.appendChild(link)
  link.click()
  link.remove()
}

export const currencyFormat = (number, currency = 'usd', locale = 'en-US') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(number)
}
