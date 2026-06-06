<template>
  <h1 :class="`elsa-title ${customClass}`">
    {{ text }}
  </h1>
</template>

<script>
export default {
  props: ['text', 'customClass'],
}
</script>

<style lang="scss" scoped>

.elsa-title {
  font-size: 3.2em;
  font-weight: 700;
  color: #121131;
  text-align: center;
  letter-spacing: -0.0325em;
}

@media (max-width: 840px) {
  .elsa-title {
    font-size: 2.4em;
  }
}
  

</style>
