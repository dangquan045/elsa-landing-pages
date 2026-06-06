<template>
<div class="CTA-benefits">
  <img
    :src="require(`@/assets/images/elsa-app/ok.svg`)"
    alt=""
    data-not-lazy
  />
  <p class="benefits-text">
    {{ text }}
  </p>
</div>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="scss" scoped>
.CTA-benefits {
  display: flex;
  align-items: center;
  margin-top: 1.15em;

  img {
    width: 1.6em;
    height: 1.6em;
    margin-right: 1.2em;
  }

  .benefits-text {
    font-size: 1.2em;
    color: #fff;
  }
}
</style>
