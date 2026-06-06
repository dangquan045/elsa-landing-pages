<template>
  <RedeemCommonIconButton
    :icon="require('@/assets/images/redeem/facebook-logo.svg')"
    custom-class="bg-[#478DFF] border-0 text-white"
    @click="logInWithFacebook()">
    <template>
      Continue with Facebook
    </template>
    <div id="fb-grecaptcha" class="invisible"></div>
  </RedeemCommonIconButton>
</template>

<script>
  import { mapActions } from 'vuex'

  export default {
    props: {
      type: {
        type: String,
        default: 'login'
      }
    },
    data() {
      return {
        grecaptcha: null,
        fbToken: ''
      }
    },
    methods: {
      ...mapActions(['setGlobalLoading']),
      ...mapActions('auth', ['loginWithUserInfo']),
      reCaptchaVerify() {
        if (!this.grecaptcha) {
          this.grecaptcha = window.grecaptcha.render('fb-grecaptcha', {
            'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
            'size': 'invisible',
            'callback': this.onSubmitFbProcessing
          })
        } else {
          window.grecaptcha.reset(this.grecaptcha)
        }
        window.grecaptcha.execute(this.grecaptcha)
      },
      logInWithFacebook() {
        const vm = this
        window.FB.login(function(response) {
          if (response.authResponse) {
            vm.fbToken = response.authResponse.accessToken
            vm.reCaptchaVerify()
          } else {
            alert(this.$t('redeem.login_failed'))
            vm.reCaptchaVerify()
          }
        }, {
          scoped: 'email'
        })
      },
      onSubmitFbProcessing(recaptchaToken) {
        const params = {
          password: '',
          username: '',
          email: '',
          type: `fb_${this.type}`,
          finish_onboard: false,
          facebook_token: this.fbToken,
          server: '',
          token: recaptchaToken
        }
        this.submitRequest(params)
      },
      submitRequest(params) {
        this.setGlobalLoading(true)
        this.$axios.post(`${process.env.websiteURL}/api/${this.type}`, params)
          .then((response) => {
            // eslint-disable-next-line camelcase
            const { user_id, user_email, session_token } = response.data
            const type = this.type === 'login' ? 'fb_login' : 'fb_signup'
            const profile = response.data.profile || {}
            this.loginWithUserInfo({ user_id, user_email, session_token, type, profile })
            this.$emit('onSuccess', { user_id, user_email, session_token })
          })
          .catch((error) => {
            alert(error?.response?.data?.msg)
            this.$emit('onError', this.errorMsg)
          })
          .finally(() => {
            this.setGlobalLoading(false)
          })
      },
    }
  }
</script>
