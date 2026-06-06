<template>
    <div
        class="popup-bg"
        @click="$emit('close')"
    >
    <div class="suggestion-list">
        <div class="list">
            <TryElsaAiSuggestionItem
                v-for="(item, index) in items"
                :key="index"
                :item="item"
                @selectSuggestion="selectHint(item)"
            />
        </div>
    </div>
</div>
</template>

<script>
export default {
    props: {
        items: {
            type: Array,
            default: () => []
        }
    },
    methods: {
        selectHint(item) {
            this.$emit('selectHint', item);
        }
    }
}
</script>

<style lang="scss" scoped>
.popup-bg {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 9;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .suggestion-list {
        position: fixed;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        padding: 16px 16px 120px;
        text-align: center;
        border-radius: 24px 24px 0 0;
        bottom: 0;
        left: 0;
        gap: 8px;
        overflow-x: scroll;
        scroll-behavior: smooth;
        overflow-y: visible;
        width: 100%;
        background: var(--states-hover-tertiary, #3D3AA1);
        &::-webkit-scrollbar {
          -webkit-appearance: none;
          display: none;
        }
        .list {
            display: grid;
            grid-template-columns: auto auto auto auto;
            gap: 8px;
            position: relative;
            div {
                display: flex;
                gap: 8px;
                position: relative;
            }
        }
    }

    @media screen and (min-width: 768px) {
        .suggestion-list {
            position: absolute;
            left:unset;
            width: 600px;
        }
    }
</style>
