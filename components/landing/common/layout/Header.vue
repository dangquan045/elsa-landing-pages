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
                    'block w-[44px] h-[44px] md:w-[60px] md:h-[60px]',
                    'lg:hidden'
                ]" src="@/assets/images/landing/business/lead-form/elsa-logo.svg" alt="logo" />
            </div>
            <div :class="[
                'flex flex-row items-center gap-x-2 md:gap-x-7'
            ]">
                <!-- <a :href="$route.fullPath.includes(`${tabs[0].url}`) ? pricingPlans.schoolPlanUrl : pricingPlans.businessPlanUrl"
                    :class="[
                        'font-medium text-[14px] leading-[24px] md:text-[20px]',
                        'h-fit text-black-900 cursor-pointer'
                    ]"
                >{{ pricingPlans.title }}</a> -->
                <div :class="[
                    'bg-linearGradientBg p-[1px] rounded-[125px]',
                ]">
                    <div :class="[
                        'flex flex-row gap-x-1 md:gap-x-2 p-[4px]',
                        'bg-white rounded-[123px]'
                    ]">
                        <a :href="tabs[0].url" :class="[
                            'hover:bg-linearGradientBg hover:!text-white text-orange-100 font-semibold rounded-[123px]',
                            'text-[13px] leading-[16px] py-[8px]',
                            'md:text-[15px] md:leading-[20px] md:py-[8px]',
                            'lg:py-4 lg:text-[20px] lg:leading-[24px]',
                            'flex justify-center w-[94px] md:w-[106px] lg:w-[187px]',
                            $route.fullPath.includes(`${tabs[0].url}`) ? 'bg-linearGradientBg !text-white' : ''
                        ]">{{ tabs[0].name }}</a>
                        <a :href="tabs[1].url" :class="[
                            'text-orange-100 hover:bg-linearGradientBg hover:!text-white font-semibold rounded-[123px]',
                            'text-[13px] leading-[16px] py-[8px]',
                            'md:text-[15px] md:leading-[20px] md:py-[8px]',
                            'lg:py-4 lg:text-[20px] lg:leading-[24px] ',
                            'flex justify-center w-[94px] md:w-[106px] lg:w-[187px]',
                            $route.fullPath.includes(`${tabs[1].url}`) ? 'bg-linearGradientBg !text-white' : ''
                        ]">{{ tabs[1].name }}</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts">

export default {
    data() {
        return {
            pricingPlans: {
                title: '料金プラン',
                schoolPlanUrl: '/ja/english-for-schools/plans',
                businessPlanUrl: '/ja/english-for-companies/plans',
            },
            tabs: [
                {
                    name: "ELSA Schools",
                    url: "/ja/english-for-schools/homepage"
                },
                {
                    name: "ELSA Business",
                    url: "/ja/english-for-companies/homepage"
                },
            ]
        }
    }
}
</script>
