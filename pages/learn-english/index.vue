<template>
  <div
    class="elsa-main desktop-background-2"
  >
    <ElsaAppHeader/>
    <div class="home">
      <ElsaAppCommonTitle
        :text="$t('elsa_app.title')"
        font-size="3.2em"
        letter-spacing="-1px"
        text-align="text-center"
      />
      <ElsaAppCommonSubText :text="$t('elsa_app.subtext')" text-align="text-center" />
      <div class="animation">
        <img :src="require(`@/assets/images/elsa-app/home-animation-img-2.webp`)" alt="" data-not-lazy />
        <object
          :data="main_svg"
          type="image/svg+xml"
        ></object>
      </div>
      <ElsaAppCommonButton :text="$t('elsa_app.screens.welcome.button_get_started')" @click="getStarted" />
    </div>
    <!--<Loading v-if="isGlobalLoading" />-->
    <ElsaAppPlaceHolderLearnEnglish v-if="page==0"/>
    <ElsaAppPlaceHolderGetStarted v-else/>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
export default {
  name: 'LearnEnglishHome',
  layout: 'elsa',
  data() {
    return {
      page: 0,
      progress: 0,
      step: 8,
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
      main_svg: '',
    }
  },
  head () {
    return {
      title: 'ELSA - APP',
      link: [
        { rel: 'preload', fetchpriority: 'high', as: 'image', type: 'image/webp', href: '/s3/img/home-animation-img-2.7305471.webp' },
        { rel: 'preload', fetchpriority: 'high', as: 'image', type: 'image/svg', href: 'https://d1t11jpd823i7r.cloudfront.net/homepage/animation.svg?v=4.2' },
      ],
    }
  },
  fetchOnServer: false,
  created() {
    this.setGlobalLoading(true)
  },
  computed: {
    ...mapState(['isGlobalLoading']),
    languageCode() {
      return this.$i18n.locale
    },
  },
  beforeMount() {

  },
  async mounted() {
    this.setGlobalLoading(false)
    // Check if the first-time visit, switch to browser language
    if (!sessionStorage.getItem('locale')) {
      let browserLanguage = navigator.language.split('-')[0]
      if (!this.$i18n.localeCodes.includes(browserLanguage)) {
        browserLanguage = this.$i18n.defaultLocale
      }
      await this.$i18n.setLocale(browserLanguage)
      sessionStorage.setItem('locale', browserLanguage)
    }
    const that = this;
    setTimeout(() => {
      that.main_svg = 'https://d1t11jpd823i7r.cloudfront.net/homepage/animation.svg?v=4.2'
    }, 1000);
    // this.main_svg = 'https://d1t11jpd823i7r.cloudfront.net/homepage/animation.svg?v=4.2'
  },
  methods: {
    ...mapActions(['setGlobalLoading']),
    getStarted() {
      this.page=1
      this.setGlobalLoading(true)
      const { query } = this.$route
      const path = `/${this.languageCode}/learn-english/get-started`
      this.$router.push({ path, query })
    },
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
    z-index: 1;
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

  object {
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


.no-background {
  background-image: unset;
}
</style>
