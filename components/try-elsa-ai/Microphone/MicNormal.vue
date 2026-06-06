<template>
  <div class="mic" @click="handleClick">
    <p v-if="!showInput">Tap to speak</p>
    <div class="mic__border"></div>
    <div class="mic__bg-transparent"></div>
    <div class="mic__bg"></div>
    <svg
      class="z-[3]"
      width="24"
      height="40"
      viewBox="0 0 38 49"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.9998 33.7002C24.4805 33.7002 28.9271 29.7189 28.9271 24.6002V9.4335C28.9271 4.40954 24.4805 0.333496 18.9998 0.333496C13.4157 0.333496 9.07253 4.40954 9.07253 9.4335V24.6002C9.07253 29.6241 13.4157 33.7002 18.9998 33.7002ZM34.718 18.5335C33.2703 18.5335 32.2362 19.5762 32.2362 20.8085V24.6002C32.2362 31.6147 25.8248 37.2075 18.0691 36.7335C11.2441 36.3543 5.76344 30.4773 5.76344 24.1262V20.8085C5.76344 19.5762 4.62594 18.5335 3.28162 18.5335C1.8339 18.5335 0.799805 19.5762 0.799805 20.8085V23.8418C0.799805 32.2783 7.31458 39.8616 16.518 40.9991V44.3168H12.3816C10.4169 44.3168 8.96912 45.8335 9.07253 47.5398C9.07253 48.2981 9.7964 48.8668 10.7271 48.8668H27.2725C28.0998 48.8668 28.8237 48.2981 28.8237 47.5398C28.9271 45.8335 27.4794 44.3168 25.618 44.3168H21.4816V41.1887C30.2714 40.0512 37.1998 33.0366 37.1998 24.6002V20.8085C37.1998 19.5762 36.0623 18.5335 34.718 18.5335Z"
        fill="white"
      />
    </svg>
  </div>
</template>
<script>
export default {
  props: {
    showInput: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    handleClick() {
      this.$emit('click');
    }
  }
}
</script>

<style lang="scss" scoped>
.mic {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 56px;
  height: 56px;
  box-sizing: content-box;
  p {
    padding: 4px 16px;
    position: absolute;
    bottom: 80px;
    width: max-content;
    white-space: nowrap;
    border-radius: 8px;
    background: #121131;
    font-size: 14px;
    font-weight: 400;
    line-height: 16px;
    @media screen and (min-width: 768px) {
      bottom: 70px !important;
      
    }
  }

  &__bg {
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #29f4ff -46.11%, #5257ff 151.97%);
    border-radius: 50%;
    z-index: 2;
  }

  &__bg-transparent {
    position: absolute;
    width: 56px;
    height: 56px;
    background: linear-gradient(180deg, #29f4ff -46.11%, #5257ff 151.97%);
    border-radius: 50%;
    opacity: 0.6;
    z-index: 1;
    animation: pulsate-aminate 1s linear infinite;
  }
}

@keyframes pulsate-aminate {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  99% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1.2);
    opacity: 0;
  }
}
</style>
