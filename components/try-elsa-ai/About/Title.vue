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
    text-align: center;
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    z-index: 999;
    margin-bottom: 8px;
    line-height: normal;
    font-variant: small-caps;
    letter-spacing: 0.5px;
    background: linear-gradient(165deg, #22F8E9 -74.2%, #7F2AFF 151.63%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
</style>
