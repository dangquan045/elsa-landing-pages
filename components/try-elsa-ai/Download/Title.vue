<template>
    <h1 :class="customClass">{{title}}</h1>
</template>

<script>
export default {
    props: {
        title: {
            type: String,
            default: ''
        },
        customClass: {
            type: String,
            default: ''
        }
    }
}
</script>

<style lang="scss" scoped>
    h1 {
        color: var(--light-neutral-typography-content-icons-primary, #1F1D44);
        text-align: center;
        font-size: 24px;
        font-style: normal;
        font-weight: 600;
        line-height: 32px; /* 133.333% */
        letter-spacing: 0;
        text-transform: none;
        margin-bottom: 8px;
    }
    .text-white {
        color: #fff;
    }
</style>
