<template>
  <p :class="`elsa-message ${customClass}`">
    {{ text }}
  </p>
</template>

<script>
export default {
  props: ['text', 'customClass'],
}
</script>

<style lang="scss" scoped>
.elsa-message {
  color: #121131;
  text-align: center;
}
</style>
