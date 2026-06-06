<template>
    <div class="stripe-form w-full text-[#000]">
      <div v-if="paymentMethods.length > 1" class="w-full flex flex-col gap-2">
        <label class="text-sm">{{$t('profile.payment_method')}}</label>
        <select
          v-model="paymentMethod"
          class="w-full border border-solid rounded-md text-white bg-[#494184] border-[#6D64A4] py-3 ring-transparent"
        >
          <option v-for="(payment, index) in paymentMethods" :key="index" class="text-white" :value="payment.id">
            {{ payment.text }}
          </option>
        </select>
      </div>
      <div v-if="!email" v-show="paymentMethod === 'new'" class="w-full flex flex-col gap-2 card-hoder-name">
        <label class="text-sm">{{$t('profile.upgrade.email')}}</label>
        <ValidationObserver ref="email" class="w-full">
          <ProfileBaseFormInput
            v-model="emailInput"
            type="text"
            vee-id="email"
            vee-name="email"
            vee-rules="required"
            msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
            @handleInput="inputData"
          />
        </ValidationObserver>
      </div>
      <div v-show="paymentMethod === 'new'" class="w-full flex flex-col gap-2 card-hoder-name">
        <label class="text-sm">{{$t('profile.upgrade.card_holder_name')}}</label>
        <ValidationObserver ref="cardName" class="w-full">
          <ProfileBaseFormInput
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
        <div id="stripe" class="stripe-form-card">
          <div class="row">
            <div class="field gap-2">
              <label for="stripe-card-number" data-tid="stripe.form.card_number_label">{{$t('profile.upgrade.card_number')}}</label>
              <div id="stripe-card-number" class="input empty"></div>

            </div>
          </div>
          <div class="row">
            <div class="field half-width gap-2">
              <label for="stripe-card-expiry" data-tid="stripe.form.card_expiry_label">{{$t('profile.upgrade.expiry_date')}}</label>
              <div id="stripe-card-expiry" class="input empty"></div>

            </div>
            <div class="field half-width gap-2">
              <label for="stripe-card-cvc" data-tid="stripe.form.card_cvc_label">CVC</label>
              <div id="stripe-card-cvc" class="input empty"></div>

            </div>
          </div>
        </div>

        <div v-show="validationErr" class="validation-error-msg">
          {{ validationErr }}
        </div>
      </div>
      <div v-show="paymentErrorMessage" class="payment-error-msg">
        {{ paymentErrorMessage }}
      </div>
      <!-- <div class="w-full text-center submit-button mt-4">
        <ProfileCommonButton :text="buttonText" :disabled="paymentMethod === ''" @click="reCaptchaVerify" />
      </div> -->
    </div>
  </template>

  <script>
  import {loadStripe} from '@stripe/stripe-js';
  import { extend, ValidationObserver } from 'vee-validate'
  import { required } from 'vee-validate/dist/rules'
  import { mapActions, mapGetters } from 'vuex'

  export default {
    components: {
      ValidationObserver
    },
    props: {
      paymentErrorMessage: {
        type: String,
        default: '',
      },
      // sessionToken: {
      //   type: String,
      //   default: '',
      // }
    },
    data() {
      return {
        paymentMethods: [],
        paymentMethod: '',
        validationErr: '',
        paymentErr: '',
        cardElement: undefined,
        cardName: '',
        emailInput: '',
        stripe: undefined,
        buttonText: this.$t('profile.upgrade.buttonText')
      }
    },
    computed: {
      ...mapGetters('auth3', ['sessionToken', 'email', 'page']),
    },
    created() {
    //   await this.getPaymentMethods()
        this.paymentMethods.push({
            text: 'Add a new card',
            id: 'new',
        })
        this.paymentMethod = this.paymentMethods[0]?.id

    },
    mounted() {
      try {
        if (!this.email) this.initUserInfoFromLocal();
        if (!this.sessionToken) this.$parent.$parent.handleSessionExpired();
      } catch (error) {
        console.log(error);
      }
      this.emailInput = this.email
      extend('required', {
        ...required,
        message: () => {
          return this.$t('elsa_app.form.login.required')
        },
      })

      const style = {
          base: {
            color: '#000',
            fontFamily:
              'Source Sans Pro,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif',
            fontSmoothing: 'antialiased',
            fontSize: '15px',
            '::placeholder': {
              color: '#687582',
            },
            iconColor: '#000',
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
      ...mapActions('auth3', ['setEmail', 'initUserInfoFromLocal']),
      async initialize(value = {}) {
        this.stripe = await loadStripe(process.env.stripePublishableKey);
        const elements = this.stripe.elements({
            locale: this.$parent.$parent.languageCode
        })

        const elementClasses = {
          focus: 'focused',
          empty: 'empty',
          invalid: 'invalid',
        };

        const cardNumber = elements.create('cardNumber', {
          style: value,
          classes: elementClasses,
        });
        cardNumber.mount('#stripe-card-number');

        const cardExpiry = elements.create('cardExpiry', {
          style: value,
          classes: elementClasses,
        });
        cardExpiry.mount('#stripe-card-expiry');

        const cardCvc = elements.create('cardCvc', {
          style: value,
          classes: elementClasses,
        });
        cardCvc.mount('#stripe-card-cvc');

        // this.registerElements([cardNumber, cardExpiry, cardCvc], 'stripe');
        this.cardElement = cardNumber;
      },

      async reCaptchaVerify() {
        const vm = this
        const success = await this.$refs.cardName.validate()
        if (!success) {
          this.$emit('error', {
                errorName: 'payment_card_name_error',
                errorMessage: 'Card name is invalid'
              })
          return
        }
        window.grecaptcha.ready(function () {
          window.grecaptcha.execute(process.env.googleRecaptchaV3SiteKey, { action: 'payment' })
          .then(function (token) {
            // ask for updating email
            if(vm.emailInput !== vm.email) {
              // vm.$emit('inputEmail', vm.emailInput)
              vm.changeEmail(vm.emailInput)
            }
            vm.createToken(token)
          }).catch(function (error) {
            vm.$emit('error', {
                errorName: 'payment_re-captcha_verify_fail',
                errorMessage: error.message
              })
          });
          // window.grecaptcha.reset()
        })
      },
      changeEmail(email) {
        this.$axios.$post(`${process.env.beURL}/user/api/v1/account/email`, { email }, { headers: { 'x-session-token': this.sessionToken }
        }).then((res) => {
          this.setEmail(email);
        }).catch((err) => {
          console.log(err)
          // TODO: call client log
        })
      },
      createToken(gRecaptchaToken) {
        const vm = this
        this.validationErr = ''
        this.setGlobalLoading(true)
        if (this.paymentMethod === 'new') {
          this.stripe.createToken(this.cardElement, { name: this.cardName }).then((result) => {
            if (result.error) {
              this.setGlobalLoading(false)
              this.validationErr = result.error.message
              vm.$emit('error', {
                errorName: 'payment_card_verification_fail',
                errorMessage: result.error.message
              })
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
      inputData() {
        // this.$emit('inputEmail', this.emailInput)
      }
    }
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
      position: relative;
      border-radius: 0.8rem;
      border: 1px solid var(--primary-gray-3, #D6D6EA);
      background: var(--primary-white, #FFF);
      input {
        background-color: #352a7a00 !important;
        // color: #ffffff !important;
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
  <style scoped>
    .stripe-form-card {
      display: grid;
      grid-template-columns: calc(60% - 1rem) 40%;
      gap: 1rem;
    }
    @media (max-width: 768px) {
      .stripe-form-card {
        grid-template-columns: 100%;
      }
    }
    .stripe-form .row {
      display: -ms-flexbox;
      display: flex;
      gap: 1rem;
    }

    .stripe-form .field {
      position: relative;
      width: 100%;
      margin: 0 0px;
      display: flex;
      flex-direction: column;
    }

    .stripe-form .field.half-width {
      width: 50%;
    }

    .stripe-form .field.quarter-width {
      width: calc(25% - 10px);
    }


    .stripe-form label {
      color: #8F8EA1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      transform-origin: 0 50%;
      cursor: text;
      pointer-events: none;
      font-weight: 500;
      font-size: 1rem;
    }

    .stripe-form .input {
      padding-bottom: 7px;
      color: #32325d;
      /* background-color: transparent; */
      border-radius: 0.8rem;
      border: 1px solid;
      border-color:  #D6D6EA;
      background: #FFF;
      padding: 1.2rem 1.2rem 1.2rem 1.6rem;
    }

    .stripe-form .input.focused,
    .stripe-form .input:not(.empty) {
      opacity: 1;
    }
    .stripe-form .input.focused + label,
    .stripe-form .input:not(.empty) + label {
      color: #aab7c4;
      cursor: default;
    }

    .stripe-form .input.focused + label {
      color: #24b47e;
    }

    .stripe-form .input.invalid + label {
      color: #ffa27b;
    }

    .stripe-form .input.focused {
      border-color: #24b47e;
    }

    .stripe-form .input.focused.invalid {
      border-color: #e25950;
    }

    .stripe-form input, .stripe-form button {
      -webkit-appearance: none;
      -moz-appearance: none;
      appearance: none;
      outline: none;
      border-style: none;
    }

    .stripe-form input:-webkit-autofill {
      -webkit-text-fill-color: #e39f48;
      transition: background-color 100000000s;
      -webkit-animation: 1ms void-animation-out;
    }

    .stripe-form .StripeElement--webkit-autofill {
      background: transparent !important;
    }

    .stripe-form input, .stripe-form button {
      -webkit-animation: 1ms void-animation-out;
    }

    .stripe-form button {
      display: block;
      width: calc(100% - 30px);
      height: 40px;
      margin: 40px 15px 0;
      background-color: #24b47e;
      border-radius: 4px;
      color: #fff;
      text-transform: uppercase;
      font-weight: 600;
      cursor: pointer;
    }

    .stripe-form .error svg {
      margin-top: 0 !important;
    }

    .stripe-form .error svg .base {
      fill: #e25950;
    }

    .stripe-form .error svg .glyph {
      fill: #fff;
    }

    .stripe-form .error .message {
      color: #e25950;
    }

    .stripe-form .success .icon .border {
      stroke: #abe9d2;
    }

    .stripe-form .success .icon .checkmark {
      stroke: #24b47e;
    }

    .stripe-form .success .title {
      color: #32325d;
      font-size: 16px !important;
    }

    .stripe-form .success .message {
      color: #8898aa;
      font-size: 13px !important;
    }

    .stripe-form .success .reset path {
      fill: #24b47e;
    }
  </style>
