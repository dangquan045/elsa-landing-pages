<template>
  <h1
    :style="{
      fontWeight: fontWeight,
      letterSpacing: letterSpacing,
      fontSize: fontSize,
    }"
    class="elsa-title"
    :class="textAlign"
  >
    {{ text }}
  </h1>
</template>

<script>
export default {
  props: ['text', 'fontWeight', 'fontSize', 'letterSpacing', 'textAlign'],
}
</script>

<style lang="scss" scoped>
.elsa-title {
  font-size: 2.4em;
  font-weight: 700;
  margin: 0.33em 0;
  color: #fff;
  letter-spacing: -0.75px;
  line-height: 1.25em;
}

.text-center {
  text-align: center;
}
</style>
