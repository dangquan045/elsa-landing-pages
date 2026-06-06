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
    color: var(--Labels-Primary, #000);
    text-align: center;
    font-size: 13px;
    font-weight: 400;
    line-height: normal;
    letter-spacing: -0.4px;
    width: 190px;
    padding: 0 16px 16px 16px;
}
</style>
