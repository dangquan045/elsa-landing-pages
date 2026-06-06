<template>
  <div>
    <CreatorsHeader
      :utm-source="utmSource"
      @click-CTA="showModal = true"
    />
    <div class="flex flex-col justify-center items-center lg:pb-10 lg:pt-10 gap-6 mt-10 mb-20">
      <img class="main-img" src="https://d1t11jpd823i7r.cloudfront.net/common/elsa-user-success.svg " alt="" />
      <p class="congrat">Your application is submitted</p>

      <p class="instruction">
        We will review your application and get back to you via email 🙂
        <br class="break-line">
        <span class="line-psace">&nbsp;</span>
        Meanwhile, feel free to check what we have been up to:
      </p>
      <a id="learn-more-about-elsa-button" class="learnmore" :href="`http://elsaspeak.com/en/?utm_source=${utmSource}`">Learn more about ELSA</a>
      <div class="social">
        <a id="facebook-link" :href="`https://www.facebook.com/elsaspeak/?utm_source=${utmSource}`" class="social-icon-link"><img src="https://d1t11jpd823i7r.cloudfront.net/icon/Facebook.svg " alt="Facebook"></a>
        <a id="instagram-link" :href="`https://www.instagram.com/elsa_speak/?utm_source=${utmSource}`" class="social-icon-link"><img src="https://d1t11jpd823i7r.cloudfront.net/icon/Instagram (filled).svg" alt="Instagram"></a>
        <a id="twitter-link" :href="`https://twitter.com/elsa_speak?lang=en&utm_source=${utmSource}`" class="social-icon-link"><img src="https://d1t11jpd823i7r.cloudfront.net/icon/Twitter.svg" alt="X"></a>
        <a id="youtube-link" :href="`https://www.youtube.com/channel/UC-ytFRrtZ2s3xASXa47VDiQ?utm_source=${utmSource}`" class="social-icon-link"><img src="https://d1t11jpd823i7r.cloudfront.net/icon/youtube.svg" alt="Youtube"></a>
      </div>
    </div>
    <CreatorsFooter
     :utm-source="utmSource"
      @click-CTA="clickCTA"
    />
    <CreatorsDownloadPopup
      v-show="showModal"
      :cta-position="ctaPosition"
      @close-modal="showModal = false"
    />
  </div>
</template>

<script>
export default {
  data () {
    return {
      showModal: false,
      ctaPosition: null,
      utmSource: 'creator_program_submission_congrats_page'
    }
  },
  head: () => ({
    title: 'ELSA | CREATOR PROGRAM',
  }),
  methods: {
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
.line-psace {
  display: none;
}
.main-img {
    width: 568px;
  }
.congrat {
  font-family: SF Pro Display;
  font-size: 32px;
  font-weight: 600;
  line-height: 40px;
  letter-spacing: 0.015em;
  text-align: center;
  color: #44BC77;
}
.instruction {
  width: 676px;
  font-family: SF Pro Display;
  font-size: 23px;
  font-weight: 400;
  line-height: 36px;
  letter-spacing: 0.015em;
  text-align: center;
  color: #000000;

}
.learnmore {
  font-family: SF Pro Display;
  font-size: 14px;
  font-weight: 400;
  line-height: 16px;
  text-align: center;
  color: #007DF7;
  width: 248px;
  padding: 12px 12px;
  gap: 8px;
  border-radius: 32px 0px 0px 0px;
}
.social-icon-link {

  width: 24px;
  height: 24px;
  padding: 3px 0px 0px 0px;
  gap: 0px;

}
.social {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 24px;
  width: 168px;
}
@media (max-width: 768px) {
  .line-psace {
    display: block;
  }
  .main-img {
    width: 343px;
  }
  .congrat {
    font-family: SF Pro Display;
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: 0.015em;
    text-align: center;
  }
  .instruction {
    width: 327px;
    font-family: SF Pro Display;
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0.015em;
    text-align: center;
    height: 120px;
  }
  .break-line {
    height:24px;
  }
}
</style>
