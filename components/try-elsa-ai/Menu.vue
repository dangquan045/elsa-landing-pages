<template>
    <div class="header-menu">
        <div class="item" @click="$emit('showAboutPopup')">
            <p>About ELSA AI</p>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 16V12M12 8H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
        <div class="item" @click="$emit('showClosePopup')">
            <p>Close ELSA AI</p>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6L18 18" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
        <svg class="menu-arrow" xmlns="http://www.w3.org/2000/svg" width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path d="M5.19615 0.999997C5.96596 -0.333336 7.89045 -0.333335 8.66026 0.999997L13.8564 10L2.09815e-06 10L5.19615 0.999997Z" fill="#070513"/>
        </svg>
    </div>
</template>

<script>
export default {

}
</script>

<style lang="scss" scoped>
 .header-menu {
    border-radius: 8px;
    background: var(--Supporting-Black, #070513);
    display: flex;
    width: 170px;
    position: absolute;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    top: 55px;
    right: unset;
    z-index: 9;
 }
.header-menu .item {
    display: grid;
    grid-template-columns: auto auto;
    padding: 12px;
    align-items: center;
    gap: 16px;
    align-self: stretch;
    border-bottom: 1px solid #252525;
}
.header-menu .item:hover {
    background: #3D3AA1;
}
.header-menu .item p {
    flex: 1 0 0;
    color: var(--White, #FFF);
    text-align: right;
    font-size: 16px;
    font-weight: 400;
    line-height: 16px;
}
.menu-arrow {
    position: absolute;
    top: -9px;
    right: 10px;
}
@media screen and (min-width: 768px) {
    .header {
        justify-content: space-evenly;
    }
    .header-menu {
        right: 14vw;
        top: 65px;
    }
}

</style>