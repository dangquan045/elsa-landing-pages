<template>
  <section class="how-to-join flex justify-center pt-14 pb-24 lg:pt-24 lg:pb-0">
    <div class="max-w-lg lg:max-w-[1180px] flex flex-col items-center">
        <h1 class="text-center text-3xl font-bold mb-12 text-white lg:text-5xl lg:mb-20">
            How To Join
        </h1>
        <div class="rotate-90 w-60 h-px border-t-2 border-dashed relative top-[22.25rem] right-40 lg:rotate-0 lg:w-64 lg:top-[8.25rem] lg:left-48 lg:right-0"> </div>
        <div class="rotate-90 w-60 h-px border-t-2 border-dashed relative top-[42.5rem] right-40 lg:rotate-0 lg:w-64 lg:top-[8.25rem] lg:right-48" > </div>
        <div class="grid grid-rows-1 gap-12 pl-12 lg:grid-cols-3 lg:gap-16 lg:pl-0">
            <div class="grid lg:grid-rows-6 lg:gap-3">
                <img class="lg:m-auto lg:row-span-1" :src="require('@/assets/images/elsa-ambassador/how-to-join-1.svg')"/>
                <span class="relative right-14 top-24 rounded-full text-white bg-white/[.15] text-sm flex w-9 h-9 mr-4 items-center justify-center lg:text-base lg:w-11 lg:h-11 lg:m-auto lg:row-span-1 lg:top-0 lg:right-0">1</span>
                <div class="bg-white/[.05] w-72 h-40 lg:w-80 rounded-3xl py-6 px-4 lg:h-52 lg:p-6 lg:m-0 lg:text-center lg:row-span-4">
                    <h2 class="text-white font-bold text-lg mb-2 lg:mb-3 lg:text-2xl">Click the form below to fill out your application</h2>
                    <p class="text-white/[0.6] text-base lg:text-lg">Tell us why you would be a perfect fit.</p>
                </div>
            </div>
            <div class="grid lg:grid-rows-6 lg:gap-3">
                <img class="lg:m-auto" :src="require('@/assets/images/elsa-ambassador/how-to-join-2.svg')"/>
                <span class="relative right-14 top-24 rounded-full text-white bg-white/[.15] text-sm flex w-9 h-9 mr-4 items-center justify-center lg:text-base lg:w-11 lg:h-11 lg:m-auto lg:row-span-1 lg:top-0 lg:right-0">2</span>
                <div class="bg-white/[.05] w-72 h-40 lg:w-80 lg:h-52 rounded-3xl py-6 px-4 lg:p-6 lg:m-0 lg:text-center lg:row-span-4">
                    <h2 class="text-white font-bold text-lg mb-2 lg:mb-3  lg:text-2xl">We will review your application</h2>
                    <p class="text-white/[0.6] text-base lg:text-lg">We will be looking for English learners and/or teachers with passion, creativity and positivity.</p>
                </div>
            </div>
            <div class="grid lg:grid-rows-6 lg:gap-3">
                <img class="lg:m-auto" :src="require('@/assets/images/elsa-ambassador/how-to-join-3.svg')"/>
                <span class="relative right-14 top-24 rounded-full text-white bg-white/[.15] text-sm flex w-9 h-9 mr-4 items-center justify-center lg:text-base lg:w-11 lg:h-11 lg:m-auto lg:row-span-1 lg:top-0 lg:right-0">3</span>
                <div class="bg-white/[.05] w-72 h-40 lg:w-80 lg:h-52 rounded-3xl py-6 px-4 lg:p-6 lg:m-0 lg:text-center lg:row-span-4">
                    <h2 class="text-white font-bold text-lg mb-2 lg:mb-3 lg:text-2xl">We will notify you with the result</h2>
                    <p class="text-white/[0.6] text-base lg:text-lg">We will inform you of the result via email. So please keep an eye on your inbox!</p>
                </div>
            </div>
        </div>
        <button class="request-a-demo ga-track relative top-10 lg:-top-[4.5rem]" @click="formOpen">Apply Here</button>
    </div>
  </section>
</template>

<script>
export default {
    methods: {
        formOpen() {
            window.location = 'https://docs.google.com/forms/d/e/1FAIpQLSem_N0zywizLbsQL0RoA5dr-W48x0_2rWq24qPsAGdvM7o6eA/viewform';
    }
  }
}
</script>

<style lang="scss" scoped>
.how-to-join {
    background: linear-gradient(180deg, #5449C5 11.27%, #0D0D25 213.97%);
}
.api-io {
    @media (max-width: 1200px) {
        font-size: 1.25rem;
    }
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

.api-io-text {
    @media (max-width: 1200px) {
        font-size: 1.125rem;
    }
}


</style>
