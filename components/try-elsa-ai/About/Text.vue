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
    color: var(--light-neutral-typography-content-icons-secpndary, #62617C);
    text-align: center;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px; /* 150% */
}
</style>
