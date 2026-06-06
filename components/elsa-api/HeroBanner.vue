<template>
  <div class="hero-banner">
    <div class="flex flex-col md:flex-row justify-center items-center xl:max-w-[90rem] mx-auto">
      <div
        class="md:w-1/2 text-center md:text-left flex flex-col items-center md:items-start justify-around pt-[4.25rem] pb-8 md:p-8 xl:pl-40 md:my-28"
      >
        <h1
          class="text-[2rem] leading-10 md:text-3xl lg:text-4xl xl:text-5xl xl:leading-tight font-bold mb-5"
        >
          Engage your users<br/> and stand out from<br/> competitors
        </h1>
        <p
          class="text-base leading-7 md:text-xl lg:text-2xl lg:leading-10 text-center md:text-left mb-5 md:mb-10 max-w-[16rem] md:max-w-lg"
        >
          Leverage ELSA’s world-leading Speech Recognition API for your
          business’ unique needs.
        </p>
        <button id="hero-banner" class="request-a-demo ga-track" @click="jumpToAnchor('request-form')">Request API Key</button>
      </div>
      <div class="md:w-1/2 px-4 pb-11 md:p-0">
        <img
          class="hero-img"
          :src="require('@/assets/images/elsa-api/hero-banner.svg')"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    jumpToAnchor(hash) {
      history.replaceState(null, null, ' ');
      window.location.hash = hash;
    }
  }
}
</script>

<style lang="scss" scoped>
.hero-banner {
  //   height: 100%;
  height: auto;
  background-color: #03103f;
  color: #fff;
  @media (min-width: 768px) {
    // height: 45.13vw;
  }
}
.request-a-demo {
  width: 203px;
  height: 54px;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.025em;
  @media (min-width: 1024px) {
    width: 268px;
    height: 73px;
    font-size: 1.5rem;
    font-weight: 700;
  }
}
.hero-img {
  width: auto;
  @media (min-width: 768px) {
    width: 95%;
  }
  @media (min-width: 1280px) {
    width: auto;
  }
}
</style>
