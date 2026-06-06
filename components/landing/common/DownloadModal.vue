<template>
    <div v-if="isOpen" :class="[
        'z-[999] fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-start',
    ]">
        <div :class="[
            'bg-footerDowloadModalBgMobile bg-cover p-6 shadow-lg w-full rounded-[20px]',
            'max-w-[80%] max-h-[80%]',
            'mt-[5%] lg:max-w-[65%] lg:bg-footerDowloadModalBgDesktop'
        ]">
            <div :class="[
                'w-full flex flex-row justify-end cursor-pointer'
            ]">
                <img :class="[
                    'w-[32px] h-[32px]'
                ]" data-not-lazy src="@/assets/images/landing/modal-close.svg" alt="modal-close"
                    @click="$emit('close')">
            </div>
            <div class="w-full flex flex-col items-center justify-center">
                <div class="w-[240px] lg:w-[280px] aspect-[435/258]">
                    <img :class="[
                        'w-full h-full object-cover'
                    ]" data-not-lazy src="@/assets/images/landing/modal-image.webp" alt="modal-imgae">
                </div>
                <h2 :class="[
                    'font-medium text-[16px] text-center text-blue-200 mt-[20px] whitespace-normal',
                    'lg:mt-[40px] lg:text-[18px] lg:text-left'
                ]">{{ message }}</h2>
                <img class="mt-[10px] w-[134px] h-[134px]" data-not-lazy :src="qrImage" alt="qr-image">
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
        qrImage: {
            type: String,
            default: '',
            require: true
        }
    },
    data() {
        return {
            message: 'カメラアプリを開き、QRコードをスキャンしてELSAアプリをダウンロードしてください。'
        }
    },
}
</script>