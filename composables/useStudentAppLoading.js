import { ElLoading } from 'element-plus'
import { ref } from '@vue/composition-api'

export const useStudentAppLoading = () => {
  const loadingInstance = ref()
  const isLoading = ref(false)

  const showLoading = () => {
    loadingInstance.value = ElLoading.service({
      lock: true,
      background: '#FFFFFF'
    })
    isLoading.value = true
  }

  const hideLoading = () => {
    loadingInstance.value.close()
    isLoading.value = false
  }

  return {
    showLoading,
    hideLoading,
    isLoading
  }
}
