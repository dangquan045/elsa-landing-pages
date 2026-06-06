<template>
    <div class="about-list">
        <TryElsaAiAboutItem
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

<style lang="scss" scoped>
.about-list {
    margin:40px 0;
}
</style>