<template>
  <div class="elsa-checkout p-3 flex justify-center min-w-[340px]">
    <div class="container md:max-w-[768px]">
      <div>
        <h3 class="title">Start your free 7 days</h3>
      </div>
      <div class="card-body">
        <div class="w-full">
          <label class="text-sm text-[#ffffff] opacity-60 mb-1">Your plan after 7-day free trial</label>
          <ElsaCheckoutProductSelection
          v-model="selectedProduct" @change="makeSubscriptionOrder" />
        </div>
        <div class="w-full text-sm">
          <div class="flex flex-row justify-between">
            <label class="text-sm text-[#ffffff] opacity-60 mb-2">Your plan after 7-day free trial</label>
            <div class="hidden sm:block">
              <span v-tooltip:top.tooltip="tooltipText">
                <img src="@/assets/images/elsa-app/help.svg" />
              </span>
              <span class="text-[#ffffff] opacity-60">Why do we ask for your payment now?</span>
            </div>
          </div>
          <div class="border-[#5c587c] border rounded-md flex justify-center">
            <a class="flex flex-row gap-3 m-3">
              <img class="w-10" src="@/assets/images/elsa-app/visa.png" />
              <img class="w-10" src="@/assets/images/elsa-app/mastercard.png" />
              <img class="w-10" src="@/assets/images/elsa-app/amex.png" />
            </a>
          </div>
          <div class="sm:hidden text-left block pt-1">
            <span v-tooltip:right.tooltip="tooltipText">
              <img class="mr-1" src="@/assets/images/elsa-app/help.svg" />
            </span>
            <span class="text-[#ffffff] opacity-60">Why do we ask for your payment now?</span>
          </div>
        </div>
        <ElsaCheckoutStripeForm  v-if="isStripeLoaded"
        :payment-error-message="paymentErrorMessage" @success="processPayment" />
        <p class="text-xs text-[#AEAACA]">
          A recurring charge of
          {{ currencyFormat(selectedProduct.price, selectedProduct.currency, selectedProduct.country_locale) }} will
          automatically apply at the end of your trial, starting on <span class="pro-date">{{ nextBillingDate() }}</span
          >. You may cancel at any time before the next billing date. By clicking 'Start My Free 7 Day Trial’, you agree
          to our <a class="text-[#007bff] underline" href="https://elsaspeak.com/terms">Terms of Service</a> and
          authorize this recurring charge.
        </p>
        <p class="text-xs text-[#AEAACA]">
          Please reach out to us at <a href="mailto:support@elsanow.io">support@elsanow.io</a> for subscription
          cancellation 24 hours before the last day of trial.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import { API_ACCOUNT_SUBSCRIPTION, API_PAYMENT_GET_STRIPE_SUB_ORDER } from '@/constants/apiUrl'

export default {
  directives: {
    tooltip: (el, binding) => {
      const position = binding.arg || "top"
      const tooltipText = binding.value || "Tooltip text"

      el.setAttribute("position", position)
      el.setAttribute("tooltip", tooltipText)
    }
  },
  props: {
    products: {
      type: Array,
      default: () => [],
    },
    defaultProduct: {
      type: Object,
      default: () => {},
    },
    isStripeLoaded: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      selectedProduct: {},
      tooltipText: `We ask for your payment information now so you can enjoy ELSA uninterruptedly after your 7-day trial ends.
          If you cancel anytime before the end of the 7-day trial, you won’t be charged.`,
      grecaptcha: null,
      orderId: '',
      paymentErrorMessage: '',
      membershipMapping: {
        lifetime_membership: 'life_time',
        two_years_credit: 'two_years',
        one_year_credit: 'one_year',
        six_months_credit: 'six_months',
        three_months_credit: 'three_months',
        one_month_credit: 'one_month',
        one_day_credit: 'one_day',
      },
    }
  },
  computed: {
    ...mapGetters('auth', ['sessionToken', 'userEmail']),
  },
  watch: {
    defaultProduct(val) {
      if (val) this.selectedProduct = this.defaultProduct
    },
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    async processPayment(paymentInfo) {
      try {
        const headers = { 'x-session-token': this.sessionToken }
        let payload = {
          product_id: this.selectedProduct.id,
          order_id: this.orderId,
          return_url: `${process.env.websiteURL}/${this.$i18n.locale}/learn-english/thank-you/`,
          verify: {
            version: '3',
            checksum: paymentInfo.recaptcha,
          },
        }
        const paymentSubscriptionURL = process.env.paymentURL + API_ACCOUNT_SUBSCRIPTION

        if (paymentInfo.isNewCard) {
          payload = { token: paymentInfo.token, ...payload }
        } else {
          payload = {
            payment_method_id: paymentInfo.paymentMethodId,
            ...payload,
          }
        }

        const { data } = await this.$axios.post(paymentSubscriptionURL, payload, { headers })
        // Need verify 3D Secure
        if (data.verify) {
          window.location.href = data.verify
        } else {
          const routerQuery = this.$route.query
          const query = Object.assign(
            {},
            {
              is_trial: data.is_trial,
              amount: data.amount,
              currency: data.currency,
              id: data.id,
            },
            {
              utm_source: routerQuery.utm_source || '',
              utm_campaign: routerQuery.utm_campaign || '',
              utm_term: routerQuery.utm_term || '',
            }
          )
          this.$router.push({
            path: `/${this.$i18n.locale}/learn-english/thank-you/`,
            query,
          })

          //  const utmParams = `&utm_source=${routerQuery.utm_source || ''}&utm_campaign=${routerQuery.utm_campaign || ''}&utm_term=${routerQuery.utm_term || ''}`
          //  window.location.href = `${process.env.websiteURL}/learn-english/thank-you?is_trial=${data.is_trial}&amount=${data.amount}&currency=${data.currency}&id=${data.id}` + utmParams
        }
      } catch (error) {
        // Error Handle
        this.paymentErrorMessage = error?.response?.data?.msg || error?.response?.data?.detail
        this.$emit('onError', this.errorMsg)
      } finally {
        // STOP LOADING
        this.setGlobalLoading(false)
      }
    },
    async makeSubscriptionOrder() {
      this.setGlobalLoading(true)
      const routerQuery = this.$route.query
      const originMembership = Object.keys(this.membershipMapping).find(
        (key) => this.membershipMapping[key] === this.selectedProduct.interval
      )
      const orderData = {
        discount_code: routerQuery.discount_code,
        membership: originMembership,
        crm_id: routerQuery.crm_id,
        voucher: routerQuery.voucher,
        currency: this.selectedProduct.currency,
        price: this.selectedProduct.price,
        lead_source: routerQuery.lead_source,
        web_tracking_lead_source: routerQuery.web_tracking_lead_source,
        method: 'stripe',
        email: this.userEmail,
      }
      const getStripeOrderUrl = process.env.websiteURL + API_PAYMENT_GET_STRIPE_SUB_ORDER
      try {
        const { data } = await this.$axios.get(getStripeOrderUrl, {
          params: orderData,
        })
        this.orderId = data.order_id
      } catch (error) {
        // error
      } finally {
        this.setGlobalLoading(false)
      }
    },
    currencyFormat(number, currency = 'usd', locale = 'en-US') {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency.toUpperCase(),
      }).format(number)
    },
    nextBillingDate() {
      const year = new Date().getFullYear()
      const month = new Date().getMonth()
      const day = new Date().getDate()
      let date = new Date(year, month, day)
      const INTERVAL = {
        ONE_MONTH: { key: 'one_month', value: 1 },
        THREE_MONTHS: { key: 'three_months', value: 3 },
        SIX_MONTHS: { key: 'six_months', value: 6 },
        ONE_YEAR: { key: 'one_year', value: 12 },
        TWO_YEARS: { key: 'two_years', value: 24 },
        LIFETIME: { key: 'lifetime', value: 0 },
      }
      const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      if (this.selectedProduct.trial_period_days > 0) {
        date = new Date(year, month, day + this.selectedProduct.trial_period_days)
      } else if (this.selectedProduct.interval === INTERVAL.TWO_YEARS.key) {
        date = new Date(year + 2, month, day)
      } else if (this.selectedProduct.interval === INTERVAL.ONE_YEAR.key) {
        date = new Date(year + 1, month, day)
      } else if (this.selectedProduct.interval === INTERVAL.SIX_MONTHS.key) {
        date = new Date(year, month + INTERVAL.SIX_MONTHS.value, day)
      } else if (this.selectedProduct.interval === INTERVAL.THREE_MONTHS.key) {
        date = new Date(year, month + INTERVAL.THREE_MONTHS.value, day)
      }

      return date.getDate() + 'th ' + shortMonths[date.getMonth()] + ' ' + date.getFullYear()
    },
  },
}
</script>
<style lang="postcss" scoped>
.container {
  @apply bg-transparent sm:rounded-lg py-4;
}
.title {
  @apply text-2xl leading-9 font-semibold text-white;
}
.card-body {
  @apply mt-2 py-2 flex flex-col gap-4;
}
</style>

<style lang="scss" scoped>
.card-logo {
  border: 1px solid #5c587c;
  border-radius: 5px;
  background: transparent;
}

.name-input {
  ::v-deep .focus,
  ::v-deep .valid {
    outline: unset;
  }
  ::v-deep .focus {
    box-shadow: 0 0 0 0.2rem rgb(0 123 255 / 25%);
    border-color: #80bdff;
    color: #495057;
  }
  ::v-deep input {
    height: 2.5em;
  }
  ::v-deep img,
  ::v-deep .validate-msg {
    display: none;
  }
}
.submit-button {
  .elsa-button {
    font-size: 1.5em;
    width: 100%;
    line-height: 2em;
  }
}
</style>
