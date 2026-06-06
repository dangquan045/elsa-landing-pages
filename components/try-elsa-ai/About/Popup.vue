<template>
    <div class="popup-bg">
        <div class="about">
            <img :src="require(`@/assets/images/try-elsa-ai/about-img.png`)"/>
            <div class="shade"></div>
            <TryElsaAiAboutCloseIcon
                class="close-icon2" 
                @click.native="$emit('close')"
            />
            <TryElsaAiAboutTitle
                :title="title"
            />
            <TryElsaAiAboutText
                :text="text"
            />
            <TryElsaAiAboutList
                :items="items"
            />
        </div>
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
        items: {
            type: Array,
            default: () => []
        }
    }
}
</script>

<style scoped lang="scss">
    .popup-bg {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        backdrop-filter: blur(4px);
        z-index: 99999;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .popup-bg img {
        border-radius: 24px 24px 0 0;
    }
    .about {
        position: fixed;
        z-index: 100;
        max-width: 340px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        left: 0;
        margin: 0 32px;
        border-radius: 24px;
        border: 4px solid var(--Stroke-Default, #CBD5E1);
        background: var(--Surface-Light-BG, #F2FAFE);
    }
    .shade {
        width: 100%;
        position: absolute;
        top: 85px;
        height: 144px;
        background: linear-gradient(180deg, rgba(242, 250, 254, 0.00) 0%, #F2FAFE 79.76%);
    }
    .close-icon2 {
        position: absolute;
        top: 16px;
        left: 16px;
    }
    @media screen and (min-width: 768px) {
        .about {
            left: unset;
        }
    }
</style>