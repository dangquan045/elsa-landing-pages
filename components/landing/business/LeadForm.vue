<template>
    <div :id="formId" class="w-full h-full bg-leadFormBusiness bg-cover bg-center bg-no-repeat py-[50px]">
        <CommonContainer>
            <div :class="['flex flex-col gap-[32px] items-center',
                'lg:gap-[42px] lg:flex-row',
            ]">
                <div :class="['flex flex-col items-center justify-center bg-blue-950 rounded-[20px] py-[24px] px-[10px]',
                    'w-full h-full text-white',
                    'md:max-w-[588px] md:max-h-[780px] md:py-[40px]']">
                    <img :class="['w-[66px] h-[66px]',
                        'lg:w-[106px] lg:h-[106px]']" src="@/assets/images/landing/business/lead-form/elsa-logo.svg"
                        alt="logo elsa lead form" />
                    <h2 :class="[
                        'text-[24px] leading-[31.2px] text-center font-semibold whitespace-nowrap mt-[20px]',
                        'xl:text-[48px]',
                        'lg:text-[44px] lg:leading-[62.4px] lg:mt-[28px]',
                        'md:lg:text-[40px]'
                    ]">{{ contactInfo.title }}</h2>
                    <p :class="[
                        'text-[14px] leading-[21px] font-normal text-center mt-[12px] max-w-[246px]',
                        'xl:text-[20px]',
                        'lg:text-[18px] lg:whitespace-nowrap lg:leading-[30px] lg:mt-[24px]',
                        'md:text-[16px] md:max-w-[520px]'
                    ]">{{ contactInfo.subtitle }}</p>
                </div>
                <div :class="['flex justify-center',
                    'w-full h-full',
                    'md:max-w-[588px] md:max-h-[780px]',
                ]">
                    <LandingCommonContactForm class="relative z-20" :type="organizationType.BUSINESS"
                        @open="openSuccessContactFormModal" />
                </div>
            </div>
        </CommonContainer>
        <SuccessContactFormModal :is-open="isShowSuccessContactFormModal" @close="closeSuccessContactFormModal" />
    </div>
</template>
<script>
import { ORGANIZATION_TYPE, FORM_SECTION_ID } from '../../../constants/Landing';
import SuccessContactFormModal from '../common/SuccessContactFormModal.vue';
import CommonContainer from '../common/layout/CommonContainer.vue';
export default {
    components: {
        CommonContainer,
        SuccessContactFormModal
    },
    data() {
        return {
            contactInfo: {
                title: 'お問い合わせ・ご相談',
                subtitle: 'フォームにご入力の上、「送信」ボタンを押してください'
            },
            organizationType: ORGANIZATION_TYPE,
            formId: FORM_SECTION_ID,
            isShowSuccessContactFormModal: false,
        }
    },
    methods: {
        openSuccessContactFormModal() {
            this.isShowSuccessContactFormModal = true;
        },
        closeSuccessContactFormModal() {
            this.isShowSuccessContactFormModal = false;
        }
    }
}
</script>