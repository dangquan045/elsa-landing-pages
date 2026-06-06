import { computed } from '@vue/composition-api'
import { useWindowSize } from '@vueuse/core'
// eslint-disable-next-line import/named
import { useRoute } from 'vue-router'

export const useOrientation = () => {
  const isPortrait = computed(() => {
    const { width, height } = useWindowSize()
    return height.value >= width.value
  })

  const isTablet = computed(() => {
    const { width } = useWindowSize()
    return width.value <= 1024
  })

  const route = useRoute()

  const hiddenHeader = computed(() => {
    const isResultPage = route.matched.some(
      (el) => el.name === 'ReadAloudResult'
    )
    const { width } = useWindowSize()
    return isResultPage && isPortrait.value && width.value <= 1024
  })

  const isLandscape = !isPortrait.value && !isTablet.value

  return { isPortrait, isTablet, hiddenHeader, isLandscape }
}
