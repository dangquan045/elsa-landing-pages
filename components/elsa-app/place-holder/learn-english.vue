<template>
  <div v-if="isGlobalLoading" class="learn-english-ph">
    <div>
      <div class="navbar-ph">
        <div class="logo-ph"></div>
        <div class="flex gap-4 items-center">
          <div class="locale-ph"></div> 
          <div class="toggle-button-ph"></div>
        </div>
      </div>
    </div>
    <div class="home-ph">
      <div class="title-ph"></div>
      <div class="sub-text-ph"></div>
      <div class="animation-ph"></div>
      <div class="elsa-button-ph"></div>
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

<style lang="scss" scoped>
.learn-english-ph {
  background-repeat: no-repeat;
  background-size: cover;
  background-color: white;
  height: 100%;
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 2;
  .navbar-ph {
    @media (min-width: 992px) {
      padding: 1.6em 7em;
    }
    padding: 1.6em;
    display: flex;
    justify-content: space-between;
    .logo-ph {
      width: 7rem;
      height: 2.5rem;
      border: 1px solid white;
      background-color: #babbbc;
    }

    .locale-ph {
      width: 5rem;
      height: 1.125rem;
      border: 1px solid white;
      background-color: #babbbc;
    }

    .toggle-button-ph {
      width: 2rem;
      height: 2rem;
      border: 1px solid white;
      background-color: #babbbc;
    }
  }

  .home-ph {
    @media (min-width: 769px) {
      max-width: 58em;
    }
    margin: auto;
    display: flex;
    align-items: center;
    flex-direction: column;
    max-width: 34.3em;
    .animation-ph {
      position: relative;
      width: 19rem;
      height: 18rem;
      border: 1px solid white;
      background-color: #babbbc;
      margin-top: 2rem;
    }

    .title-ph {
      position: relative;
      width: 48.5rem;
      height: 9rem;
      border: 1px solid white;
      background-color: #babbbc;
      @media (max-width: 767px) {
        width: 21.5rem;
      }
    }

    .sub-text-ph {
      position: relative;
      width: 48.5rem;
      height: 4rem;
      margin-top: 1rem;
      border: 1px solid white;
      background-color: #babbbc;
      @media (max-width: 767px) {
        width: 21.5rem;
      }
    }

    .elsa-button-ph {
      position: relative;
      width: 18.75rem;
      height: 3.5rem;
      border: 1px solid white;
      background-color: #babbbc;
      margin-top: 7rem;
    }
  }
  
  .logo-ph, .locale-ph, .toggle-button-ph, .animation-ph, .title-ph, .sub-text-ph, .elsa-button-ph  {
    animation: hintloading 2s ease-in-out 0s infinite reverse;
    -webkit-animation: hintloading 2s ease-in-out 0s infinite reverse;
  }

  @keyframes hintloading
  {
    0% {
      opacity: 0.5;
    }
    50%  {
      opacity: 1;
    }
    100% {
      opacity: 0.5;
    }
  }

  @-webkit-keyframes hintloading
  {
    0% {
      opacity: 0.5;
    }
    50%  {
      opacity: 1;
    }
    100% {
      opacity: 0.5;
    }
  }
}
</style>
