<template>
  <div class="stripe-form w-full text-[#ffffff99]">
    <div v-if="paymentMethods.length > 1" class="w-full flex flex-col gap-2">
      <label class="text-sm">Select your payment method</label>
      <select
        v-model="paymentMethod"
        class="w-full border border-solid rounded-md text-white bg-[#494184] border-[#6D64A4] py-3 ring-transparent"
      >
        <option v-for="(payment, index) in paymentMethods" :key="index" class="text-white" :value="payment.id">
          {{ payment.text }}
        </option>
      </select>
    </div>
    <div v-show="paymentMethod === 'new'" class="w-full flex flex-col gap-2 mt-3 card-hoder-name">
      <label class="text-sm">Name (as appears on your card)</label>
      <ValidationObserver ref="cardName" class="w-full">
        <ElsaAppBaseFormInput
          v-model="cardName"
          type="text"
          vee-id="cardHolderName"
          vee-name="cardHolderName"
          vee-rules="required"
          msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
        />
      </ValidationObserver>
    </div>
    <div v-show="paymentMethod === 'new'" class="w-full">
      <label class="text-sm text-[#ffffff99]">Card details</label>
      <div
        id="card-element"
        class="w-full text-base border border-solid border-[#6D64A4] bg-[#6d64a480] px-3 py-4 rounded-md mt-2"
      />
      <div v-show="validationErr" class="validation-error-msg">
        {{ validationErr }}
      </div>
    </div>
    <div v-show="paymentErrorMessage" class="payment-error-msg">
      {{ paymentErrorMessage }}
    </div>
    <div class="w-full text-center submit-button mt-4">
      <ElsaAppCommonButton text="Start My Free 7 Day Trial" :disabled="paymentMethod === ''" @click="reCaptchaVerify" />
    </div>
  </div>
</template>

<script>
import {loadStripe} from '@stripe/stripe-js';
import { extend, ValidationObserver } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import { mapGetters, mapActions } from 'vuex'
import { API_PAYMENT_METHODS } from '@/constants/apiUrl'

export default {
  components: {
    ValidationObserver
  },
  props: {
    paymentErrorMessage: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      paymentMethods: [],
      paymentMethod: '',
      validationErr: '',
      paymentErr: '',
      cardElement: undefined,
      cardName: '',
      stripe: undefined,
    }
  },
  computed: {
    ...mapGetters('auth', ['sessionToken']),
  },
  async created() {
    await this.getPaymentMethods()
  },
  mounted() {
    extend('required', {
      ...required,
      message: () => {
        return this.$t('elsa_app.form.login.required')
      },
    })
    
    const style = {
        base: {
          color: '#ffffff',
          fontFamily:
            'Source Sans Pro,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif',
          fontSmoothing: 'antialiased',
          fontSize: '15px',
          '::placeholder': {
            color: '#687582',
          },
          iconColor: '#ffffff',
          fontWeight: 400,
        },
        invalid: {
          fontFamily:
            'Source Sans Pro,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif',
          color: '#dc3545',
          iconColor: '#dc3545',
        },
      }
    this.initialize(style)
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    async initialize(value = {}) {
      this.stripe = await loadStripe(process.env.stripePublishableKey);
      const elements = this.stripe.elements()
      const options = {
        hidePostalCode: true,
        style: value,
      }
      this.cardElement = elements.create('card', options)
      this.cardElement.mount('#card-element')
      this.cardElement.on('change', (event) => {
        this.$emit('set-payment-valid', event.complete)
      })
    },
    async getPaymentMethods() {
      this.setGlobalLoading(true)
      try {
        const headers = { 'x-session-token': this.sessionToken }
        const { data } = await this.$axios.get(process.env.paymentURL + API_PAYMENT_METHODS, { headers })
        if (data.length > 0) {
          data.forEach((el) => {
            el.text = `${el.name.toUpperCase()} - ${el.last4}`
            this.paymentMethods = [el, ...this.paymentMethods]
          })
        }
      } catch (error) {
        if (error?.response?.status === 401) {
          this.$router.push({
            path: `/${this.$i18n.locale}/learn-english/get-started`,
          })
        }
      } finally {
        this.paymentMethods.push({
          text: 'Add a new card',
          id: 'new',
        })
        this.paymentMethod = this.paymentMethods[0]?.id
        if (this.paymentMethods[0]?.name) {
          this.cardName = this.paymentMethods[0]?.name
        }
        this.setGlobalLoading(false)
      }
    },
    async reCaptchaVerify() {
      const vm = this
      const success = await this.$refs.cardName.validate()
      if (!success) return
      window.grecaptcha.ready(function () {
        window.grecaptcha.execute(process.env.googleRecaptchaV3SiteKey, { action: 'payment' }).then(function (token) {
          vm.createToken(token)
        })
        // window.grecaptcha.reset()
      })
    },
    createToken(gRecaptchaToken) {
      this.validationErr = ''
      this.setGlobalLoading(true)
      if (this.paymentMethod === 'new') {
        this.stripe.createToken(this.cardElement, { name: this.cardName }).then((result) => {
          if (result.error) {
            this.setGlobalLoading(false)
            this.validationErr = result.error.message
          }
          if (result.token) {
            this.$emit('success', {
              isNewCard: true,
              token: result.token.id,
              recaptcha: gRecaptchaToken,
            })
          }
        })
      } else {
        this.$emit('success', {
          isNewCard: false,
          paymentMethodId: this.paymentMethod,
          recaptcha: gRecaptchaToken,
        })
      }
    },
  },
}
</script>

<style lang="postcss">
.validation-error-msg {
  @apply text-red-400 pt-2 mt-2 text-sm;
}

.payment-error-msg {
  @apply bg-[#f8d7da] text-[#721c24] border-[#f5c6cb] p-2 rounded mt-2 text-sm;
}
</style>

<style lang="scss" scoped>
::v-deep .card-hoder-name {
  .input-wrapper {
    border: 1px solid #6d64a4;
    position: relative;
    background: #494184;

    input {
      background-color: #352a7a00 !important;
      color: #ffffff !important;
    }
  }

  .focus {
    outline: none;
    box-shadow: 0 0 0 0.2em #007bff40;
  }

  .valid {
    outline: none;
  }
}

select:focus {
  outline: none;
  border-color: #6d64a4;
  box-shadow: 0 0 0 0.2em #007bff40;
}

.submit-button {
  button {
    font-size: 16px;
  }
}
</style>
