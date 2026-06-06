<template>
    <div :class="['py-[40px] lg:py-[64px] bg-blue-50']">
        <CommonContainer>
            <div class="flex flex-col items-center">
                <div class="w-full flex flex-col items-center gap-[20px]">
                    <h2 :class="['text-[32px] leading-[44px] text-center font-semibold  text-black-900',
                        'lg:text-[40px] lg:leading-[54px] lg:text-left'
                    ]">{{ title }}</h2>
                    <p :class="['text-[13px] lg:leading-[20px] font-medium text-center text-black-500 ',
                        'lg:whitespace-nowrap lg:text-[17px] lg:leading-[25px] lg:text-left'
                    ]">{{ subtitle
                        }}</p>
                </div>
                <div :class="[
                    'flex justify-center w-full mt-[32px] lg:mt-[52px]'
                ]">
                    <div :class="[
                        'flex flex-row items-center relative gap-[73px]',
                    ]">
                        <div :class="[
                            'flex flex-col gap-[16px] w-full',
                            'lg:w-1/2 lg:max-w-[438px] lg:gap-[28px]'
                        ]">
                            <div v-for="(description, index) in descriptions" :key="index" :class="[
                                'flex flex-col gap-[16px]'
                            ]" @mouseenter="handleMouseEnter(index)">
                                <div :class="[
                                    'flex flex-row justify-center gap-[16px] items-center cursor-pointer',
                                    'relative z-10 ',
                                    'lg:gap-[26px] '
                                ]">
                                    <div class="w-[40px]">
                                        <p :class="[
                                            'rounded-full h-[40px] w-[40px] font-semibold relative z-10',
                                            'flex items-center justify-center bg-blue-100 text-white',
                                            activeIndex === index ? 'lg:bg-blue-100 lg:text-white ' : 'lg:bg-blue-50 lg:text-blue-100 lg:border-2 lg:border-solid lg:border-blue-80'
                                        ]">{{ description.index }}</p>
                                    </div>
                                    <div :class="[
                                        'relative w-full font-medium bg-white text-black-900',
                                        activeIndex === index ? 'lg:bg-white lg:text-black-900' : 'lg:bg-transparent lg:text-gray-200',
                                        'lg:max-w-[361px] lg:px-[20px] lg:py-[22px] lg:rounded-[26px] lg:text-[16px] lg:leading-[20.8px]',
                                        'max-w-[361px] px-[14px] py-[12px] rounded-[26px] text-[15px]'
                                    ]">
                                        {{ description.content }}
                                        <!-- screen lg -> 3xl -->
                                        <div v-if="activeIndex === index" :class="[
                                            'absolute rotate-180 left-[-8px] top-1/2 transform -translate-y-1/2 w-0 h-0',
                                            'border-t-[10px] border-b-[10px] border-l-[10px] border-transparent border-l-white rounded-4',
                                            'lg:block',
                                            'hidden'
                                        ]">
                                        </div>
                                        <!-- screen xs -> sm -->
                                        <div :class="[
                                            'absolute rotate-180 top-1/2 transform left-[-8px] -translate-y-1/2 w-0 h-0',
                                            'border-t-[10px] border-b-[10px] border-l-[10px] border-transparent border-l-white rounded-4',
                                            'lg:hidden lg:left-[-10px]',
                                            'block'
                                        ]">
                                        </div>
                                    </div>
                                </div>
                                <div :class="[
                                    'flex w-full h-full gap-[16px]',
                                    'lg:hidden'
                                ]">
                                    <div class="w-[40px]"></div>
                                    <div class="flex w-full h-full justify-center">
                                        <img data-not-lazy :class="[
                                            'w-full h-full',
                                            description.index === 2 || description.index === 4 ? 'max-w-[287px]' : 'max-w-[175px]'
                                        ]" :src="description.imageUrl" alt="description-elsa">
                                    </div>
                                </div>
                            </div>
                            <div :class="[
                                'absolute left-[19px] h-[84%] top-[2%] w-[2px] bg-blue-80 '
                                , 'lg:h-[88%] lg:top-[6%] lg:left-[24px]'
                            ]">

                            </div>
                        </div>
                        <div :class="[
                            'hidden w-0',
                            'lg:flex lg:justify-center lg:items-center lg:w-[486px] lg:h-full lg:relative'
                        ]">
                            <img v-for="(description, index) in descriptions" :key="index" :src="description.imageUrl"
                                :class="{
                                    'absolute inset-0 object-cover transition-all duration-[800ms] w-full my-auto': true,
                                    'opacity-100 z-10 ': activeIndex === index,
                                    'opacity-0 z-0 translate-y-[-10%]  translate-x-[120%] rotate-[-10deg]': activeIndex !== index
                                }" data-not-lazy alt="thumnail" />
                        </div>
                    </div>
                </div>
                <div :class="[
                    'rounded-[123px] w-[264px] h-[56px] bg-button cursor-pointer mt-[28px] flex items-center justify-center',
                    'lg:mt-[71px] lg:w-[280px] lg:h-[72px]',
                ]" @click="scrollToFormSection">
                    <span :class="[
                        'font-semibold text-white',
                        'text-[16px] leading-[16px] lg:text-[22px] lg:leading-[32px]'
                    ]">{{ ctaText }}</span>
                </div>
            </div>
        </CommonContainer>
    </div>
</template>
<script>
import CommonContainer from './../common/layout/CommonContainer.vue';
import { FORM_SECTION_ID } from '@/constants/Landing'
export default {
    components: {
        CommonContainer
    },
    data() {
        return {
            ctaText: 'デモを申し込む',
            title: 'ELSAが選ばれる理由',
            activeIndex: 0,
            subtitle: 'ELSA Speakは、Googleが出資するAI駆動の英語学習プラットフォームです。190以上の国と地域で、5,000万人のユーザーに信頼されています。',
            descriptions: [
                {
                    index: 1,
                    content: '8,000以上のスピーキングレッスンに社員がすぐにアクセスできるように提供します。',
                    imageUrl: require('@/assets/images/landing/business/elsa-description/first-elsa-description.webp')
                },
                {
                    index: 2,
                    content: '採用面接、職場での会話、同僚とのやり取り、海外出張、営業、カスタマーサービス、ホスピタリティ、ヘルスケア、IT、製造業、コールセンター、金融業務など、ニーズに合わせたトピックで学ぶことができます。',
                    imageUrl: require('@/assets/images/landing/business/elsa-description/second-elsa-description.webp')
                },
                {
                    index: 3,
                    content: 'AIロールプレイで、没入型の学習体験をしましょう。',
                    imageUrl: require('@/assets/images/landing/business/elsa-description/thirt-elsa-description.webp')
                },
                {
                    index: 4,
                    content: 'リアルタイム分析でエンゲージメントを測定・評価します。',
                    imageUrl: require('@/assets/images/landing/business/elsa-description/fourth-elsa-description.webp')
                },
                {
                    index: 5,
                    content: '各学習者にパーソナライズされた学習計画を作成します。',
                    imageUrl: require('@/assets/images/landing/business/elsa-description/fifth-elsa-description.webp')
                },
                {
                    index: 6,
                    content: 'ゲーミフィケーション要素を取り入れ、楽しく学習に取り組むことができます。',
                    imageUrl: require('@/assets/images/landing/business/elsa-description/sixth-elsa-description.webp')
                }
            ]
        }
    },
    methods: {
        handleMouseEnter(index) {
            this.activeIndex = index;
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