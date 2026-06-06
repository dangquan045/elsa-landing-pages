<template>
  <section class="program-benefits flex justify-center bg-white relative py-8 px-4 lg:pt-0 lg:pb-[7.25rem]">
    <div class="max-w-lg lg:max-w-[1180px]">
      <img src="@/assets/images/elsa-ambassador/rectangle-right.svg" alt="" class="hidden absolute right-0 top-[-160px] md:block"/>
      <img src="@/assets/images/elsa-ambassador/circles.svg" alt="" class="hidden absolute left-0 md:block"/>
      <h1 class="text-center text-[#1F1D44] text-3xl font-bold mb-9 lg:mb-20 lg:text-5xl">
          Program Benefits
      </h1>
      <div class="grid grid-cols-1 gap-4 justify-items-center text-[#333333] lg:grid-cols-5 lg:gap-8">
        <div class="grid grid-cols-7 gap-3 p-4 lg:gap-8 col-span-1 row-span-2 shadow-[0_20px_64px_rgba(170,169,185,0.48)] rounded-[20px] h-fit lg:p-10 lg:grid-cols-1 lg:col-span-2 ">
          <div class="w-[140%] col-span-5 self-center lg:col-span-1 lg:w-auto">
            <p class="text-sm text-[#419DF2] font-medium mb-3 lg:mb-0 lg:text-2xl lg:text-center">01.</p>
            <h2 class="text-[#19114C] text-xl font-medium lg:text-[2rem] lg:leading-10 lg:mb-3 lg:text-center">Commission</h2>
            <p class="text-[#19114C] text-sm opacity-70 lg:text-lg lg:text-center">You will be able to earn 10% commission on each purchase made by your audience through your personal ELSA brand ambassador page (with exclusive discounts for your audience to enjoy!).</p>
          </div>
          <img src="@/assets/images/elsa-ambassador/commission.svg" alt="" class="w-[4.25rem] relative -top-3 left-3 col-span-2 justify-self-center lg:col-span-1 lg:w-auto lg:top-0 lg:left-0"/>
        </div>
        <div class="grid grid-cols-7 gap-3 p-4 lg:grid-cols-5 lg:gap-2 col-span-1 lg:col-span-3 shadow-[0_20px_64px_rgba(170,169,185,0.48)] rounded-[20px] h-fit lg:p-8">
          <div class="w-[140%] col-span-5 self-center lg:col-span-3 lg:w-auto">
            <p class="text-sm text-[#FF845E] font-medium mb-3 lg:mb-0 lg:text-2xl">02.</p>
            <h2 class="text-[#19114C] text-xl font-medium lg:text-[2rem] lg:leading-10 lg:mb-3">Free ELSA Pro Membership</h2>
            <p class="text-[#19114C] text-sm opacity-70 lg:text-lg">As a brand ambassador you will receive one year of ELSA pro membership completely for free.</p>
          </div>
          <img src="@/assets/images/elsa-ambassador/free-elsa-pro.svg" alt="" class="w-[4.25rem] relative -top-3 left-3 ml-0 mt-0 col-span-2 lg:ml-9 lg:mt-4 lg:w-auto lg:top-0 lg:left-0"/>
        </div>
        <div class="grid grid-cols-7 gap-3 p-4 lg:grid-cols-5 lg:gap-2 col-span-1 lg:col-span-3 shadow-[0_20px_64px_rgba(170,169,185,0.48)] rounded-[20px] h-fit lg:p-8">
          <div class="w-[140%] col-span-5 self-center lg:col-span-3 lg:w-auto">
            <p class="text-sm text-[#48B867] font-medium mb-3 lg:mb-0 lg:text-2xl">03.</p>
            <h2 class="text-[#19114C] text-xl font-medium lg:text-[2rem] lg:leading-10 lg:mb-3">Network</h2>
            <p class="text-[#19114C] text-sm opacity-70 lg:text-lg">If accepted into the program you will join our growing network of ELSA creators where you will contribute to promoting a refreshing new wave of English learning.</p>
          </div>
          <img src="@/assets/images/elsa-ambassador/network.svg" alt="" class="w-[4.25rem] relative -top-3 left-3 ml-0 mt-0 col-span-2 lg:ml-5 lg:mt-4 lg:w-auto lg:top-0 lg:left-0"/>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.program-benefits {
    @media (max-width: 1360px) and (min-width: 1024px) {
        padding-left: 0.875rem;
        padding-right: 0.875rem;
    }
}
</style>
