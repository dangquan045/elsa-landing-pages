<template>
    <div class="w-full fixed z-50 shadow-[0_1px_6px_rgba(0,0,0,0.2)] bg-white">
        <div :class="['m-auto w-full max-w-[1440px] px-[16px] lg:px-[32px] xl:px-[60px]',
            'flex flex-row justify-between items-center py-[20px] lg:py-[17px]']">
            <div class="shrink-0">
                <img :class="[
                    'hidden',
                    'lg:block'
                ]" src="@/assets/images/landing/logo.svg" alt="logo" />
                <img :class="[
                    'block w-[60px] h-[60px]',
                    'lg:hidden'
                ]" src="@/assets/images/landing/business/lead-form/elsa-logo.svg" alt="logo" />
            </div>
            <div :class="[
                'bg-linearGradientBg p-[1px] rounded-[125px]',
            ]">
                <div :class="[
                    'flex flex-row gap-x-2 p-[4px]',
                    'bg-white rounded-[123px]'
                ]">
                    <a :href="tabs[0].url" :class="[
                        'hover:bg-linearGradientBg hover:!text-white text-orange-100 font-semibold rounded-[123px]',
                        'text-[13px] leading-[16px] py-[8px]',
                        'md:text-[15px] md:leading-[20px] md:py-[8px]',
                        'lg:py-4 lg:text-[20px] lg:leading-[24px]',
                        'flex justify-center w-[106px] lg:w-[187px]',
                        $route.fullPath.includes(`${tabs[0].url}`) ? 'bg-linearGradientBg !text-white' : ''
                    ]">{{ tabs[0].name }}</a>
                    <a :href="tabs[1].url" :class="[
                        'text-orange-100 hover:bg-linearGradientBg hover:!text-white font-semibold rounded-[123px]',
                        'text-[13px] leading-[16px] py-[8px]',
                        'md:text-[15px] md:leading-[20px] md:py-[8px]',
                        'lg:py-4 lg:text-[20px] lg:leading-[24px] ',
                        'flex justify-center w-[106px] lg:w-[187px]',
                        $route.fullPath.includes(`${tabs[1].url}`) ? 'bg-linearGradientBg !text-white' : ''
                    ]">{{ tabs[1].name }}</a>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts">

export default {
    data() {
        return {
            tabs: [
                {
                    name: "ELSA Schools",
                    url: "/ja/english-for-schools/plans"
                },
                {
                    name: "ELSA Business",
                    url: "/ja/english-for-companies/plans"
                },
            ]
        }
    }
}
</script>
