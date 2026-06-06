<template>
    <ProfileCommonIconButton
      icon="https://elsaspeak.com/assets/v2/images/apple-logo-new.png"
      custom-class="apple"
      @click="logInWithApple()">
      <template v-if="type === 'signup'">
        {{ $t('profile.signup_login.sign_up_with_apple') }}
      </template>
      <template v-else>
        {{ $t('profile.signup_login.sign_in_with_apple') }}
      </template>
      <div id="apple-grecaptcha" class="invisible"/>
    </ProfileCommonIconButton>
  </template>
  
  <script>
    import { mapActions } from 'vuex'
    import Vue from 'vue'
  
    export default {
      props: {
        type: {
          type: String,
          default: 'login'
        }
      },
      data() {
        return {
          grecaptcha: null,
          appleToken: '',
          email: ''
        }
      },
      mounted() {
        const appleSdk = {};

        appleSdk.install = function install(Vue, options) {
            const appleInit = () => {
                window.appleInit = false;
                window.appleJSLoaded = () => {
                    console.log('appleJSLoaded');
                    if (!window?.AppleID) return setTimeout(window.appleJSLoaded, 500);
                    // this.setGlobalLoading(false);
                    window.appleInit = true;
                    // eslint-disable-next-line no-undef
                    window.AppleID.auth.init({
                        clientId: options.clientId,
                        scope: options.scope,
                        redirectURI: window.redirectURL(),
                        state: '',
                        nonce: options.nonce,
                        usePopup: true
                    });
                };
                (function (d, s, id) {
                    const fjs = d.getElementsByTagName(s)[0];
                    if (d.getElementById(id)) return;
                    const js = d.createElement(s);
                    js.id = id;
                    js.src = "https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js";
                    js.addEventListener("load", window.appleJSLoaded, false);
                    fjs.parentNode.insertBefore(js, fjs);
                }(document, 'script', 'apple-jssdk'));

                window.redirectURL = () => {
                    const url = window.location.href.split('?')[0].endsWith('/') ? window.location.href.split('?')[0] : window.location.href.split('?')[0] + '/'
                    return url
                }                
            };
            Vue.appleInit = appleInit;
            Vue.use(Vue.appleInit);
        };
        // Usage
        Vue.use(appleSdk, {
            clientId: 'com.elsaspeak.speechanalyzer',
            scope: 'email',
            nonce: '[NONCE]'
        });       
        // Listen for authorization success.
        document.addEventListener('AppleIDSignInOnSuccess', this.handleLoginAppleSuccess);
        // Listen for authorization failures.
        document.addEventListener('AppleIDSignInOnFailure', this.handleLoginAppleFailed);
      },
      methods: {
        ...mapActions(['setGlobalLoading']),
        ...mapActions('auth2', ['loginWithUserInfo']),
        handleLoginAppleSuccess(evt) {
            // this.setGlobalLoading(false);
            try {
            const {
                // eslint-disable-next-line camelcase
                authorization: { code, id_token, email },
            } = evt?.detail;
            this.appleToken = code;
            this.email = email;
            this.reCaptchaVerify();
            } catch (error) {
            alert('Something went wrong. Please refresh your browser and try again!');
            }
        },
        handleLoginAppleFailed(evt) {
            // this.setGlobalLoading(false);
            console.log('Apple login failed.', evt?.detail?.error);
            if (evt?.detail?.error === 'popup_closed_by_user') {
            console.log(`handleLoginAppleFailed ${evt?.detail?.error}`);
            } else {
            console.log(`handleLoginAppleFailed ${evt?.detail?.error}`);
            alert('Something went wrong. Please refresh your browser and try again!');
            }
        },
        reCaptchaVerify() {
          if (!this.grecaptcha) {
            this.grecaptcha = window.grecaptcha.render('apple-grecaptcha', {
              'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
              'size': 'invisible',
              'callback': this.handleAppleLoginSuccess
            })
          } else {
            window.grecaptcha.reset(this.grecaptcha)
          }
          window.grecaptcha.execute(this.grecaptcha)
        },
        logInWithApple() {
            this.setGlobalLoading(true)
            if(!window.appleInit) window.appleJSLoaded();
            try {
                // Listen for authorization success.
                document.addEventListener('AppleIDSignInOnSuccess', this.handleLoginAppleSuccess);
                // Listen for authorization failures.
                document.addEventListener('AppleIDSignInOnFailure', this.handleLoginAppleFailed);
                window?.AppleID.auth && window.AppleID.auth.signIn()
            } catch (error) {
                this.handleLoginAppleFailed(error)
            }
        },
        handleAppleLoginSuccess() {
          const params = {
            // password: '',
            // username: '',
            email: this.email,
            // type: `fb_${this.type}`,
            // finish_onboard: false,
            apple_token: this.appleToken,
            apple_client_id: 'com.elsaspeak.speechanalyzer'
            // server: '',
            // token: recaptchaToken
          }
          if (this.type === 'login') {
            this.$parent.submitLoginRequest(params)
          } else {
            this.$parent.submitSignupRequest(params)
        }
      }
    }
  }
  </script>
  