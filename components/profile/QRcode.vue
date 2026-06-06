<template>
  <div class="qr-code">
    <ProfileCommonTitle 
      :text="tier=='premium' ? $t('profile.qrcode.title_premium') : $t('profile.qrcode.title_in_app')"
      custom-class="title"
    />
    <ProfileCommonButton v-if="isMobile" :text="tier=='premium' ? $t('profile.qrcode.button_premium') : $t('profile.qrcode.button_in_app')" @click="moveToApp"/>
    <div v-else class="content">
        <p v-if="tier=='premium'" class="name">{{$t('profile.qrcode.description_premium')}}</p>
        <p v-else class="name">{{$t('profile.qrcode.description_in_app')}}</p>
        <div>
          <canvas id="canvas" ref="canvas" class="canvas" />
        </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    mediaSourceApp: {
      type: String,
      default: '',
    },
    tier: {
      type: String,
      default: '',
    }
  },
  data() {
    return {
      QRCodeLink: 'https://elsaspeak.onelink.me/FgYJ'
    }
  },
  head() {
    return {
      title: "QRCode"
    };
  },
  computed: {
    isMobile() {
      if (process.client && window) {
        return window.innerWidth < 840;
      }
      return false;
    }
  },
  mounted() {
    this.getDynamicLink()
    this.getDynamicQrcode()
  },
  methods: {
    getDynamicLink() {
      let location = "";
      if(this.tier === "premium")
        location = "elsa_ai"
      else
        location = "upgrade_to_premium_paywall"
      if(this.mediaSourceApp === "")
        this.QRCodeLink = this.QRCodeLink + "?c=profile_page&af_custom_action=goto&af_custom_location=" + location;
      else if(this.mediaSourceApp !== "")
        this.QRCodeLink = this.QRCodeLink + "?pid=" + this.mediaSourceApp + "&c=profile_page&af_custom_action=goto&af_custom_location=" + location;
    },
    getDynamicQrcode() {
      this.url= this.QRCodeLink
      this.$watch(
        (vm) => [vm.url, vm.$refs],
        (val) => {
          const [url, holder] = val;
          if (url && holder.canvas) {
            this.getQRCode();
          }
        },
        {
          immediate: true,
          deep: true,
        }
      );
    },
    async getQRCode() {
      const options = {
        errorCorrectionLevel: "L",
        type: "image/png",
        rendererOpts: {
          quality: 1,
        },
      };
      /* global QRCode */
      await QRCode.toCanvas(this.$refs.canvas, this.url, options);
    },
    moveToApp() {
      location.href = this.QRCodeLink;
    }
  },
}
</script>

<style lang="scss" scoped>

.qr-code {
  width: 100%;
  margin-top: 2.4em;
  .title {
    font-size: 2.4em;
    text-align: left;
    letter-spacing: -0.0175em;
  }
  .content {
    position: relative;
    height: auto;
    margin: auto;
    margin-top: 1.6em;
    p {
      font-size: 1.4em;
      font-weight: 400;
      color: $light-neutral-typography-content-icons-tertiary;
      line-height: 1.5;
      margin: 1.1em 0 1.7em 0;
    }
    div {
      width: 24em;
      height: 24em;
      border-radius: 1.2em;
      border: 1px solid $light-neutral-border-stroke-primary;
      padding: 0.2em;
      .canvas {
        width: 100% !important;
        height: 100% !important;
      }
    }
  }
}

@media (max-width: 840px) {
  .qr-code {
    .title {
      font-size: 2em;
      margin-bottom: 1.35em;
      text-align: left;
    }
  }
}

</style>