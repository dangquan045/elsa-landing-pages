<template>
  <div>
    <RedeemHeader />
    <div class="hero-banner">
      <div v-if="screenType === 'login' || screenType === 'signup'" class="form">
        <RedeemCommonTitle
          custom-class="title"
          :text="screenType === 'login' ? 'Sign in' : 'Sign up'"
        />
        <RedeemCommonFacebookAuth v-if="isCaptchaLoaded"/>
        <RedeemCommonGoogleAuth v-if="isCaptchaLoaded"/>
        <hr>
        <RedeemLogin 
          v-if="screenType === 'login' && isCaptchaLoaded"
          @click="changeScreen"
          @onSuccess="screenType = 'input-code'"
        />
        <RedeemSignUp 
          v-else-if="isCaptchaLoaded"
          @click="changeScreen"
          @onSuccess="screenType = 'thank-you'"
        />
      </div>
      <RedeemThankYou 
        v-else-if="screenType === 'thank-you'"
        @click="screenType='input-code'" 
      />
      <RedeemInputCode 
        v-else-if="screenType === 'input-code' && isCaptchaLoaded"
        :user-email="user.user_email.split('@')[0]"
        @skip="screenType = 'login'" 
        @onSuccess="screenType='congratulations'" 
      />
      <RedeemCongratulations 
        v-else-if="screenType === 'congratulations'"
      />
      <RedeemCommonAppDownload 
        v-if="screenType != 'congratulations'"
      />
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'Redeem',
  layout: 'elsa',
  data () {
    return {
      screenType: 'login',
      isCaptchaLoaded: false
    }
  },
  head() {
    return {
    title: 'ELSA | REDEEM',
    script: [
        {
          hid: 'captcha',
          src: `https://www.google.com/recaptcha/api.js?render=${process.env.googleRecaptchaInvisibleSiteKey}`,
          defer: true,
          // Changed after script load
          callback: () => { this.isCaptchaLoaded = true; } 
        }
      ]
    }
  },
  computed: {
    ...mapState('auth', ['isLoggedIn', 'user']),
  },
  methods: {
    changeScreen() {
      if(this.screenType === 'login')
        this.screenType = 'signup'
      else
        this.screenType = 'login'
    }
  }
}
</script>


<style lang="scss" scoped>

.hero-banner {
    background: url(https://d1t11jpd823i7r.cloudfront.net/redeem/redeem-bg.svg);
    background-size: cover;
    background-repeat: no-repeat;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    position: relative;
    align-items: center;
    justify-content: flex-start;
    .form {
      position: relative;
      width: 34.25rem;
      height: auto;
      margin-top: 4.125rem;
      background: #FFFFFF;
      box-shadow: 0px 0px 4rem rgba(0, 0, 0, 0.1);
      border-radius: 1rem;
      .title {
        margin-bottom: 2.5rem;
      }
    }
    hr {
      margin: 1.5rem auto;
      width: 24.25rem;
    }
}
</style>