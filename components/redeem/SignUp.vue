<template>
  <div class="signup-form w-full">
    <p v-if="errorMsg" class="error-msg text-sm bg-red-500/10 px-2 py-1 rounded-sm">
      {{errorMsg}}
    </p>
    <ValidationObserver ref="form" class="w-full">
        <RedeemCommonInput
          v-model="form.name"
          type="text"
          :placeholder="$t('redeem.signup.form.placeholder.username')"
          vee-id="name"
          vee-name="name"
          vee-rules="required"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
          :label="$t('redeem.signup.form.label.username')"
        />
        <RedeemCommonInput
          v-model="form.email"
          type="email"
          :placeholder="$t('redeem.signup.form.placeholder.email')"
          vee-id="email"
          vee-name="Work email"
          vee-rules="required|email|duplicate"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
          :label="$t('redeem.signup.form.label.email')"
          :info="
              validateStatusEmail === 'validating'
                ? $t('redeem.signup.form.error.email_validating')
                : ''
            "
          @hasError="hasError"
        />
        <RedeemCommonInput
          v-model="form.password"
          :type="passwordType"
          :disabled="disabled"
          :placeholder="$t('redeem.signup.form.placeholder.password')"
          vee-id="password"
          vee-name="password"
          :vee-rules="{ required: true, regex: passwordRegex, passwordNotEmail: form.email}"
          msg-class="bg-red-700 text-white z-[99] rounded-sm px-2"
          :label="$t('redeem.signup.form.label.password')"
          @hideShowPassword="hideShowPassword"
        />
        <RedeemCommonInput
          v-model="form.repassword"
          :type="rePasswordType"
          :disabled="disabled"
          :placeholder="$t('redeem.signup.form.placeholder.password')"
          vee-id="repassword"
          vee-name="repassword"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
          vee-rules="required|repassword:@password"
          :label="$t('redeem.signup.form.label.confirm_password')"
          @hideShowPassword="hideShowConfirmPassword"
        />
    </ValidationObserver>
    <div id="signup-recaptcha" class="invisible"></div>
    <div class="w-full flex flex-col items-center">
      <RedeemCommonButton
        text="Sign up"
        custom-class="button"
        @click="reCaptchaVerify"
      />
    </div>
    <p>
      {{ $t('redeem.signup.form.already_a_member') }}
      <a @click="signIn">
        {{ $t('redeem.sign_in') }}
      </a>
    </p>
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
        grecaptcha: null,
        validateStatusEmail: undefined,
        disabled: true,
        passwordType: 'password',
        rePasswordType: 'password'
      }
    },
    computed: {
      ...mapState('auth', ['isLoggedIn'], ['isGlobalLoading'])
    },
    mounted() {
      extend('required', {
        ...required,
        message: () => {
          return this.$t('redeem.signup.form.error.required')
        }
      })
      extend('email', {
        ...email,
        message: () => {
          return this.$t('redeem.signup.form.error.email')
        }
      })
      extend('regex', {
        ...regex,
        message: () => {
          return this.$t('redeem.signup.form.error.password_validation1')+
          this.$t('redeem.signup.form.error.password_validation2')+
          this.$t('redeem.signup.form.error.password_validation3')+
          this.$t('redeem.signup.form.error.password_validation4')+
          this.$t('redeem.signup.form.error.password_validation5')
        }
      })
      extend('passwordNotEmail', {
        params: ['target'],
        validate(value, input) {
          const target = input.target || input[0]
          const partsOfThreeLetters = target.match(/.{5}/g).concat(
                                      target.substr(1).match(/.{5}/g),
                                      target.substr(2).match(/.{5}/g) );
          return !(new RegExp(partsOfThreeLetters.join("|"), "i").test(value))
        },
        message: () => {
          return this.$t('redeem.signup.form.error.password_validation5')
        }
      })
      extend('repassword', {
        params: ['target'],
        validate(value, input) {
          const target = input.target || input[0]
          return value === target
        },
        message: () => {
          return this.$t('redeem.signup.form.error.repassword_validation')
        }
      })
      extend('duplicate', {
        validate(value) {
          fetch(
            process.env.b2bURL+'/v1/checkouts/check_duplicate_account?email='+encodeURIComponent(value)
          )
          .then((response) => response.json())
          .then(({ new_user: newUser }) => {
            this.emailStatus = newUser
          })
          return this.emailStatus === 1
        },
        message: () => {
          return this.$t('redeem.signup.form.error.email_validated')
        }
      })
    },
    methods: {
      ...mapActions(['setGlobalLoading']),
      ...mapActions('auth', ['loginWithUserInfo']),
      hasError(value) {
        if(value === 0) {
          this.validateStatusEmail='success'
          this.disabled = false
        }
      },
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
        this.errorMsg = ''

        const success = await this.$refs.form.validate()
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
      },
      hideShowPassword() {
        if(this.passwordType==='password')
          this.passwordType = 'text'
        else
          this.passwordType = 'password'
      },
      hideShowConfirmPassword() {
        if(this.rePasswordType==='password')
          this.rePasswordType = 'text'
        else
          this.rePasswordType = 'password'
      },
      signIn() {
        this.$emit('click')
      }
    }
}
</script>

<style lang="scss" scoped>
  .signup-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 24.25rem;
    margin: auto;
    p {
      font-size: 1rem;
      letter-spacing: 0.25px;
      color: #8E8E93;
      text-align: center;
      margin: 0;
      margin-top: 1.25rem;
      margin-bottom: 3.75rem;
      a{
        font-weight: 600;
        color: #000000;
        cursor: pointer;
      }
    }

    .error-msg {
      margin: 0;
      margin-bottom: 1rem;
      font-size: 1rem;
      width: 24.25rem;
      height: 3rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: #EB5757;
    }

    .button {
      margin-top: 2.5rem;
    }
  }
</style>
