<template>
    <div class="w-full pt-[100px]">
        <div ref="bannerContainer" :class="[
            'flex items-center',
            'w-full relative',
            'md:flex-row md:gap-0',
            'flex-col gap-[32px]',
            'md:h-[275px] lg:h-[373px] xl:h-[459px] banner-container'
        ]">
            <CommonContainer custom-class="relative z-10">
                <div :class="[
                    'flex flex-col gap-y-5 md:gap-y-2 xmd:gap-y-5 xl:gap-y-6 mxl:gap-y-8'
                ]">
                    <h1 :class="[
                        'font-semibold text-black-900',
                        'text-[26px] leading-[32px]  mt-[52px]',
                        'md:mt-0',
                        'lg:text-[32px] lg:leading-[40px] xl:text-[36px] xl:leading-[44px] mxl:text-[40px] mxl:leading-[48px]'
                    ]">
                        <span :class="[
                            'block',
                            'hidden md:block'
                        ]">ELSA：社員の英語スピーキン</span>
                        <span :class="[
                            'block',
                            'hidden md:block'
                        ]">グスキルを向上させることが実</span>
                        <span :class="[
                            'block',
                            'hidden md:block'
                        ]">証された、世界クラスのトレー</span>
                        <span :class="[
                            'block',
                            'hidden md:block'
                        ]">ニングプログラム</span>
                        <span class="block md:hidden">{{ title }}</span>
                    </h1>
                    <p :class="[
                        'font-normal text-black-500',
                        'text-[14px] leading-[21px]',
                        'lg:text-[16px] lg:leading-[24px] xl:text-[18px] xl:leading-[26px] mxl:text-[20px] mxl:leading-[30px]'
                    ]">
                        <span :class="[
                            'hidden',
                            'md:block'
                        ]">社員が自信を持って英語で情報を共有し、学び、協力できるよ</span>
                        <span :class="[
                            'hidden',
                            'md:block'
                        ]">うにすることで、ELSAは企業の時間とコストを節約します。</span>
                        <span :class="[
                            'block',
                            'md:hidden'
                        ]">{{ description }}</span>
                    </p>
                    <div :class="[
                        'rounded-[300px] bg-button w-fit cursor-pointer',
                        'px-6 py-5 xl:px-8'
                    ]" @click="scrollToFormSection">
                        <span :class="[
                            'font-semibold text-white',
                            'text-[16px] leading-[16px]',
                            'lg:text-[18px] lg:leading-[26px] xl:text-[20px] xl:leading-[28px] mxl:text-[22px] mxl:leading-[32px]'
                        ]">{{ ctaText }}</span>
                    </div>
                </div>
            </CommonContainer>
            <div ref="bannerImg" :class="[
                'w-full aspect-[375/225] max-w-[923px] md:aspect-[923/571]',
                'md:w-[58%] md:absolute md:top-0 md:right-0 xl:w-[64%]'
            ]">
                <img :class="[
                    'w-full h-full object-cover'
                ]" src="@/assets/images/landing/business/banner/banner-img.webp" alt="Banner" />
            </div>
        </div>
    </div>
</template>

<script>
import CommonContainer from '../common/layout/CommonContainer.vue';
import { FORM_SECTION_ID, ScreenSizeWidth } from '@/constants/Landing';

export default {
    components: {
        CommonContainer
    },
    data() {
        return {
            title: "ELSA：社員の英語スピーキングスキルを向上させることが実証された、世界クラスのトレーニングプログラム",
            description: "社員が自信を持って英語で情報を共有し、学び、協力できるようにすることで、ELSAは企業の時間とコストを節約します。",
            ctaText: "お問い合わせフォームでご相談を",
        }
    },
    mounted() {
        this.updateParentHeight();
        window.addEventListener('resize', this.updateParentHeight);
    },
    updated() {
        this.updateParentHeight();
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.updateParentHeight);
    },
    methods: {
        updateParentHeight() {
            const bannerContainer = this.$refs.bannerContainer;
            const bannerImg = this.$refs.bannerImg;
            const screenWidth = window.innerWidth;
            if (bannerContainer && bannerImg && screenWidth > ScreenSizeWidth.MD) {
                bannerContainer.style.height = `${bannerImg.offsetHeight}px`;
            } else {
                bannerContainer.style.removeProperty('height');
            }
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
@media (min-width: 1440px) {
    .banner-container {
        height: 571px;
    }
}
</style>
