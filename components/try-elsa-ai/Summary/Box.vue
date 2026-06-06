<template>
    <div class="summary">
        <TryElsaAiSummaryTitle
            :title="title"
        />
        <TryElsaAiSummaryText
            :text="text"
        />
        <TryElsaAiSummaryFeedbackList
            :items="items"
        />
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
        items: {
            type: Array,
            default: () => []
        }
    }
}
</script>

<style lang="scss" scoped>
    .summary {
        padding: 16px;
        box-shadow: 0 0 10px rgba(0,0,0,.1);
        margin-top: 16px;
        border-radius: 16px;
        border: 1px solid rgba(255, 255, 255, 0.06);
        margin-bottom: 329px;
        background: #E2E9F8;   
    }
    @media screen and (min-width: 768px) {
        .summary {
            margin-bottom: 80px;
        }
        
    }
</style>