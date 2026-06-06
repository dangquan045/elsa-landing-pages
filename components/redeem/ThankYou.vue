<template>
    <div class="content">
        <RedeemCommonTitle
            text="Thanks for signing up!"
        />
        <p>
            We have sent you an email confirmation. Check your inbox and confirm your email.
        </p>
        <p>Haven’t received anything yet?
            <a>
                Resend
            </a>
        </p>
        <RedeemCommonButton
            text="Continue to redeem code"
            @click="$emit('click')"
        />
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
    width: 45.18rem;
    height: auto;
    margin: auto;
    margin-top: 11.68rem;
    background: #FFFFFF;
    box-shadow: 0px 0px 4rem rgba(0, 0, 0, 0.1);
    border-radius: 1rem;
    p {
        font-size: 1rem;
        letter-spacing: 0.25px;
        color: #8E8E93;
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