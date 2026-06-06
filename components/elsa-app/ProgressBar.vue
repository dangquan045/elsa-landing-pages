<template>
  <div class="elsa-list-item">
    <div class="item" :style="{ width: progress + '%' }"></div>
  </div>
</template>

<script>
export default {
  props: {
    progress: {
      type: Number,
      default: 0
    }
  },
}
</script>

<style lang="scss" scoped>
.progress-bar-mobile {
  @media (min-width: 769px) {
    display: none;
  }
}
.elsa-list-item {
  background: #3cadff82;
  height: 0.8em;

  @media (min-width: 769px) {
    border-radius: 10em;
    margin-bottom: 2em;
    height: 0.4em;
    width: 100%;
  }

  .item {
    background: #3cadff;
    height: 0.8em;
    border-radius: 0 1.2em 1.2em 0;

    @media (min-width: 769px) {
      border-radius: 10em;
      height: 0.4em;
    }
  }
}
</style>
