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
  color: #2B2B2B;
  margin-top: 1rem;
  margin-bottom: 0.75rem;
  @media screen and (max-width: 992px) {
    text-align: center;
    font-size: 1.5rem;
    line-height: 28px;
  }
}

</style>
