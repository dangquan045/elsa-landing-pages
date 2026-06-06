<template>
    <div class="elsa-modal" @click="$emit('close-modal')">
      <div class="elsa-modal__body">
        <img
          class="elsa-modal__close"
          src="@/assets/images/elsa-ambassador/modal-close.svg"
          alt=""
          @click="$emit('close-modal')"
        >
        <div class="elsa-modal__content">
          <img
            class="elsa-modal__content-image"
            src="@/assets/images/elsa-ambassador/modal-image.svg"
            alt=""
          >
          <p class="elsa-modal__content-score">
            Hey...
          </p>
          <p
            class="elsa-modal__content-qr-text"
          >
            Open your camera app, scan the QR code below to download our ELSA app
          </p>
          <img
            v-if="!ctaPosition"
            class="elsa-modal__content-qr"
            src="@/assets/images/elsa-ambassador/desktop-Elsa-global-brand-ambassador-top-menu-download-CTA.png"
            alt=""
          >
          <img
            v-else
            class="elsa-modal__content-qr"
            src="@/assets/images/elsa-ambassador/desktop-Elsa-brand-ambassador-footer-download-CTA.png"
            alt=""
          >
        </div>
      </div>
    </div>
  </template>

<script>
export default {
  props: {
    ctaPosition: {
      type: String,
      default: null
    }
  }
}
</script>
  
<style lang="scss" scoped>
  
  .elsa-modal {
    position: fixed;
    overflow-x: scroll;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    background-color: #000000da;
    z-index: 4;
  
      &__body {
          text-align: center;
          background-image: url('@/assets/images/elsa-ambassador/modal-bg.svg');
          height: max-content;
          padding-bottom: 32px;
          max-width: 1068px;
          width: 100%;
          margin: 5% 5%;
          border-radius: 20px;
          z-index: 3;
          background-size: cover;
          @media (max-width: 768px) {
              max-width: 343px;
              background-image: url('@/assets/images/elsa-ambassador/modal-bg-mobile.svg');
          }
      }
      &__close {
          cursor: pointer;
          display: flex;
          justify-content: right;
          margin: 20px 20px 0 0;
          float: right;
          width:100%;
          max-height: 32px;
          max-width: 32px;
          @media (max-width: 768px) {
              max-height: 24px;
              max-width: 24px;
          }
      }
      &__content {
          display: flex;
          flex-direction: column;
          flex-wrap: nowrap;
          align-items: center;
          justify-content: center;
          width: 100%;
          margin-top: 5%;
          @media (max-width: 768px) {
              height: 90%;
              margin-top: 0;
          }
          &-image {
              width: 100%;
              max-width: 354px;
              height: 258px;
              @media (max-width: 768px) {
                  margin-top: 80px;
                  margin-bottom: 16px;
                  height: 135px;
              }
          }
          &-qr {
              width: 100%;
              max-width: 268px;
              margin-bottom: 16px;
          }
          &-googleplay, &-appstore {
              width: 100%;
              max-width: 128px;
              height: 40px;
              margin-bottom: 12%;
          }
          &-score {
              color: #FFFFFF;
              font-size: 20px !important;
              font-weight: 600;
              position: relative;
              bottom: 177px;
              @media (max-width: 768px) {
                  width: 100%;
                  padding: 0 12px;
                  bottom: 110px;
                  font-size: 12px !important;
              }
          }
          &-heading {
              background: linear-gradient(195.71deg, #FFB33A -19.33%, #FF576A 87.05%);
              background-clip: text;
              -webkit-text-fill-color: transparent;
              font-size: 46px !important;
              font-weight: 700 !important;
              @media (max-width: 768px) {
                  font-size: 24px !important;
                  padding: 0 40px;
              }
          }
          &-score-text {
              color: #121131;
              font-size: 28px !important;
              width: 628px;
              @media (max-width: 768px) {
                  width: 100%;
                  padding: 0 12px;
                  font-size: 14px !important;
              }
          }
          &-qr-text {
              color: #478DFF;
              font-size: 18px !important;
              font-weight: 500 !important;
          }
          &-buttons {
              margin-top: auto;
              button {
                  border: 1px solid #EEECEC;
                  box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.06);
                  width: 260px;
                  height: 48px;
                  font-size: 14px;
                  border-radius: 12px;
                  letter-spacing: -0.25px;
                  color: #8181A5;
                  background: #FFFFFF;
                  @media (max-width: 768px) {
                      font-size: 12px;
                      width: 145px;
                      height: 36px;
                  }
              }
          }
      }
  }
  </style>
  