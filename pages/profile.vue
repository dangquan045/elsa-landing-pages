<template>
    <div>
      <NuxtChild  />
    </div>
  </template>

<script>
import { mapActions, mapState, mapGetters } from 'vuex'
import { installAppFlyer } from "../plugins/appsflyer"
export default {
    name: 'Profile',
    data () {
      return {
        retrievedLocalStorageData: null,
        focusTab: 'purchase'
      }
    },
    computed: {
      ...mapState(['isGlobalLoading', 'country']),
      ...mapState('auth2', ['isLoggedIn', 'user']),
      ...mapGetters('auth2', ['userId', 'sessionToken', 'email', 'page', 'mediaSourceApp', 'country']),
      localStorageData() {
        if (this.retrievedLocalStorageData != null) return this.retrievedLocalStorageData;
        return this.getLocalStorageData();
      },
      refererLandingPage() {
        if (this.page?.pathname) return this.page?.pathname;
        if (process.client && window) return window?.document?.referrer || '';
        return '';
      },
      languageCode() {
        return this.$i18n.locale
      },
    },
    mounted() {
      // this run after child page mounted
      installAppFlyer();
      if (this.retrievedLocalStorageData == null) this.getLocalStorageData();
    },
    methods: {
      ...mapActions(['setGlobalLoading', 'setCountry']),
      ...mapActions('auth2', ['clearLoginState']),
      handleSessionExpired(next=null) {
        // if (this.refererLandingPage === '' || this.refererLandingPage.includes(window?.location?.pathname))
        //   location.href = `/${this.languageCode}/product`;
        // else
        //   location.href = this.refererLandingPage;
        // TODO: add next param

        // this.$router.push({
        //   path: `/${this.$i18n.locale}/profile/login`,
        //   query: {force: true, ...next && {next}}
        // })

        this.clearLoginState();

        if (!next) {
          next = `${process.env.websiteURL}/en/profile`
        }

        window.location.href = `${process.env.universalSigninUrl}?redirectUrl=${next}&authMethods=google,apple,facebook,email`
      },
      logOut() {
        // this.callLogoutApi();
        // console.log('clear login state')
        // this.clearLoginState();
        // this.$router.push({
        //   path: `/${this.$i18n.locale}/profile/login`,
        //   query: {force: true}
        // })

        this.setGlobalLoading(true)
        this.clearLoginState();
        window.location.href = `${process.env.universalSigninUrl}/logout?redirectUrl=${window.location.href}`

        // const lpUrl = this.refererLandingPage;
        // location.href = lpUrl;
      },
      async _callLogoutApi(url, token, output) {
        if (!token) return null;
        this.setGlobalLoading(true)
        try {
          const headers = { 'x-session-token': token }
          const { data } = await this.$axios.get(url, { headers })
          return data;
        } catch (error) {
          if (error?.response?.status === 401) {
            return null;
          }
        } finally {
          this.setGlobalLoading(false)
        }
      },
      callLogoutApi() {
        try {
          const token = this.sessionToken;
          const url = `${process.env.beURL}/user/api/v1/account/logout`;
          this._callLogoutApi(url, token);
        } catch (error) {

        }
      },
      getLocalStorageData() {
        if (process.client) {
          const object = JSON.parse(localStorage.getItem("session_token"));
          if (object) {
              if (object.profile && object.profile.type && object.profile.type === 'guest') {
                  return null;
              }
              const dateString = object.timestamp;
              const now = new Date().getTime();
              this.retrievedLocalStorageData = object;
              if (now - dateString < 150 * 60000) {
                return this.retrievedLocalStorageData;
              }
          }
        }
        return {};
      },
      currencyFormat(number, currency = 'usd', locale = 'en-US') {
        if (number && currency && locale)
          return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency,
          }).format(number)
        return '';
      },
      getDeviceType() {
        const ua = navigator.userAgent;
        if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
          return "tablet";
        }
        if (
          /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(
            ua
          )
        ) {
          return "mobile";
        }
        return "desktop";
      },
      sendAppsFlyerEvent(eventName, currentMembership, selectedPlan=null, store=null, amount=null, errorCode=null, errorMessage=null, currency=null) {
        const deviceType = this.getDeviceType();
        const userId = this.localStorageData.profile?.userId || '';
        const sourceUrl = this.page?.source_url || (process.env.websiteURL + this.refererLandingPage) || '';
        const siteCode = this.page?.pageId || '';
        const eventProperties = {
          url: sourceUrl,
          device_category: deviceType,
          user_id: userId,
          current_membership: currentMembership,
          site_code: siteCode,
        };
        if (selectedPlan) {
          eventProperties.selectedPlan = selectedPlan;
        }
        if (store) {
          eventProperties.store = store;
        }
        if (amount) {
          eventProperties.amount = amount;
        }
        if (errorCode) {
          eventProperties.error_code = errorCode;
        }
        if (errorMessage) {
          eventProperties.error_message = errorMessage;
        }
        if (currency) {
          eventProperties.currency = currency;
        }
        if (window.AppsFlyerSdkObject) {
          /* eslint-disable */
          window.AF('pba', 'event', { eventType: 'EVENT', eventName: eventName, eventValue: eventProperties });
        }
      }
    }
  }
</script>
