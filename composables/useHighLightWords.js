import { ref, computed, watch } from '@vue/composition-api'
import { useStyleStore } from '@/stores/style'

const HIGHLIGHT_CLASS = 'bg-cyan-200'
const SPOKEN_CLASS = 'spoken'

export const useHighLightWords = (originalWords, userSaidWords) => {
  const useStyle = useStyleStore()
  const arrWords = ref(
    originalWords.value.split(' ').map((q, idx) => {
      const text = !idx ? `${q}` : ` ${q}`
      return `<span class="font-bold quote HOLDER-CLASS">${text}</span>`
    })
  )

  const displayWords = computed(() => arrWords.value.join(''))
  const highLightIsOn = computed(() => useStyle.highLightIsOn)
  const highLightClass = computed(() =>
    highLightIsOn.value ? HIGHLIGHT_CLASS : SPOKEN_CLASS
  )

  watch(userSaidWords, () => {
    highLightWords('HOLDER-CLASS')
  })

  watch(highLightIsOn, () => {
    const cls = highLightIsOn.value ? SPOKEN_CLASS : HIGHLIGHT_CLASS
    highLightWords(cls)
  })

  const highLightWords = (cls) => {
    const arr = userSaidWords.value.split(' ')
    for (let i = 0; i < arr.length; i++) {
      if (arrWords.value[i]) {
        arrWords.value[i] = arrWords.value[i].replace(cls, highLightClass.value)
      }
    }
  }

  return {
    displayWords,
    highLightIsOn
  }
}
