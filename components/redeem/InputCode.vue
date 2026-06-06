<template>
    <div class="content">
        <RedeemCommonTitle
            :text="$t('redeem.input_code.welcome_to_elsa')+ user"
        />
        <p>
            {{ $t('redeem.input_code.have_a_redemption_code') }}
        </p>
        <ValidationObserver ref="form" class="w-full">
          <RedeemCommonInput
            v-model="form.redeemCode"
            type="text"
            :placeholder="$t('redeem.input_code.enter_code_here') + ` e.g. ABCD12345`"
            vee-id="code"
            vee-name="code"
            vee-rules="required"
            msg-class="bg-red-700 text-white z-10 rounded-sm px-2"

          />
        </ValidationObserver>
        <div id="inputcode-recaptcha" class="invisible" />
        <RedeemCommonButton
            :text="$t('redeem.input_code.redeem')"
            :custom-class="form.redeemCode!=='' ? 'redeem-button' : 'redeem-button redeem-button-disabled'"
            :disabled="form.redeemCode===''"
            @click="reCaptchaVerify"
        />
        <p class="skip" @click="$emit('skip')">{{ $t('redeem.input_code.skip') }}</p>
    </div>
</template>

<script>

import { extend, ValidationObserver } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import { mapActions, mapState } from 'vuex'

export default {
  components: {
      ValidationObserver
    },
    props: {
      user: {
        type: String,
        default: ''
      }
    },
    data() {
    return {
        form: {
          redeemCode: '',
        },
      errorMsg: '',
      grecaptcha: null,
      disabled: true,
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
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    ...mapActions('auth', ['loginWithUserInfo']),
    onSubmitRedeemCode(recaptchaToken) {
        const params = {
          redeem_code: this.form.redeemCode,
          token: recaptchaToken
        }
        this.submitRequest(params)
      },
      async reCaptchaVerify() {
        this.errorMsg = ''
        const success = await this.$refs.form.validate()
        if (!success) return
        if (!this.grecaptcha) {
          this.grecaptcha = window.grecaptcha.render('inputcode-recaptcha', {
            'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
            'size': 'invisible',
            'callback': this.onSubmitRedeemCode
          })
        } else {
          window.grecaptcha.reset(this.grecaptcha)
        }
        window.grecaptcha.execute(this.grecaptcha)
      },
      submitRequest(params) {
        this.setGlobalLoading(true)
        this.$axios.post(`${process.env.websiteURL}/api/redeem/voucher`, params)
          .then((response) => {
            // eslint-disable-next-line camelcase
            const { user_id, user_email, session_token } = response.data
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
.content {
  padding-bottom: 2.5rem;
  position: relative;
  width: 39.625rem;
  height: auto;
  margin: auto;
  margin-top: 11.68rem;
  background: #FFFFFF;
  box-shadow: 0px 0px 4rem rgba(0, 0, 0, 0.1);
  border-radius: 1rem;
  padding: 0 4.95rem;
  p {
    font-size: 1rem;
    letter-spacing: 0.25px;
    color: #121131;
    margin: 0;
    margin-bottom: 2.5rem;
    text-align: center;
    a {
      color: #EB5757;
      text-decoration: underline;
      cursor: pointer;
    }
  }
  .redeem-button {
    margin-top: 2.5rem;
    margin-bottom: 1.25rem;
  }
  .redeem-button-disabled {
    background: linear-gradient(180deg, #D1D1D6 -46.11%, #D1D1D6 151.97%);
  }
  .skip {
    font-size: 1rem;
    letter-spacing: 0.25px;
    color: #8E8E93;
    cursor: pointer;
    margin: 0;
    margin-bottom: 3.75rem;
  }
}

</style>