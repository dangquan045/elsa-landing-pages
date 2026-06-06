<template>
  <div class="mic" @click="handleClick">
    <p>Tap when done</p>
    <div class="mic__bg"></div>
    <div class="mic__icons ml-[2px]">
      <div class="mic__icon mic__icon--1 w-[4px] h-[21px]"></div>
      <div class="mic__icon mic__icon--2 w-[4px] h-[32px]"></div>
      <div class="mic__icon mic__icon--3 w-[4px] h-[19px]"></div>
      <div class="mic__icon mic__icon--4 w-[4px] h-[12px]"></div>
    </div>
  </div>
</template>
<script>
export default {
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
    border-radius: 8px;
    background: #121131;
    font-size: 14px;
    font-weight: 400;
    line-height: 16px;
  }

  &__bg {
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(111deg, #38f968 -11.16%, #4cabff 100%);
    border-radius: 50%;
  }

  &__icons {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
    z-index: 9999999;
  }

  &__icon {
    background: white;
    border-radius: 123px;

    &--1 {
      animation: scale-aminate-1 1s infinite;
    }

    &--2 {
      animation: scale-aminate-2 1s infinite;
    }

    &--3 {
      animation: scale-aminate-3 1s infinite;
    }

    &--4 {
      animation: scale-aminate-4 1s infinite;
    }
  }
}

@keyframes scale-aminate {
  0% {
    transform: scaleY(1);
  }
  25% {
    transform: scaleY(1.05);
  }
  50% {
    transform: scaleY(1.1);
  }
  100% {
    transform: scaleY(1.2);
  }
}
@keyframes scale-aminate-1 {
  0% {
    height: 21px;
  }
  50% {
    height: 32px;
  }
  100% {
    height: 21px;
  }
}
@keyframes scale-aminate-2 {
  0% {
    height: 32px;
  }
  50% {
    height: 44px;
  }
  100% {
    height: 32px;
  }
}
@keyframes scale-aminate-3 {
  0% {
    height: 19px;
  }
  50% {
    height: 32px;
  }
  100% {
    height: 19px;
  }
}
@keyframes scale-aminate-4 {
  0% {
    height: 12px;
  }
  50% {
    height: 20px;
  }
  100% {
    height: 12px;
  }
}
</style>
