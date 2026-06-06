<template>
  <div class="login-form w-full">
    <ValidationObserver ref="formLogin" class="w-full">
      <ProfileBaseFormInput
        v-model="form.email"
        type="text"
        :placeholder="$t('profile.signup_login.form.login.email_placeholder')"
        vee-id="email"
        vee-name="email"
        vee-rules="required|email"
        msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
      />
      <profileBaseFormInput
        v-model="form.password"
        type="password"
        :placeholder="$t('profile.signup_login.form.login.password_placeholder')"
        vee-id="password"
        vee-name="password"
        vee-rules="required"
        msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
      />
    </ValidationObserver>
    <div id="login-recaptcha" class="invisible" />
    <div class="w-full flex flex-col items-center">
      <p v-if="errorToShow" class="text-sm text-red-50 bg-red-400/80 px-2 py-1 rounded-sm mb-2">
        {{errorToShow}}
      </p>
      <ProfileCommonButton
        :text="$t('profile.signup_login.form.login.button_login')"
        custom-class="login-button"
        @click="reCaptchaVerify"
      />
    </div>
  </div>
</template>

<script>
  import { ValidationObserver, extend } from 'vee-validate'
  import { email, required } from 'vee-validate/dist/rules'
  import { mapActions } from 'vuex'
  
  export default {
    components: {
      ValidationObserver
    },
    props: {
      apiError: {
        type: String,
        default: ''
      }
    },
    data() {
      return {
        form: {
          email: '',
          password: ''
        },
        errorMsg: '',
        grecaptcha: null
      }
    },
    computed: {
      errorToShow() {
        return this.errorMsg || this.apiError;
      }
    },
    mounted() {
      extend('required', {
        ...required,
        message: () => {
          return this.$t('profile.signup_login.form.login.required')
        }
      })
      extend('email', {
        ...email,
        message: () => {
          return this.$t('profile.signup_login.form.login.enter_email')
        }
      })
    },
    methods: {
      ...mapActions(['setGlobalLoading']),
      onSubmitLogin() {
        const params = {
          password: this.form.password,
          // username: '',
          email: this.form.email,
          // type: 'login',
          // finish_onboard: false,
          // facebook_token: '',
          // server: '',
          // token: recaptchaToken
        }
        this.$parent.submitLoginRequest(params)
      },
      async reCaptchaVerify() {
        this.setGlobalLoading(true)
        this.errorMsg = ''
        const success = await this.$refs.formLogin.validate()
        this.setGlobalLoading(false)
        if (!success) return
        // if (!this.grecaptcha) {
        //   this.grecaptcha = window.grecaptcha.render('login-recaptcha', {
        //     'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
        //     'size': 'invisible',
        //     'callback': this.onSubmitLogin
        //   })
        // } else {
        //   window.grecaptcha.reset(this.grecaptcha)
        // }
        // window.grecaptcha.execute(this.grecaptcha)
        this.onSubmitLogin();
      }
    }
  }
</script>

<style lang="scss" scoped>
  .login-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    @media (max-width: 767px) {
      width: 90%;
    }
    .login-button{
      font-size: 1.125em;
      height: 2.66em;
      margin-top: 0.5em;
    }
  }

</style>
