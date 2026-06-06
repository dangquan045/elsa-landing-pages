<template>
  <div class="elsa-main desktop-background-2">
      <ElsaAppProgressBar
        :progress="progress"
        class="progress-bar-mobile"
      />
      <ElsaAppHeader />
    <div class="signup-form-screen">
      <ElsaAppProgressBar :progress="progress" class="progress-bar-desktop" />
      <ElsaAppSignUpScreen v-if="isCaptchaLoaded"
        :default-email="userSelections.firstEmail"
        :is-login="true"
        @switchScreen="goToScreen"
      />
    </div>
    <Loading v-if="isGlobalLoading" />
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  data() {
    return {
      progress: 99,
      isCaptchaLoaded: false,
    }
  },
  head () {
    return {
      title: 'ELSA - Login',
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
  computed: {
    ...mapState(['isGlobalLoading']),
    ...mapState('selection', ['userSelections']),
    languageCode() {
      return this.$i18n.locale
    }
  },
  mounted() {
    if(this.userSelections.nativeLanguage === '' || this.userSelections.selfProficiency === '' || this.userSelections.learningPurpose === '' || this.userSelections.learningCommitment === '') {
        const { query } = this.$route
        const path = `/${this.languageCode}/learn-english/get-started`
        this.$router.push({ path, query })
    }
  },
  methods: {
    goToScreen() {
      const { query } = this.$route
      this.$router.push({
        path: `/${this.$i18n.locale}/learn-english/signup/`,
        query,
      })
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
