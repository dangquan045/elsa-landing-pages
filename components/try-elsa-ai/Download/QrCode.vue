<template>
    <div class="qrcode">
        <img :src="qrcode" alt="QR Code" />
    </div>
</template>

<script>
export default {
    props: {
        qrcode: {
            type: String,
            default: ''
        }
    }
}
</script>

<style lang="scss" scoped>
    .qrcode {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 24px;
    }
    .qrcode img {
        width: 100%;
        max-width: 137px;
        height: auto;
    }
</style>