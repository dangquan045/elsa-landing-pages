<template>
    <div class="about">
        <img 
            src="https://d1t11jpd823i7r.cloudfront.net/roleplay/maintenance.png"
        />
        <TryElsaAiMaintenanceTitle
            :title="title"
        />
        <TryElsaAiMaintenanceText
            :text="text"
        />
        <TryElsaAiMaintenanceButton
            :button="button"
            @click="clickHandler"
        />
    </div>
</template>

<script>
export default {
    props: {
        title: {
            type: String,
            default: ''
        },
        text: {
            type: String,
            default: ''
        },
        button: {
            type: String,
            default: ''
        }
    },
    methods: {
        clickHandler() {
            this.$emit('backToHome', this.button)
        }
    }
}
</script>

<style scoped lang="scss">
    .about {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        img {
            margin-top: 20%;
        }
        @media screen and (max-width: 768px) {
            img {
                margin-top: 48px !important;
            }
            
        }
    }
</style>