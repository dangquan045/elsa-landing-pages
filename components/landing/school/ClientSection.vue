<template>
    <CommonContainer custom-class="flex flex-col gap-y-[44px] justify-center items-center py-[48px]">
        <div :class="[
            'sm:w-[280px] sm:aspect-[280/100]',
            'xs:w-[230px] xs:aspect-[230/88]',
            'lg:w-[505px] lg:aspect-[505/193]'
        ]">
            <img :class="['w-full h-full object-cover']" src="@/assets/images/landing/school/logos/client-heading.webp"
                alt="Client heading" />
        </div>
        <!-- show when screen lg->3xl -->
        <div :class="[
            'hidden w-full overflow-hidden [&>div]:!py-[3px]',
            'lg:block'
        ]">
            <swiper :slides-per-view="6" :space-between="24" :loop="true"
                :autoplay="{ delay: 1500, disableOnInteraction: false }" :options="swiperOptions"
                @slideChange="onSlideChange">
                <swiper-slide v-for="(logo, index) in logos" :key="index">
                    <div :class="[
                        'w-full aspect-[180/94] max-w-[180px]',
                        'rounded-xl overflow-hidden border-[0.52px] border-solid border-gray-100 shadow-logo'
                    ]">
                        <img :class="[
                            'w-full max-w-full max-h-full swiper-lazy'
                        ]" :src="logo.url" :alt="logo.alt" />
                    </div>
                </swiper-slide>
            </swiper>
        </div>
        <!-- show when screen xs->md  -->
        <div :class="[
            'w-full flex flex-row gap-4 flex-wrap',
            'lg:hidden'
        ]">
            <div v-for="(logo, index) in logos" :key="index" :class="[
                'w-[calc(33%-10px)] aspect-[180/94]',
                'rounded-xl overflow-hidden border-[0.52px] border-solid border-gray-100 shadow-logo'
            ]">
                <img :class="[
                    'w-full max-w-full max-h-full swiper-lazy'
                ]" :src="logo.url" :alt="logo.alt" />
            </div>
        </div>
    </CommonContainer>
</template>
<script>
import { Autoplay, Lazy } from 'swiper'
import { SwiperCore, Swiper, SwiperSlide } from 'swiper-vue2'
import 'swiper/swiper-bundle.css'

import CommonContainer from '../common/layout/CommonContainer.vue';
SwiperCore.use([Autoplay, Lazy])

export default {
    components: {
        Swiper,
        SwiperSlide,
        CommonContainer,
    },
    data() {
        return {
            title: ' 国内導入学校様',
            description: '全国に60校突破！',
            logos: [
                {
                    url: require('@/assets/images/landing/school/logos/clarkmemorial.webp'),
                    alt: 'clarkmemorial'
                },
                {
                    url: require('@/assets/images/landing/school/logos/kinki.webp'),
                    alt: 'kinki'
                },
                {
                    url: require('@/assets/images/landing/school/logos/kyoto-university.webp'),
                    alt: 'kyoto university'
                },
                {
                    url: require('@/assets/images/landing/school/logos/kyoto-prefecture-kyotango-city-board-of-education.webp'),
                    alt: 'kyoto prefecture kyotango city board of education'
                },
                {
                    url: require('@/assets/images/landing/school/logos/eiko.webp'),
                    alt: 'eiko'
                },
                {
                    url: require('@/assets/images/landing/school/logos/kansai-university.webp'),
                    alt: 'kansai university'
                },
                {
                    url: require('@/assets/images/landing/school/logos/aomori-prefecture-kazamaura-village-board-of-education.webp'),
                    alt: 'aomori prefecture kazamaura village board of education'
                },
                {
                    url: require('@/assets/images/landing/school/logos/musashi.webp'),
                    alt: 'musashi'
                },
                {
                    url: require('@/assets/images/landing/school/logos/ritsumeikan-university.webp'),
                    alt: 'ritsumeikan university'
                },
                {
                    url: require('@/assets/images/landing/school/logos/seiko-gakuin.webp'),
                    alt: 'seiko gakuin'
                },
                {
                    url: require('@/assets/images/landing/school/logos/shiba-kokusai.webp'),
                    alt: 'shiba kokusai'
                },
                {
                    url: require('@/assets/images/landing/school/logos/shibaura-institute-of-technology-kashiwa.webp'),
                    alt: 'shibaura institute of technology kashiwa'
                },
                {
                    url: require('@/assets/images/landing/school/logos/toko.webp'),
                    alt: 'toko'
                },
                {
                    url: require('@/assets/images/landing/school/logos/ursula-gakuin-eichi.webp'),
                    alt: 'ursula gakuin eichi'
                },
                {
                    url: require('@/assets/images/landing/school/logos/yamate.webp'),
                    alt: 'yamate'
                },
            ],
            swiperOptions: {
                lazy: {
                    loadPrevNext: true,
                },
            },
        }
    },
    methods: {
        onSlideChange(swiper) {
            swiper.lazy.load();
        },
    },
}
</script>
<style>
.swiper-container {
    overflow: hidden;
}
.swiper-wrapper {
    display: flex;
    flex-direction: row;
}
</style>