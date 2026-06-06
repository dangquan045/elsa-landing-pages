<template>
    <button
        @click="clickHandler"
    >
        {{button}}
    </button>
</template>

<script>
export default {
    props: {
        button: {
            type: String,
            default: ''
        }
    },
    methods: {
        clickHandler() {
            this.$emit('click', this.button)
        }
    }
}
</script>

<style lang="scss" scoped>
    button {
        color: #FFF;
        font-family: "SF Pro Display";
        font-size: 24px;
        font-style: normal;
        font-weight: 600;
        line-height: 32px; /* 133.333% */
        letter-spacing: -0.75px;
        display: inline-flex;
        height: 56px;
        padding: 16px 48px;
        justify-content: center;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
        border-radius: 40px;
        background: linear-gradient(165deg, #22F8E9 -74.2%, #7F2AFF 151.63%);
        margin-top: 24px;
        @media screen and (max-width: 768px) {
            height: 48px;
            padding: 8px 39px;
        }
    }
</style>
