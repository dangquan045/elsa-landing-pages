<template>
    <div class="pt-[100px] w-full pb-[50px] md:pb-[80px] bg-businesPricingBgMobile md:bg-businesPricingBg bg-cover">
        <div :class="[
            'h-auto md:h-[541px]',
            'flex items-center flex-col'
        ]">
            <div :class="[
                'mt-[30px] md:mt-[80px] flex items-center flex-col',
                'max-w-[373px] md:max-w-[840px]'
            ]">
                <h2 :class="[
                    'text-[32px] leading-[44px] font-semibold text-white text-center',
                    'lg:text-[40px] lg:leading-[46px] '
                ]">{{ title }}</h2>
                <p :class="[
                    'mt-[16px] md:mt-[20px] text-[13px] leading-[19px] font-medium text-white text-center',
                    'lg:text-[17px] lg:leading-[20px]',
                    'max-w-[285px] md:max-w-none'
                ]">{{ subtitle }}</p>
            </div>

            <div :class="[
                'tablist rounded-[28px] mt-[32px] md:mt-[40px]',
                'flex flex-row gap-x-2 p-1'
            ]">
                <p :class="[
                    'px-1 py-2',
                    'font-normal text-[17px] leading-[20px] text-white'
                ]">{{ tab.first }}</p>
                <div :class="[
                    'p-[1px] rounded-[21px]',
                    'bg-linearGradientBg'
                ]">
                    <p :class="[
                        'px-4 py-[7px] bg-white rounded-[20px]',
                        'font-medium text-[17px] leading-[20px] text-orange-100'
                    ]">{{ tab.second }}</p>
                </div>
            </div>
        </div>

        <div :class="[
            'flex flex-col gap-x-[24px] gap-y-[0px] w-full xmd:justify-center ',
            'xmd:flex-row lg:px-[0px] md:mt-[-260px]',
            'items-center gap-y-[28px] gap-x-[0px] px-[16px] mt-[20px]'
        ]">
            <TeamPlanCard />
            <ElsaBussinessPlanCard />
        </div>
    </div>
</template>
<script>
import TeamPlanCard from './TeamPlanCard.vue';
import ElsaBussinessPlanCard from './ElsaBussinessPlanCard.vue';
export default {
    components: {
        TeamPlanCard,
        ElsaBussinessPlanCard
    },
    data() {
        return {
            title: '学習スタイルにあわせて支払いを調整できます',
            subtitle: '英語学習の導入形態・規模やニーズにあわせて最適なプランをご用意しています。',
            tab: {
                first: '請求サイクル：',
                second: '年間請求'
            }
        }
    }
}
</script>
<style scoped>
.tablist {
    background: #F3F3F733;
    border: 1px solid #F3F3F747;
}
</style>