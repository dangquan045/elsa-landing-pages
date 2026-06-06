<template>
  <div class="signup-form w-full">
    <ValidationObserver ref="form" class="w-full">
        <ElsaAppBaseFormInput
          v-model="form.name"
          type="text"
          :placeholder="$t('elsa_app.form.signup.name_placeholder')"
          vee-id="name"
          vee-name="name"
          vee-rules="required"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
        />
        <ElsaAppBaseFormInput
          v-model="form.email"
          type="email"
          :placeholder="$t('elsa_app.form.signup.your_email_placeholder')"
          vee-id="email"
          vee-name="Work email"
          vee-rules="required|email"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
        />
        <ElsaAppBaseFormInput
          v-model="form.password"
          type="password"
          :placeholder="$t('elsa_app.form.signup.password_placeholder')"
          vee-id="password"
          vee-name="password"
          :vee-rules="{ required: true, regex: passwordRegex}"
          msg-class="bg-red-700 text-white z-[99] rounded-sm px-2"
        />
        <ElsaAppBaseFormInput
          v-model="form.repassword"
          type="password"
          :placeholder="$t('elsa_app.form.signup.confirmed_pw_placeholder')"
          vee-id="repassword"
          vee-name="repassword"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
          vee-rules="required|repassword:@password"
        />
    </ValidationObserver>
    <div id="signup-recaptcha" class="invisible" />
    <div class="w-full flex flex-col items-center">
      <p v-if="errorMsg" class="text-sm text-red-50 bg-red-400/80 px-2 py-1 rounded-sm">
        {{errorMsg}}
      </p>
      <ElsaAppCommonButton
        :text="$t('elsa_app.form.signup.button_create_account')"
        @click="reCaptchaVerify"
      />
    </div>
  </div>
</template>

<script>
  import { extend, ValidationObserver } from 'vee-validate'
  import { email, regex, required } from 'vee-validate/dist/rules'
  import { mapActions, mapState } from 'vuex'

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
          name: '',
          password: '',
          repassword: ''
        },
        passwordRegex: /^(?=.*[A-Z])(?=.*[0-9(@^!"#$%&'()*+,-./:;<=>?])(?=\S+$).{8,}$/,
        errorMsg: '',
        grecaptcha: null
      }
    },
    computed: {
      ...mapState('auth', ['isLoggedIn'])
    },
    mounted() {
      extend('required', {
        ...required,
        message: () => {
          return this.$t('elsa_app.form.signup.required')
        }
      })
      extend('email', {
        ...email,
        message: () => {
          return this.$t('elsa_app.form.signup.enter_email')
        }
      })
      extend('regex', {
        ...regex,
        message: () => {
          return this.$t('elsa_app.form.signup.password_validation')
        }
      })
      extend('repassword', {
        params: ['target'],
        validate(value, input) {
          const target = input.target || input[0]
          return value === target
        },
        message: () => {
          return this.$t('elsa_app.form.signup.repassword_validation')
        }
      })
    },
    methods: {
      ...mapActions(['setGlobalLoading']),
      ...mapActions('auth', ['loginWithUserInfo']),
      onSubmitSignUp(recaptchaToken) {
        const params = {
          password: this.form.password,
          username: this.form.name,
          email: this.form.email,
          type: 'signup',
          finish_onboard: false,
          facebook_token: '',
          server: '',
          token: recaptchaToken,
          lang: this.$i18n.locale,
        }
        this.submitRequest(params)
      },
      async reCaptchaVerify() {
        this.setGlobalLoading(true)
        this.errorMsg = ''

        const success = await this.$refs.form.validate()
        this.setGlobalLoading(false)
        if (!success) return

        if (!this.grecaptcha) {
          this.grecaptcha = window.grecaptcha.render('signup-recaptcha', {
            'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
            'size': 'invisible',
            'callback': this.onSubmitSignUp
          })
        } else {
          window.grecaptcha.reset(this.grecaptcha)
        }
        window.grecaptcha.execute(this.grecaptcha)
      },
      submitRequest(params) {
        this.setGlobalLoading(true)
        this.$axios.post(`${process.env.websiteURL}/api/signup`, params)
          .then((response) => {
            // eslint-disable-next-line camelcase
            const { user_id, user_email, session_token } = response.data
            const profile = response.data.profile || {}
            this.loginWithUserInfo({ user_id, user_email, session_token, type: 'signup', profile })
            this.$emit('onSuccess', { user_id, user_email, session_token })
          })
          .catch((error) => {
            this.errorMsg = error?.response?.data?.msg || ''
            this.$emit('onError', this.errorMsg)
          })
          .finally(() => {
            this.setGlobalLoading(false)
          })
      }
    }
}
</script>

<style lang="scss" scoped>
  .signup-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }
</style>
