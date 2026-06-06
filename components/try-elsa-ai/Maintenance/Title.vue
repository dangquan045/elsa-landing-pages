<template>
    <h1>{{title}}</h1>
</template>

<script>
export default {
    props: {
        title: {
            type: String,
            default: ''
        }
    }
}
</script>

<style lang="scss" scoped>
h1 {
    color: var(--dark-neutral-typography-content-icons-primary, #FFF);
    text-align: center;
    font-size: 24px;
    font-style: normal;
    font-weight: 600;
    line-height: 32px; /* 133.333% */
    margin-top: 24px;
}
</style>
