<template>
    <h2 >{{title}}</h2>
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
    h2 {
        color: #40348B;
        font-size: 18px;
        font-style: normal;
        font-weight: 600;
        line-height: 24px;
        margin-bottom: 4px; /* 133.333% */
    }
</style>
