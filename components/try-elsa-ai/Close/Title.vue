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
    color: var(--Labels-Primary, #000);
    text-align: center;
    font-size: 17px;
    font-weight: 590;
    line-height: 22px; /* 129.412% */
    letter-spacing: -0.4px;
    text-transform: unset;
    padding: 0 16px;
}
</style>
