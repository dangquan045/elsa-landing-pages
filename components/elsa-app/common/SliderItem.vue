<template>
  <div class="elsa-slider-item">
    <img
      v-if="image"
      :src="require(`@/assets/images/elsa-app/${image}`)"
      alt=""
      data-not-lazy
    />
    <lottie
      v-else
      :width="250"
      :height="250"
      :options="lottieOptions"
    />
    <ElsaAppCommonSubText :text="text" text-align="text-center" />
  </div>
</template>

<script>
import lottie from "vue-lottie/src/lottie.vue";
export default {
  components: {
    lottie,
  },
  props: ['text', 'image', 'animation'],
  data() {
    return {
      lottieOptions: { animationData: this.animation.default },
    };
  },
}
</script>

<style lang="scss" scoped>

.elsa-slider-item {
  display: flex;
  justify-content: space-between;
  padding: 1.6em 0em;
  flex-direction: column;
  align-items: center;

  img {
    width: 250px;
    height: 250px;
    object-fit: contain;
  }

  .elsa-sub-text {
    font-size: 1.6em;
    margin: 0.5em 2em;

    @media (min-width: 769px) {
      font-size: 1.2em;
      margin: 0;
    }
  }
}
</style>
