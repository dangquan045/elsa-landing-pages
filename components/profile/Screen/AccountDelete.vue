<template>
  <div class="content fullwidth">
    <h1>ELSA Data Vault</h1>
    <picture>
      <source
        media="(min-width:769px)"
        srcset="https://d1t11jpd823i7r.cloudfront.net/profile/data-vault-banner.svg"
        alt=""
        width="1425"
        height="658"
      />
      <source
        media="(max-width:768px)"
        srcset="https://d1t11jpd823i7r.cloudfront.net/profile/data-vault-banner.svg"
        alt=""
        width="1425"
        height="658"
      />
      <img
        alt=""
        class="section__image1"
        width="1425"
        height="658"
        src="https://d1t11jpd823i7r.cloudfront.net/profile/data-vault-banner.svg"
      />
    </picture>

    <p>
      Deleting your ELSA account means deleting all of your personal data stored by ELSA. You will lose your learning
      progress, scores and all achievements. <span class="bold">This action can NOT be undone once completed</span>.
    </p>

    <p>
      Important: Deleting your account will NOT automatically cancel your subscription or trial. Please cancel any
      ongoing subscriptions or free trials from the App Store/ Google Play or the ELSA website to avoid recurring
      charges. Instructions
      <a
        href="https://elsaspeak.com/faqs/how-can-i-cancel-my-subscription-and-request-a-refund"
        target="_blank"
        class="link"
        >here</a
      >.
    </p>
    <div class="row">
      <div class="confirm">
        <label for="confirm">Type ‘delete account’ to confirm this action</label>
        <input id="confirm" v-model="text" type="text" @input="$event.target.composing = false" />
        <p
          v-if="errorMsg"
          class="mobile text-sm text-red-50 bg-red-400/80 px-2 py-1 rounded-sm mb-2 error-message"
          @click="clickError"
          v-html="errorMsg"
        ></p>
      </div>
      <div class="actions">
        <span v-if="confirmed" class="delete active" @click="delete_acount">Yes, delete</span>
        <span v-else class="delete">Yes, delete</span>

        <span class="cancel" @click="$emit('cancel')">Cancel</span>
      </div>
    </div>
    <div class="row">
      <p
        v-if="errorMsg"
        class="desktop text-sm text-red-50 bg-red-400/80 px-2 py-1 rounded-sm mb-2 error-message"
        @click="clickError"
        v-html="errorMsg"
      ></p>
    </div>
  </div>
</template>

  <script>
import { mapState, mapGetters, mapActions } from 'vuex'
import Vue from 'vue'
const CONFIRM_TEXT = 'delete account'
export default {
  data() {
    return {
      text: '',
      errorMsg: '',
      errorCode: null,
    }
  },
  mounted() {
    if (this.user.type === 'apple') this.initApple()
  },
  computed: {
    ...mapState('auth3', ['isLoggedIn', 'user']),
    ...mapGetters('auth3', ['sessionToken']),
    confirmed() {
      return this.text === CONFIRM_TEXT
    },
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    ...mapActions('auth3', ['clearLoginState']),
    initApple() {
      const appleSdk = {}
      appleSdk.install = function install(Vue, options) {
        const appleInit = () => {
          window.appleInit = false
          window.appleJSLoaded = () => {
            console.log('appleJSLoaded')
            if (!window?.AppleID) return setTimeout(window.appleJSLoaded, 500)
            // this.setGlobalLoading(false);
            window.appleInit = true
            // eslint-disable-next-line no-undef
            window.AppleID.auth.init({
              clientId: options.clientId,
              scope: options.scope,
              redirectURI: window.location.origin + '/en/profile/login/',
              state: '',
              nonce: options.nonce,
              usePopup: true,
            })
          }
          ;(function (d, s, id) {
            const fjs = d.getElementsByTagName(s)[0]
            if (d.getElementById(id)) return
            const js = d.createElement(s)
            js.id = id
            js.src = 'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js'
            js.addEventListener('load', window.appleJSLoaded, false)
            fjs.parentNode.insertBefore(js, fjs)
          })(document, 'script', 'apple-jssdk')

          window.redirectURL = () => {
            const url = window.location.href.split('?')[0].endsWith('/')
              ? window.location.href.split('?')[0]
              : window.location.href.split('?')[0] + '/'
            return url
          }
        }
        Vue.appleInit = appleInit
        Vue.use(Vue.appleInit)
      }
      // Usage
      Vue.use(appleSdk, {
        clientId: 'com.elsaspeak.speechanalyzer',
        scope: 'email',
        nonce: '[NONCE]',
      })
      // Listen for authorization success.
      document.addEventListener('AppleIDSignInOnSuccess', this.handleLoginAppleSuccess)
      // Listen for authorization failures.
      document.addEventListener('AppleIDSignInOnFailure', this.handleLoginAppleFailed)
    },
    clickError() {
      if (this.errorCode < 500) {
        this.$router.push({
          path: `/${this.$i18n.locale}/profile/login`,
          query: { force: true, next: `/${this.$i18n.locale}/profile/account#delete` },
        })
      }
    },
    handleLoginAppleSuccess(evt) {
      try {
        const {
          // eslint-disable-next-line camelcase
          authorization: { code, id_token, email },
        } = evt?.detail
        const params = {
          apple_token: code,
          apple_client_id: 'com.elsaspeak.speechanalyzer',
        }
        this.callApiDelete(params)
      } catch (error) {
        console.log('Apple login failed.', error)
        alert('Something went wrong. Please refresh your browser and try again!')
      }
    },
    handleLoginAppleFailed(evt) {
      console.log('Apple login failed.', evt?.detail?.error)
      if (evt?.detail?.error === 'popup_closed_by_user') {
        console.log(`handleLoginAppleFailed ${evt?.detail?.error}`)
      } else {
        console.log(`handleLoginAppleFailed ${evt?.detail?.error}`)
        alert('Something went wrong. Please refresh your browser and try again!')
      }
    },
    callApiDelete(params) {
      if (!this.confirmed) return false
      this.setGlobalLoading(true)
      const deleteApi = process.env.beURL + '/user/api/v1/account'
      const headers = { 'x-session-token': this.sessionToken }
      this.$axios
        .delete(deleteApi, { data: params, headers })
        .then((response) => {
          this.errorCode = response.status
          if (response.status === 200) {
            // remove session and show new screen
            this.clearLoginState()
            this.$router.push({ path: `/${this.$i18n.locale}/profile/deleted` })
          } else {
            this.errorMsg = this.deleteErrormessage(response.status) || response.data.message
            this.$emit('onError', this.errorMsg)
          }
        })
        .catch((error) => {
          this.errorCode = error?.response?.status
          if (error?.response?.status === 401) {
            this.$parent.$parent.handleSessionExpired()
            return null
          }
          const errorStatus = error.response.status
          this.errorMsg = this.deleteErrormessage(errorStatus) || error.response.data.message
          this.$emit('onError', this.errorMsg)
        })
        .finally(() => {
          this.setGlobalLoading(false)
        })
    },
    delete_acount() {
      if (!this.confirmed) return false

      let params = {}
      if (this.user.type === 'email') {
        // TODO: if API does not work with missing password -> require login again
        params = {
          password: this.user.password,
          email: this.user.email,
        }
        this.callApiDelete(params)
      } else if (this.user.type === 'facebook') {
        params = {
          facebook_token: this.user.facebook_token,
        }
        this.callApiDelete(params)
      } else if (this.user.type === 'google') {
        params = {
          google_token: this.user.google_token,
          google_client_id: '111373558431945137776',
        }
        this.callApiDelete(params)
      } else if (this.user.type === 'apple') {
        // apple token can be used only once
        try {
          if (!window.appleInit) window.appleJSLoaded()
          // Listen for authorization success.
          document.addEventListener('AppleIDSignInOnSuccess', this.handleLoginAppleSuccess)
          // Listen for authorization failures.
          document.addEventListener('AppleIDSignInOnFailure', this.handleLoginAppleFailed)
          console.log('Apple login start')
          window?.AppleID.auth && window.AppleID.auth.signIn()
        } catch (error) {
          console.log('Apple login failed.', error)
          this.handleLoginAppleFailed(error)
        }
      }
    },
    deleteErrormessage(status) {
      switch (status) {
        case 400:
          return this.$t('profile.signup_login.form.error.delete.status_400')
        case 401:
          return this.$t('profile.signup_login.form.error.delete.status_401')
        case 403:
          return this.$t('profile.signup_login.form.error.delete.status_403')
        case 404:
          return this.$t('profile.signup_login.form.error.delete.status_404')
        case 500:
          return this.$t('profile.signup_login.form.error.delete.status_500')
      }
    },
  },
}
</script>

  <style lang="scss" scoped>
.fullwidth {
  width: 100%;
}
.error-message ::v-deep span {
  text-decoration: underline;
  color: #3cadff;
  cursor: pointer;
}
svg {
  display: inline-block;
}
.mobile {
  display: none;
}
.content {
  display: flex;
  font-size: 10px;
  row-gap: 2.4em;
}
h1 {
  color: var(--light-neutral-typography-content-icons-primary, #1f1d44);
  /* Speech Analyzer -> SF Pro/Title 5 -> Bold */
  font-family: SF Pro Display;
  font-size: 2.4em;
  font-style: normal;
  font-weight: 600;
  line-height: 1.33; /* 133.333% */
  letter-spacing: -0.075rem;
}
p {
  color: var(--light-neutral-typography-content-icons-primary, #1f1d44);
  font-family: SF Pro Display;
  font-size: 1.6em;
  font-style: normal;
  font-weight: 400;
  line-height: 1.5; /* 150% */
}
.bold {
  color: var(--light-neutral-typography-content-icons-primary, #1f1d44);
  font-family: SF Pro Display;
  font-size: 1em;
  font-style: normal;
  font-weight: 800;
  line-height: 1.5;
}
.link {
  color: var(--light-neutral-typography-content-icons-on-colour, #3cadff);
  font-family: SF Pro Display;
  font-size: 1em;
  font-style: normal;
  font-weight: 400;
  line-height: 1.5;
  text-decoration-line: underline;
}
label {
  color: var(--light-neutral-typography-content-icons-tertiary, #8f8ea1);
  font-family: SF Pro Display;
  font-size: 1.6em;
  font-style: normal;
  font-weight: 500;
  line-height: 1.5; /* 150% */
}
input {
  display: flex;
  font-size: 1.6em;
  padding: 12px;
  align-items: center;
  align-self: stretch;
  border-radius: 0.5em;
  border: 1px solid var(--primary-gray-3, #d6d6ea);
  background: var(--primary-white, #fff);
}
.row {
  display: flex;
  width: 100%;
}
.confirm {
  display: flex;
  font-size: 10px;
  width: 57.6em;
  max-width: 100%;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.8em;
}
.actions {
  display: flex;
  font-size: 10px;
  // width: 57.6em;
  width: auto;
  max-width: 100%;
  margin-top: 1.6em;
  justify-content: space-between;
  align-items: flex-end;
}
.delete,
.cancel {
  color: var(--light-neutral-typography-content-icons-tertiary, #8f8ea1);
  text-align: center;
  font-family: SF Pro Display;
  font-size: 1.8em;
  font-style: normal;
  font-weight: 600;
  line-height: 0.89; /* 88.889% */
  padding: 16px;
}
.cancel {
  cursor: pointer;
}
.delete {
  cursor: not-allowed;
}
.active {
  color: #dd3f44 !important;
  text-align: center;
  font-family: SF Pro Display;
  font-size: 1.8em;
  font-style: normal;
  font-weight: 600;
  line-height: 0.89; /* 88.889% */
  padding: 16px;
  cursor: pointer;
}
@media (max-width: 840px) {
  .content {
    display: flex;
    font-size: 8px;
  }
  .row {
    flex-direction: column;
  }
  .mobile {
    display: block;
  }
  .desktop {
    display: none;
  }
  .actions {
    width: 57.6em;
  }
}
</style>
