<template>
  <div class="login-form w-full">
    <ValidationObserver ref="formLogin" class="w-full">
      <ElsaAppBaseFormInput
        v-model="form.email"
        type="text"
        :placeholder="$t('elsa_app.form.login.email_placeholder')"
        vee-id="email"
        vee-name="email"
        vee-rules="required|email"
        msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
      />
      <ElsaAppBaseFormInput
        v-model="form.password"
        type="password"
        :placeholder="$t('elsa_app.form.login.password_placeholder')"
        vee-id="password"
        vee-name="password"
        vee-rules="required"
        msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
      />
    </ValidationObserver>
    <div id="login-recaptcha" class="invisible" />
    <div class="w-full flex flex-col items-center">
      <p v-if="errorMsg" class="text-sm text-red-50 bg-red-400/80 px-2 py-1 rounded-sm">
        {{errorMsg}}
      </p>
      <ElsaAppCommonButton
        :text="$t('elsa_app.form.login.button_login')"
        @click="reCaptchaVerify"
      />
    </div>
  </div>
</template>

<script>
  import { extend, ValidationObserver } from 'vee-validate'
  import { email, required } from 'vee-validate/dist/rules'
  import { mapActions } from 'vuex'

  export default {
    components: {
      ValidationObserver
    },
    props: {
      defaultEmail: {
        type: String,
        default: ''
      }
    },
    data() {
      return {
        form: {
          email: this.defaultEmail,
          password: ''
        },
        errorMsg: '',
        grecaptcha: null
      }
    },
    mounted() {
      extend('required', {
        ...required,
        message: () => {
          return this.$t('elsa_app.form.login.required')
        }
      })
      extend('email', {
        ...email,
        message: () => {
          return this.$t('elsa_app.form.login.enter_email')
        }
      })
    },
    methods: {
      ...mapActions(['setGlobalLoading']),
      ...mapActions('auth', ['loginWithUserInfo']),
      onSubmitLogin(recaptchaToken) {
        const params = {
          password: this.form.password,
          username: '',
          email: this.form.email,
          type: 'login',
          finish_onboard: false,
          facebook_token: '',
          server: '',
          token: recaptchaToken
        }
        this.submitRequest(params)
      },
      async reCaptchaVerify() {
        this.setGlobalLoading(true)
        this.errorMsg = ''
        const success = await this.$refs.formLogin.validate()
        this.setGlobalLoading(false)
        if (!success) return
        if (!this.grecaptcha) {
          this.grecaptcha = window.grecaptcha.render('login-recaptcha', {
            'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
            'size': 'invisible',
            'callback': this.onSubmitLogin
          })
        } else {
          window.grecaptcha.reset(this.grecaptcha)
        }
        window.grecaptcha.execute(this.grecaptcha)
      },
      submitRequest(params) {
        this.setGlobalLoading(true)
        this.$axios.post(`${process.env.websiteURL}/api/login`, params)
          .then((response) => {
            // eslint-disable-next-line camelcase
            const { user_id, user_email, session_token } = response.data
            const profile = response.data.profile || {}
            this.loginWithUserInfo({ user_id, user_email, session_token, type: 'login', profile })
            this.$emit('onSuccess', { user_id, user_email, session_token })
          })
          .catch((error) => {
            this.errorMsg = error?.response?.data?.msg || ''
            this.$emit('onError', this.errorMsg)
          })
          .finally(() => {
            this.setGlobalLoading(false)
          })
      },
    }
  }
</script>

<style lang="scss" scoped>
  .login-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

</style>
