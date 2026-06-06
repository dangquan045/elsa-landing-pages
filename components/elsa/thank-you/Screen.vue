<template>
  <div class="elsa-thank-you">
    <h1>{{ $t('elsa_app.screens.thank_you.title') }}</h1>
    <p v-if="status == 'active'">
      {{ $t('elsa_app.screens.thank_you.subtext') }}
    </p>
    <p v-else-if="status == 'inactive' || status == 'failed'">
      {{ $t('elsa_app.screens.thank_you.failed') }}
    </p>
    <p v-else>{{ $t('elsa_app.screens.thank_you.processing') }}</p>
    <p>{{ detail }}</p>
    <div class="container">
      <!-- eslint-disable-next-line vue/no-v-html -->
      <h3 v-html="$t('elsa_app.screens.thank_you.click_to_download')" />
    </div>
    <div class="app-download">
      <img
        class="apple"
        :src="require(`@/assets/images/elsa-app/apple.svg`)"
        alt=""
        data-not-lazy
        @click="appDownload('apple-store')"
      />
      <img
        class="google-play"
        :src="require(`@/assets/images/elsa-app/google-new.svg`)"
        alt=""
        data-not-lazy
        @click="appDownload('google-play')"
      />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    status: {
      type: String,
      default: '',
    },
    detail: {
      type: String,
      default: '',
    },
  },
  methods: {
    appDownload(source) {
      const {
        utm_source: utmSource,
        utm_campaign: utmCampaign,
        utm_term: utmTerm,
      } = this.$route.query
      if (utmSource && utmCampaign && utmTerm) {
        window.open(
          `https://elsaspeak.onelink.me/FgYJ?pid=${utmSource}&c=${utmCampaign}&af_adset=${utmTerm}`,
          '_blank'
        )
      } else if (source === 'apple-store') {
        window.open(
          'https://apps.apple.com/us/app/elsa-speak-accent-reduction/id1083804886'
        )
      } else {
        window.open(
          'https://play.google.com/store/apps/details?id=us.nobarriers.elsa&hl=en_US'
        )
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.elsa-thank-you {
  background-image: url('@/assets/images/elsa-app/thank-you.png');
  background-repeat: no-repeat;
  background-size: contain;
  background-position-y: 21em;
  background-position-x: center;
  border-top: 1px solid rgba(199, 199, 199, 0.5);
  font-size: 10px;
  height: 100%;
  display: block;
  padding: 0 1.6em;
  color: #ffffff;
  text-align: left;

  @media (min-width: 440px) {
    background-size: 50%;
    background-position-y: 17em;
  }

  h1 {
    font-size: 2.4em;
    font-weight: 600;
    margin-top: 0.75em;
  }

  p {
    font-size: 1.6em;
    font-weight: 400;
    opacity: 0.7;
    margin-top: 0.5em;
  }
}

h3 {
  display: inline-block;
  padding: 0 15px;
  position: relative;
  font-weight: 600;
  font-size: 1.4em;
}

h3:before,
h3:after {
  background: #ddd;
  content: '';
  display: block;
  height: 1px;
  position: absolute;
  top: 50%;
  width: 400%;
}

h3:before {
  right: 100%;
}

h3:after {
  left: 100%;
}

.container {
  overflow: hidden;
  text-align: center;
  margin-top: 30em;
}

.app-download {
  display: flex;
  margin-top: 2em;
  justify-content: space-between;

  img {
    cursor: pointer;
  }

  .apple {
    width: 17em;
    height: 5em;
  }

  .google-play {
    width: 15em;
  }
}
</style>
