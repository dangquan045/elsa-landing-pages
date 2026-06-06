<template>
  <div class="elsa-signup-form">
    <img class="logo-img" src="https://d1t11jpd823i7r.cloudfront.net/homepage/exp-logo.svg" alt="Logo" />
    <ProfileCommonTitle :text="title" custom-class="login-title" />
    <div class="form-wrapper">
      <ProfileCommonSubText v-if="screenType === 'signup'" :text="description" />
      <p class="text-base form-sub-text mb-4">
        <template v-if="screenType === 'signup'">
          {{ $t('profile.signup_login.already_have_an_account') }}
        </template>
        <template v-else>
          {{ $t('profile.signup_login.dont_have_an_account') }}
        </template>
        <a class="hover:cursor-pointer" @click="switchScreen">
          {{ screenType === 'signup' ? $t('profile.signup_login.text_login') : $t('profile.signup_login.text_signup') }}
        </a>
      </p>
      <ProfileBaseFormFacebookAuth :type="screenType" @onSuccess="onSuccess" />
      <ProfileBaseFormGoogleAuth :type="screenType" @onSuccess="onSuccess" />
      <ProfileBaseFormAppleAuth :type="screenType" @onSuccess="onSuccess" />
      <span class="mt-2 mb-3 text-sm text-[#8F8EA1] font-medium">{{ $t('profile.signup_login.or') }}</span>
      <ProfileBaseFormSignUp v-if="screenType === 'signup'" :api-error="errorMsg" @onSuccess="onSuccess" />
      <ProfileBaseFormLogin v-else :api-error="errorMsg" @onSuccess="onSuccess" />
      <recaptcha />
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
// import { initBraze } from '../../plugins/braze-sdk'
// import { installAppFlyer } from "../../plugins/appsflyer"

export default {
  props: {
    isLogin: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      description: this.$t('profile.signup_login.description'),
      screenType: !this.isLogin ? 'signup' : 'login',
      errorMsg: '',
      next: '',
    }
  },
  computed: {
    // ...mapState('checkout', ['discountCode', 'membership']),
    ...mapState('auth2', ['isLoggedIn', 'user']),
    title() {
      return this.screenType === 'signup'
        ? this.$t('profile.signup_login.create_your_free_account')
        : this.$t('profile.signup_login.login_to_your_account')
    },
  },
  mounted() {
    // installAppFlyer();
    // const braze = require("@braze/web-sdk");
    // initBraze(braze);
    console.log('call init')
    this.initUserInfoFromLocal()
    console.log(this.isLoggedIn)
    const { query } = this.$route
    this.next = query.next
    if (this.isLoggedIn && !query.force && query.next) this.$router.push({ path: query.next })
    if (this.isLoggedIn && !query.force) this.moveToAccount()
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    ...mapActions('auth2', ['initUserInfoFromLocal', 'loginWithUserInfo']),
    saveLoginState() {},
    switchScreen() {
      this.email = ''
      this.name = ''
      this.password = ''
      this.repassword = ''
      this.errorMsg = ''
      this.$refs.form?.reset()
      this.$refs.formLogin?.reset()
      // this.screenType = this.screenType === 'signup' ? 'login' : 'signup'
      this.$emit('switchScreen', this.screenType === 'signup' ? 'login' : 'signup')
    },
    onSuccess() {
      try {
        this.setGlobalLoading(true)
        // this.setAmplitudeUserId()
        // this.setAppsflyerEvent()
        // this.setBrazeEvent()
        // this.setProfile(profile)
      } catch (error) {
        // error
      } finally {
        this.setGlobalLoading(false)
        if (this.next) {
          this.$router.push({ path: this.next })
        } else this.moveToAccount()
      }
    },
    // setBrazeEvent() {
    //   window.braze.changeUser(this.user.user_id)
    //   window.braze.getUser().setEmail(this.user.user_email)
    //   window.braze.getUser().addAlias(this.user.user_email, 'EMAIL');
    //   window.braze.getUser().setCustomUserAttribute('elsaweb_last_step', 'plan_selected')
    //   window.braze.requestImmediateDataFlush()
    // console.log({
    //   isPushSupported: window.braze.isPushSupported(),
    //   isPushBlocked: window.braze.isPushBlocked(),
    //   isPushPermissionGranted: window.braze.isPushPermissionGranted(),
    // })
    // },
    // setAmplitudeUserId() {
    //   this.$gtm.push({ event: 'setUserId', 'userId' : this.user.user_id})
    // },
    // setAppsflyerEvent() {
    //   if (process.env.enviroment === 'prod') {
    //     window.AF('pba', 'event', { eventType: 'EVENT', eventName: 'af_complete_registration' });
    //     window.AF('pba', 'setCustomerUserId', this.user.user_id);
    //   }
    // },
    // async updateUser() {
    //   const params = {
    //     session_token: this.user.session_token,
    //     appsflyer: this.getCookie('afUserId'),
    //   }
    //   await this.$axios.patch(`${process.env.websiteURL}/api/profile`, params)
    // },
    moveToAccount() {
      if (this.isLoggedIn) {
        this.$router.push({ path: `/${this.$i18n.locale}/profile/account` })
        // window.location.href = `${process.env.websiteURL}/payment/stripe/checkout?${params}`
      }
    },
    getCookie(name) {
      const cookies = document.cookie.split(';').reduce((acc, cookieString) => {
        const [key, value] = cookieString.split('=').map((s) => s.trim())
        if (key && value) {
          acc[key] = decodeURIComponent(value)
        }
        return acc
      }, {})
      return name ? cookies[name] || '' : cookies
    },
    submitLoginRequest(params) {
      this.setGlobalLoading(true)
      this.$axios
        .post(`${process.env.beURL}/user/api/v1/account/login`, params)
        .then((response) => {
          // eslint-disable-next-line camelcase
          const { phone, username, email, external_id, native_language } = response.data.profile
          const password = params.password || ''
          // eslint-disable-next-line camelcase
          const facebook_token = params.facebook_token || ''
          const googleToken = params.google_token || ''
          const appleToken = params.apple_token || ''
          const type = params.facebook_token
            ? 'facebook'
            : params.google_token
            ? 'google'
            : params.apple_token
            ? 'apple'
            : 'email'
          // eslint-disable-next-line camelcase
          const session_token = response.data.session
          const profile = response.data.profile || {}
          // eslint-disable-next-line camelcase
          this.loginWithUserInfo({
            phone,
            username,
            email,
            external_id,
            native_language,
            session_token,
            type,
            password,
            facebook_token,
            googleToken,
            appleToken,
            profile,
          })
          this.onSuccess({ phone, username, email, external_id, native_language })
          // this.$emit('onSuccess', { phone, username, email, external_id, native_language })
        })
        .catch((error) => {
          const errorStatus = error.response.status
          this.errorMsg = this.loginErrormessage(errorStatus) || error.response.data.message
          this.$emit('onError', this.errorMsg)
        })
        .finally(() => {
          this.setGlobalLoading(false)
        })
    },
    loginErrormessage(status) {
      switch (status) {
        case 400:
          return this.$t('profile.signup_login.form.error.login.status_400')
        case 404:
          return this.$t('profile.signup_login.form.error.login.status_404')
        case 409:
          return this.$t('profile.signup_login.form.error.login.status_409')
        case 429:
          return this.$t('profile.signup_login.form.error.login.status_429')
        case 441:
          return this.$t('profile.signup_login.form.error.login.status_441')
        case 500:
          return this.$t('profile.signup_login.form.error.login.status_500')
      }
    },
    submitSignupRequest(params) {
      this.setGlobalLoading(true)
      this.$axios
        .post(`${process.env.beURL}/user/api/v1/account`, params)
        .then((response) => {
          console.log(response)
          if (response.data && response.data.session && response.data.profile) {
            // eslint-disable-next-line camelcase
            const { phone, username, email, external_id, native_language } = response.data.profile
            const password = params.password || ''
            // eslint-disable-next-line camelcase
            const facebook_token = params.facebook_token || ''
            const googleToken = params.google_token || ''
            const appleToken = params.apple_token || ''
            const type = params.facebook_token
              ? 'facebook'
              : params.google_token
              ? 'google'
              : params.apple_token
              ? 'apple'
              : 'email'
            // eslint-disable-next-line camelcase
            const session_token = response.data.session
            const profile = response.data.profile || {}
            this.loginWithUserInfo({
              phone,
              username,
              email,
              external_id,
              native_language,
              session_token,
              type,
              password,
              facebook_token,
              googleToken,
              appleToken,
              profile,
            })
            this.onSuccess({ phone, username, email, external_id, native_language })
            // this.$emit('onSuccess', { phone, username, email, external_id, native_language })
          } else if (params.facebook_token || params.google_token || params.apple_token) {
            this.submitLoginRequest(params)
          } else {
            const { email, password } = params
            this.submitLoginRequest({ email, password })
          }
          // if(response.status === 201) {

          // } else {

          // }
        })
        .catch((error) => {
          const errorStatus = error.response.status
          this.errorMsg = this.signupErrormessage(errorStatus) || error.response.data.message
          this.$emit('onError', this.errorMsg)
        })
        .finally(() => {
          this.setGlobalLoading(false)
        })
    },
    signupErrormessage(status) {
      switch (status) {
        case 201:
          return this.$t('profile.signup_login.form.error.signup.status_201')
        case 400:
          return this.$t('profile.signup_login.form.error.signup.status_400')
        case 404:
          return this.$t('profile.signup_login.form.error.signup.status_404')
        case 409:
          return this.$t('profile.signup_login.form.error.signup.status_409')
        case 429:
          return this.$t('profile.signup_login.form.error.signup.status_429')
        case 441:
          return this.$t('profile.signup_login.form.error.signup.status_441')
        case 500:
          return this.$t('profile.signup_login.form.error.signup.status_500')
      }
    },
  },
}
</script>
<style lang="postcss" scoped>
.form-wrapper {
  @apply flex flex-col items-center;
}
</style>
<style lang="scss" scoped>
.elsa-signup-form {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  gap: 1.5em;
  .login-title {
    font-size: 2em !important;
    color: #1f1d44;
  }
}

.form-wrapper {
  .form-sub-text {
    color: #1f1d44;
    font-weight: 500;
  }
  a {
    color: #3eaeff;
    text-decoration: underline;
  }

  // Styling Signup form
  ::v-deep .signup-form,
  ::v-deep .login-form {
    .input-wrapper {
      border-radius: 8px;
      border: 1px solid #d6d6ea;
      position: relative;
      input {
        background: white;
        color: #000000;
        border-radius: 8px;
      }
    }
    .focus {
      outline: none;
      box-shadow: 0 0 0 0.2em #007bff40;
    }
    // .validate-msg {
    // }
    .valid {
      outline: none;
    }
  }
}
</style>
