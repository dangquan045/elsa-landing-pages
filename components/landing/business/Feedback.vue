<template>
    <div :class="[
        'pt-10 pb-[60px] bg-businessFeedbackBg bg-cover md:py-[64px]'
    ]">
        <CommonContainer>
            <div :class="[
                'flex flex-col gap-y-[32px] relative',
                'lg:gap-y-[52px]'
            ]">
                <h2 :class="[
                    'font-semibold text-[32px] leading-[44px] text-center text-white',
                    'lg:text-[40px] lg:leading-[54px]'
                ]">{{ title }}</h2>
                <!-- show when screen is lg -> 3xl -->
                <div :class="[
                    '[&>div>div>div]:!h-auto',
                    'relative hidden',
                    'lg:block'
                ]">
                    <swiper :slides-per-view="3" :space-between="24" @swiper="onSwiperReady"
                        @snapIndexChange="onSlideChange">
                        <swiper-slide v-for="(feedback, index) in feedbacks" :key="index">
                            <div :class="[
                                'flex flex-col gap-y-[22px]',
                                'w-full h-full px-6 py-10',
                                'bg-white rounded-[20px]'
                            ]">
                                <div :class="[
                                    'w-full h-[80px] flex gap-x-2 items-center flex-shrink-0',
                                ]">
                                    <img :class="[
                                        'max-w-full max-h-full h-auto object-cover'
                                    ]"
                                    :style="{ width: feedback.logo.widthDesktop + 'px' }"
                                    :src="feedback.logo.url" :alt="feedback.logo.alt" />
                                    <h3 :class="[
                                        'font-semibold text-[20px] leading-[23.2px] text-black-900'
                                    ]">{{ feedback.name }}</h3>

                                </div>
                                <div :class="[
                                    'px-5 py-7 rounded-[20px] bg-black-100',
                                    'relative h-full'
                                ]">
                                    <div v-for="(feedbackItem, feedbackItemIndex) in feedback.feedbackList"
                                        :key="feedbackItemIndex" :class="[
                                            'font-normal text-[15px] leading-[22.5px] text-gray-200'
                                        ]">
                                        <p :class="[
                                            'max-w-full'
                                        ]">{{ feedbackItem.title }}</p>
                                        <p :class="[
                                            'max-w-full'
                                        ]">{{ feedbackItem.description }}</p>
                                    </div>
                                    <div :class="[
                                        'absolute top-[0] translate-y-[-21px] right-[34px]',
                                        'h-[46px] w-[46px] rounded-full bg-quoteBg',
                                        'flex justify-center items-center'
                                    ]">
                                        <img src="@/assets/images/landing/business/quote.svg" alt="quote" />
                                    </div>
                                </div>
                            </div>
                        </swiper-slide>
                    </swiper>
                    <div v-if="feedbacks.length > 3" :class="[
                        'absolute top-[50%] right-[-91px] translate-y-[-50%]',
                        'w-[54px] h-[54px] hidden xl:flex justify-center items-center',
                        'rounded-full bg-white shadow-swiperNavigation'
                    ]" @click="nextSlide">
                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.5455 21.1363L18.6818 14.9999L12.5455 8.86353" stroke="#121131" stroke-width="2"
                                stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <div v-if="feedbacks.length > 3" :class="[
                        'absolute top-[50%] left-[-91px] translate-y-[-50%]',
                        'w-[54px] h-[54px] hidden xl:flex justify-center items-center',
                        'rounded-full bg-white shadow-swiperNavigation'
                    ]" @click="prevSlide">
                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.4545 21.1363L11.3182 14.9999L17.4545 8.86353" stroke="#121131" stroke-width="2"
                                stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <div v-if="feedbacks.length > 3" :class="[
                        'flex flex-row gap-x-[8px] justify-center',
                        'w-full mt-8'
                    ]">
                        <div v-for="(_, index) in slideGroupQuantity" :key="index" :class="[
                            'h-2 w-2 rounded-full cursor-pointer',
                            activeIndex === index ? 'bg-blue-200' : 'bg-white'
                        ]" @click="moveSlideTo(index)"></div>
                    </div>
                </div>
                <!-- show when screen is xs-> md -->
                <div :class="[
                    'block lg:hidden',
                    'flex flex-col gap-y-6'
                ]">
                    <div v-for="(feedback, index) in feedbacks" :key="index" :class="[
                        'flex flex-col gap-y-[22px]',
                        'w-full h-full px-[24px] py-[32px]',
                        'bg-white rounded-[20px]',
                        
                    ]">
                        <div :class="[
                            'w-full h-[80px] flex gap-x-2 items-center flex-shrink-0',
                        ]">
                            <img :class="[
                                'max-w-full max-h-full h-auto object-cover',
                            ]" 
                            :style="{ width: feedback.logo.width + 'px' }"
                            :src="feedback.logo.url" :alt="feedback.logo.alt" data-not-lazy />
                            <h3 v-if="feedback.name" :class="[
                                'font-semibold text-[20px] leading-[23.2px] text-black-900'
                            ]">{{ feedback.name }}</h3>

                        </div>
                        <div :class="[
                            'px-5 py-7 rounded-[20px] bg-blue-50',
                            'relative h-full'
                        ]">
                            <div v-for="(feedbackItem, feedbackItemIndex) in feedback.feedbackList" :key="feedbackItemIndex"
                                :class="[
                                    'font-normal text-[14px] leading-[21px] text-gray-200'
                                ]">
                                <p :class="[
                                    'w-full max-w-[255px] xs:max-w-full'
                                ]">{{ feedbackItem.title }}</p>
                                <p :class="[
                                    'max-w-full sm:max-w-full'
                                ]">{{ feedbackItem.description }}</p>
                            </div>
                            <div :class="[
                                'absolute top-[0] translate-y-[-21px] right-[34px]',
                                'h-[46px] w-[46px] rounded-full bg-quoteBg',
                                'flex justify-center items-center'
                            ]">
                                <img src="@/assets/images/landing/business/quote.svg" alt="quote" data-not-lazy />
                            </div>
                        </div>
                    </div>
                </div>
                <div :class="[
                    'w-[260px] h-[260px] sm:w-[612px] sm:h-[612px]',
                    'absolute bottom-[-80px] right-[-105px] sm:bottom-[-130px] sm:left-[-320px] sm:right-auto'
                ]">
                    <img class="h-full w-full object-cover" src="@/assets/images/landing/business/opacity-logo.webp"
                        alt="opacity logo" data-not-lazy />
                </div>
            </div>
        </CommonContainer>
    </div>
</template>

<script>
import { Navigation, Pagination } from 'swiper'
import { SwiperCore, Swiper, SwiperSlide } from 'swiper-vue2'
import 'swiper/swiper-bundle.css'
import CommonContainer from '../common/layout/CommonContainer.vue';

SwiperCore.use([Navigation, Pagination])

export default {
    components: {
        Swiper,
        SwiperSlide,
        CommonContainer,
    },
    data() {
        return {
            title: "ユーザーの声をご紹介",
            feedbacks: [
                {
                    name: "",
                    logo: {
                        url: require('@/assets/images/landing/business/feedback/aozora-bank.webp'),
                        alt: "aozora-bank",
                        widthDesktop: 270,
                        width: 237,
                    },
                    feedbackList: [
                        {
                            title: '・使いやすく内容も充実していて、本アプリさえ使用していれば英語の上達に必要な事が網羅されていると思う。',
                            description: '',
                        },
                        {
                            title: '・なかなか日常で英語を話す機会がないので、AIといつでも会話ができるのはとても便利でした。レベルも自分に合った学習プランとなっていて良かったです。',
                            description: '',
                        },
                        {
                            title: '・隙間時間にアプリを開いてトレーニングできる手軽さが良かったです。',
                            description: '',
                        },
                        {
                            title: '・発音に関して、ここまで手軽で正確にアドバイスをしてくれるアプリはなかなか無い。',
                            description: '',
                        },
                        {
                            title: '・ひとつひとつの発音、文章の中での強弱などはとても効果的に学習できると思います。',
                            description: '',
                        },
                        {
                            title: '・毎日英語に触れていくことで抵抗感が無くなりました。対人では無く、好きなときにできるので、細く長く続けられるものだと思います。',
                            description: '',
                        },
                        {
                            title: '・これまでで一番英語の学習が継続できた。',
                            description: '',
                        },
                    ]
                },
                {
                    name: "",
                    logo: {
                        url: require('@/assets/images/landing/business/feedback/gojo.webp'),
                        alt: "gojo",
                        widthDesktop: 198,
                        width: 198,
                    },
                    feedbackList: [
                        {
                            title: '・自分の好きな時間に予約不要で英会話ができる',
                            description: '',
                        },
                        {
                            title: '・発音練習ができる',
                            description: '',
                        },
                        {
                            title: '・発話について細かくフィードバックがある',
                            description: '',
                        },
                        {
                            title: '・さまざまな教材があり選択肢が多い所と発音が間違っている部分をしっかりと教えてくれる',
                            description: '',
                        },
                        {
                            title: '・自分が気づいていない発音の間違いを認識させてくれる',
                            description: '',
                        },
                        {
                            title: '・いつでも気が向いたタイミングで学習ができる',
                            description: '',
                        },
                        {
                            title: '・AIの精度が高く、自分の課題が明快になった。自宅で好きな時に精度の高い学習ができる',
                            description: '',
                        },
                        {
                            title: '・指摘が単刀直入',
                            description: '',
                        },
                        {
                            title: '・様々なコンテンツがあり、自分に合った学習が行えると思います',
                            description: '',
                        },
                    ]
                },
                {
                    name: "大手法律事務所",
                    logo: {
                        url: require('@/assets/images/landing/business/feedback/user-default.webp'),
                        alt: "user default",
                        widthDesktop: 64,
                        width: 64,
                    },
                    feedbackList: [
                        {
                            title: '・まさに日本人が苦手な部分(発音)に対応しているソフトだと感じた。発音矯正のための仕組みもよくできています。ジャパニーズイングリッシュでも通じればいいんだと居直っている人も、心の中では、きれいに発音したいと思っているはず。おそらく、TOEFLの 発音セクションでも効果を発揮するはず。多くのTOEFL受験者は、しゃべる中身を頭で 作るので精いっぱいで、発音の明瞭さまでは行き届いていないはず。組織で取り組みたい。',
                            description: '',
                        },
                        {
                            title: '・自分の勉強には面白くていいと思います。短文練習が結構あり、なめらかに話せる短文をたくさん引き出しに持つと長い会話もスムーズにいくような気がするので、その引き出しを増やす意味は多いにあると思います。',
                            description: '',
                        },
                    ]
                },
            ],
            swiperInstance: null,
            activeIndex: 0,
            slideGroupQuantity: 0,
        }
    },
    methods: {
        onSwiperReady(swiper) {
            this.swiperInstance = swiper;
            this.slideGroupQuantity = swiper?.snapGrid || 0;
        },
        onSlideChange(swiper) {
            this.activeIndex = swiper?.snapIndex || 0;
        },
        nextSlide() {
            if (this.swiperInstance) {
                this.swiperInstance.slideNext();
            }
        },
        prevSlide() {
            if (this.swiperInstance) {
                this.swiperInstance.slidePrev();
            }
        },
        moveSlideTo(index) {
            this.swiperInstance.slideTo(index);
        }
    },

}
</script>
