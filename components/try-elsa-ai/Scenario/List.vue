<template>
    <div class="scenario-list">
        <div
            :class="enableScenario?`scenario-item`: `scenario-item filter`"
            @click="selectScenario(0)"
        >
            <img src="https://d1t11jpd823i7r.cloudfront.net/experience/job-interview-new.png" />
        </div>
        <div
            class="scenario-item filter"
            @click="selectScenario(1)"
        >
            <img src="https://d1t11jpd823i7r.cloudfront.net/experience/ask-for-directions-new.png" />
        </div>
        <div
            class="scenario-item filter"
            @click="selectScenario(2)"
        >
            <img src="https://d1t11jpd823i7r.cloudfront.net/experience/shopping-at-the-mall-new.png" />
        </div>
        <div
            class="scenario-item filter"
            @click="selectScenario(3)"
        >
            <img src="https://d1t11jpd823i7r.cloudfront.net/experience/chat-with-a-friend-new.png" />
        </div>
        <div
            class="gradient scenario-item filter"
            @click="selectScenario(4)"
        >
            <img src="https://d1t11jpd823i7r.cloudfront.net/experience/my-own-scenario-new.png" />
        </div>
        <div
            class="gradient scenario-item filter"
            @click="selectScenario(5)"
        >
            <img src="https://d1t11jpd823i7r.cloudfront.net/experience/surprise-me-new.png" />
        </div>
    </div>
</template>

<script>
export default {
    props: {
        enableScenario: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        selectScenario(index) {
            if(this.enableScenario) this.$emit('selectScenario', index);
        }
    }
}
</script>

<style lang="scss" scoped>
    .scenario-list {
        display: grid;
        grid-template-columns: auto auto auto auto;
        width: 100%;
        gap: 12px;
        -webkit-gap: 12px;
        padding-top: 2rem;
    }
    .scenario-item {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        padding: 11px 7px;
        margin: 4px 0;
        border-radius: 16px;
        cursor: pointer;
        height: 80px;
        text-align: center;
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: 16px;
        background: var(--light-colour-border-stroke-primary, #4F4BFF);
        color: var(--light-colour-text-primary, #FFFFFF);
        img {
            height: 57px;
        }
    }
    .gradient {
        background: var(--dark-gradients-07, linear-gradient(292deg, #713FF4 25.14%, #CD55FF 104.99%));
    }
    .filter {
        filter: brightness(0.5);
    }
</style>
