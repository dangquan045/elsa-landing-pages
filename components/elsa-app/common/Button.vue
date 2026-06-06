<template>
  <button
    v-bind="$attrs"
    class="elsa-button"
    @click="clickButton"
  >
    {{ text }}
  </button>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      default: ''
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
.elsa-button {
  font-size: 1.8em;
  font-weight: 600;
  background: linear-gradient(180deg, #29f4ff -46.11%, #5257ff 151.97%);
  border-radius: 6em;
  margin: 0.5em 0;
  width: 16.67em;
  height: 2.67em;
  border: none;
  color: #fff;

  @media (min-width: 769px) {
    font-size: 1.2em;
    width: 18.75em;
    height: 3.5em;
  }

  // &:not(disabled) > &:hover {
  //   background: linear-gradient(270deg, #29f4ff -46.11%, #5257ff 151.97%);
  //   box-shadow: 1px 1px 1px 1px #5257ff;
  // }
  
}
</style>
