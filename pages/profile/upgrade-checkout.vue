<template>
  <div>
    <CommonLoading v-if="isGlobalLoading"/>
    <div class="elsa-checkout p-3 flex justify-center min-w-[340px] flex-col items-center">
      <div class="flex w-full xl:w-4/5 justify-between mb-7 lg:mb-6 items-center">
        <a href="https://elsaspeak.com/en/">
          <img class="w-28 lg:w-full" src="@/assets/images/profile/elsa-logo.svg" alt="Logo">
        </a>
        <a href="#0" class="flex text-base font-medium text-[#8F8EA1]" @click="backToProfile">
          {{$t('profile.upgrade.cancel')}}
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18.7071 6.70711C19.0976 6.31658 19.0976 5.68342 18.7071 5.29289C18.3166 4.90237 17.6834 4.90237 17.2929 5.29289L12 10.5858L6.70711 5.29289C6.31658 4.90237 5.68342 4.90237 5.29289 5.29289C4.90237 5.68342 4.90237 6.31658 5.29289 6.70711L10.5858 12L5.29289 17.2929C4.90237 17.6834 4.90237 18.3166 5.29289 18.7071C5.68342 19.0976 6.31658 19.0976 6.70711 18.7071L12 13.4142L17.2929 18.7071C17.6834 19.0976 18.3166 19.0976 18.7071 18.7071C19.0976 18.3166 19.0976 17.6834 18.7071 17.2929L13.4142 12L18.7071 6.70711Z" fill="#8F8EA1"/>
          </svg>
        </a>
		  </div>
      <div class="w-full xl:w-[82%] flex-col lg:flex-row justify-between flex gap-10">
        <div class="card-body w-full lg:w-[53%]">
          <div>
            <h3 class=" text-2xl lg:text-3xl font-bold text-[#1F1D44] -tracking-[1px] mb-6">{{title}}</h3>
          </div>
          <div class="w-full">
            <label class="text-base font-medium text-[#8F8EA1] mb-2">{{$t('profile.upgrade.choose_plan')}}</label>
            <ProfileProductSelection
            v-model="selectedProduct"
            :init-product="selectedProduct"
            :products="products"
            @change="makeSubscriptionOrder"
            />
          </div>
          <div class="w-full text-sm">
            <div class="flex justify-start">
              <a class="flex flex-row mt-6 mb-6">
                <img class="w-14" src="@/assets/images/profile/visa.png" />
                <img class="w-14" src="@/assets/images/profile/mastercard.png" />
                <img class="w-14" src="@/assets/images/profile/amex.png" />
              </a>
            </div>
          </div>
          <ProfileStripeForm  v-if="isStripeLoaded"
          ref="stripeForm"
          :payment-error-message="paymentErrorMessage"
          @success="processPayment"
          @error="trackingStripeFormError"
          @inputEmail="changeEmail"
           />
        </div>
        <ProfilePaymentSummary
          :unused-money="retrievedUnusedMoney"
          :selected-product="selectedProduct"
          :is-lifetime="isLifetime"
          @clickbuy="clickBuy"/>
      </div>
    </div>
  </div>
</template>
<script>
  import { mapState, mapGetters, mapActions } from 'vuex'
import { PROFILE_UPGRADE_API, PROFILE_UNUSED_MONEY, PROFILE_TIER } from '@/constants/profile'
import { API_ACCOUNT_PAYMENT, API_ACCOUNT_SUBSCRIPTION, API_PAYMENT_GET_STRIPE_SUB_ORDER, API_PAYMENT_GET_STRIPE_ORDER } from '@/constants/apiUrl'

export default {
  data () {
    return {
      isStripeLoaded: false,
      retrievedLocalStorageData: {},
      retrievedUpgradeData: {},
      retrievedUnusedMoney: {},
      retrievedTier: {},
      selectedOption: [0, 0],
      selectedProduct: {},
      products: [],
      countryLocaleMapping: {
        ES: 'es-ES',
        JP: 'ja-JP',
        KP: 'ko',
        KR: 'ko-KR',
        PT: 'pt-PT',
        BR: 'pt-BR',
        VN: 'vi-VN',
      },
      paymentErrorMessage: '',
      orderId: '',
      upgradableType: ['free', 'elsa_speak', 'elsa_pro', 'premium']
    }
  },
  head () {
    return {
      title: 'ELSA - Checkout',
      script: [
        {
          hid: 'stripe',
          src: 'https://js.stripe.com/v3/',
          defer: true,
          // Changed after script load
          callback: () => { this.isStripeLoaded = true }
        },
        {
          hid: 'captcha',
          src: `https://www.google.com/recaptcha/api.js?render=${process.env.googleRecaptchaV3SiteKey}`,
          defer: true,
          // Changed after script load
          callback: () => { this.isCaptchaLoaded = true; }
        }
      ],

      link: [], // stripe css
    }
  },
  computed: {
    ...mapState(['isGlobalLoading', 'country']),
    ...mapGetters('auth3', ['sessionToken', 'email', 'page']),
    isLifetime() {
      return this.retrievedTier?.tier?.code === 'pro' && !this.retrievedTier?.tier?.expire_at;
    },
    _packageOptions() {
      if (!this.retrievedUpgradeData.catalogs) return [];
      return this.retrievedUpgradeData.catalogs;
    },
    title() {
      if (this.selectedProduct.product_type === 'premium') return this.$t('profile.upgrade.title.upgrade_to_premium')
      else if (!this.upgradableType.includes(this.selectedProduct.product_type)) return this.$t('profile.upgrade.title.add_on_features')
      else return this.$t('profile.upgrade.title.upgrade');
    }
  },
  mounted() {
    const routerQuery = this.$route.query;
    this.selectedOption = [routerQuery.catalog, routerQuery.variant];
    this.getCheckoutInfoFromLocal();
    this.trackEvent('payment_load');
  },
  methods: {
    ...mapActions(['setGlobalLoading', 'setCountry']),
    ...mapActions('auth3', ['setEmail']),
    errorNameToEventName(errorName) {
      const eventName = errorName;
      return eventName;
    },
    trackingStripeFormError(errorInfo) {
      // errorInfo = {errorName: ..., errorCode: ..., errorMessage: ....}
      const eventName = this.errorNameToEventName(errorInfo.errorName) || 'payment_stripe_form_fail';
      this.trackEvent(eventName, this.selectedProduct.price, null, errorInfo.errorCode || '', errorInfo.errorMessage || '');
    },
    async processPayment(paymentInfo) {
      try {
        const headers = { 'x-session-token': this.sessionToken }
        let payload = {
          // id: "Upgrade Account",
          product_id: this.selectedProduct.id,
          order_id: this.orderId,
          source_url: process.env.websiteURL + this.$parent.refererLandingPage,
          site_code: this.page.pageId || '',
          verify: {
            version: '3',
            checksum: paymentInfo.recaptcha,
          },
        }
        let paymentURL = process.env.paymentURL + API_ACCOUNT_PAYMENT
        let returnUrl = `${process.env.websiteURL}/payment/thank-you/stripe`
        if (this.selectedProduct.type === 'subscription') {
          paymentURL = process.env.paymentURL + API_ACCOUNT_SUBSCRIPTION
          returnUrl = `${process.env.websiteURL}/payment/thank-you/sub_stripe`
        } else {
          returnUrl = `${process.env.websiteURL}/payment/thank-you/stripe`
        }
        payload = {
            return_url: returnUrl,
            ...payload
          }
        if (this.upgradableType.includes(this.selectedProduct.product_type)) {
          payload = {
            // replace: true,
            upgrade: true,
            ...payload
          }
        }
        if (paymentInfo.isNewCard) {
          payload = { token: paymentInfo.token, ...payload }
        } else {
          payload = {
            payment_method_id: paymentInfo.paymentMethodId,
            ...payload,
          }
        }

        const { data } = await this.$axios.post(paymentURL, payload, { headers })
        // Need verify 3D Secure
        if (data.verify) {
          this.trackEvent('payment_require_3d_verification',data.amount||this.selectedProduct.price);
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
          // this.$router.push({
          //    path: `/${this.$i18n.locale}/profile/thank-you/`,
          //    query,
          //  })

          let campaign = '';
          if (query.utm_source && query.utm_campaign && query.utm_term) {
              campaign = `&utm_source=${query.utm_source}&utm_campaign=${query.utm_campaign}&utm_term=${query.utm_term}`
          }
          let _url = ''
          if (this.selectedProduct.type !== 'subscription') {
              _url = `${returnUrl}?order_id=${this.orderId}&amount=${query.amount}&currency=${query.currency}${campaign}`;
          } else {
              _url = `${returnUrl}?is_trial=${query.is_trial}&amount=${query.amount}&currency=${query.currency}${campaign}`
          }
          if (query.id) {
            _url = `${_url}&id=${query.id}`;
          }
          this.trackEvent('payment_finish', data.amount, data.currency || '');
          window.location.href = _url;
        }
      } catch (error) {
        // Error Handle
        this.paymentErrorMessage = error?.response?.data?.msg || error?.response?.data?.detail
        const errorCode = error?.response?.data?.error_code
        this.trackEvent('payment_fail', this.selectedProduct.price, null, errorCode || '', this.paymentErrorMessage);
        this.$emit('onError', this.errorMsg)
      } finally {
        // STOP LOADING
        this.setGlobalLoading(false)
      }
    },
    async makeSubscriptionOrder() {
      this.setGlobalLoading(true)
      const routerQuery = this.$route.query
      const orderData = {
        discount_code: this.selectedProduct.code.toUpperCase() || this.$parent.localStorageData?.query_string?.discount_code || this.$parent.localStorageData?.discount_code || '',
        membership: this.selectedProduct.extra.source_package,
        crm_id: routerQuery.crm_id || '',
        voucher: routerQuery.voucher || '',
        currency: this.selectedProduct.currency,
        price: this.selectedProduct.price,
        lead_source: routerQuery.lead_source || this.$parent.localStorageData?.query_string?.lead_source || this.$parent.localStorageData?.lead_source || '',
        web_tracking_lead_source: routerQuery.web_tracking_lead_source || '',
        method: 'stripe',
        email: this.email,
      }
      let getStripeOrderUrl = process.env.websiteURL + API_PAYMENT_GET_STRIPE_ORDER
      let method = 'post'
      if (this.selectedProduct.type === 'subscription') {
        getStripeOrderUrl = process.env.websiteURL + API_PAYMENT_GET_STRIPE_SUB_ORDER
        method = 'get'
      }
      try {
        // const { data } = await this.$axios.get(getStripeOrderUrl, {
        //   params: orderData,
        //   withCredentials: false
        // })
        const bodyFormData = new FormData();
        for (const key in orderData) {
          if (Object.hasOwnProperty.call(orderData, key)) {
            bodyFormData.append(key, orderData[key]);

          }
        }
        const { data } = await this.$axios({
          method,
          url: getStripeOrderUrl,
          withCredentials: false,
          crossdomain: true,
          params: orderData,
          data: bodyFormData
        });
        if (this.selectedProduct.type === 'subscription') {
          this.orderId = data.order_id
        } else {
          this.orderId = data.order_no
        }
      } catch (error) {
        // error
//         const data = {
//     "status_code": "OK",
//     "can_apply": true,
//     "is_valid": true,
//     "new_price": 179,
//     "actual_amount": 179,
//     "message": "OK",
//     "discount_code": "VAN_TEST_2ALL",
//     "crm_id": "NONZOHO-45278620-0c9d-49ae-9421-5647a4c615f6",
//     "user_token": "",
//     "order_no": "stripeNONZOHO-45278620-0c9d-49ae-9421-5647a4c615f6"
// }
//         this.orderId = data.order_no
//         console.log(this.orderId)
      } finally {
        this.setGlobalLoading(false)
      }
    },
    nextBillingDate() {
      return '';
    },
    getCheckoutInfoFromLocal() {
      this.retrievedUpgradeData = JSON.parse(localStorage.getItem(PROFILE_UPGRADE_API));
      this.retrievedUnusedMoney = JSON.parse(localStorage.getItem(PROFILE_UNUSED_MONEY));
      this.retrievedTier = JSON.parse(localStorage.getItem(PROFILE_TIER));
      const object = JSON.parse(localStorage.getItem('session_token')) || {};
      // this.selectedOption = [0, 0];
      const selectedOptionInfo = this.retrievedUpgradeData.catalogs[this.selectedOption[0]].variants[this.selectedOption[1]]
      this.selectedProduct = {
        id: this.selectedOption,
        ...selectedOptionInfo,
        label: selectedOptionInfo.interface.package_name,
        country_locale: this.countryLocaleMapping[object?.page?.country] || this.countryLocaleMapping[this.country] || 'en-US',
        pricePerMonth: this.getPricePerMonth(selectedOptionInfo.first_cycle_price>0?selectedOptionInfo.first_cycle_price:selectedOptionInfo.price, selectedOptionInfo.interval)
      }
      for (let i = 0; i < this.retrievedUpgradeData.catalogs.length; i++) {
        const cat = this.retrievedUpgradeData.catalogs[i];
        for (let j = 0; j < cat.variants.length; j++) {
          const variant = cat.variants[j];
          this.products.push({
            id: [i, j],
            ...variant,
            label: variant.interface.package_name,
            country_locale: this.countryLocaleMapping[this.country] || 'en-US',
            pricePerMonth: this.getPricePerMonth(variant.first_cycle_price>0?variant.first_cycle_price:variant.price, variant.interval)
          })
        }

      }
    },
    getPricePerMonth(price, interval) {
      const mapp = {
        'one_month': 1,
        'three_months': 3,
        'six_months': 6,
        'one_year': 12,
        'two_years': 24,
      }
      if (interval in mapp) {
        const months = mapp[interval];
        return (price/months).toFixed(2);
      }
      return 0;
    },
    clickBuy() {
      this.$refs.stripeForm.reCaptchaVerify();
      const amount = this.selectedProduct.first_cycle_price>0?this.selectedProduct.first_cycle_price:this.selectedProduct.price;
      this.trackEvent('payment_click', amount)
    },
    trackEvent(eventName, amount=null, currency=null, errorCode=null, errorMessage=null) {
      const selectedPackage = this.selectedProduct?.interface?.package || '';
      const currentMembership  = this.retrievedTier?.tier?.code || '';
      if(this.$parent.sendAppsFlyerEvent) this.$parent.sendAppsFlyerEvent(eventName, currentMembership, selectedPackage, null, amount || null, errorCode || null, errorMessage || null, currency || null);
    },
    backToProfile() {
      this.$router.push({
        path: `/${this.$i18n.locale}/profile/`,
      })
    },
    changeEmail(email) {
      // if(email != )
      // this.setEmail(email);
      // this.$axios.$post(`${process.env.beURL}/user/api/v1/account/email`, { email }, { headers: { 'x-session-token': this.sessionToken }
      // }).then((res) => {
      //   console.log(res)
      // }).catch((err) => {
      //   console.log(err)
      // })
    }
      // this.makeSubscriptionOrder();
  }
}
</script>

