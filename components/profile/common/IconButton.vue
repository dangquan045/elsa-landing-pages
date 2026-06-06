<template>
  <button
    :class="`elsa-icon-button flex items-center
            justify-center px-[0.5em] py-[0.5em]
            text-base font-thin	
            ${customClass}`"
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
  border-radius: 6em;
  margin: 0.5em 0;
  min-height: 2.67em;
  border: none;
  color: #fff;

  @media (min-width: 769px) {
    font-size: 1.25em;
    width: 19em;
    height: 2.7em;
    font-weight: 700;
  }
}

.google {
  background: #28A4C9;
}
.facebook {
  background: #4267B2;
}
.apple {
  background: #f0f8ff;
  color: #000;
}
</style>
