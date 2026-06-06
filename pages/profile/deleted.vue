<template>
  <div class="elsa-main desktop-background-2">
    <div class="deleted-screen">
      <a href="https://elsaspeak.com/en/" aria-current="page" class="nuxt-link-exact-active nuxt-link-active">
				<img class="logo-img" src="https://d1t11jpd823i7r.cloudfront.net/homepage/exp-logo.svg" alt="Logo">
			</a>
      <h1>Your ELSA account has been deleted!</h1>
      <ProfileCommonButton
        text="Back to Login"
        custom-class="back-button"
        @click="$parent.logOut"
      />
    </div>
  </div>
</template>
  <script>
    export default {
      head () {
        return {
          title: 'ELSA - Account'
        }
      }
    }
  </script>
<style lang="scss" scoped>
.desktop-background-2 {
  background-image: url('@/assets/images/profile/login-bg.png') !important;
  background-repeat: no-repeat;
  background-size: cover;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;

  .deleted-screen {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5em;
  }

  .logo-img {
    margin-bottom: 6.25em;
  }

  h1 {
    color: var(--light-neutral-typography-content-icons-primary, #1F1D44);
    text-align: center;
    font-size: 2em;
    font-style: normal;
    font-weight: 700;
    line-height: 1.5; /* 125% */
  }

  .back-button {
    font-size: 1.125em;
    height: 2.625em;
    width: 11em;
  }

}
</style>