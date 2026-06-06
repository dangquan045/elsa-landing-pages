<template>
    <div>
      <PromoCodeHeader />
      <div class="wrapper">
        <img
          :src="require('@/assets/images/promo-code/promo-code-bg.webp')"
          alt="Logo"
          data-not-lazy
        />
        <PromoCodeInputCode
          :is-loading="isLoading"
          :is-valid="isValid"
          :captcha-message="captchaMessage"
          :error-message="errorMessage"
        />
      </div>
      <div id="inputcode-recaptcha2" class="invisible" />
      <PromoCodeDownloadPopup
        v-show="showModal"
        :cta-position="ctaPosition"
        @close-modal="showModal = false"
      />
      <PromoCodeFooter
        @click-CTA="clickCTA"
      />
    </div>
  </template>

  <script>
  export default {
    name: 'PromoCode',
    layout: 'elsa',
    data() {
      return {
        LPUrl: '',
        isValid: true,
        isLoading: true,
        timeout: null,
        grecaptcha1: null,
        grecaptcha2: null,
        isCaptchaLoaded: false,
        failedCount: 0,
        captchaMessage: null,
        errorMessage: 'promo_code.error_message',
        showModal: false,
        ctaPosition: null
      }
    },
    head() {
      return {
        title: 'Elsa Redeem Promo Code',
        script: [
          {
            hid: 'captcha',
            src: `https://www.google.com/recaptcha/api.js?render=${process.env.googleRecaptchaInvisibleSiteKey}`,
            defer: true,
            // Changed after script load
            callback: () => { this.isCaptchaLoaded = true; }
          }
        ]
      }
    },
    mounted() {
      this.sendGTMEvent('redeem_promo_page_visit')
    },
    methods: {
      submitPromoCode(val) {
        this.isLoading = true
        if (this.timeout) clearTimeout(this.timeout);
        if(!val) {
          this.isValid = true
          return
        }
        this.timeout = setTimeout(() => {
          this.reCaptchaVerify(val)
        }, 2000);
      },
      reCaptchaVerify(val) {
        try {
            this.grecaptcha2 = window.grecaptcha.render('inputcode-recaptcha2', {
              'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
              'size': 'invisible',
              'callback': this.submitRequest(val)
            })
            this.grecaptcha1 = window.grecaptcha.render('inputcode-recaptcha1', {
              'sitekey': process.env.googleRecaptchaInvisibleSiteKey,
              'callback': this.submitRequest(val)
            })
            window.grecaptcha.execute(this.grecaptcha2)
        } catch (error) {
          console.log(error)
        }
      },
      checkCaptcha1(val) {
        if(this.grecaptcha1 && window.grecaptcha.getResponse(this.grecaptcha1) === '') {
          this.isLoading = true
          this.captchaMessage = this.$t('promo_code.error_captcha')
          const interval = setInterval(() => {
              this.submitRequest(val)
              clearInterval(interval)
          }, 4000)
          return false
        }
        this.captchaMessage = ''
        return true
      },
      submitRequest(promocode) {
        if(this.failedCount > 3) {
          if(!this.checkCaptcha1(promocode)) return
        } else {
          document.getElementById('inputcode-recaptcha1').style.display = 'none'
        }
        this.sendGTMEvent('promo_input_attempt', promocode)
        this.$axios.get(`${process.env.beURL}/product-catalog/v1/promo/validate/`+promocode)
          .then(async (response) => {
            let separater = '?'
            if (response.data?.site_url.includes('?')) {
              separater = '&'
            }
            const url = response.data?.site_url.replace('www.', '') + separater + 'promocode=' + promocode
            const { status } = await this.$axios.get(url)
            if( status === 200 ) {
              this.LPUrl = response.data?.site_url
              this.failedCount = 0
              document.getElementById('inputcode-recaptcha1').style.display = 'none'
              this.isValid = true
              this.sendGTMEvent('promo_valid', promocode)
            }

          })
          .catch((error) => {

            if(this.failedCount > 2 ) {
              document.getElementById('inputcode-recaptcha1').style.display = 'block'
              this.sendGTMEvent('promo_captcha_shown')
              window.grecaptcha.reset(this.grecaptcha1)
            }
            else {
              window.grecaptcha.reset(this.grecaptcha2)
            }
            console.log(error.response)

            if( error.response.status === 404 ) {
              this.errorMessage = 'promo_code.error_message_expired'

              if(error.response.data?.detail) {
                // 404 from Catalog
                this.errorMessage = 'promo_code.error_message'
              }
            } else if( error.response.status === 410 || ( error.response.status >= 300 && error.response.status < 400 ) ) {
              this.errorMessage = 'promo_code.error_message_expired'
            } else if( error.response.status < 500 ) {
              this.errorMessage = 'promo_code.error_message'
            } else {
              this.errorMessage = 'promo_code.error_message_500'
            }
            this.failedCount++
            this.isValid = false
            this.sendGTMEvent('promo_invalid', promocode)
          })
          .finally(() => {

            this.isLoading = false

          })
      },
      buttonClick(promocode) {
        if(this.isValid)
          window.location = this.LPUrl.replace('?cache=no','')+'?promocode='+promocode
        else {
          location.reload()
        }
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
      sendGTMEvent(eventName, promocode=null) {
        const deviceType = this.getDeviceType();
        const sourceUrl = window.location.href;
        const promoCode = promocode;
        const eventProperties = {
          url: sourceUrl,
          device_category: deviceType,
        };
        if (promoCode) {
          eventProperties.promocode = promoCode;
        }
        this.$gtm.push({
          event: eventName,
          eventValue: eventProperties,
        })
      },
      clickCTA (ctaPosition) {
        const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
        if (width >= 840) {
          this.showModal = true
          this.ctaPosition = ctaPosition
        }
      }
    }
  }
  </script>


  <style lang="scss" scoped>
  .wrapper {
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      position: relative;
      align-items: center;
      justify-content: flex-start;
      min-height: 100vh;
      img {
        position: absolute;
        height: 100%;
        width: 100%;
      }
  }
  </style>
