<template>
    <p :class="enabled ? `enabled`:''" @click="endRolePlay">End role-play</p>
</template>

<script>
export default {
    props: {
        enabled: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        endRolePlay() {
            if (!this.enabled) return;
            this.$emit('endRolePlay');
        }
    }
}
</script>

<style scoped lang="scss">
    p {
        border-radius: 42px;
        border: 1px solid rgba(255, 255, 255, 0.20);
        padding: 8px 12px;
        color: #fff;
        opacity: 0.5;
        cursor: pointer;
    }
    .enabled {
        opacity: 1;
    }
</style>