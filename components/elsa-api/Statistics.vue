<template>
    <section class="bg-[#03103F]">
      <div class=" bg-[#03103f] md:bg-[#ffe4c400] bg-[url('@/assets/images/elsa-api/statistics-bg.png')] bg-[length:100%] bg-no-repeat relative flex justify-center px-8 py-10 md:p-12">
        <div class="md:w-[44rem]">
            <h1 class="text-center text-2xl leading-7 lg:text-4xl lg:leading-[3rem] font-bold text-white mb-12 md:mb-16 px-4 md:px-0">
                Technology that accurately recognizes<br> and gives feedback to non native speakers
            </h1>
            <div class="grid grid-cols-1 text-white mb-8">
                <div class="text-center md:mx-12 flex flex-col md:flex-row-reverse justify-between items-center">
                    <img src="@/assets/images/elsa-api/statistics-1.png" alt="" class="w-52 md:h-40 mb-8 md:mb-0"/>
                    <p class="text-lg md:text-xl leading-7 md:leading-9 text-left">Our AI is constantly advancing with<br>learners practicing an average of<br><span class="highlight-text">23 minutes per session</span></p>
                </div>
                <div>
                    <hr class="border-white opacity-20 my-8 md:m-10">
                </div>
                <div class="text-center md:mx-12 flex flex-col md:flex-row justify-between items-center">
                    <img src="@/assets/images/elsa-api/statistics-2.png" alt="" class="w-52 md:h-40 mb-8 md:mb-0 md:mr-16"/>
                    <p class="text-lg md:text-xl leading-7 md:leading-9 text-left w-[304px] md:w-auto">With learners from <span class="highlight-text">195 countries</span><br>in the world, our AI trains with a diverse set of non native accent data</p>
                </div>
                <div>
                    <hr class="border-white opacity-20 my-8 md:m-10">
                </div>
                <div class="text-center md:mx-12 flex flex-col md:flex-row-reverse justify-between items-center">
                    <img src="@/assets/images/elsa-api/statistics-3.png" alt="" class="w-52 md:h-40 mb-8 md:mb-0"/>
                    <p class="text-lg md:text-xl leading-7 md:leading-9 text-left"><span class="highlight-text">95% of users </span>express higher<br> confidence in speaking English after<br> practicing for at least <span class="highlight-text">10 minutes</span><br>a day for 3 months</p>
                </div>
            </div>
        </div>
      </div>
    </section>
</template>

<style lang="scss" scoped>
.highlight-text {
  background: linear-gradient(91.78deg, #5CE578 0%, #579CFF 93.84%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
  font-weight: 700;
  @media (max-width: 767px) {
    font-size: 1.5rem;
  }
}
// hr {
//   @media (max-width: 1024px) {
//     width: 350px;
//   }
// }
</style>
