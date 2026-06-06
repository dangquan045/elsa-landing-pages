<template>
  <RedeemCommonIconButton
    :icon="require('@/assets/images/redeem/google-logo.svg')"
    custom-class="bg-white border border-[#D1D1D6] text-[#121131]"
    @click="logInWithGoogle()">
    <template>
      Continue with Google
    </template>
    <div id="google-grecaptcha" class="invisible"></div>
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
        googleToken: ''
      }
    },
    methods: {
      ...mapActions(['setGlobalLoading']),
      ...mapActions('auth', ['loginWithUserInfo']),
      reCaptchaVerify() {
        if (!this.grecaptcha) {
          this.grecaptcha = window.grecaptcha.render('google-grecaptcha', {
            'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
            'size': 'invisible',
            'callback': this.onSubmitGoogleProcessing
          })
        } else {
          window.grecaptcha.reset(this.grecaptcha)
        }
        window.grecaptcha.execute(this.grecaptcha)
      },
      logInWithGoogle() {
        const vm = this
        window.GOOGLE.login(function(response) {
          if (response.authResponse) {
            vm.googleToken = response.authResponse.accessToken
            vm.reCaptchaVerify()
          } else {
            alert(this.$t('redeem.login_failed'))
            vm.reCaptchaVerify()
          }
        }, {
          scoped: 'email'
        })
      },
      onSubmitGoogleProcessing(recaptchaToken) {
        const params = {
          password: '',
          username: '',
          email: '',
          type: `google_${this.type}`,
          finish_onboard: false,
          google_token: this.googleToken,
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
            const type = this.type === 'login' ? 'google_login' : 'google_signup'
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
