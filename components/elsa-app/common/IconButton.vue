<template>
  <button
    :class="`elsa-icon-button flex items-center
            justify-center px-[0.5em] py-[0.5em]
            text-base font-thin	
            bg-[${background}] ${customClass}`"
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
    },
    background: {
      type: String,
      default: '#4267B2'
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
  border-radius: 6em;
  margin: 0.5em 0;
  min-height: 2.67em;
  border: none;
  color: #fff;

  @media (min-width: 769px) {
    font-size: 1.2em;
    width: 18.75em;
    height: 3.5em;
  }
}
</style>
