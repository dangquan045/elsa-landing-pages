<template>
  <section id="who-we-are-looking-for" class="who-we-are flex justify-center bg-white relative pt-[3.25rem] px-4 lg:py-20 lg:px-40">
    <div class="max-w-lg lg:max-w-[1180px]">
        <img src="@/assets/images/elsa-ambassador/rectangle-left.svg" alt="" class="hidden md:block md:absolute md:left-0"/>
        <h1 class="text-center text-[1.75rem] leading-9 font-bold mb-9 text-[#1F1D44] lg:text-5xl lg:mb-20">
            Who We Are Looking For
        </h1>
        <div class="grid grid-cols-1 gap-4 justify-items-center text-[#333333] max-w-lg m-auto lg:max-w-6xl lg:grid-cols-2 lg:gap-8">
            <div class="grid grid-cols-4 gap-4 col-span-1 px-3 py-4 shadow-[0_16px_64px_rgba(170,169,185,0.48)] rounded-[20px] h-fit lg:grid-cols-6 lg:gap-0 lg:h-auto lg:px-4 lg:py-6 lg:min-h-[12.5rem]">
                <img src="@/assets/images/elsa-ambassador/passion.svg" alt="" class="col-span-1 w-30 m-auto lg:col-span-2"/>
                <div class="col-span-3 self-center lg:col-span-4">
                    <h2 class="text-[#19114C] text-base font-medium md:leading-6 md:mb-2 md:text-xl lg:text-[2rem] lg:leading-10">Passion</h2>
                    <p class="text-[#19114C] text-[14px] opacity-70 md:text-base md:px-0">You have a keen interest in learning and/or teaching English.</p>
                </div>
            </div>
            <div class="grid grid-cols-4 gap-4 col-span-1 px-3 py-4 shadow-[0_16px_64px_rgba(170,169,185,0.48)] rounded-[20px] h-fit lg:grid-cols-6 lg:gap-0 lg:h-auto  lg:px-4 lg:py-6 lg:min-h-[12.5rem]">
                <img src="@/assets/images/elsa-ambassador/reach.svg" alt="" class="col-span-1 w-30 m-auto lg:col-span-2"/>
                <div class="col-span-3 self-center lg:col-span-4">
                    <h2 class="text-[#19114C] text-base font-medium md:leading-6 md:mb-2 md:text-xl lg:text-[2rem] lg:leading-10">Reach</h2>
                    <p class="text-[#19114C] text-[14px] opacity-70 md:text-base md:px-0">You are a content creator with an audience of at least 2000 real* followers and ideally a 5% to 7% engagement rate according to Social Blade.</p>
                </div>
            </div>
            <div class="grid grid-cols-4 gap-4 col-span-1 px-3 py-4 shadow-[0_16px_64px_rgba(170,169,185,0.48)] rounded-[20px] h-fit lg:grid-cols-6 lg:gap-0 lg:h-auto  lg:px-4 lg:py-6 lg:min-h-[12.5rem]">
                <img src="@/assets/images/elsa-ambassador/audience.svg" alt="" class="col-span-1 w-30 m-auto lg:col-span-2"/>
                <div class="col-span-3 self-center lg:col-span-4">
                    <h2 class="text-[#19114C] text-base font-medium md:leading-6 md:mb-2 md:text-xl lg:text-[2rem] lg:leading-10">Audience</h2>
                    <p class="text-[#19114C] text-[14px] opacity-70 md:text-base md:px-0">The majority of your audience consists of non-native English speakers.</p>
                </div>
            </div>
            <div class="grid grid-cols-4 gap-4 col-span-1 px-3 py-4 shadow-[0_16px_64px_rgba(170,169,185,0.48)] rounded-[20px] h-fit lg:grid-cols-6 lg:gap-0 lg:h-auto  lg:px-4 lg:py-6 lg:min-h-[12.5rem]">
                <img src="@/assets/images/elsa-ambassador/active.svg" alt="" class="col-span-1 w-30 m-auto lg:col-span-2"/>
                <div class="col-span-3 self-center lg:col-span-4">
                    <h2 class="text-[#19114C] text-base font-medium md:leading-6 md:mb-2 md:text-xl lg:text-[2rem] lg:leading-10">Active</h2>
                    <p class="text-[#19114C] text-[14px] opacity-70 md:text-base md:px-0">You regularly (at least 4 times a month) post on one or more of the following platforms: TikTok, YouTube, Instagram, Snapchat, Twitter, Facebook, Twitch, Podcasting platform.</p>
                </div>
            </div>
        </div>
        <p class="text-[0.875rem] mb-8 mt-12 text-center font-medium text-[#A29FB8] md:mb-5 md:mt-20 md:text-base">*Creators with artificial followers and engagement will not be accepted into the program.</p>
        <hr>
    </div>
  </section>
</template>

<script>
export default {}
</script>

<style lang="scss" scoped>
.who-we-are {
    @media (max-width: 1360px) and (min-width: 1024px) {
        padding-left: 0.875rem;
        padding-right: 0.875rem;
    }
}
</style>
