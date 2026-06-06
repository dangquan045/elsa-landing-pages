<template>
    <div v-if="isOpen" :class="[
        'z-[1000] fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-start',
    ]">
        <div :class="[
            'relative pt-[36px] py-[24px] shadow-lg bg-white w-full rounded-[20px]',
            'h-auto max-w-[343px]',
            'sm:max-w-[400px] md:max-w-[500px]',
            'mt-[30%] lg:max-w-[512px]',
            'lg:py-[24px] lg:mt-[10%]'
        ]">
            <div :class="[
                'absolute top-[8px] right-[8px] bg-gray-250 w-[24px] h-[24px] rounded-full',
                'flex flex-row justify-center items-center cursor-pointer',
                'right-[15px]'
            ]">
                <img :class="[
                    'w-[10px] h-[10px]'
                ]" data-not-lazy src="@/assets/images/landing/icon-close.svg" alt="icon-close" @click="$emit('close')">
            </div>
            <div class="w-full flex flex-col items-center justify-center">
                <img :class="[
                    'w-full max-w-[295px] sm:max-w-[85%] max-h-[158px] rounded-[12px]',
                    'lg:max-w-[432px]'
                ]" data-not-lazy src="@/assets/images/landing/thank-you.webp" alt="modal-imgae">
                <h2 :class="[
                    'font-semibold text-[17px] leading-[20px] text-black mt-[24px]',
                    'lg:text-[24px] leading-[28px]'
                ]">{{ title }}</h2>
                <p :class="[
                    'text-gray-200 font-normal text-[13px] text-center leading-[22px] mt-[8px]',
                    'lg:mt-[12px] lg:text-[15px]'
                ]">{{ inquirySentMessage }}</p>
                <p :class="[
                    'text-gray-200 font-normal text-[13px] text-center leading-[22px]',
                    'lg:text-[15px]'
                ]">{{ autoReplyMessage }}</p>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        isOpen: {
            type: Boolean,
            default: false,
            require: true
        },
    },
    data() {
        return {
            title: 'お問い合わせありがとうございました。',
            inquirySentMessage: "お客様からのお問い合わせメールは送信されました。",
            autoReplyMessage: "確認のため、自動返信メールをお送りいたします。"
        }
    },
}
</script>