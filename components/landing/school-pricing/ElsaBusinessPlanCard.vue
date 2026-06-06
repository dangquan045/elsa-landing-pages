<template>
    <div :class="[
        'w-full max-w-[400px] pb-2 md:pb-[21px]',
        'rounded-[28px] shadow-schoolPlan overflow-hidden',
        'flex flex-col items-center bg-white'
    ]">
        <div :class="[
            'flex justify-center items-center',
            'w-full h-[88px] md:h-[96px]',
            'bg-elsaBusinessPlanBg bg-cover bg-bottom'
        ]">
            <p :class="[
                'font-semibold text-[24px] leading-[29px] text-white'
            ]">{{ title }}</p>
        </div>
        <div :class="[
            'w-full max-w-[384px] mt-4 px-4 py-3',
            'flex flex-col gap-y-5'
        ]">
            <div :class="[
                'flex flex-col gap-y-[14px]'
            ]">
                <p :class="[
                    'w-fit px-3 py-[6px] rounded-full bg-[#EB742A2E] mx-auto',
                    'font-medium text-[13px] leading-[15.5px] text-[#EB742A]'
                ]">{{ quantity }}</p>
                <div :class="[
                    'flex flex-col mb-[15px]'
                ]">
                    <p :class="[
                        'font-semibold text-[19px] leading-[24px] md:text-[22px] md:leading-[26px]',
                        'text-black-900 tracking-[-1.8%]'
                    ]">{{ contact }}</p>
                    <p :class="[
                        'font-semibold text-[19px] leading-[24px] md:text-[22px] md:leading-[26px]',
                        'text-black-900 tracking-[-1.8%]'
                    ]">{{ subcontact }}</p>
                </div>
            </div>
            <div :class="['w-full h-[1px] bg-gray-300']"></div>
            <div :class="[
                'flex flex-col gap-y-3 pb-3'
            ]">
                <div v-for="(feature, index) in features" :key="index" :class="[
                    'flex flex-row gap-x-3 items-center'
                ]">
                    <img 
                        :class="['w-4 h-4 object-cover flex-shrink-0']" 
                        :src="require('@/assets/images/landing/school-pricing/orange-check-mark.svg')" 
                        alt="" 
                    />
                    <p :class="[
                        'font-normal text-[16px] leading-[24px] text-black-900'
                    ]">{{ feature }}</p>
                </div>
            </div>
            <div :class="[
                'flex flex-row gap-x-4',
                'w-full max-w-[350px]'
            ]">
                <p :class="[
                    'w-full py-4',
                    'flex justify-center',
                    'rounded-full bg-elsaBusineesPlanButtonBg cursor-pointer',
                ]" @click="scrollToFormSection"><span :class="[
                    'font-semibold text-[16px] leading-[19px] text-white'
                ]">{{ requestDemo }}</span></p>
            </div>
        </div>
    </div>
</template>
<script>
import { FORM_SECTION_ID } from '@/constants/Landing'
export default {
    data() {
        return {
            title: "ELSA for Schools プラン",
            quantity: "21人以上",
            contact: "料金プランについてはELSA法人",
            subcontact: "営業部までお問い合わせください。",
            features: [
                "発音診断テスト",
                "個人の学習ニーズに合わせたラーニングパス",
                "7,900以上のレッスン & エクササイズ",
                "主要出版社から提供される限定コンテンツ",
                "シナリオ別に無制限で使えるAI英会話機能",
                "各種資格試験（IELTS、TOEFLなど）のスコア予測機能",
                "AIによる個別フィードバック",
                "学習者の弱点分析と進捗レポート",
                "カスタマーサクセスによるサポート機能付き",
            ],
            requestDemo: "問い合わせる",
        }
    },
    methods:{
        scrollToFormSection() {
            const section = document.getElementById(FORM_SECTION_ID);
            if (section) {
                window.scrollTo({
                    top: section.offsetTop - 100,
                    behavior: 'smooth',
                });
            }
        }
    }
}
</script>