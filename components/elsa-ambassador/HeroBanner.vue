<template>
  <div class="hero-banner">
    <div class="flex flex-col mx-auto items-center md:flex-row md:justify-end xl:justify-between">
      <div
        class="text-center flex flex-col items-center pt-1 relative top-10 px-4 max-w-[23rem] md:max-w-lg md:text-left  md:items-start md:py-0 md:mb-28 md:mt-16 lg:max-w-[36rem] xl:max-w-[45rem] xl:ml-[16%]"
      >
        <h1
          class="text-[2rem] mb-4 font-bold md:text-4xl lg:text-4xl xl:text-[4rem] xl:leading-tight "
        >
          Join the ELSA Brand Ambassador Program
        </h1>
        <p
          class="text-base text-[#F7F7F7] opacity-90 leading-7 mb-8 md:text-left lg:text-2xl lg:leading-10"
        >
          One year FREE ELSA pro membership, 10% commission on all sales from your audience and the opportunity to join our growing network of passionate English teachers and learners.
        </p>
        <button id="hero-banner" class="request-a-demo ga-track" @click="clickCTA()">Tell Me More</button>
      </div>
      <div class="w-full hidden mt-auto md:block md:max-w-sm lg:max-w-[28rem] xl:max-w-[30rem]">
        <img
          :src="require('@/assets/images/elsa-ambassador/hero-banner.svg')"
        />
      </div>
      <div class="w-full md:hidden">
        <img class="w-full"
          :src="require('@/assets/images/elsa-ambassador/hero-banner-m.svg')"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    clickCTA() {
      const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
      if(width >= 1024) {
        document.documentElement.scrollTop = document.body.scrollTop = 550
      } else {
        document.documentElement.scrollTop = document.body.scrollTop = 380
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.hero-banner {
  height: auto;
  background: linear-gradient(180deg, #463DAF 13.68%, #0D0D25 169.53%);
  color: #fff;
}
.request-a-demo {
  width: 172px;
  height: 48px;
  font-size: 1rem;
  font-weight: 500;
  @media (min-width: 1024px) {
    width: 253px;
    height: 60px;
    font-size: 1.5rem;
  }
}
</style>
