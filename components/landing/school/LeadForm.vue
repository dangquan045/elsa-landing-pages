<template>
    <div :id="formId" class="w-full h-full bg-leadFormSchool bg-cover bg-center bg-no-repeat">
        <CommonContainer>
            <div :class="['pt-[40px] pb-[54px] flex gap-5', 'md:flex-col md:gap-8 md:items-center',
                'lg:flex-row lg:justify-between lg:items-center lg:pt-[70px] lg:pb-[74px]']">
                <div :class="['text-white flex flex-col items-center w-full']">
                    <h2 :class="['text-center whitespace-nowrap font-semibold leading-[44px] text-[32px]',
                        'lg:text-[40px] lg:leading-[56px] ',
                        'xl:text-[52px] xl:leading-[68px] ']">
                        {{
                            contactInfo.title }}</h2>
                    <p :class="['text-center font-normal text-[13px] leading-[20px] mt-[24px] whitespace-nowrap',
                        'lg:text-[17px] lg:leading-[30px]',
                        'xl:text-[20px] xl:leading-[30px]']">
                        {{
                            contactInfo.subtitle }}
                    </p>
                    <div :class="['block',
                        'lg:hidden'
                    ]">
                        <LandingCommonContactForm class="relative z-20 my-[32px]" :type="organizationType.SCHOOL"
                            @open="openSuccessContactFormModal" />
                    </div>
                    <div :class="['mt-[10px] relative w-full h-[368spx] max-w-[315px]',
                        'xmd:max-w-[380px]',
                        'lg:mt-[57px] lg:h-[601px] lg:max-w-[440px]',
                        'xl:max-w-[515px]']">
                        <img data-not-lazy class="z-[1] w-full h-full"
                            src="@/assets/images/landing/school/lead-form/images-study-lead-form.png"
                            alt="image study lead form">
                        <img data-not-lazy :class="['absolute z-10 w-[65px] h-[65px] top-[-30px] right-[-10px]',
                            'lg:top-[-50px] lg:right-[-15px] lg:w-[80px] lg:h-[80px]',
                            'xl:w-[100px] xl:h-[100px]']" src="@/assets/images/landing/school/lead-form/image-send.svg"
                            alt="image send">
                        <img data-not-lazy :class="['absolute z-10 w-[69px] h-[68px] bottom-[20px] left-[-22px]',
                            'xmd:bottom-[20px] xmd:left-[-46px]',
                            'lg:bottom-[60px] lg:left-[-70px] lg:w-[110px] lg:h-[109px]',
                            'xl:bottom-[60px] xl:left-[-88px] xl:w-[140px] xl:h-[139px]']"
                            src="@/assets/images/landing/school/lead-form/image-mail-yellow.svg"
                            alt="image mail yellow">
                    </div>
                </div>
                <div :class="['hidden',
                    'lg:flex lg:w-full lg:justify-center',
                    'lg:max-w-[588px] lg:max-h-[704px]']">
                    <LandingCommonContactForm class="relative z-20" :type="organizationType.SCHOOL"
                        @open="openSuccessContactFormModal" />
                </div>
            </div>
        </CommonContainer>
        <SuccessContactFormModal :is-open="isShowSuccessContactFormModal" @close="closeSuccessContactFormModal" />
    </div>
</template>
<script>
import { ORGANIZATION_TYPE, FORM_SECTION_ID } from '../../../constants/Landing'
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