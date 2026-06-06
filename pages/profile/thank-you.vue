<template>
    <div class="m-6">
      <div class="flex w-[1152px] justify-between m-auto mb-14 items-center">
        <a href="https://elsaspeak.com/en/">
          <img class="logo-img" src="https://d1t11jpd823i7r.cloudfront.net/homepage/exp-logo.svg" alt="Logo">
        </a>
        <a href="#0" class="flex text-base font-medium text-[#8F8EA1]" @click="backToProfile">
          Back to Profile 
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18.7071 6.70711C19.0976 6.31658 19.0976 5.68342 18.7071 5.29289C18.3166 4.90237 17.6834 4.90237 17.2929 5.29289L12 10.5858L6.70711 5.29289C6.31658 4.90237 5.68342 4.90237 5.29289 5.29289C4.90237 5.68342 4.90237 6.31658 5.29289 6.70711L10.5858 12L5.29289 17.2929C4.90237 17.6834 4.90237 18.3166 5.29289 18.7071C5.68342 19.0976 6.31658 19.0976 6.70711 18.7071L12 13.4142L17.2929 18.7071C17.6834 19.0976 18.3166 19.0976 18.7071 18.7071C19.0976 18.3166 19.0976 17.6834 18.7071 17.2929L13.4142 12L18.7071 6.70711Z" fill="#8F8EA1"/>
          </svg>
        </a>
	  </div>
      <div class="flex flex-col justify-center items-center lg:pb-10 lg:pt-10 gap-6">
        <img src="@/assets/images/profile/congrats-stripe.svg" alt="" />
        <p class="text-[#3CADFF] font-medium text-base lg:text-lg lg:max-w-xl text-center">Scan the QR code with your phone to install ELSA Speak application and start improving your English speaking skills with us!</p>
        <div class="w-36 h-36 border-2 border-solid border-[#3CADFF] rounded-lg">
          <canvas id="canvas" ref="canvas" class="canvas" />
        </div>
        <div>
            <p class="text-base leading-6 text-[#2F2F2F]">Your login account will be the same one that you used to sign up for ELSA. If you are not sure how to log in, please <a href="https://www.youtube.com/watch?v=y47q6wwvGwA" target="_blank" class="text-[#3CADFF]">see the instruction here.</a></p>
            <p class="text-sm leading-6 text-[#FA3] italic text-center">*If your account has not been upgraded successfully, try to log out and log in to your account again to refresh the content.</p>
        </div>
      </div>
    </div>
</template>
  
  <script>
  export default {
    data() {
      return {
        QRCodeLink: 'https://elsaspeak.onelink.me/FgYJ'
      }
    },
    head: () => ({
      title: 'ELSA | THANK YOU',
    }),
    mounted() {
      this.getDynamicLink()
      this.getDynamicQrcode()
    },
    methods: {
      getDynamicLink() {
        if(this.$parent.mediaSourceApp === "")
          this.QRCodeLink = this.QRCodeLink + "?c=thank_you_page&af_custom_action=goto&af_custom_location=" + location;
        else if(this.$parent.mediaSourceApp !== "")
          this.QRCodeLink = this.QRCodeLink + "?pid=" + this.$parent.mediaSourceApp + "&c=thank_you_page&af_custom_action=goto&af_custom_location=elsa_ai"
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
      backToProfile() {
        this.$router.push({ path: `/${this.$i18n.locale}/profile` })
      },
    }
  }
 </script>

<style lang="scss" scoped>
  .canvas {
    width: 100% !important;
    height: 100% !important;
    border-radius: 0.5rem;
  }
</style>
  