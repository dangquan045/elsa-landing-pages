<template>
  <TryElsaAiMicrophoneMicDisabled
    v-if="state === 'disabled'"
    :class="cursorClass"
  />
  <TryElsaAiMicrophoneMicRecording
    v-else-if="state === 'recording'"
    :class="cursorClass"
    @click="handleClick"
  />
  <TryElsaAiMicrophoneMicNormal
    v-else 
    :class="cursorClass"
    :show-input="showInput"
    @click="handleClick"
  />
</template>

<script>
import {
  RECORD_STATE_NORMAL,
  RECORD_STATE_RECORDING,
  RECORD_STATE_DISABLED,
  RECORD_STATE_LOADING,
} from '@/constants/RecordState'
export default {
  props: {
      recordingState: {
        type: String,
        default: RECORD_STATE_NORMAL
      },
      showInput: {
        type: Boolean,
        default: false
      }
  },
  computed: {
    state() {
      if(this.recordingState === RECORD_STATE_RECORDING) {
        return 'recording'
      }
      else if(this.recordingState === RECORD_STATE_DISABLED) {
        return 'disabled'
      }
      else if(this.recordingState === RECORD_STATE_LOADING) {
        return 'disabled'
      }
      return 'normal'
    },
    cursorClass() {
      if ([RECORD_STATE_DISABLED, RECORD_STATE_LOADING].includes(this.recordingState)) {
        return 'cursor-default'
      }
      return 'cursor-pointer'
    }
  },
  methods: {
    handleClick() {
      this.$emit('clicked')
    }
  }
}

</script>
