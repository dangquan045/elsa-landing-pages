<template>
  <ProfileCommonIconButton
    :icon="require('@/assets/images/profile/icon-facebook.svg')"
    custom-class="facebook"
    @click="logInWithFacebook()">
    <template v-if="type === 'signup'">
      {{ $t('profile.signup_login.sign_up_with_facebook') }}
    </template>
    <template v-else>
      {{ $t('profile.signup_login.sign_in_with_facebook') }}
    </template>
    <div id="fb-grecaptcha" class="invisible"/>
  </ProfileCommonIconButton>
</template>

<script>
  import { mapActions } from 'vuex'
  import Vue from 'vue'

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
    mounted() {
      const vueFb = {}
      vueFb.install = function install(Vue, options) {
          (function(d, s, id){
              const fjs = d.getElementsByTagName(s)[0]
              if (d.getElementById(id)) {return}
              const js = d.createElement(s)
              js.id = id
              js.src = "//connect.facebook.net/en_US/sdk.js"
              fjs.parentNode.insertBefore(js, fjs)
              // eslint-disable-next-line no-console
          }(document, 'script', 'facebook-jssdk'))

          window.fbAsyncInit = function onSDKInit() {
              // eslint-disable-next-line no-undef
              FB.init(options)
              // eslint-disable-next-line no-undef
              FB.AppEvents.logPageView()
              // eslint-disable-next-line no-undef
              Vue.FB = FB
              window.dispatchEvent(new Event('fb-sdk-ready'))
          }
          Vue.FB = undefined
      }

      Vue.use(vueFb, {
          appId: '817185751731429',
          autoLogAppEvents: true,
          cookie: true,
          xfbml: true,
          // version: 'v2.4'
          version          : 'v19.0'
      })
    },
    methods: {
      ...mapActions(['setGlobalLoading']),
      ...mapActions('auth2', ['loginWithUserInfo']),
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
            console.log(response)
            vm.fbToken = response.authResponse.accessToken
            vm.reCaptchaVerify()
          } else {
            alert(this.$t('elsa_app.screens.signup_login.login_fb_failed'))
            vm.reCaptchaVerify()
          }
        }, {
          scoped: 'email'
        })
      },
      onSubmitFbProcessing() {
        const params = {
          // password: '',
          // username: '',
          // email: '',
          // type: `fb_${this.type}`,
          finish_onboard: false,
          facebook_token: this.fbToken,
          // server: '',
          // token: recaptchaToken
        }
        if (this.type === 'login') {
          this.$parent.submitLoginRequest(params)
        } else {
          this.$parent.submitSignupRequest(params)
      }
    }
  }
}
</script>
