<template>
  <button
    v-bind="$attrs"
    :class="`elsa-button ${customClass}`"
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
    },
    customClass: {
      type: String,
      default: ""
    },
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
  background: linear-gradient(180deg, #29F4FF -46.11%, #5257FF 151.97%);
    border-radius: 3.25rem;
    width: 15rem;
    height: 3rem;
    font-weight: 600;
    font-size: 1rem;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    letter-spacing: 0.25px;
    border: none;
    margin: auto;
    color: #FFFFFF;
    cursor: pointer;  
}
</style>
