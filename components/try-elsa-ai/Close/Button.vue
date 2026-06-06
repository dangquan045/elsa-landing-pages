<template>
    <button
        :class="button.type === 'exit' ? `color-red` : (button.type === 'end' ? `font-bold` : '')"
        @click="clickHandler"
    >
        {{button.text}}
    </button>
</template>

<script>
export default {
    props: {
        button: {
            type: Object,
            default: () => {}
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
        color: var(--Colors-Blue, #007AFF);
        text-align: center;
        font-size: 17px;
        font-weight: 400;
        line-height: 22px; /* 129.412% */
        letter-spacing: -0.4px;
        border-top: 0.333px solid var(--Separators-Non-opaque, rgba(60, 60, 67, 0.36));
        width: 100%;
        padding: 11px;
    }
    .font-bold {
        font-weight: 600;
    }
    .color-red {
        color: #EB0027;
    }
</style>
