<template>
    <div :class="[
        'w-full pt-[100px]',
        'bg-schoolPricingLinearBg relative'
    ]">
        <div :class="[
            'absolute top-0 w-full h-[420px]',
            'bg-schoolPricingCircleLayer bg-contain'
        ]"></div>
        <div :class="[
            'absolute bottom-0 w-full h-[944px] md:h-[480px]',
            'bg-schoolPricingBgMobile md:bg-schoolPricingBg bg-cover'
        ]"></div>
        <CommonContainer :custom-class="'relative z-10'">
            <div :class="[
                'flex flex-col gap-y-8 md:gap-y-10',
                'items-center justify-center',
                'pt-[30px] pb-[40px] md:pt-[80px] md:pb-[66px]'
            ]">
                <div :class="[
                    'flex flex-col items-center gap-y-4 md:gap-y-5',
                    'max-w-[373px] md:max-w-[840px]'
                ]">
                    <h1 :class="[
                        'font-semibold text-[32px] leading-[44px] text-black-900',
                        'text-center md:text-[40px] md:leading-[46px]'
                    ]">{{ title }}</h1>
                    <p :class="[
                        'font-medium text-[13px] leading-[19.5px] text-black-500',
                        'text-center md:text-[17px] md:leading-[20px]',
                        'max-w-[285px] md:max-w-none'
                    ]">{{ description }}</p>
                </div>
                <div :class="[
                    'flex flex-col items-center w-full',
                    'gap-y-4 md:gap-y-7'
                ]">
                    <div :class="[
                        'flex flex-row gap-x-2 p-1'
                    ]">
                        <p :class="[
                            'px-1 py-2',
                            'font-medium text-[17px] leading-[20px] text-black-900 tracking-[-.1em]'
                        ]">{{ billingCycle }}</p>
                        <div :class="[
                            'p-[1px] rounded-[21px]',
                            'bg-linearGradientBg'
                        ]">
                            <p :class="[
                                'px-4 py-[7px] bg-white rounded-[20px]',
                                'font-medium text-[17px] leading-[20px] text-orange-100'
                            ]">{{ annual }}</p>
                        </div>
                    </div>
                    <div :class="[
                        'flex flex-col gap-y-7 md:flex-row md:gap-x-6',
                        'w-full justify-center items-center md:items-stretch'
                    ]">
                        <TeamPlanCard />
                        <ElsaBusinessPlanCard />
                    </div>
                </div>
            </div>
        </CommonContainer>

    </div>
</template>
<script>
import CommonContainer from '../common/layout/CommonContainer.vue';
import TeamPlanCard from './TeamPlanCard.vue';
import ElsaBusinessPlanCard from './ElsaBusinessPlanCard.vue';
export default {
    components: {
        CommonContainer,
        TeamPlanCard,
        ElsaBusinessPlanCard
    },
    data() {
        return {
            title: "学習スタイルにあわせて支払いを調整できます",
            description: "英語学習の導入形態・規模やニーズにあわせて最適なプランをご用意しています。",
            billingCycle: "請求サイクル：",
            annual: "年間請求",
        }
    }
}
</script>
