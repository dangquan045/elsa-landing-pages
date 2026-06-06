<template>
    <CommonContainer>
        <div class="py-[48px] flex justify-center">
            <div :class="[
                'bg-businessBrochureMobile md:bg-businessBrochureDesktop w-full max-w-[1106px] max-h-[270px] rounded-[20px] bg-[length:100%_100%]',
                'flex flex-col items-center justify-start',
                'h-[270px]',
            ]">
                <div :class="[
                    'flex justify-start items-center flex-col',
                    'mt-[40px] lg:mt-[34px]'
                ]">
                    <p :class="[
                        'text-[22px] leading-[33px] text-white font-semibold',
                        'lg:text-[32px] lg:leading-[48px]',
                        'md:text-[26px]  md:leading-[42px]'
                    ]">{{ elsaStoryText }}</p>
                    <p :class="[
                        'text-[22px] leading-[33px] text-white font-semibold ',
                        'lg:text-[32px] lg:leading-[48px]',
                        'md:text-[26px] md:leading-[42px]']">
                        {{ brochureText }}
                    </p>
                </div>
                <div class="mt-[32px] lg:mt-[32px]">
                    <button :class="[
                        'bg-button font-semibold rounded-[200px] text-white py-[12px] px-[24px]',
                        'lg:py-[16px] lg:px-[32px]'
                    ]" @click="handleDownload(fileName, driverLink)">
                        {{ buttonText }}
                    </button>
                </div>
            </div>
        </div>
    </CommonContainer>
</template>
<script>
import CommonContainer from './../common/layout/CommonContainer.vue';
import { downloadFile } from '@/utils/index.js'
export default {
    components: {
        CommonContainer
    },
    data() {
        return {
            elsaStoryText: "ELSAの強みをパンフレットで",
            brochureText: "ご覧ください",
            buttonText: 'パンフレットをダウンロードする',
            fileName: '企業向けのELSA AI_パンフレット',
            driverLink: 'https://elsaspeak.com/wp-content/themes/theme_lp_b2b/assets/elsa-for-business.pdf'
        }
    },
    methods: {
        handleDownload() {
            downloadFile(this.fileName, this.driverLink);
        }
    },
}
</script>