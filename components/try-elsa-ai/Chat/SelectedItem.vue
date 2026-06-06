<template>
    <div class="flex justify-end">
        <div class="chat-item user-transcript">
            <p>Job interview</p>
        </div>
    </div>
</template>

<style scoped lang="scss">
    .chat-item {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        padding: 12px 16px;
        margin: 16px 0;
        width: max-content;
        max-width: 90%;
        font-size: 16px;
        line-height: 24px;
        color: #F1F1F1;
        border-radius: 2px 16px 16px 16px;
        border: 1px solid rgba(255, 255, 255, 0.06);
        background: #27234D;
    }
    .user-transcript {
        border-radius: 16px 2px 16px 16px !important;
        border: 1px solid rgba(255, 255, 255, 0.06) !important;
        background: #0C0C24 !important;
    }
</style>