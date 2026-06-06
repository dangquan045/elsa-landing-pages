<template>
  <div :class="['bg-white']">
    <CommonContainer :custom-class="'pt-[40px] lg:!pt-[50px] flex flex-col items-center'">
      <div
        :class="[
          'w-full bg-white shadow-[-2px_4px_21px_0px_rgba(0,0,0,0.11)] py-[24px] rounded-[20px]',
          'flex flex-col-reverse gap-y-[24px] px-[14px]',
          'lg:flex-row lg:items-center lg:p-[24px] lg:gap-x-[80px]',
          'max-lg:max-w-[550px]',
        ]"
      >
        <div :class="['flex flex-col gap-y-[30px]', 'md:gap-y-[50px]', 'lg:gap-y-[80px]']">
          <h2
            :class="[
              'text-[#121131] text-[28px] font-semibold text-center',
              'max-lg:hidden lg:text-[40px] lg:text-left',
            ]"
          >
            {{ title }}
          </h2>
          <div :class="['flex flex-row items-center gap-x-[8px]']">
            <div class="w-[38px] h-[38px] lg:w-[44px] lg:h-[44px]">
              <img src="@/assets/images/landing/business/feedback/user-default.webp" alt="" />
            </div>
            <div :class="['flex flex-col gap-y-[6px] max-w-[268px]']">
              <h3 :class="['text-[14px] lg:text-[15px] text-[#121131] leading-[22px] font-semibold']">
                {{ info.title }}
              </h3>
              <p :class="['text-[#6D758F] text-[12px] font-normal lg:whitespace-nowrap']">
                {{ info.content }}
              </p>
            </div>
          </div>
        </div>
        <div class="max-lg:px-[10px]">
          <div :class="['bg-[#F2F7FF] flex-1 rounded-[12px] px-[16px] py-[20px]', 'lg:p-[24px]']">
            <div :class="['flex flex-col gap-y-[24px]', 'max-lg:items-center']">
              <div
                :class="[
                  'right-[34px] h-[40px] w-[40px] rounded-full bg-quoteBg',
                  'lg:h-[46px] lg:w-[46px] ',
                  'flex justify-center items-center',
                ]"
              >
                <img src="@/assets/images/landing/business/quote.svg" alt="quote" />
              </div>
              <div
                :class="[
                  'text-[14px] text-[#121131] font-semibold max-lg:text-center',
                  'md:text-[18px]',
                  'lg:text-[20px]',
                ]"
              >
                {{ content }}
              </div>
              <div>
                <p :class="['text-[14px] font-normal leading-[150%]', 'text-[#6D758F]', 'lg:text-[14px]']">
                  {{ link.note }}
                  <a :href="link.url" target="_blank" :class="['text-blue-400 underline']">
                    {{ link.text }}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:hidden">
          <h2 :class="['text-[28px] text-[#121131] font-semibold text-center', 'lg:text-[40px] lg:text-left']">
            {{ title }}
          </h2>
        </div>
      </div>
      <div class="pt-[40px] lg:!pt-[50px] w-full h-[1px] border-b-[1px] border-b-[#BABABA] max-lg:max-w-[550px]"></div>
    </CommonContainer>
  </div>
</template>
<script>
import CommonContainer from '../common/layout/CommonContainer.vue'

export default {
  components: {
    CommonContainer,
  },
  data() {
    return {
      title: '導入企業様の声',
      info: {
        title: '村上 儀明 様',
        content: '株式会社ニューバランス  人事総務部ディレクター',
      },
      content:
        '「当社でもやはり英語学習、特に会話っていうところのスキルを上げていかなくてはいけないという背景があり、いろいろ選択肢がある中で、やはりコストの面も含めて、一番今の時代の中で先端というところとベストな選択というところでELSAを選ばせていただきました。」',
      link: {
        note: '>> 導入企業様の事例動画は',
        text: 'こちら',
        url: 'https://www.youtube.com/watch?v=qAEYRB10r9U&t=65s',
      },
    }
  },
}
</script>
