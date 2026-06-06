<template>
  <div class="elsa-signup-form">
    <ElsaAppCommonTitle
      :text="title"
      letter-spacing="-0.75px"
      font-weight="500"
    />
    <ElsaAppCommonSubText :text="description" />
    <div class="form-wrapper">
      <p class="text-base form-sub-text">
        <template v-if="screenType === 'signup'">
          {{ $t('elsa_app.screens.signup_login.already_have_an_account') }}
        </template>
        <template v-else>
          {{ $t('elsa_app.screens.signup_login.dont_have_an_account') }}
        </template>
        <a class="hover:cursor-pointer" @click="switchScreen">
          {{ screenType === 'signup' ? $t('elsa_app.screens.signup_login.text_login') : $t('elsa_app.screens.signup_login.text_signup') }}
        </a>
      </p>
      <ElsaAppBaseFormFacebookAuth :type="screenType" @onSuccess="onSuccess"/>
      <span class="mt-2 mb-3 text-sm text-white/50">{{$t('elsa_app.screens.signup_login.or')}}</span>
      <ElsaAppBaseFormSignUp v-if="screenType === 'signup'" :default-email="defaultEmail" @onSuccess="onSuccess"/>
      <ElsaAppBaseFormLogin v-else :default-email="defaultEmail" @onSuccess="onSuccess"/>
      <recaptcha/>
      <p v-if="screenType === 'signup'" class="text-[#AEAACA] text-xs leading-5">{{ $t('elsa_app.screens.signup_login.agrement') }}
        <a href="http://elsaspeak.com" target="_blank">{{ $t('elsa_app.screens.signup_login.terms_of_use') }}</a> {{$t('elsa_app.screens.signup_login.and')}}
        <a href="http://elsaspeak.com" target="_blank">{{ $t('elsa_app.screens.signup_login.privacy_policy') }}</a>
      </p>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import { initBraze } from '../../plugins/braze-sdk'
import { installAppFlyer } from "../../plugins/appsflyer"

export default {
  props: {
    defaultEmail: {
      type: String,
      default: ''
    },
    isLogin: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      description: this.$t('elsa_app.screens.signup_login.description'),
      screenType: !this.isLogin ? 'signup' : 'login',
    }
  },
  computed:{
    ...mapState('checkout', ['discountCode', 'membership']),
    ...mapState('auth', ['isLoggedIn', 'user']),
    ...mapState('selection', ['userSelections']),
    title() {
      return this.screenType === 'signup' ? this.$t('elsa_app.screens.signup_login.create_your_free_account') : this.$t('elsa_app.screens.signup_login.login_to_your_account')
    },
  },
  mounted() {
    installAppFlyer();
    const braze = require("@braze/web-sdk");
    initBraze(braze);
    this.initUserInfoFromLocal()
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    ...mapActions('auth', ['initUserInfoFromLocal', 'clearLoginState']),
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
    async onSuccess() {
      try {
        this.setGlobalLoading(true)
        this.setAmplitudeUserId()
        this.setAppsflyerEvent()
        this.setBrazeEvent()
        await this.updateUser()
      } catch (error) {
        // error
      } finally {
        this.setGlobalLoading(false)
        this.moveToCheckout()
      }
    },
    setBrazeEvent() {
      window.braze.changeUser(this.user.user_id)
      window.braze.getUser().setEmail(this.user.user_email)
      window.braze.getUser().addAlias(this.user.user_email, 'EMAIL');
      window.braze.getUser().setCustomUserAttribute('elsaweb_last_step', 'plan_selected')
      window.braze.requestImmediateDataFlush()
      // console.log({
      //   isPushSupported: window.braze.isPushSupported(),
      //   isPushBlocked: window.braze.isPushBlocked(),
      //   isPushPermissionGranted: window.braze.isPushPermissionGranted(),
      // })
    },
    setAmplitudeUserId() {
      this.$gtm.push({ event: 'setUserId', 'userId' : this.user.user_id})
    },
    setAppsflyerEvent() {
      if (process.env.enviroment === 'prod') {
        window.AF('pba', 'event', { eventType: 'EVENT', eventName: 'af_complete_registration' });
        window.AF('pba', 'setCustomerUserId', this.user.user_id);
      }
    },
    async updateUser() {
      const params = {
        native_language: this.userSelections.nativeLanguage,
        self_proficiency: this.userSelections.selfProficiency,
        learning_purpose: this.userSelections.learningPurpose,
        learning_commitment: this.userSelections.learningCommitment,
        session_token: this.user.session_token,
        appsflyer: this.getCookie('afUserId'),
      }
      await this.$axios.patch(`${process.env.websiteURL}/api/profile`, params)
    },
    moveToCheckout() {
      if (this.isLoggedIn) {
        const query = Object.assign({}, this.$route.query, { discount_code: this.discountCode, membership: this.membership })
        this.$router.push({ path: `/${this.$i18n.locale}/learn-english/checkout/`, query })
        // window.location.href = `${process.env.websiteURL}/payment/stripe/checkout?${params}`
      }
    },
    getCookie(name) {
      const cookies = document.cookie.split(';')
        .reduce((acc, cookieString) => {
          const [key, value] = cookieString.split('=').map(s => s.trim());
          if (key && value) {
            acc[key] = decodeURIComponent(value);
          }
          return acc;
        }, {});
      return name ? cookies[name] || '' : cookies;
    }
  }
}
</script>
<style lang="postcss" scoped>
.form-wrapper {
  @apply flex flex-col items-center mt-3;
}
</style>
<style lang="scss" scoped>
.form-wrapper {
  .form-sub-text {
    color: #FFFFFF;
  }
  a {
    color:#3eaeff;
    text-decoration: underline;
  }

  // Styling Signup form
  ::v-deep .signup-form, ::v-deep .login-form {
    .input-wrapper {
      border: 1px solid #6D64A4;
      position: relative;
      input {
        background-color: #352a7a;
        color: #ffffff;
      }
    }
    .focus {
      outline: none;
      box-shadow: 0 0 0 0.2em #007bff40
    }
    // .validate-msg {
    // }
    .valid {
      outline: none;
    }
  }
}
</style>
