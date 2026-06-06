<template>
    <div :class="[
        'bg-teamPlanBusinessMobile md:bg-teamPlanBusinessDesktop bg-cover rounded-[28px] px-[16px] overflow-hidden',
        'flex flex-col justify-between',
        'xmd:w-[397px] xmd:h-[598px] xmd:px-[24px] ',
        'h-fit sm:w-[70%] w-[343px]'
    ]">
        <div :class="[
            'flex flex-col gap-y-[16px]'
        ]">
            <div :class="[
                'header flex justify-between items-center'
            ]">
                <div :class="[
                    'bg-white h-[50px] w-[180px] text-blue-1000 text-[16px] font-semibold leading-[19px]',
                    'flex justify-center items-center rounded-br-[25px] rounded-bl-[25px]'
                ]">
                    {{ teamPlanTitle }}
                </div>
                <div :class="[
                    'user-count',
                    'text-[13px] font-medium leading-[15px] text-white',
                    'py-[6px] px-[12px] rounded-[1234px]'
                ]">
                    {{ usersCount }}
                </div>
            </div>

            <div class="text-white flex flex-col gap-y-[5px] justify-center items-center">
                <div>
                    <p :class="[
                        'text-[20px] leading-[23px] font-light text-center'
                    ]">{{ perUser }}</p>
                </div>
                <p :class="[
                    'font-semibold text-[40px] leading-[49px]',
                    'text-white text-center'
                ]">
                    <span :class="[
                        'text-[24px] leading-[29px]',
                        'inline-block mr-[-10px]'
                    ]">{{ currencySymbol }}</span>
                    <span>{{ formatPrice(yearlyPrice) }}</span>
                    <span :class="[
                        'inline-block -ml-2 translate-y-[-1px]',
                        'font-normal text-[20px] leading-[24px]',
                        'text-white'
                    ]">{{ separator }}</span>
                    <span :class="[
                        'inline-block -ml-2',
                        'font-normal text-[20px] leading-[24px]',
                        'text-white'
                    ]">{{ yearLabel }}</span>
                </p>
                <p :class="[
                    'font-medium text-[20px] leading-[24px]',
                    'text-white text-center'
                ]">
                    <span :class="[
                        'text-[14px] leading-[17px]',
                        'inline-block mr-[-4px]'
                    ]">{{ currencySymbol }}</span>
                    <span>{{ formatPrice((monthlyPrice)) }}</span>
                    <span :class="[
                        'inline-block -ml-1 translate-y-[-1px]',
                        'font-normal text-[14px] leading-[17px]',
                        'text-white'
                    ]">{{ separator }}</span>
                    <span :class="[
                        'inline-block -ml-1',
                        'font-normal text-[14px] leading-[17px]',
                        'text-white'
                    ]">{{ monthLabel }}</span>
                </p>
            </div>
            <div :class="[
                'w-full h-[1px] bg-[#E9EEF4]'
            ]">

            </div>
            <div :class="[
                'items',
                'flex flex-col gap-y-[12px]'
            ]">
                <div v-for="text in teamPlanFeatures" :key="text" :class="[
                    'flex gap-x-[12px] items-center'
                ]">
                    <div>
                        <CheckIconWhite />
                    </div>
                    <div :class="[
                        'text-[16px] font-normal leading-[24px] text-white',
                    ]">
                        {{ text }}
                    </div>
                </div>
            </div>
        </div>
        <div :class="[
            'flex gap-x-[16px] w-full mb-[20px] mt-[24px]',
            'lg:mt-[0px]'
        ]">
            <div :class="[
                'rounded-[200px] h-[51px] bg-white text-blue-1000 font-semibold cursor-pointer',
                'flex justify-center items-center px-[15px] py-[15px] ',
                'w-full'
            ]">
                <p :class="['w-full py-4 flex justify-center']" @click="scrollToFormSection">
                    <span :class="['text-[16px] text-nowrap']">
                        {{ requestDemoLabel }}
                    </span>
                </p>
            </div>
        </div>
    </div>
</template>
<script>
import CheckIconWhite from './CheckIconWhite.vue';
import { FORM_SECTION_ID } from '@/constants/Landing';
export default {
    components: {
        CheckIconWhite
    },
    data() {
        return {
            yearLabel: '年',
            monthLabel: '月',
            separator: '/',
            perUser: '１ユーザーあたり',
            teamPlanTitle: "チームプラン",
            usersCount: "2 - 20人用",
            monthlyPrice: "",
            yearlyPrice: "",
            currencySymbol: ' ¥',
            teamPlanFeatures: [
                "発音診断テスト",
                "個人の学習ニーズに合わせたラーニングパス",
                "7,900以上のレッスン & エクササイズ",
                "主要出版社から提供される限定コンテンツ",
                "シナリオ別に無制限で使えるAI英会話機能",
                "各種資格試験（IELTS、TOEFLなど）のスコア予測機能",
                "AIによる個別フィードバック"
            ],
            requestDemoLabel: "問い合わせる",
        }
    },
    mounted() {
        this.fetchData()
    },
    methods: {
        fetchData() {
            this.$axios.get(`${process.env.websiteURL}/api/get-price-by-code`, {
                params: {
                    code: 'B2B_BUSINESSJP'
                },
            })
                .then((response) => {
                    this.yearlyPrice = (response?.data?.data?.B2B_BUSINESSJP?.base_prices?.one_year_credit_premium || 0);
                    this.monthlyPrice = +this.yearlyPrice / 12;
                })
        },
        formatPrice(number) {
            return new Intl.NumberFormat('en-US', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2,
            }).format(number);
        },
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
<style scoped>
.user-count {
    background: #FFFFFF54;
    border: 1px solid #FAF7F7B0;
}
</style>