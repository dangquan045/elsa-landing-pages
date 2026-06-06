<template>
    <div class="roleplay">
        <h2>{{title}}</h2>
        <p v-if="outOfTurns">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{text}}</p>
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
        outOfTurns: {
            type: Boolean,
            default: false
        }
    }
}
</script>

<style lang="scss" scoped>
    .roleplay {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        gap: 4px;
        padding: 16px;
        width: 100%;
        border-radius: 8px;
        border: 1px solid #343058;
        background: linear-gradient(292deg, #713FF4 25.14%, #CD55FF 104.99%);
        h2 {
            color: #FFF;
            font-size: 16px;
            font-weight: 500;
            line-height: 20px; /* 125% */
        }
        p {
            color: #FFF;
            font-size: 14px;
            font-weight: 400;
            line-height: 20px; /* 142.857% */
            opacity: 0.8;
        }
    }
</style>