import { computed } from '@vue/composition-api'
import { i18n } from '@/plugins/i18n'
import {
  RECORD_STATE_RECORDING,
  RECORD_STATE_DISABLED,
  RECORD_STATE_LOADING,
  RECORD_STATE_REDO,
  RECORD_STATE_TRY_AGAIN
} from '@/constants/RecordState.js'

export const useRecordingState = (recordingState) => {
  const recordingText = computed(() => {
    switch (recordingState.value) {
      case RECORD_STATE_RECORDING:
        return i18n.global?.t('reading_aloud.microphone_state_label.recording')
      case RECORD_STATE_DISABLED:
        return ''
      case RECORD_STATE_LOADING:
        return i18n.global?.t('reading_aloud.microphone_state_label.loading')
      case RECORD_STATE_REDO:
        return i18n.global?.t('common.redo_button')
      case RECORD_STATE_TRY_AGAIN:
        return i18n.global?.t('common.try_again')

      default:
        return i18n.global?.t('reading_aloud.microphone_state_label.normal')
    }
  })

  return {
    recordingText
  }
}
