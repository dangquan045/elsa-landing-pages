<template>
    <div :class="[
        'bg-blue-50',
        'py-10 md:py-[56px]'
    ]">
        <CommonContainer>
            <div :class="[
                'w-full flex flex-col gap-y-8 items-center'
            ]">
                <h2 :class="[
                    'text-[28px] leading-[38px] font-semibold text-black-900 text-center',
                    'lg:text-[40px] lg:leading-[54px] w-[345px] sm:w-full'
                ]">{{ title }}</h2>

                <!-- show when screen is lg -> 3xl -->
                <div :class="[
                    'hidden w-full overflow-hidden [&>div]:!py-[3px]',
                    'lg:block'
                ]">
                    <swiper :slides-per-view="6" :space-between="24" :loop="logos.length > 6"
                        :autoplay="logos.length > 6 && { delay: 1500, disableOnInteraction: false }"
                        @slideChange="onSlideChange">
                        <swiper-slide v-for="(logo, index) in logos" :key="index">
                            <div :class="[
                                'w-full aspect-[180/94] max-w-[180px]',
                                'rounded-xl overflow-hidden border-[0.52px] border-solid border-gray-100 shadow-logo'
                            ]">
                                <img :class="[
                                    'w-full max-w-full max-h-full'
                                ]" :src="logo.url" :alt="logo.alt" data-not-lazy/>
                            </div>
                        </swiper-slide>
                    </swiper>
                </div>
                <div :class="[
                    'w-full flex flex-row gap-4 flex-wrap justify-center',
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
            </div>
        </CommonContainer>
    </div>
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
            title: '世界中でDX研修をサポート',
            logos: [
                {
                    url: require('@/assets/images/landing/business/client/bosch.webp'),
                    alt: 'bosch'
                },
                {
                    url: require('@/assets/images/landing/business/client/aozora.webp'),
                    alt: 'aozora'
                },
                {
                    url: require('@/assets/images/landing/business/client/gojo.webp'),
                    alt: 'gojo'
                },
                {
                    url: require('@/assets/images/landing/business/client/nestle.webp'),
                    alt: 'nestle'
                },
                {
                    url: require('@/assets/images/landing/business/client/singapore-airlines.webp'),
                    alt: 'singapore airlines'
                },
                {
                    url: require('@/assets/images/landing/business/client/coca-cola.webp'),
                    alt: 'coca cola'
                },
                {
                    url: require('@/assets/images/landing/business/client/taisei.webp'),
                    alt: 'taisei'
                },
                {
                    url: require('@/assets/images/landing/business/client/new-balance.webp'),
                    alt: 'new balance'
                },
            ],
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