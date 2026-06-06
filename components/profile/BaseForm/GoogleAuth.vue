<template>
  <ProfileCommonIconButton
    icon="https://elsaspeak.com/assets/v2/images/google-logo-new.png"
    custom-class="google"
    @click="logInWithGoogle()"
  >
    <template v-if="type === 'signup'">
      {{ $t('profile.signup_login.sign_up_with_google') }}
    </template>
    <template v-else>
      {{ $t('profile.signup_login.sign_in_with_google') }}
    </template>
    <div id="google-grecaptcha" class="invisible" />
  </ProfileCommonIconButton>
</template>

  <script>
import { mapActions } from 'vuex'
import Vue from 'vue'

export default {
  props: {
    type: {
      type: String,
      default: 'login',
    },
  },
  data() {
    return {
      grecaptcha: null,
      googleToken: '',
      email: '',
    }
  },
  mounted() {
    const firebaseSdk = {}
    firebaseSdk.install = function install(Vue, options) {
      const firebaseConfig = {
        apiKey: options.apiKey,
        authDomain: options.authDomain,
        databaseURL: options.databaseURL,
        projectId: options.projectId,
        storageBucket: options.storageBucket,
        messagingSenderId: options.messagingSenderId,
        appId: options.appId,
        measurementId: options.measurementId,
      }

      const firebaseJSLoaded = () => {
        if (!window?.firebase) return setTimeout(firebaseJSLoaded, 500)
        window?.firebase.initializeApp(firebaseConfig)
        window.provider = new window.firebase.auth.GoogleAuthProvider()
        window.provider.addScope('https://www.googleapis.com/auth/userinfo.email')
      }

      const loadFirebaseAuth = () => {
        ;(function (d, s, id) {
          const fjs = d.getElementsByTagName(s)[0]
          if (d.getElementById(id)) return
          const js = d.createElement(s)
          js.id = id
          js.src = 'https://www.gstatic.com/firebasejs/8.2.7/firebase-auth.js'
          js.addEventListener('load', firebaseJSLoaded, false)
          fjs.parentNode.insertBefore(js, fjs)
        })(document, 'script', 'firebase-auth-jssdk')
      }

      const loadFirebaseApp = () => {
        ;(function (d, s, id) {
          const fjs = d.getElementsByTagName(s)[0]
          if (d.getElementById(id)) return
          const js = d.createElement(s)
          js.id = id
          js.src = 'https://www.gstatic.com/firebasejs/8.2.7/firebase-app.js'
          js.addEventListener('load', loadFirebaseAuth, false)
          fjs.parentNode.insertBefore(js, fjs)
        })(document, 'script', 'firebase-app-jssdk')
      }
      window.provider = null
      loadFirebaseApp()
    }
    // Usage
    Vue.use(firebaseSdk, {
      apiKey: 'AIzaSyAL5KBZcTHro5PyD6pUxouywOHHgryKSwU',
      authDomain: 'elsa-app-bd2f8.firebaseapp.com',
      databaseURL: 'https://elsa-app-bd2f8.firebaseio.com',
      projectId: 'elsa-app-bd2f8',
      storageBucket: 'elsa-app-bd2f8.appspot.com',
      messagingSenderId: '413683105247',
      appId: '1:413683105247:web:9cf0e50e40c199e0df586a',
      measurementId: 'G-QKD8S98M2B',
    })
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    ...mapActions('auth2', ['loginWithUserInfo']),
    reCaptchaVerify() {
      if (!this.grecaptcha) {
        this.grecaptcha = window.grecaptcha.render('google-grecaptcha', {
          sitekey: process.env.googleRecaptchaInvisibleSiteKey,
          size: 'invisible',
          callback: this.handleGoogleLoginSuccess,
        })
      } else {
        window.grecaptcha.reset(this.grecaptcha)
      }
      window.grecaptcha.execute(this.grecaptcha)
    },
    logInWithGoogle() {
      this.setGlobalLoading(true)
      if (!window.provider) window.firebaseJSLoaded()
      window?.firebase
        .auth()
        .signInWithPopup(window.provider)
        .then((result) => {
          this.setGlobalLoading(false)
          /** @type {firebase.auth.OAuthCredential} */
          console.log(result)
          const user = result.user.toJSON()
          // This gives you a Google Access Token. You can use it to access the Google API.
          this.email = result.additionalUserInfo.profile.email || ''
          // eslint-disable-next-line camelcase
          this.googleToken = user.stsTokenManager.accessToken

          this.reCaptchaVerify()
        })
        .catch((error) => {
          this.setGlobalLoading(false)
          // Handle Errors here.
          const errorCode = error.code
          const errorMessage = error.message
          // The email of the user's account used.
          // var email = error.email;
          console.log('googlerror')
          console.log(errorCode)
          console.log(errorMessage)
        })
    },
    handleGoogleLoginSuccess() {
      const params = {
        // password: '',
        // username: '',
        email: this.email,
        // type: `fb_${this.type}`,
        // finish_onboard: false,
        google_token: this.googleToken,
        google_client_id: '111373558431945137776',
        // server: '',
        // token: recaptchaToken
      }
      if (this.type === 'login') {
        this.$parent.submitLoginRequest(params)
      } else {
        this.$parent.submitSignupRequest(params)
      }
    },
  },
}
</script>
