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
  font-size: 2rem;
  font-weight: 700;
  color: #121131;
  text-align: center;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

</style>
