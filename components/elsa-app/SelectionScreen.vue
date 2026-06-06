<template>
  <div>
    <ElsaAppCommonTitle :text="question" letter-spacing="-0.75px" font-weight="500"/>
    <ElsaAppCommonSubText :text="description" />
    <ElsaAppList :items="items" :note="note" @click="clickButton" />
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  props: {
    question: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    items: {
      type: Array,
      required: true,
    },
    note: {
      type: String,
      default: undefined
    },
    screenId: {
      type: String,
      default: undefined
    }
  },
  methods: {
    ...mapActions('selection', ['setNativeLanguage', 'setSelfProficiency', 'setLearningPurpose', 'setLearningCommitment']),
    clickButton(item) {
      switch (this.screenId) {
        case 'native_langue':
          this.setNativeLanguage(item.id)
          break
        case 'learning_purpose':
          this.setLearningPurpose(item.id)
          break
        case 'self_proficiency':
          this.setSelfProficiency(item.id)
          break
        case 'learning_commitment':
          this.setLearningCommitment(item.id)
          break
        default:
          break
      }
      this.$emit('click')
    },
  },
}
</script>

<style lang="scss" scoped>
.elsa-sub-text {
  
  @media (min-width: 769px) {
    font-size: 1.2em !important;
  }
}
</style>
