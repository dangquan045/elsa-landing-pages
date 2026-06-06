<template>
    <div>
        <div class="feedback-item">
            <img :src="item.icon" alt="Feedback" />
            <p>{{ item.key }} level is <b>{{ item.feedback?item.feedback:'not evaluated' }}</b></p>
            
        </div>
        <hr>
    </div>
</template>

<script>
export default {
    props: {
        item: {
            type: Object,
            default: () => {},
        },
    }
}
</script>

<style lang="scss" scoped>
    .feedback-item {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: left;
        padding: 12px 0;
        margin: 16px 0;
        width: 100%;
        font-size: 14px;
        gap: 16px;
        margin: 0;
        p {
            color: #40348B;
            font-family: SF Pro Display;
            font-size: 15px;
            font-style: normal;
            font-weight: 400;
            line-height: 200%;
        }
    }
    hr {
        width: 100%;
        height: 2px;
        background: #BEC4D0;
    }
</style>