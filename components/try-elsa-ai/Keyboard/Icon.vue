<template>
    <div>
        <div
            v-if="enabled" 
            class="keyboard" 
            @click="showInputBox"
        >
            <svg v-if="!showInput" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect x="0.5" y="0.5" width="39" height="39" rx="19.5" stroke="white" stroke-opacity="0.2"/>
                <path d="M15 22.5H25M14 18H14.01M18 18H18.01M22 18H22.01M26 18H26.01M13.2 26H26.8C27.9201 26 28.4802 26 28.908 25.782C29.2843 25.5903 29.5903 25.2843 29.782 24.908C30 24.4802 30 23.9201 30 22.8V17.2C30 16.0799 30 15.5198 29.782 15.092C29.5903 14.7157 29.2843 14.4097 28.908 14.218C28.4802 14 27.9201 14 26.8 14H13.2C12.0799 14 11.5198 14 11.092 14.218C10.7157 14.4097 10.4097 14.7157 10.218 15.092C10 15.5198 10 16.0799 10 17.2V22.8C10 23.9201 10 24.4802 10.218 24.908C10.4097 25.2843 10.7157 25.5903 11.092 25.782C11.5198 26 12.0799 26 13.2 26Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div v-else class="circle-border">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5.70711 4.29289C5.31658 3.90237 4.68342 3.90237 4.29289 4.29289C3.90237 4.68342 3.90237 5.31658 4.29289 5.70711L10.5859 12.0001L4.29289 18.293C3.90237 18.6836 3.90237 19.3167 4.29289 19.7073C4.68342 20.0978 5.31658 20.0978 5.70711 19.7073L12.0001 13.4143L18.2929 19.7071C18.6834 20.0976 19.3166 20.0976 19.7071 19.7071C20.0976 19.3166 20.0976 18.6834 19.7071 18.2929L13.4143 12.0001L19.7071 5.70726C20.0976 5.31673 20.0976 4.68357 19.7071 4.29304C19.3166 3.90252 18.6834 3.90252 18.2929 4.29304L12.0001 10.5859L5.70711 4.29289Z" fill="white"/>
                </svg>
            </div>
        </div>
        <div
            v-else 
            class="keyboard"
        >
            <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="40" 
                height="40" 
                viewBox="0 0 40 40" 
                fill="none"
            >
                <rect 
                    x="0.5" 
                    y="0.5" 
                    width="39" 
                    height="39" 
                    rx="19.5" 
                    stroke="white" 
                    stroke-opacity="0.2"
                />
                <path 
                    d="M15 22.5H25M14 18H14.01M18 18H18.01M22 18H22.01M26 18H26.01M13.2 26H26.8C27.9201 26 28.4802 26 28.908 25.782C29.2843 25.5903 29.5903 25.2843 29.782 24.908C30 24.4802 30 23.9201 30 22.8V17.2C30 16.0799 30 15.5198 29.782 15.092C29.5903 14.7157 29.2843 14.4097 28.908 14.218C28.4802 14 27.9201 14 26.8 14H13.2C12.0799 14 11.5198 14 11.092 14.218C10.7157 14.4097 10.4097 14.7157 10.218 15.092C10 15.5198 10 16.0799 10 17.2V22.8C10 23.9201 10 24.4802 10.218 24.908C10.4097 25.2843 10.7157 25.5903 11.092 25.782C11.5198 26 12.0799 26 13.2 26Z" 
                    stroke="#656488" 
                    stroke-width="2" 
                    stroke-linecap="round" 
                    stroke-linejoin="round"
                />
            </svg>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        enabled: {
            type: Boolean,
            default: false
        },
        showInput: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        showInputBox() {
            this.$emit('showInput');
        }
    }
}
</script>
<style lang="scss" scoped>
    .keyboard {
        cursor: pointer;
    }
    .circle-border {
        border-radius: 42px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 8px;
        cursor: pointer;
    }
</style>
