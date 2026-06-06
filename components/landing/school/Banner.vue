<template>
    <div :class="[
        'w-full pt-[100px] bg-blue-800 overflow-hidden',
        'bg-schoolBannerMobile md:bg-schoolBannerDesktop bg-cover'
    ]">
        <div :class="[
            'm-auto w-full max-w-[1440px] relative',
            'mb-[40px] xmd:mb-0 lg:pt-2 banner-container'
        ]">
            <img 
                :class="[
                    'absolute top-1 left-[38px] z-0',
                    'h-[786px] w-[145px] object-cover',
                    'hidden lg:block'
                ]"
                src="@/assets/images/landing/school/banners/banner-line.webp" 
                alt="banner imgage"/>
            <CommonContainer :custom-class="'relative'">
                <div :class="[
                    'relative z-10',
                    'flex flex-col gap-y-6 xmd:gap-y-10',
                    'pt-[52px] pb-[32px] xmd:pt-[108px] xmd:pb-[100px] lg:pb-[150px] content-banner'
                ]">
                    <h1 :class="[
                        'font-semibold text-white',
                        'text-[31px] leading-[40px] xmd:text-[42px] xmd:leading-[52px] sxl:text-[48px] sxl:leading-[58px]',
                        'max-w-[680px] sxl:max-w-[740px]'
                    ]">
                        <span class="block">{{ title }}</span>
                        <span>{{ subTitle }}</span>
                    </h1>
                    <div :class="[
                        'font-normal text-white',
                        'text-[14px] leading-[21px] xmd:text-[22px] xmd:leading-[34px] sxl:text-[24px] sxl:leading-[36px]'
                    ]">
                        <p>{{ description }}</p>
                        <p>{{ subDescription }}</p>
                    </div>
                    <div :class="[
                            'w-fit px-6 py-5 xmd:px-8 bg-button rounded-[123px] cursor-pointer',
                            'font-semibold text-[16px] leading-[16px] xmd:text-[22px] xmd:leading-[32px] text-white'
                        ]" 
                        @click="scrollToFormSection"
                    >{{ ctaText }}</div>
                </div>
                <div :class="[
                        'm-auto xmd:absolute right-0 aspect-[856/746]',
                        'bottom-[40px] xl:bottom-auto xl:top-0',
                        'w-full xmd:w-[46%] xl:w-[50%] banner-image'
                    ]">
                    <img 
                    :class="[
                        'w-full max-w-full max-h-full object-cover'
                    ]"
                    src="@/assets/images/landing/school/banners/banner-img.webp" 
                    alt="banner imgage"/>
                </div>
            </CommonContainer>
        </div>
    </div>
</template>
<script>
import CommonContainer from '../common/layout/CommonContainer.vue'
import { FORM_SECTION_ID } from '@/constants/Landing'
export default {
    components: {
        CommonContainer
    },
    data() {
        return {
            title: "ELSA for Schools",
            subTitle: "英語学習の常識を変える",
            description: "ELSAで英語学習の新たな次元へ。生徒の英語力を飛",
            subDescription: "躍的に向上させ、先生方の業務効率を改善します。",
            ctaText: "お問い合わせフォームでご相談を",
        }
    },
    methods: {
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
            padding-top: 0;
        }
        .content-banner {
            padding-bottom: 306px;
        }
        .banner-image {
            width: 59%;
            top: 6px;
        }
    }
</style>