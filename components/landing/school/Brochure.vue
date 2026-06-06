<template>
    <div :class="[
        'py-[42px]',
    ]">
        <CommonContainer>
            <div :class="[
                'bg-schoolBrochureMobile md:bg-schoolBrochureDesktop rounded-[20px] w-full h-[219px] bg-[length:100%_100%] flex items-center',
                'lg:justify-center lg:flex-row lg:max-h-[200px] lg:h-auto lg:px-[88px] lg:py-[80px]',
                'xl:justify-between',
                'justify-center px-[35px] py-[32px] gap-8 flex-col'
            ]">
                <div :class="[
                    'lg:max-w-fit',
                    'sm:max-w-[300px]',
                    'md:max-w-[340px]',
                    'max-w-[260px] w-full'
                ]">
                    <p :class="[
                        'text-white font-semibold ',
                        'lg:text-[32px] lg:leading-[48px] lg:text-left sm:max-w-[455px]',
                        'text-[24px] leading-[28px] text-center max-w-[245px]'
                    ]">{{ elsaStoryText }}</p>
                </div>
                <div>
                    <button :class="[
                        'bg-white font-semibold rounded-[200px]  py-[14px] px-[16px] text-blue-100',
                        'lg:py-[20px] lg:px-[32px]',
                        'lg:text-[20px]',
                        'text-[16px] whitespace-nowrap'
                    ]" @click="handleDownload(fileName, driverLink)">
                        {{ buttonText }}
                    </button>
                </div>
            </div>
        </CommonContainer>
    </div>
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
            elsaStoryText: "ELSAの強みをパンフレットでご覧ください",
            buttonText: 'パンフレットをダウンロードする',
            fileName: '学校向けのELSA AI_パンフレット.pdf',
            driverLink: 'https://elsaspeak.com/wp-content/themes/theme_lp_b2b/assets/elsa-ai-for-school.pdf'
        }
    },
    methods: {
        handleDownload() {
            downloadFile(this.fileName, this.driverLink);
        }
    },
}
</script>
