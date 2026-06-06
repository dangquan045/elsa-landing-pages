<template>
    <div :class="[
        'elsa-bussiness-plan-card bg-white rounded-[28px] px-[16px]',
        'flex flex-col justify-between',
        'xmd:w-[399px] xmd:h-[598px] xmd:px-[24px]',
        'h-fit sm:w-[70%] w-[343px]'
    ]">
        <div :class="[
            'flex flex-col gap-y-[16px] mt-[-1px]'
        ]">
            <div :class="[
                'header flex justify-between items-center'
            ]">
                <div :class="[
                    'bg-button h-[50px] w-[198px] text-white text-[16px] font-semibold leading-[19px]',
                    'flex justify-center items-center rounded-br-[25px] rounded-bl-[25px]',
                    'lg:ml-0 ml-[10px]'
                ]">
                    {{ elsaBussiesPlanTitle }}
                </div>
                <div :class="[
                    'user-count',
                    'text-[13px] font-medium leading-[15px] text-blue-1000',
                    'py-[6px] px-[12px] rounded-[1234px]'
                ]">
                    {{ usersCount }}
                </div>
            </div>

            <div :class="[
                'text-[19px] font-semibold leading-[24px] md:mt-[3px]',
                'lg:text-[21px] lg:leading-[26px] text-black-900'
            ]">
                <h3 :class="[
                    'tracking-[-1.8%]'
                ]">{{ contact }}</h3>
                <p :class="[
                    'tracking-[-1.8%]'
                ]">
                    {{ subcontact }}
                </p>
            </div>

            <div class="w-full h-[1px] mt-[10px] bg-[#CBD5E1]">

            </div>
            <div :class="[
                'items',
                'flex flex-col gap-y-[12px]'
            ]">
                <div v-for="text in elsaBussiesPlanFeatures" :key="text" :class="[
                    'flex gap-x-[12px] items-center'
                ]">
                    <div>
                        <CheckIconBlue />
                    </div>
                    <div :class="[
                        'text-[16px] font-normal leading-[24px] text-wrap',
                        'text-black-900'
                    ]">
                        {{ text }}
                    </div>
                </div>
            </div>
        </div>
        <div :class="[
            'w-full h-[51px] rounded-[200px] mb-[20px] cursor-pointer text-white bg-button',
            'flex justify-center items-center',
            'text-[16px] font-semibold leading-[20px]',
            'lg:mt-0 mt-[20px]'
        ]">
            <p :class="['w-full py-4 flex justify-center']" @click="scrollToFormSection">
                <span :class="['text-[16px] text-nowrap']">
                    {{ requestDemoLabel }}
                </span>
            </p>
        </div>
    </div>
</template>
<script>
import CheckIconBlue from './CheckIconBlue.vue';
import { FORM_SECTION_ID } from '@/constants/Landing';
export default {
    components: {
        CheckIconBlue
    },
    data() {
        return {
            elsaBussiesPlanTitle: "ELSA for Business プラン",
            contact: "料金プランについてはELSA法人",
            subcontact: "営業部までお問い合わせください。",
            usersCount: "21人以上",
            elsaBussiesPlanFeatures: [
                "発音診断テスト",
                "個人の学習ニーズに合わせたラーニングパス",
                "7,900以上のレッスン & エクササイズ",
                "主要出版社から提供される限定コンテンツ",
                "シナリオ別に無制限で使えるAI英会話機能",
                "各種資格試験（IELTS、TOEFLなど）のスコア予測機能",
                "AIによる個別フィードバック",
                "学習者の弱点分析と進捗レポート",
                "カスタマーサクセスによるサポート機能付き"
            ],
            requestDemoLabel: "問い合わせる",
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
<style>
.user-count {
    background: #579CFF2E;
}

.elsa-bussiness-plan-card {
    border: 1px solid #CBD5E1
}
</style>