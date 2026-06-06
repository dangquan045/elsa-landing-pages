<template>
    <div class="bg-blue-50 w-full">
        <CommonContainer :class="['py-[40px]', 'lg:py-[64px]']">
            <div :class="['w-full flex flex-col gap-[32px] items-center', 'lg:flex-row lg:items-center lg:gap-[13px]']">
                <div :class="[
                    'font-semibold text-black text-[28px] leading-[38px] text-center',
                    'lg:text-left lg:w-full lg:max-w-[497px]',
                    currentOrganization === organizationType.SCHOOL ? 'lg:text-[38px] lg:leading-[52px]' : 'lg:text-[40px] lg:leading-[54px]'
                ]">{{
                    content }}</div>
                <div :class="[
                    'w-full max-w-[344px]',
                    'sm:max-w-[70%]',
                    'md:w-[70%]',
                    'lg:w-full lg:max-w-[690px] sm:max-h-[387px]'
                ]">
                    <iframe class="rounded-[20px] w-full !h-[192px] md:!h-[250px] lg:!h-[387px]" :src="youtubeLink"
                        title="YouTube video player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
            </div>
        </CommonContainer>
    </div>
</template>
<script>
import CommonContainer from './layout/CommonContainer.vue';
import { ORGANIZATION_TYPE } from '@/constants/Landing.js';
export default {
    components: {
        CommonContainer
    },
    props: {
        content: {
            type: String,
            default: ''
        },
        youtubeLink: {
            type: String,
            default: ''
        },
        currentOrganization: {
            type: String,
            default: ORGANIZATION_TYPE.SCHOOL
        }
    },
    data() {
        return {
            organizationType: ORGANIZATION_TYPE
        }
    },
}
</script>