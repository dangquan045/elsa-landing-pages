<template>
    <div class="popup-bg">
        <div class="info">
            <TryElsaAiInfoTitle
                :title="title"
            />
            <TryElsaAiInfoText
                :text="text"
            />
            <button
                @click="unlockAudio"
            >
                {{buttonText}}
            </button>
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
        buttonText: {
            type: String,
            default: ''
        }
    },
    methods: {
        unlockAudio() {
            this.$emit('unlockAudio')
        }
    }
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
        .info {
            display: inline-flex;
            padding-top: 19px;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 2px;
            border-radius: 14px;
            background: var(--Materials-Regular, linear-gradient(0deg, #383838 0%, #383838 100%), rgba(179, 179, 179, 0.82));
            background-blend-mode: color-dodge, normal;
            backdrop-filter: blur(40px);
            button {
                color: var(--Colors-Blue, #007AFF);
                text-align: center;
                font-feature-settings: 'clig' off, 'liga' off;
                font-family: "SF Pro Display";
                font-size: 17px;
                font-style: normal;
                font-weight: 400;
                line-height: 22px; /* 129.412% */
                letter-spacing: -0.4px;
                border-top: 0.333px solid var(--Separators-Non-opaque, rgba(60, 60, 67, 0.36));
                width: 100%;
                padding: 11px;
            }
        }
    }
    @media screen and (min-width: 768px) {
        .info {
            left: unset;
        }
    }
</style>