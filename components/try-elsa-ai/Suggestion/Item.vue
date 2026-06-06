<template>
    <div class="suggestion-item">
        <p @click="selectSuggestion" v-html="item"></p>
    </div>
</template>

<script>
export default {
    props: {
        item: {
            type: String,
            default: '',
        }
    },
    methods: {
        selectSuggestion() {
            this.$emit('selectSuggestion');
        }
    }
}
</script>

<style>
    .suggestion-item {
        display: flex;
        left: 87vw !important;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        padding: 8px;
        margin: 4px 0;
        border: 1px solid #ccc;
        border-radius: 16px;
        color: #F1F1F1;
        font-size: 16px;
        line-height: 24px; /* 150% */
        text-align: center;
        width: 65vw;
        border-radius: 16px 2px 16px 16px;
        border: 1px solid rgba(255, 255, 255, 0.06);
        background: #0C0C24;
        cursor: pointer;
    }
    @media screen and (min-width: 768px) {
        .suggestion-item {
            width: 300px;
            left: 324px !important;
        }
    }
</style>