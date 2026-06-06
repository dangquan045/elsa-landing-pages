<template>
  <div
    :class="[
      'w-full max-w-[400px] pb-2 md:pb-[21px]',
      'rounded-[28px] shadow-schoolPlan overflow-hidden',
      'flex flex-col items-center bg-white',
    ]"
  >
    <div
      :class="[
        'flex justify-center items-center flex-shrink-0',
        'w-full h-[88px] md:h-[96px]',
        'bg-teamPlanBg bg-cover bg-bottom',
      ]"
    >
      <p :class="['font-semibold text-[24px] leading-[29px] text-white']">{{ title }}</p>
    </div>
    <div :class="['w-full max-w-[380px] mt-4 px-4 py-3', 'flex flex-col gap-y-5 h-full']">
      <div :class="['flex flex-col gap-y-[14px] items-center']">
        <p
          :class="[
            'w-fit px-3 py-[6px] rounded-full bg-opacity-1',
            'font-medium text-[13px] leading-[15.5px] text-blue-250',
          ]"
        >
          {{ quantity }}
        </p>
        <div :class="['flex flex-col gap-y-[2px]']">
          <p :class="['font-light text-[20px] leading-[24px]', 'text-black-500 tracking-[-1.8%] text-center']">
            {{ label }}
          </p>
          <p :class="['font-semibold text-[40px] leading-[49px]', 'text-black-900 text-center']">
            <span :class="['text-[24px] leading-[29px]', 'inline-block mr-[-10px]']">{{ currencySymbol }}</span>
            <span>{{ formatPrice(yearPrice) }}</span>
            <span
              :class="[
                'inline-block -ml-2 translate-y-[-1px]',
                'font-normal text-[20px] leading-[24px]',
                'text-black-500',
              ]"
              >{{ slash }}</span
            >
            <span :class="['inline-block -ml-2', 'font-normal text-[20px] leading-[24px]', 'text-black-500']">{{
              yearLabel
            }}</span>
          </p>
          <p :class="['font-medium text-[20px] leading-[24px]', 'text-black-900 text-center']">
            <span :class="['text-[14px] leading-[17px]', 'inline-block mr-[-4px]']">{{ currencySymbol }}</span>
            <span>{{ formatPrice(yearPrice / 12) }}</span>
            <span
              :class="[
                'inline-block -ml-1 translate-y-[-1px]',
                'font-normal text-[14px] leading-[17px]',
                'text-black-500',
              ]"
              >{{ slash }}</span
            >
            <span :class="['inline-block -ml-1', 'font-normal text-[14px] leading-[17px]', 'text-black-500']">{{
              monthLabel
            }}</span>
          </p>
        </div>
      </div>
      <div :class="['w-full h-[1px] bg-gray-300']"></div>
      <div :class="['flex flex-col gap-y-3 h-full', 'pb-3']">
        <div v-for="(feature, index) in features" :key="index" :class="['flex flex-row gap-x-3 items-center']">
          <img
            :class="['w-4 h-4 object-cover flex-shrink-0']"
            :src="require('@/assets/images/landing/school-pricing/blue-check-mark.svg')"
            alt=""
          />
          <p :class="['font-normal text-[16px] leading-[24px] text-black-900']">{{ feature }}</p>
        </div>
      </div>
      <div :class="['flex flex-row gap-x-4', 'w-full max-w-[350px]']">
        <p
          :class="['w-full py-4', 'flex justify-center', 'rounded-full bg-button cursor-pointer']"
          @click="scrollToFormSection"
        >
          <span :class="['font-semibold text-[16px] leading-[19px] text-white']">{{ requestDemo }}</span>
        </p>
      </div>
    </div>
  </div>
</template>
<script>
import { FORM_SECTION_ID } from '@/constants/Landing'
export default {
  data() {
    return {
      title: 'チームプラン',
      quantity: '2 - 20人用',
      yearPrice: 0,
      currencySymbol: '¥',
      label: '１ユーザーあたり',
      monthLabel: '月',
      yearLabel: '年',
      slash: '/',
      features: [
        '発音診断テスト',
        '個人の学習ニーズに合わせたラーニングパス',
        '7,900以上のレッスン & エクササイズ',
        '主要出版社から提供される限定コンテンツ',
        'シナリオ別に無制限で使えるAI英会話機能',
        '各種資格試験（IELTS、TOEFLなど）のスコア予測機能',
        'AIによる個別フィードバック',
      ],
      requestDemo: '問い合わせる',
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    fetchData() {
      this.$axios
        .get(`${process.env.websiteURL}/api/get-price-by-code`, {
          params: {
            code: 'B2B_SCHOOLJP',
          },
        })
        .then((response) => {
          this.yearPrice = response?.data?.data?.B2B_SCHOOLJP?.base_prices?.one_year_credit_premium || 0
        })
    },
    formatPrice(number) {
      return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(number)
    },
    scrollToFormSection() {
      const section = document.getElementById(FORM_SECTION_ID)
      if (section) {
        window.scrollTo({
          top: section.offsetTop - 100,
          behavior: 'smooth',
        })
      }
    },
  },
}
</script>
