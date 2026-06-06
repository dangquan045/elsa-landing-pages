<template>
    <div class="popup-bg">
        <div class="close">
            <TryElsaAiCloseTitle
                :title="title"
            />
            <TryElsaAiCloseText
                :text="text"
            />
            <TryElsaAiCloseButton
                v-for="(button, index) in buttons"
                :key="index"
                :button="button"
                @click="clickHandler"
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
        buttons: {
            type: Array,
            default: () => []
        }
    },
    methods: {
        clickHandler(button) {
            if(button.type === 'continue') {
                this.$emit('close')
            }
            else if(button.type === 'exit') {
                window.open('https://elsaspeak.com/en/ai?variant=B', '_self')
                
            }
            else if(button.type === 'end') {
                this.$emit('viewResult')
            }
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
        z-index: 99999;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .close {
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
    }
    @media screen and (min-width: 768px) {
        .close {
            left: unset;
        }
    }
</style>