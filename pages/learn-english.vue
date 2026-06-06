<template>
  <NuxtChild  />
</template>
<style lang="scss" scoped>
.elsa-main {
  background-image: url('@/assets/images/elsa-app/background-img.svg');
  background-repeat: no-repeat;
  background-size: cover;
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
.no-background {
  background-image: unset;
}
</style>