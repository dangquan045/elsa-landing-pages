<template>
  <div class="elsa-main">
    <ElsaAppHeader>
    <template v-if="userEmail" #right>
        <div class="text-sm flex flex-col items-end">
          <span class="text-white">{{ userEmail }}</span>
          <a class="text-gray-500 cursor-pointer" @click="logOut">Logout</a>
        </div>
      </template>
    </ElsaAppHeader>
    <div class="thank-you">
      <ElsaThankYouScreen :status="status" :detail="detail" />
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import { initBraze } from '../../plugins/braze-sdk'
import { API_ACCOUNT_PAYMENT, API_ACCOUNT_SUBSCRIPTION } from '@/constants/apiUrl'

export default {
  name: 'ThankYou',
  layout: 'elsa',
  data() {
    return {
      isTrial: false,
      amount: '',
      currency: '',
      id: '',
      notCreated: false,
      status: '',
      detail: '',
    }
  },
  computed: {
    ...mapGetters('auth', ['sessionToken', 'userEmail']),
    languageCode() {
      return this.$i18n.locale
    },
  },
  async mounted() {
    const braze = require("@braze/web-sdk");
    initBraze(braze);
    this.initUserInfoFromLocal()
    // Init query
    const { is_trial: isTrial, amount, currency, id } = this.$route.query
    this.isTrial = isTrial === 'true'
    this.amount = amount
    this.currency = currency
    this.id = id

    this.initUserInfoFromLocal()

    await this.getSubPaymentDetail()
  },
  methods: {
    ...mapActions('auth', ['clearLoginState', 'initUserInfoFromLocal']),
    ...mapActions(['setGlobalLoading']),
    gtagEvent(amt, currency, isTrial, method, isGlobal = false) {
      let paymentType = 'vnlocal'
      if (isGlobal || method === 'stripe') paymentType = 'global'
      if (isTrial) {
        this.$gtm.push({
          event: 'StartTrial',
          payment_value: 0,
          payment_currency: currency.toUpperCase(),
          predicted_ltv: amt,
          payment_name: method,
          payment_type: paymentType,
        })
      } else {
        this.$gtm.push({
          event: 'Purchase',
          payment_value: amt,
          payment_currency: currency.toUpperCase(),
          payment_name: method,
          payment_type: paymentType,
        })
      }
    },
    shareASaleEvent(transactionId, amount) {
      const img = document.createElement('img')
      img.src =
        'https://www.shareasale.com/sale.cfm?tracking=' +
        transactionId +
        '&amount=' +
        amount +
        '&merchantID=121670&transtype=sale'
      img.width = 1
      img.height = 1
      img.id = '_SHRSL_img_1'
      img.onload = function () {
        const script = document.createElement('script')
        script.src = 'https://www.dwin1.com/19038.js'
        script.type = 'text/javascript'
        script.defer = 'defer'
        document.body.appendChild(script)
      }
      document.body.appendChild(img)
    },
    async getSubPaymentDetail() {
      this.setGlobalLoading(true)
      try {
        const headers = { 'x-session-token': this.sessionToken }
        const subId = this.id
        const subscriptionDetailURL = process.env.paymentURL + API_ACCOUNT_SUBSCRIPTION + '/' + subId

        const { data } = await this.$axios.get(subscriptionDetailURL, {
          headers,
        })
        const sessionToken = JSON.parse(localStorage.getItem('session_token'))

        if (data.status === 'active') {
          const amt = data.first_cycle_amount ? data.first_cycle_amount : data.amount ? data.amount : data.price

          this.gtagEvent(amt, data.currency, data.is_trial, 'stripe')

          if (sessionToken && sessionToken.lead_source.toUpperCase() === 'AFFSHAREASALE') {
            this.shareASaleEvent(data.order_id, amt)
          }
        } else if (data.status === 'inactive' || data.status === 'failed') {
          if (data.detail) {
            this.detail = data.detail
          }
        }
        this.status = data.status
      } catch (error) {
        if (error?.response?.status === 401) {
          this.$router.push({
            path: `/${this.$i18n.locale}/learn-english/get-started`,
          })
        }
      } finally {
        this.setGlobalLoading(false)
      }
    },
    async getPaymentDetail() {
      try {
        const headers = { 'x-session-token': this.sessionToken }
        const paymentId = this.id
        const paymentDetailURL = process.env.paymentURL + API_ACCOUNT_PAYMENT + '/' + paymentId
        const { data } = await this.$axios.get(paymentDetailURL, { headers })
        this.status = data?.status
        if (data?.status !== 'failed') {
          const amt = data?.first_cycle_amount ? data?.first_cycle_amount : (data?.amount ? data?.amount : data?.price)
          this.gtagEvent(amt, data?.currency, data?.is_trial, 'stripe')
          // this.voucherNotCreated = true
          // checkVoucher = setInterval(checkVoucherCreated, 15000);
        }
      } catch (error) {
        // Error Handle
      } finally {
        this.setGlobalLoading(false)
      }
    },
    logOut() {
      this.clearLoginState()
      this.brazeLogout()
      this.$router.push({
        path: `/${this.languageCode}/learn-english/get-started`,
      })
      this.page = 1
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
.thank-you {
  display: flex;
  max-width: 54em;
  align-items: center;
  margin: auto;
  width: auto;
}
</style>
