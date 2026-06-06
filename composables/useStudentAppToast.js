import { ElMessage } from 'element-plus'

export const useStudentAppToast = () => {
  const showToast = (message, type = 'error', duration = 3000, cb = null) => {
    ElMessage({
      message,
      type,
      duration,
      onClose: cb
    })
  }

  return {
    showToast
  }
}
