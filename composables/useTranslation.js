import { computed } from '@vue/composition-api'
import { useAuthStore } from '@/stores/auth'
import { FLAG_ICONS } from '@/constants/FlagIcons'

export const useTranslation = (transData, firstOrgLang) => {
  const authStore = useAuthStore()

  const lang = firstOrgLang || authStore.defaultOrgLang

  const translation = computed(() => {
    if (!transData) {
      return ''
    }

    return transData[lang]
  })

  const flagIcon = computed(() => {
    if (!transData) {
      return ''
    }

    return FLAG_ICONS[lang]
  })

  return {
    flagIcon,
    translation
  }
}
