<template>
    <div
        class="popup-bg" 
        @click="$emit('close')" 
    >
        <div class="download-popup">
            <TryElsaAiDownloadCloseIcon
                class="close-icon"
                @click.native="$emit('close')"
            />
            <TryElsaAiDownloadTitle
                :title="title"
            />
            <TryElsaAiDownloadText
                :text="text"
            />
            <TryElsaAiDownloadAppStore
                v-if="isIOS"
                :onelink="onelink" 
            />
            <TryElsaAiDownloadGooglePlay
                v-if="isAndroid"
                :onelink="onelink"
            />
            <TryElsaAiDownloadQrCode
                v-if="!isIOS && !isAndroid"
                :qrcode="qrcode"
            />
        </div>
    </div>
</template>

<script>
export default {
    props: {
        title: {
            type: String,
            default: ''
        },
        text: {
            type: String,
            default: ''
        },
        qrcode: {
            type: String,
            default: ''
        },
        onelink: {
            type: String,
            default: ''
        }
    },
    computed: {
        isAndroid() {
            return navigator.userAgent.toLowerCase().includes("android");
        },
        isIOS() {
            return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream
        }
    },
}
</script>

<style scoped lang="scss">
    .popup-bg {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        backdrop-filter: blur(4px);
        z-index: 99;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .download-popup {
        position: fixed;
        background-color: white;
        z-index: 100;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 24px;
        text-align: center;
        border-radius: 24px;
        width: 78%;
        max-width: 343px;
    }
    .close-icon {
        position: absolute;
        top: -2px;
        right: 0;
        padding: 4px;
        cursor: pointer;
        border-radius: 24px;
        background: var(--light-neutral-background-surface-secondary, #EFEEEE);
        box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.20);
    }
</style>