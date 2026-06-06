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
    font-feature-settings: 'clig' off, 'liga' off;
    font-family: "SF Pro Display";
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    width: 210px;
    line-height: normal;
    padding: 8px 16px;
}
</style>
