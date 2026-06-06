<template>
  <div>
    <div class="navbar">
      <a class="navbar-brand" href="https://elsaspeak.com/en/" hreflang="en">
        <img v-if="background" :src="require('@/assets/images/elsa-app/elsa-logo.svg')" height="29" alt="" />
        <img v-else :src="require('@/assets/images/elsa-app/elsa-logo-black.svg')" height="29" alt="" />
      </a>
      <div class="flex gap-4 items-center">
        <slot name="right">
          <ElsaAppLanguageSwitcher />
          <button class="navbar-toggler" type="button" aria-label="Toggle navigation" @click="showMenu = !showMenu">
            <span class="navbar-toggler-icon">
              <img v-if="background" :src="require('@/assets/images/elsa-app/mobile-menu.svg')" />
              <img v-else :src="require('@/assets/images/elsa-app/mobile-menu-black.svg')" />
            </span>
          </button>
        </slot>
      </div>
    </div>
    <div :class="{ 'hidden ': !showMenu }" class="navbar-content">
      <ul class="navbar-nav">
        <li>
          <a href="https://elsaspeak.com/" class="nav-link"> {{ $t('elsa_app.menu.home') }} </a>
        </li>
        <li>
          <a href="https://elsaspeak.com/faqs" class="nav-link"> {{ $t('elsa_app.menu.faqs') }} </a>
        </li>
        <li>
          <a href="https://elsaspeak.com/app/login" class="nav-link"> {{ $t('elsa_app.menu.login') }} </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    background: {
      type: Boolean,
      default: true,
    },
  },
  data: () => ({
    showMenu: false,
  }),
}
</script>

<style lang="scss" scoped>
.navbar {
  padding: 1.6em;
  display: flex;
  justify-content: space-between;
  @media (min-width: 992px) {
    padding: 1.6em 7em;
  }
}

.navbar-content {
  flex-direction: column;
  align-items: flex-start;
  flex-basis: 100%;
  margin: 0;
  z-index: 99999999;
  padding: 0 1.6em;
  @media (min-width: 992px) {
    padding: 0 7em;
  }

  .navbar-nav li {
    margin: 1em 0;
    color: #ffffff;
    font-size: 1.6em;
    font-weight: 600;
    text-decoration: none;
    text-align: right;
  }
}

.navbar-toggler-icon {
  img {
    height: 2.5em;
  }
}
.navbar-brand {
  img {
    height: 2.9em;
  }
}
</style>
