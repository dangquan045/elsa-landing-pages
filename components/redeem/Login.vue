<template>
  <div class="login-form w-full">
    <p v-if="errorMsg" class="error-msg text-sm bg-red-500/10 px-2 py-1 rounded-sm">
      {{errorMsg}}
    </p>
    <ValidationObserver ref="formLogin" class="w-full">
      <RedeemCommonInput
        v-model="form.email"
        type="text"
        :placeholder="$t('redeem.login.form.placeholder.email')"
        vee-id="email"
        vee-name="email"
        vee-rules="required|email|duplicate"
        msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
        :label="$t('redeem.login.form.label.email')"
        :info="
              validateStatusEmail === 'validating'
                ? $t('redeem.login.form.error.email_validating')
                : ''
            "
      />
      <RedeemCommonInput
        v-model="form.password"
        :type="passwordType"
        :placeholder="$t('redeem.login.form.placeholder.password')"
        vee-id="password"
        vee-name="password"
        vee-rules="required"
        msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
        :label="$t('redeem.login.form.label.password')"
        @hideShowPassword="hideShowPassword"
      />
    </ValidationObserver>
    <div class="remember-me">
      <span>
        <input id="remember_me" type="checkbox">
          {{ $t('redeem.login.form.remember_me') }}
        </span>
        <a>
          {{ $t('redeem.login.form.forget_your_password') }}
        </a>
    </div>
    <div id="login-recaptcha" class="invisible" />
    <div class="w-full flex flex-col items-center">
      <RedeemCommonButton
        text="Sign in"
        @click="reCaptchaVerify"
      />
    </div>
    <p>
      {{ $t('redeem.login.form.new_to_elsa') }}
      <a @click="$emit('click')">
        {{ $t('redeem.sign_up') }}
      </a>
    </p>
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
        grecaptcha: null,
        validateStatusEmail: undefined,
        passwordType: 'password'
      }
    },
    mounted() {
      extend('required', {
        ...required,
        message: () => {
          return this.$t('redeem.login.form.error.required')
        }
      })
      extend('email', {
        ...email,
        message: () => {
          return this.$t('redeem.login.form.error.email')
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
          return this.emailStatus === 0
        },
        message: () => {
          return this.$t('redeem.login.form.error.email_validated')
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
        this.errorMsg = ''
        const success = await this.$refs.formLogin.validate()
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
        const rmCheck = document.getElementById("remember_me")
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
            if (rmCheck.checked && this.form.email !== "") {
              localStorage.username = this.form.email;
              localStorage.checkbox = rmCheck.value;
            } else {
              localStorage.username = "";
              localStorage.checkbox = "";
            }
            this.setGlobalLoading(false)
          })
      },
      hideShowPassword() {
        if(this.passwordType==='password')
          this.passwordType = 'text'
        else
          this.passwordType = 'password'
      },
      signUp() {
        this.$emit('click')
      }
    }
  }
</script>

<style lang="scss" scoped>
  .login-form {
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

    .remember-me {
      display: flex;
      justify-content: space-between;
      width: 100%;
      font-size: 1rem;
      letter-spacing: 0.25px;
      color: #121131;
      margin-bottom: 2.5rem;
      span {
        cursor: pointer;
      }
      a {
        text-decoration: underline;
        cursor: pointer;
      }
    }
  }

</style>
