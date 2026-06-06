<template>
    <div :class="['m-auto w-full max-w-[1440px] px-[16px] lg:px-[64px] xl:px-[100px] common-container', customClass]">
        <slot></slot>
    </div>
</template>
<script>

export default {
    props: {
        customClass: {
            type: String,
            default: ""
        }
    },
}
</script>
<style scoped>
    @media (min-width: 1440px) {
        .common-container {
            padding-left: 120px;
            padding-right: 120px;
        }
    }
</style>