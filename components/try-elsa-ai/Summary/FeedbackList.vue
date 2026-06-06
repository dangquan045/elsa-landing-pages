<template>
    <div>
        <TryElsaAiSummaryFeedbackItem
            v-for="(item, index) in items"
            :key="index"
            :item="item"
        />
    </div>
</template>

<script>
export default {
    props: {
        items: {
            type: Array,
            default: () => []
        }
    }
}
</script>
