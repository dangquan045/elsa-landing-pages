<template>
  <div class="elsa-main desktop-background-2">
    <div class="signup-form-screen">
      <ProfileSignUpScreen v-if="isCaptchaLoaded"
        :is-login="true"
        @switchScreen="goToScreen"
      />
    </div>
    <CommonLoading v-if="!loaded&&$parent.isGlobalLoading"/>
  </div>
</template>

<script>
export default {
  data() {
    return {
      progress: 99,
      isCaptchaLoaded: false,
      loaded: false,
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
    languageCode() {
      return this.$i18n.locale
    }
  },
  mounted() {
    // if(this.userSelections.nativeLanguage === '' || this.userSelections.selfProficiency === '' || this.userSelections.learningPurpose === '' || this.userSelections.learningCommitment === '') {
    //     const { query } = this.$route
    //     const path = `/${this.languageCode}/learn-english/get-started`
    //     this.$router.push({ path, query })
    // }
  },
  methods: {
    goToScreen() {
      const { query } = this.$route
      this.$router.push({
        path: `/${this.$i18n.locale}/profile/signup`,
        query,
      })
    },
  },
}
</script>
<style lang="scss" scoped>
.desktop-background-2 {
  background-image: url('@/assets/images/profile/login-bg.png') !important;
  background-repeat: no-repeat;
  background-size: cover;
  min-height: 100vh;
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
    padding-top: 7.5em;
    padding-bottom: 2em;

    .progress-bar-desktop {
      display: unset;
    }
  }
}
</style>
