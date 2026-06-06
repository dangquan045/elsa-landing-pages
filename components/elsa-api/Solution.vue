<template>
  <section class="solution flex justify-center bg-white relative lg:py-20 lg:px-40 py-12 px-6">
    <div id="product" class="w-[840px] lg:w-[1180px]">
        <h1 class="text-center text-2xl leading-7 lg:text-4xl lg:leading-[3.375rem] font-bold mb-12 lg:mb-20 text-[#333333]">
            A game-changing solution <br>for your education platform
        </h1>
        <div class="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-10 justify-items-center text-[#333333]">
            <div class="col-span-1 lg:col-span-1 text-center w-80">
                <img src="@/assets/images/elsa-api/top-asr.png" alt="" class="w-40 inline-block mb-6 md:mb-8"/>
                <h2 class="text-xl leading-6 lg:text-[1.75rem] lg:leading-8 font-bold mb-4">Top ASR in the industry</h2>
                <p class="lg:text-xl text-base lg:leading-9 leading-7 mb-7 lg:mb-0 px-4 md:px-0">Give your users world-class speech recognition feedback - a high value feature for language learning.</p>
            </div>
            <div class="col-span-1 lg:col-span-1 text-center w-[330px]">
                <img src="@/assets/images/elsa-api/conversion-rate.png" alt="" class="w-40 inline-block mb-6 md:mb-8"/>
                <h2 class="text-xl leading-6 lg:text-[1.75rem] lg:leading-8 font-bold mb-4">3x conversion rate</h2>
                <p class="lg:text-xl text-base lg:leading-9 leading-7 mb-7 lg:mb-0 px-4 md:px-0">Convert users to paying customers at 3x the industry standard rate, thanks to the interactive and engaging nature of speaking practice with ELSA.</p>
            </div>
            <div class="col-span-1 lg:col-span-1 text-center w-80">
                <img src="@/assets/images/elsa-api/user-engagement.png" alt="" class="w-32 inline-block mb-6 md:mb-8"/>
                <h2 class="text-xl leading-6 lg:text-[1.75rem] lg:leading-8 font-bold mb-4">8x user engagement</h2>
                <p class="lg:text-xl text-base lg:leading-9 leading-7 px-3 md:px-4">Keep users engaged for longer. An ELSA user’s average session time is 23 minutes - in the top 10% of language learning apps.</p>
            </div>
        </div>
    </div>
  </section>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.solution {
    @media (max-width: 1360px) and (min-width: 1024px) {
        padding-left: 0.875rem;
        padding-right: 0.875rem;
    }
}
</style>
