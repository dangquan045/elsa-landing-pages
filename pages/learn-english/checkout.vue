<template>
  <div class="elsa-main desktop-background-2">
    <ElsaAppHeader >
      <template v-if="userEmail" #right>
        <div class="text-sm flex flex-col items-end">
          <span class="text-white">{{ userEmail }}</span>
          <a class="text-gray-500 cursor-pointer" @click="logOut">Logout</a>
        </div>
      </template>
    </ElsaAppHeader>
    <div class="checkout-screen">
      <ElsaCheckoutScreen 
      :is-stripe-loaded="isStripeLoaded"
      />
    </div>
    <Loading v-if="isGlobalLoading" />
  </div>
</template>
<script>
import { mapActions, mapGetters, mapState } from 'vuex'
import { initBraze } from '../../plugins/braze-sdk'
export default {
  data () {
    return {
      isStripeLoaded: false,
    }
  },
  head () {
    return {
      title: 'ELSA - Payment Page',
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
  mounted() {
    const braze = require("@braze/web-sdk");
    initBraze(braze);
    this.initUserInfoFromLocal()
  },
  computed: {
    ...mapState(['isGlobalLoading']),
    ...mapState('checkout', ['discountCode', 'membership']),
    ...mapState('selection', ['userSelections']),
    ...mapState('auth', ['isLoggedIn']),
    ...mapGetters('auth', ['userEmail']),
    languageCode() {
      return this.$i18n.locale
    },
  },
  methods: {
    ...mapActions('auth', ['initUserInfoFromLocal', 'clearLoginState']),
    ...mapActions('checkout', ['setDiscountCode', 'setPackage']),
    currencyFormat(number, currencyFormat) {
      const locale = this.country in this.countryLocaleMapping ? this.countryLocaleMapping[this.country] : 'en-US'
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currencyFormat,
      }).format(number)
    },
    logOut() {
      this.clearLoginState()
      this.brazeLogout()
      this.$router.push({
        path: `/${this.languageCode}/learn-english/get-started`,
      })
      this.page = 2
      this.progress = 0
    },
    brazeLogout() {
      window.braze.unregisterPush()
      window.braze.wipeData()
    }
  },
}
</script>
<style lang="scss" scoped>
.desktop-background-2 {
  background-image: url('@/assets/images/elsa-app/background-img-desktop.svg') !important;
  background-repeat: no-repeat;
  background-size: cover;
  @media (max-width: 768px) {
    background-image: url('@/assets/images/elsa-app/background-img.svg') !important;
  }
}

.signup {
  margin: auto;
  display: flex;
  align-items: center;
  flex-direction: column;
  max-width: 34.3em;

  @media (min-width: 769px) {
    max-width: 54em;

    h1 {
      font-size: 3.6em;
    }
  }
}

.no-background {
  background-image: unset;
}
</style>

<style lang="scss">
.selection,
.cta,
.signup-form-screen {
  margin: auto;
  display: flex;
  flex-direction: column;
  max-width: 34.3em;

  .progress-bar-desktop {
    display: none;
  }

  @media (min-width: 769px) {
    max-width: 42.7em;
    text-align: center;

    .progress-bar-desktop {
      display: unset;
    }
  }
}
</style>