<template>
  <p class="elsa-sub-text text-base" :class="textAlign">
    {{ text }}
  </p>
</template>

<script>
export default {
  props: ['text', 'textAlign'],
}
</script>

<style lang="scss" scoped>
.elsa-sub-text {
  margin: 0.5em 0;
  color: #fff;
  opacity: 0.7;
}

.text-center {
  text-align: center;
}
</style>
