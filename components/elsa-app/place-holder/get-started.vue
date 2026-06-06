<template>
  <div class="get-started-ph">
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
      <div class="progress-ph"></div>
      <div class="slider-ph"></div>
      <div class="sub-text-ph"></div>
      <div class="title-ph"></div>
      <div class="elsa-input-ph"></div>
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
.get-started-ph {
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
    .slider-ph {
      position: relative;
      width: 15.5rem;
      height: 15.5rem;
      border: 1px solid white;
      background-color: #babbbc;
      margin-top: 2rem;
    }

    .title-ph {
      position: relative;
      width: 45rem;
      height: 7.5rem;
      border: 1px solid white;
      background-color: #babbbc;
      margin-top: 2rem;
    }

    .sub-text-ph {
      position: relative;
      width: 29.5rem;
      height: 1.5rem;
      margin-top: 1rem;
      border: 1px solid white;
      background-color: #babbbc;
    }

    .elsa-button-ph {
      position: relative;
      width: 17.75rem;
      height: 3.5rem;
      border: 1px solid white;
      background-color: #babbbc;
      margin-top: 2.5rem;
    }

    .elsa-input-ph {
      position: relative;
      width: 26.25rem;
      height: 3rem;
      border: 1px solid white;
      background-color: #babbbc;
      margin-top: 4rem;
    }

    .progress-ph {
      position: relative;
      width: 45rem;
      height: 0.3rem;
      border: 1px solid white;
      background-color: #babbbc;
    }
  }
  
  .logo-ph, .locale-ph, .toggle-button-ph, .animation-ph, .title-ph, .sub-text-ph, .elsa-button-ph, .progress-ph, .slider-ph, .elsa-input-ph  {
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
