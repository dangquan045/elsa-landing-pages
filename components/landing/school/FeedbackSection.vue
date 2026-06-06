<template>
    <div :class="[
        'py-[40px] lg:py-[64px] bg-feedbackBgMobile lg:bg-feedbackBg bg-cover'
    ]">
        <CommonContainer>
            <div :class="[
                'flex flex-col gap-y-[40px]',
                'lg:gap-y-[52px]'
            ]">
                <h2 :class="[
                    'font-semibold text-[32px] leading-[44px] text-center text-white',
                    'lg:text-[40px] lg:leading-[54px]'
                ]">{{ title }}</h2>
                <div :class="[
                    '[&>div>div>div]:!h-auto',
                    'relative hidden',
                    'lg:block',
                ]">
                    <swiper :slides-per-view="2" :space-between="24" @swiper="onSwiperReady"
                        @snapIndexChange="onSlideChange">
                        <swiper-slide v-for="(feedback, index) in feedbacks" :key="index">
                            <div :class="[
                                'flex flex-col gap-y-4',
                                'w-full h-full px-6 py-7',
                                'bg-white rounded-[20px]'
                            ]">
                                <div :class="[
                                    'w-full h-[60px] flex justify-between items-center',
                                ]">
                                    <h3 :class="[
                                        'font-semibold text-[18px] leading-[22px] text-black-900'
                                    ]">{{ feedback.name }}</h3>
                                    <img :class="[
                                        index === 0 ? 'max-h-[52px]' : 'max-h-[30px]'
                                    ]" :src="feedback.logo.url" :alt="feedback.logo.alt" />
                                </div>
                                <div>
                                    <div v-for="(feedbackItem, feedbackItemIndex) in feedback.feedbackList"
                                        :key="feedbackItemIndex" :class="[
                                            'font-normal text-[14px] leading-[21px] text-gray-200'
                                        ]">
                                        <p :class="[
                                            'max-w-full'
                                        ]">{{ feedbackItem.title }}</p>
                                        <p :class="[
                                            'max-w-full'
                                        ]">{{ feedbackItem.description }}</p>
                                    </div>
                                </div>
                            </div>
                        </swiper-slide>
                    </swiper>
                    <div v-if="feedbacks.length > 2" :class="[
                        'absolute top-[50%] right-[-91px] translate-y-[-50%]',
                        'w-[54px] h-[54px] hidden xl:flex justify-center items-center',
                        'rounded-full bg-white shadow-swiperNavigation'
                    ]" @click="nextSlide">
                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.5455 21.1363L18.6818 14.9999L12.5455 8.86353" stroke="#121131" stroke-width="2"
                                stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <div v-if="feedbacks.length > 2" :class="[
                        'absolute top-[50%] left-[-91px] translate-y-[-50%]',
                        'w-[54px] h-[54px] hidden xl:flex justify-center items-center',
                        'rounded-full bg-white shadow-swiperNavigation'
                    ]" @click="prevSlide">
                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.4545 21.1363L11.3182 14.9999L17.4545 8.86353" stroke="#121131" stroke-width="2"
                                stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <div v-if="feedbacks.length > 2" :class="[
                        'flex flex-row gap-x-[8px] justify-center',
                        'w-full mt-8'
                    ]">
                        <div v-for="(_, index) in slideGroupQuantity" :key="index" :class="[
                            'h-2 w-2 rounded-full cursor-pointer',
                            activeIndex === index ? 'bg-blue-200' : 'bg-white'
                        ]" @click="moveSlideTo(index)"></div>
                    </div>
                </div>

                <div :class="[
                    'lg:hidden flex flex-col gap-[20px]',
                ]">
                    <div v-for="(feedback, index) in feedbacks" :key="index" :class="[
                        'flex flex-col gap-y-4',
                        'w-full h-full px-5 py-6',
                        'bg-white rounded-[20px]'
                    ]">
                        <div :class="[
                            'w-full h-[60px] max-w-full flex justify-between items-center gap-[5px]',
                            'lg:max-w-[303px]'
                        ]">
                            <h3 :class="[
                                'font-semibold text-[16px] leading-[22px] text-black-900'
                            ]">{{ feedback.name }}</h3>
                            <img :class="[
                                index === 0 ? 'max-h-[52px] max-w-[52px]' : 'max-h-[22px] max-w-[95px]'
                            ]" :src="feedback.logo.url" :alt="feedback.logo.alt" />
                        </div>
                        <div>
                            <div v-for="(feedbackItem, feedbackItemIndex) in feedback.feedbackList"
                                :key="feedbackItemIndex" :class="[
                                    'font-normal text-[14px] leading-[21px] text-gray-200'
                                ]">
                                <p :class="[
                                    'max-w-full'
                                ]">{{ feedbackItem.title }}</p>
                                <p :class="[
                                    'max-w-full'
                                ]">{{ feedbackItem.description }}</p>
                            </div>
                        </div>
                    </div>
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
        CommonContainer
    },
    data() {
        return {
            title: "ユーザーの声をご紹介",
            feedbacks: [
                {
                    name: "神奈川県難関私立中学・高等学校",
                    logo: {
                        url: require('@/assets/images/landing/business/feedback/user-default.webp'),
                        alt: "神奈川県難関私立中学・高等学校",
                    },
                    feedbackList: [
                        {
                            title: '・発音できていないところが分かりやすかった。',
                            description: '',
                        },
                        {
                            title: '・凄く発音の練習になった。',
                            description: '',
                        },
                        {
                            title: '・点数が伸びてるのが分かって楽しい！',
                            description: '',
                        },
                        {
                            title: '・ELSAを使うと、間違った発音が一目で分かるので分かるのでとても便利！',
                            description: '',
                        },
                        {
                            title: '・発音の奥深さが分かった！',
                            description: '',
                        },
                        {
                            title: '・英語を綺麗に発音できる機会が増えて嬉しい！',
                            description: '',
                        },
                        {
                            title: '・ゲーム感覚で楽しい！',
                            description: '',
                        },
                        {
                            title: '・ELSAは楽しい！',
                            description: '',
                        },
                        {
                            title: '・自分ではちゃんと発音できていたつもりだったけど出来ていないところにちゃんと気づけた！',
                            description: '',
                        },
                    ]
                },
                {
                    name: "京丹後市教育委員会事務局",
                    logo: {
                        url: require('@/assets/images/landing/school/feedbacks/kyoto-prefecture-kyotango-city-board-of-education.webp'),
                        alt: "京丹後市教育委員会事務局"
                    },
                    feedbackList: [
                        {
                            title: '・【教師】',
                            description: 'アプリの発音をまねることで、カタカナを振らずに発音する生徒が増えた。繰り返し英文を読み発音することで、英文を読む力が以前よりついたように感じる。ダッシュボード（先生用機能）で学級の生徒の苦手な発音が簡単に把握できるので、AETと連携してポイントを絞った発音指導が可能になった。',
                        },
                        {
                            title: '・【生徒】',
                            description: '前までは、自分の発音がいいのか、悪いのか全く分からなかったけど、今は自分の苦手が分かってどんどん発音がきれいになってきていると実感できる。ゲーム感覚で取り組めるので、苦手だった英語が今はとても楽しいし、AETの先生とたくさん話してみたいと思えるようになった。教科書の本文を読むときに、自信を持って言えるようになった。',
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
