<template>
  <div
    class="elsa-main"
    :class="{
      'desktop-background-3': [2, 3, 4, 5].includes(page),
      'desktop-background-2': [0, 1, 6, 7].includes(page),
    }"
  >
    <ElsaAppProgressBar
      :progress="progress"
      class="progress-bar-mobile"
    />
    <ElsaAppHeader v-if="page != 8">
      <template v-if="userEmail" #right>
        <div class="text-sm flex flex-col items-end">
          <span class="text-white">{{ userEmail }}</span>
          <a class="text-gray-500 cursor-pointer" @click="logOut">Logout</a>
        </div>
      </template>
    </ElsaAppHeader>
    <ElsaAppHeader v-else :background="false" />
    <template>
      <div v-if="page == 1" class="signup">
        <ElsaAppProgressBar :progress="progress" class="progress-bar-desktop" />
        <ElsaAppSlider ref="slider" />
        <ElsaAppSignUp v-model="userInputEmail" @click="goToStep(2)" @addEmail="addEmail" />
      </div>
      <div v-else-if="[2, 3, 4, 5].includes(page)" class="selection">
        <ElsaAppProgressBar :progress="progress" class="progress-bar-desktop" />
        <ElsaAppSelectionScreen
          :question="screen[page]['question']"
          :description="screen[page]['description']"
          :items="screen[page]['items']"
          :note="screen[page]['note']"
          :screen-id="screen[page]['id']"
          @click="goToStep(page + 1)"
        />
      </div>
      <div v-else-if="page == 6" class="cta">
        <ElsaAppProgressBar :progress="progress" class="progress-bar-desktop" />
        <ElsaAppFreeTrialCTA
          :benefits="screen[page]['benefits']"
          :items="products"
          :selected-product="selectedProduct"
          @click="goToScreen('signup')"
          @selectProduct="selectProduct"
        />
      </div>
    </template>
  </div>
</template>

<script>
import { mapActions, mapGetters, mapState } from 'vuex'
import { COUNTRY_DISCOUNT_CODE, DISCOUNT_CODE, INTERVAL } from '../../constants'
import { initBraze } from '../../plugins/braze-sdk'

export default {
  name: 'LearnEnglish',
  layout: 'get-started',
  data() {
    return {
      page: 0,
      progress: 0,
      products: [],
      selectedProduct: {},
      country: 'US',
      defaultCountry: 'US',
      userInputEmail: '',
      countryLocaleMapping: {
        ES: 'es-ES',
        JP: 'ja-JP',
        KP: 'ko',
        KR: 'ko-KR',
        PT: 'pt-PT',
        BR: 'pt-BR',
        VN: 'vi-VN',
      },
      screen: {
        2: {
          id: 'native_langue',
          question: this.$t('elsa_app.screens.native_languge.question'),
          description: this.$t('elsa_app.screens.native_languge.description'),
          items: [
            {
              id: 'Arabic',
              text: this.$t('elsa_app.screens.native_languge.arabic'),
              image: 'flag_v4_arabic.png',
            },
            {
              id: 'Bengali',
              text: this.$t('elsa_app.screens.native_languge.bengali'),
              image: 'flag_v4_bengali.png',
            },
            {
              id: 'Chinese',
              text: this.$t('elsa_app.screens.native_languge.chinese'),
              image: 'flag_v4_chinese.png',
            },
            {
              id: 'Czech',
              text: this.$t('elsa_app.screens.native_languge.czech'),
              image: 'flag_v4_czech.png',
            },
            {
              id: 'Dutch',
              text: this.$t('elsa_app.screens.native_languge.dutch'),
              image: 'flag_v4_dutch.png',
            },
            {
              id: 'French',
              text: this.$t('elsa_app.screens.native_languge.french'),
              image: 'flag_v4_french.png',
            },
            {
              id: 'German',
              text: this.$t('elsa_app.screens.native_languge.german'),
              image: 'flag_v4_german.png',
            },
            {
              id: 'Hindi',
              text: this.$t('elsa_app.screens.native_languge.hindi'),
              image: 'flag_v4_hindi.png',
            },
            {
              id: 'Hungarian',
              text: this.$t('elsa_app.screens.native_languge.hungarian'),
              image: 'flag_v4_hungarian.png',
            },
            {
              id: 'Indonesian',
              text: this.$t('elsa_app.screens.native_languge.indonesian'),
              image: 'flag_v4_indonesian.png',
            },
            {
              id: 'Italian',
              text: this.$t('elsa_app.screens.native_languge.italian'),
              image: 'flag_v4_italian.png',
            },
            {
              id: 'Japanese',
              text: this.$t('elsa_app.screens.native_languge.japanese'),
              image: 'flag_v4_japanese.png',
            },
            {
              id: 'Korean',
              text: this.$t('elsa_app.screens.native_languge.korean'),
              image: 'flag_v4_korean.png',
            },
            {
              id: 'Malay',
              text: this.$t('elsa_app.screens.native_languge.malay'),
              image: 'flag_v4_malay.png',
            },
            {
              id: 'Norwegian',
              text: this.$t('elsa_app.screens.native_languge.norwegian'),
              image: 'flag_v4_norwegian.png',
            },
            {
              id: 'Polish',
              text: this.$t('elsa_app.screens.native_languge.polish'),
              image: 'flag_v4_polish.png',
            },
            {
              id: 'Portuguese (Brazil)',
              text: this.$t('elsa_app.screens.native_languge.brazil'),
              image: 'flag_v4_portuguese_brazil.png',
            },
            {
              id: 'Portuguese (Portugal)',
              text: this.$t('elsa_app.screens.native_languge.portugal'),
              image: 'flag_v4_potuguese_portugal.png',
            },
            {
              id: 'Punjabi',
              text: this.$t('elsa_app.screens.native_languge.punjabi'),
              image: 'flag_v4_hindi.png',
            },
            {
              id: 'Romanian',
              text: this.$t('elsa_app.screens.native_languge.romanian'),
              image: 'flag_v4_romanian.png',
            },
            {
              id: 'Russian',
              text: this.$t('elsa_app.screens.native_languge.russian'),
              image: 'flag_v4_russian.png',
            },
            {
              id: 'Spanish',
              text: this.$t('elsa_app.screens.native_languge.spanish'),
              image: 'flag_v4_spanish.png',
            },
            {
              id: 'Swedish',
              text: this.$t('elsa_app.screens.native_languge.swedish'),
              image: 'flag_v4_swedish.png',
            },
            {
              id: 'Tamil',
              text: this.$t('elsa_app.screens.native_languge.tamil'),
              image: 'flag_v4_hindi.png',
            },
            {
              id: 'Telugu',
              text: this.$t('elsa_app.screens.native_languge.telugu'),
              image: 'flag_v4_hindi.png',
            },
            {
              id: 'Thai',
              text: this.$t('elsa_app.screens.native_languge.thai'),
              image: 'flag_v4_thai.png',
            },
            {
              id: 'Turkish',
              text: this.$t('elsa_app.screens.native_languge.turkish'),
              image: 'flag_v4_turkish.png',
            },
            {
              id: 'Ukrainian',
              text: this.$t('elsa_app.screens.native_languge.ukrainian'),
              image: 'flag_v4_ukrainian.png',
            },
            {
              id: 'Vietnamese',
              text: this.$t('elsa_app.screens.native_languge.vietnamese'),
              image: 'flag_v4_vietnamese.png',
            },
            {
              id: 'Other',
              text: this.$t('elsa_app.screens.native_languge.other'),
              image: 'flag_v4_other.png',
            },
          ],
        },
        3: {
          id: 'learning_purpose',
          question: this.$t('elsa_app.screens.learning_purpose.question'),
          description: this.$t('elsa_app.screens.learning_purpose.description'),
          items: [
            {
              id: 'Travel',
              text: this.$t('elsa_app.screens.learning_purpose.travel'),
              image: 'icon_travel.png',
            },
            {
              id: 'Job Opportunities',
              text: this.$t('elsa_app.screens.learning_purpose.job_opportunities'),
              image: 'icon_job_opportunities.png',
            },
            {
              id: 'Education',
              text: this.$t('elsa_app.screens.learning_purpose.education'),
              image: 'icon_education.png',
            },
            {
              id: 'Live & Work Abroad',
              text: this.$t('elsa_app.screens.learning_purpose.live_and_work_abroad'),
              image: 'icon_live_and_work_abroad.png',
            },
            {
              id: 'Culture & Entertainment',
              text: this.$t('elsa_app.screens.learning_purpose.culture_and_entertainment'),
              image: 'icon_culture_and_entertainment.png',
            },
            {
              id: 'Other',
              text: this.$t('elsa_app.screens.learning_purpose.other'),
              image: 'icon_other.png',
            },
          ],
        },
        4: {
          id: 'self_proficiency',
          question: this.$t('elsa_app.screens.self_proficiency.question'),
          description: this.$t('elsa_app.screens.self_proficiency.description'),
          items: [
            {
              id: '1',
              text: this.$t('elsa_app.screens.self_proficiency.beginner'),
              image: 'ftue_proficiency_beginner.png',
            },
            {
              id: '3',
              text: this.$t('elsa_app.screens.self_proficiency.intermediate'),
              image: 'ftue_proficiency_intermediate.png',
            },
            {
              id: '5',
              text: this.$t('elsa_app.screens.self_proficiency.advanced'),
              image: 'ftue_proficiency_advanced.png',
            },
          ],
        },
        5: {
          id: 'learning_commitment',
          question: this.$t('elsa_app.screens.learning_commitment.question'),
          description: this.$t('elsa_app.screens.learning_commitment.description'),
          items: [
            {
              id: '10',
              text: this.$t('elsa_app.screens.learning_commitment.casual_practice'),
              description: this.$t('elsa_app.screens.learning_commitment.10_minutes_day'),
              image: 'ftue_practice_goal_casual.png',
            },
            {
              id: '15',
              text: this.$t('elsa_app.screens.learning_commitment.medium_practice'),
              description: this.$t('elsa_app.screens.learning_commitment.15_minutes_day'),
              image: 'ftue_practice_goal_medium.png',
            },
            {
              id: '20',
              text: this.$t('elsa_app.screens.learning_commitment.serious_practice'),
              description: this.$t('elsa_app.screens.learning_commitment.20_minutes_day'),
              image: 'ftue_practice_goal_serious.png',
            },
          ],
          note: this.$t('elsa_app.screens.learning_commitment.note'),
        },
        6: {
          benefits: [
            this.$t('elsa_app.screens.benefits.access_to_5_400_lessons'),
            this.$t('elsa_app.screens.benefits.customized_daily_coaching'),
            this.$t('elsa_app.screens.benefits.ad_free_experience'),
            this.$t('elsa_app.screens.benefits.detailed_analysis'),
            this.$t('elsa_app.screens.benefits.learning_progress_tracking'),
          ],
        },
      },
      stepMapping: {
        1: '',
        2: '#native-language',
        3: '#why-english',
        4: '#self-proficiency',
        5: '#practice-goal',
        6: '#upgrade',
      },
      furthestStep: 0,
    }
  },
  async fetch() {
    const ip = await this.$axios.$get('https://cloudflare-quic.com/b/headers')
    this.country = ip.headers['Cf-Ipcountry'] || this.defaultCountry
    if (this.country === 'XX') {
      this.country = this.defaultCountry
    }
    const products = await this.$axios.$get(process.env.paymentURL + '/payments/products', {
      params: {
        codes: DISCOUNT_CODE.join(),
        types: 'subscription',
      },
    })

    products.forEach((product) => {
      let pricePerMonth = 0
      let label = ''
      let totalPrice = 0
      totalPrice = this.currencyFormat(product.price, product.currency)
      if (product.interval === INTERVAL.ONE_YEAR.key) {
        pricePerMonth = this.currencyFormat(product.price / INTERVAL.ONE_YEAR.value, product.currency)
        label = this.$t('elsa_app.screens.benefits.year')
      } else if (product.interval === INTERVAL.ONE_MONTH.key) {
        pricePerMonth = this.currencyFormat(product.price, product.currency)
        label = this.$t('elsa_app.screens.benefits.month')
      } else if (product.interval === INTERVAL.THREE_MONTHS.key) {
        pricePerMonth = this.currencyFormat(product.price / INTERVAL.THREE_MONTHS.value, product.currency)
        label = this.$t('elsa_app.screens.benefits.quarter')
      }
      const ele = Object.assign({ totalPrice }, { pricePerMonth }, { label }, product)
      this.products.push(ele)
    })

    let code = COUNTRY_DISCOUNT_CODE[this.defaultCountry]
    if (this.country in COUNTRY_DISCOUNT_CODE) {
      code = COUNTRY_DISCOUNT_CODE[this.country]
    }
    this.setDiscountCode(code)

    const allowedPackage = Object.values(INTERVAL).map((obj) => obj.key)
    this.products = this.products.filter((obj) => {
      return obj.code === code.toLowerCase() && allowedPackage.includes(obj.interval)
    })

    this.products.sort((a, b) => (a.price > b.price ? -1 : 1)).sort((a, b) => (a.code < b.code ? -1 : 1))

    if (typeof this.membership === 'undefined') {
      this.selectProduct(0)
    }
  },
  fetchOnServer: false,
  computed: {
    ...mapState('checkout', ['membership']),
    ...mapState('selection', ['userSelections']),
    ...mapGetters('auth', ['userEmail']),
    languageCode() {
      return this.$i18n.locale
    },
  },
  watch: {
    '$route.hash'(newValue) {
      this.brazeMapping(newValue)
    },
  },
  async mounted() {
    const braze = require("@braze/web-sdk");
    initBraze(braze);
    this.initUserInfoFromLocal()
    // Check if the first-time visit, switch to browser language
    if (!sessionStorage.getItem('locale')) {
      let browserLanguage = navigator.language.split('-')[0]
      if (!this.$i18n.localeCodes.includes(browserLanguage)) {
        browserLanguage = this.$i18n.defaultLocale
      }
      await this.$i18n.setLocale(browserLanguage)
      sessionStorage.setItem('locale', browserLanguage)
    }
    // Check if the screen can be access directly [WB-1401]
      const { query } = this.$route
      const path = `/${this.languageCode}/learn-english/get-started`
      this.$router.push({ path, query })
    
    this.onHashChange()
    addEventListener('hashchange', this.onHashChange)
    this.setGlobalLoading(false)
  },
  brazeGetUser() {
    if (this.isStepScreens) {
       window.braze.getUser().getUserId(function(userId) {
        if (userId !== null) {
          window.braze.unregisterPush()
          window.braze.wipeData()
        }
      });
    }
  },
  beforeDestroy() {
    removeEventListener('hashchange', this.onHashChange)
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    ...mapActions('auth', ['initUserInfoFromLocal', 'clearLoginState']),
    ...mapActions('checkout', ['setDiscountCode', 'setPackage']),
    selectProduct(value) {
      this.selectedProduct = this.products[value]
      const { interval } = this.selectedProduct
      const product = Object.values(INTERVAL).find((obj) => obj.key === interval)
      if (product && product.id) {
        this.setPackage(product.id)
      }
    },
    currencyFormat(number, currencyFormat) {
      const locale = this.country in this.countryLocaleMapping ? this.countryLocaleMapping[this.country] : 'en-US'
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currencyFormat,
      }).format(number)
    },
    nextPage(page) {
      this.page = Number(page)
      if ( this.page < 6) {
        this.progress = (this.page - 1) * 20
      } else if (this.page === 6) {
        this.progress = this.page === this.furthestStep ? 99 : 90
      } else if (this.page === this.furthestStep) {
        this.progress = 0
      }
      const { query, hash, path } = this.$route
      const next = this.stepMapping[page]
      if (hash !== next) {
        this.$router.push({ path, hash: next, query })
      }
    },
    addEmail() {
      this.$refs.slider.stopSlide()
    },
    onHashChange() {
      const { hash } = this.$route
      const page = Object.keys(this.stepMapping).find((key) => this.stepMapping[key] === hash)
      if (page !== undefined) {
        this.goToStep(Number(page))
      }
    },

    goToStep(step) {
      // only allow go nearest next step or all prev steps
      if (step <= this.furthestStep + 1) {
        this.nextPage(step)
        // update if furthestStep
        this.furthestStep = step > this.furthestStep ? parseInt(step) : this.furthestStep
      }
      else {
        window.location.hash = this.stepMapping[1]
      }
    },
    goToScreen(screen = 'signup') {
      window.braze.getUser().setCustomUserAttribute('elsaweb_last_step', 'plan_selected')
      const { query } = this.$route
      this.$router.push({ path: `/${this.languageCode}/learn-english/${screen}/`, query })
    },
    logOut() {
      this.clearLoginState()
      this.brazeLogout()
      this.nextPage(1)
    },
    brazeMapping(hash) {
      let lastStep
      switch (hash) {
        case this.stepMapping[2]:
          lastStep = 'get_started'
          break
        case this.stepMapping[3]:
          lastStep = 'native_language_selected'
          break
        case this.stepMapping[4]:
          lastStep = 'learning_purpose_selected'
          break
        case this.stepMapping[5]:
          lastStep = 'english_level_selected'
          break
        case this.stepMapping[6]:
          lastStep = 'practice_goal_selected'
          break
      }
      if (typeof lastStep !== 'undefined') {
        window.braze.getUser().setCustomUserAttribute('elsaweb_last_step', lastStep)
        window.braze.requestImmediateDataFlush()
      }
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

.desktop-background-3 {
  background: #352a7a !important;
}

.elsa-main {
  background-image: url('@/assets/images/elsa-app/background-img.svg');
  background-repeat: no-repeat;
  background-size: cover;
  font-size: 10px;
  height: 100%;
  padding-bottom: 4em;
  display: block;
  overflow-x: scroll;

  .animation {
    position: relative;
    font-size: 12.5px;
  }

  .progress-bar-mobile {
    @media (min-width: 769px) {
      display: none;
    }
  }

  @media (max-width: 1440px) {
    font-size: 13.35px;
  }

  @media (max-width: 1280px) {
    font-size: 12.5px;
  }

  @media (max-width: 1180px) {
    font-size: 12px;
  }

  @media (max-width: 1024px) {
    font-size: 11.25px;
  }

  @media (max-width: 992px) {
    font-size: 11px;
  }

  @media (max-width: 768px) {
    font-size: 10px;
  }

  @media (min-width: 1441px) {
    font-size: 13.35px;
  }
}

.home {
  margin: auto;
  display: flex;
  align-items: center;
  flex-direction: column;
  max-width: 34.3em;

  @media (min-width: 769px) {
    max-width: 58em;

    h1 {
      font-size: 4.8em !important;
      margin: 0;
      line-height: 4.5rem;
    }

    p {
      font-size: 1.8em;
      line-height: 2rem;
      letter-spacing: -0.0469rem;
    }
  }

  p {
    margin-bottom: 2.5rem;
  }

  embed {
    width: 29.9em;
    height: 31em;
    margin-left: 5em;
    z-index: 2;
    position: relative;
  }

  img {
    width: 24.3em;
    height: 25.5em;
    margin-left: 5em;
    z-index: 1;
    position: absolute;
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
