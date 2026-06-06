<template>
  <div class="signup-form w-full">
    <ValidationObserver ref="form" class="w-full">
        <ProfileBaseFormInput
          v-model="form.name"
          type="text"
          :placeholder="$t('profile.signup_login.form.signup.name_placeholder')"
          vee-id="name"
          vee-name="name"
          vee-rules="required"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
        />
        <ProfileBaseFormInput
          v-model="form.email"
          type="email"
          :placeholder="$t('profile.signup_login.form.signup.your_email_placeholder')"
          vee-id="email"
          vee-name="Work email"
          vee-rules="required|email"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
        />
        <ProfileBaseFormInput
          v-model="form.password"
          type="password"
          :placeholder="$t('profile.signup_login.form.signup.password_placeholder')"
          vee-id="password"
          vee-name="password"
          :vee-rules="{ required: true, regex: passwordRegex}"
          msg-class="bg-red-700 text-white z-[99] rounded-sm px-2"
        />
        <ProfileBaseFormInput
          v-model="form.repassword"
          type="password"
          :placeholder="$t('profile.signup_login.form.signup.confirmed_pw_placeholder')"
          vee-id="repassword"
          vee-name="repassword"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
          vee-rules="required|repassword:@password"
        />
    </ValidationObserver>
    <div id="signup-recaptcha" class="invisible" />
    <div class="w-full flex flex-col items-center">
      <p v-if="errorToShow" class="text-sm text-red-50 bg-red-400/80 px-2 py-1 rounded-sm mb-2">
        {{errorToShow}}
      </p>
      <p class="text-[#1F1D44] text-xs leading-5 w-80 mb-4">{{ $t('elsa_app.screens.signup_login.agrement') }}
        <a href="http://elsaspeak.com/terms" class="text-[blue] underline" target="_blank">{{ $t('elsa_app.screens.signup_login.terms_of_use') }}</a> {{$t('elsa_app.screens.signup_login.and')}}
        <a href="http://elsaspeak.com/privacy" class="text-[blue] underline" target="_blank">{{ $t('elsa_app.screens.signup_login.privacy_policy') }}</a>
      </p>
      <ProfileCommonButton
        :text="$t('profile.signup_login.form.signup.button_create_account')"
        custom-class="signup-button"
        @click="reCaptchaVerify"
      />
    </div>
  </div>
</template>

<script>
  import { extend, ValidationObserver } from 'vee-validate'
  import { email, regex, required } from 'vee-validate/dist/rules'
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
      errorToShow() {
        return this.errorMsg || this.apiError;
      }
    },
    mounted() {
      extend('required', {
        ...required,
        message: () => {
          return this.$t('profile.signup_login.form.signup.required')
        }
      })
      extend('email', {
        ...email,
        message: () => {
          return this.$t('profile.signup_login.form.signup.enter_email')
        }
      })
      extend('regex', {
        ...regex,
        message: () => {
          return this.$t('profile.signup_login.form.signup.password_validation')
        }
      })
      extend('repassword', {
        params: ['target'],
        validate(value, input) {
          const target = input.target || input[0]
          return value === target
        },
        message: () => {
          return this.$t('profile.signup_login.form.signup.repassword_validation')
        }
      })
    },
    methods: {
      ...mapActions(['setGlobalLoading']),
      onSubmitSignUp() {
        const params = {
          password: this.form.password,
          username: this.form.name,
          email: this.form.email,
          // type: 'signup',
          finish_onboard: false,
          // facebook_token: '',
          // server: '',
          // token: recaptchaToken,
          // lang: this.$i18n.locale,
        }
        this.$parent.submitSignupRequest(params)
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
    @media (max-width: 767px) {
      width: 90%;
    }
    .signup-button{
      font-size: 1.125em;
      height: 2.66em;
    }
  }
</style>
