<template>
  <button
    :class="`elsa-icon-button flex items-center
            justify-center	${customClass}`"
    @click="clickButton"
  > 
    <img :src="icon" :width="iconSize" class="mr-2"/>
    <slot/>
  </button>
</template>

<script>
export default {
  props: {
    customClass: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: ""
    },
    iconSize: {
      type: String,
      default: "25px"
    }
  },
  methods: {
    clickButton() {
      this.$emit('click')
    },
  },
}
</script>

<style lang="scss" scoped>
  .elsa-icon-button {
    border-radius: 0.5rem;
    font-size: 1rem;
    font-weight: 500;
    width: 24.25rem;
    height: 3rem;
    margin: auto;
    margin-bottom: 1rem;
  }
</style>
