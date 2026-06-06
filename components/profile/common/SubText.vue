<template>
  <p class="elsa-sub-text text-base">
    {{ text }}
  </p>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      default: ''
    }
  },
}
</script>

<style lang="scss" scoped>
.elsa-sub-text {
  margin: 0.5em 0;
  color: #1F1D44;
  width: 20em;
}

.text-center {
  text-align: center;
}
</style>
