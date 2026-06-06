<template>
    <div class="loader">
        <div class="header">
        </div>
        <div class="chat">
            <div class="item">   
            </div>
            <div class="item">
            </div>
        </div>
        <div class="scenario">
            <div class="item">
            </div>
            <div class="item">
            </div>
            <div class="item">
            </div>
            <div class="item">
            </div>
            <div class="item">
            </div>
            <div class="item">
            </div>
        </div>
        <div class="buttons">
            <div class="end-role-play">
            </div>
            <div class="microphone">
            </div>
            <div class="keyboard">
            </div>
            <div class="hint">
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    .loader {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        width: 100%;
        height: 100%;
        max-width: 600px;
        margin: auto;
    }
    .header {
        width: 100%;
        height: 38px;
        background: linear-gradient(62deg, #1f1b49, #1f1b48, #666288, #2d294e);
        animation: gradient 15s ease infinite; 
        background-size: 400% 400%;
    }
    .chat {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        width: 100%;
        gap: 8px;
        margin-top: 16px;
        padding-bottom: 2rem;
        .item {
            width: 90%;
            height: 50px;
            background: linear-gradient(62deg, #1f1b49, #1f1b48, #666288, #2d294e);
            animation: gradient-data-v-7f990e2f 15s ease infinite;
            background-size: 400% 400%;
            padding: 12px 16px;
            margin: 16px 0;
            border: 1px solid hsla(0,0%,100%,.06);
            border-radius: 2px 16px 16px 16px;
        }
    }
    .scenario {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        flex-wrap: wrap;
        width: 100%;
        gap: 12px;
        .item {
            width: 22%;
            height: 80px;
            padding: 11px 7px;
            margin: 4px 0;
            border-radius: 16px;
            background: linear-gradient(62deg, #4f4bff, #713ff4, #cd55ff, #2d294e);
            animation: gradient 15s ease infinite; 
            background-size: 400% 400%;
        }
    }
    .buttons {
        position: fixed;
        bottom: 0;
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px;
        left: 0;
        z-index: 9;
        background-color: #131031;
        background-position: bottom;
    }
    .end-role-play {
        width: 60px;
        height: 60px;
        background: linear-gradient(62deg, #1f1b49, #1f1b48, #666288, #2d294e);
        animation: gradient 15s ease infinite; 
        background-size: 400% 400%;
    }
    .microphone {
        width: 60px;
        height: 60px;
        background: linear-gradient(62deg, #1f1b49, #1f1b48, #666288, #2d294e);
        animation: gradient 15s ease infinite; 
        background-size: 400% 400%;
    }
    .keyboard {
        width: 60px;
        height: 60px;
        background: linear-gradient(62deg, #1f1b49, #1f1b48, #666288, #2d294e);
        animation: gradient 15s ease infinite; 
        background-size: 400% 400%;
    }
    .hint {
        width: 60px;
        height: 60px;
        background: linear-gradient(62deg, #1f1b49, #1f1b48, #666288, #2d294e);
        animation: gradient 15s ease infinite; 
        background-size: 400% 400%;
    }

    @-webkit-keyframes gradient{
        0% {
            background-position: 0 50%;
        }
        50% {
            background-position: 100% 50%;
        }
        100% {
            background-position: 0% 50%;
        }
    }
    @keyframes gradient{
        0% {
            background-position: 0 50%;
        }
        50% {
            background-position: 100% 50%;
        }
        100% {
            background-position: 0% 50%;
        }
    }
</style>