<template>
    <p>{{text}}</p>
</template>

<script>
export default {
    props: {
        text: {
            type: String,
            default: ''
        }
    }
}
</script>

<style lang="scss" scoped>
p {
    color: var(--light-neutral-typography-content-icons-tertiary, #8F8EA1);
    text-align: center;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px; /* 150% */
    margin-top: 12px;
}
</style>
