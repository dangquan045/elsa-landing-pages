<template>
    <div class="about-item">
        <p class="icon">{{ item.icon }}</p>
        <p class="text">{{ item.text }}</p>
    </div>
</template>

<script>
export default {
    props: {
        item: {
            type: Object,
            default: () => {},
        },
    }
}
</script>

<style lang="scss" scoped>
    .about-item {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        text-align: left;
        padding: 8px;
        margin: 16px 0;
        width: 85%;
        font-size: 14px;
        gap: 16px;
        margin: auto;
        .text {
            flex: 1 0 0;
            color: var(--light-neutral-typography-content-icons-primary, #1F1D44);
            font-size: 16px;
            font-weight: 500;
            line-height: 24px; /* 150% */
        }
        .icon {
            color: #000;
            font-family: Roboto;
            font-size: 26px;
            font-weight: 500;
            line-height: 24px; /* 92.308% */
        }
    }
</style>