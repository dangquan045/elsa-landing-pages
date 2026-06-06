<template>
    <div class="content">
        <img
          class="hero-img"
          :src="require('@/assets/images/redeem/globe-complete.svg')"
        />
        <RedeemCommonTitle
            custom-class="title"
            text="Congratulation!"
        />
        <p>
            You’ve successfully redeemed <strong>ELSA Pro 1 Month</strong> Access.Let's download ELSA app and start learning!
        </p>
        <RedeemCommonAppDownload/>
    </div>
</template>

<script>
export default {

}
</script>

<style lang="scss" scoped>
.content {
    padding-bottom: 2.5rem;
    position: relative;
    width: 39.625rem;
    height: auto;
    margin: auto;
    margin-top: 11.68rem;
    background: #FFFFFF;
    box-shadow: 0px 0px 4rem rgba(0, 0, 0, 0.1);
    border-radius: 1rem;
    padding: 0 4.95rem;
    img {
        margin: auto;
        margin-top: 1.5rem;
    }
    .app-download {
        justify-content: center !important;
    }
    .title {
        margin-bottom: 00.5rem;
        margin-top: 1.75rem;
    }
    p {
        font-size: 1rem;
        letter-spacing: 0.25px;
        color: #121131;
        margin: 0;
        margin-bottom: 1rem;
        text-align: center;
        a {
            color: #EB5757;
            text-decoration: underline;
            cursor: pointer;
        }
    }
}
</style>