<template>
    <div class="download-box">
        <img src="@/assets/images/try-elsa-ai/elsa-ai-logo-2.svg" alt="Download Box" class="elsa-ai-logo"/>
        <div class="content">
            <TryElsaAiDownloadTitle
                :title="title"
                custom-class="text-white"
            />
            <TryElsaAiDownloadText
                :text="text"
                custom-class="text-white"
            />
        </div>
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
</template>

<script>
export default {
    props: {
        qrcode: {
            type: String,
            default: ''
        },
        onelink: {
            type: String,
            default: ''
        },
        text: {
            type: String,
            default: ''
        },
        title: {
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

<style lang="scss" scoped>
    .download-box {
        position: fixed;
        bottom: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px;
        border-radius: 24px 24px 0px 0px;
        gap: 8px;
        overflow: visible;
        background-color: #3D3AA1;
        padding-top: 60px;
        width: 100%;
        left: 0;
        z-index: 999;
    }
    .download-box .content {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
    }
    .elsa-ai-logo {
        position: absolute;
        top: -60px;
    }
    @media screen and (min-width: 768px) {
        .download-box {
            flex-direction: row;
            gap: 36px;
            position: relative;
            border-radius: 24px;
            padding-top: 20px;
            align-items: flex-end;
        }
        .download-box .content {
            align-items: flex-start;
        }
        .elsa-ai-logo {
            margin-right: 350px;
            top: -40px;
        }
        
    }
</style>