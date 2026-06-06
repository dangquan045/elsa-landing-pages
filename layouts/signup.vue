<template>
  <div id="elsax">
    <Loading v-if="isGlobalLoading" />
    <div class="elsa-main desktop-background-2">
      <Nuxt />
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  head: () => ({
    title: 'ELSA | APP',
  }),
  computed: {
    ...mapState(['isGlobalLoading']),
  },
}
</script>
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

.elsa-main {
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