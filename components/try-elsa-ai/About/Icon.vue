<template>
    <p @click="showAboutModal">About</p>
</template>

<script>
export default {
    methods: {
        showAboutModal() {
            this.$emit('showAboutModal');
        }
    }
}
</script>