<template>
  <div :class="fixedMenu ? `fixed navbar bg-white w-full z-[9999] navbar-light mx-auto` : `navbar bg-white navbar-light z-[9999] w-full mx-auto`">
    <div
      class="w-full md:pl-4 flex flex-wrap md:flex-nowrap justify-between items-center xl:max-w-[90rem] m-auto"
    >
      <a
        id="elsa-logo"
        class="navbar-brand mr-6 ga-track"
        href="https://elsaspeak.com/en/"
        hreflang="en"
      >
        <img :src="require('@/assets/images/elsa-api/logo.svg')" height="41" alt="" />
      </a>
      <button
        class="md:hidden navbar-toggler border-0"
        type="button"
        aria-label="Toggle navigation"
        @click="showMenu = !showMenu"
      >
        <span class="navbar-toggler-icon">
          <img :src="require('@/assets/images/elsa-api/mobile-menu.svg')" />
        </span>
      </button>
      <div
        :class="{ 'hidden ': !showMenu }"
        class="md:inline-block navbar-content basis-full mt-4 md:mt-0 md:basis-auto"
      >
        <div class="md:flex items-center ml-auto">
          <ul class="navbar-nav mr-auto flex-col md:flex-row">
            <li>
              <a
                href="/en/elsa-api#product"
                class="nav-link md:pr-2 md:pl-2 ga-track"
              >
                Why ELSA API
              </a>
            </li>
            <li>
              <a
                href="https://api-external-doc.elsanow.co"
                class="nav-link md:pr-2 md:pl-2 ga-track"
              >
                API Documentation
              </a>
            </li>
            <li>
              <a
                href="/en/elsa-api#experience"
                class="nav-link md:pr-2 md:pl-2 ga-track"
              >
                Experience ELSA
              </a>
            </li>
            <li>
              <a
                href="/en/elsa-api#pricing"
                class="nav-link md:pr-2 md:pl-2 ga-track"
              >
              Pricing</a>
            </li>
          </ul>
          <ul class="navbar-nav mr-auto md:ml-3 md:flex-row">
            <li>
              <button
                id="navigation"
                class="request-a-demo ga-track"
                @click="jumpToAnchor('/en/elsa-api', 'request-form')"
              >
                Request API Key
              </button>
            </li>
          </ul>
          <!-- <LanguageSwitcher /> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    showMenu: false,
    fixedMenu: false
  }),
  mounted () {
    window.addEventListener('scroll', () => {
      const top = window.scrollY
      if(top > 80) {
        this.fixedMenu = true
      } else {
        this.fixedMenu = false
      }
    })
  },
  methods: {
    toggleMenu() {
      this.showMenu = !this.showMenu
    },
    jumpToAnchor(path, hash) {
      if (window.location.hash === `#${hash}`) {
        history.replaceState(null, null, ' ');
        window.location.hash = hash;
      } else {
        this.$router.push({ path, hash });
      }
    }
  },
}
</script>

<style lang="scss" scoped>
/*navigation bar*/
.navbar-light .navbar-nav .nav-link {
  color: #8793a5 !important;
}
.navbar-light .navbar-nav .active > .nav-link,
.navbar-light .navbar-nav .nav-link.active,
.navbar-light .navbar-nav .nav-link.show,
.navbar-light .navbar-nav .show > .nav-link {
  color: #322f65 !important;
}
.navbar-light .navbar-nav .nav-link:hover {
  color: #322f65 !important;
}
.navbar {
  padding: 0.407rem 9rem;
  @media (max-width: 1300px) {
    padding: 0.407rem 7rem !important;
  }
  @media (max-width: 1200px) {
    padding: 0.407rem 4rem !important;
  }
  @media (max-width: 1100px) {
    padding: 0.407rem 1rem !important;
  }
  @media (max-width: 992px) {
    padding: 0.407rem 0rem !important;
  }
  @media (max-width: 767px) {
    padding: 1.25rem 1.5rem 1.25rem 1rem !important;
    z-index: 999999999;
  }
}
.navbar-nav li {
  margin: 0 0.5rem;
  @media (max-width: 767px) {
    margin: 0;
  }
  .nav-link {
    display: block;
    @media (max-width: 767px) {
      padding: 0.75rem 0rem !important;
    }
  }
}

.navbar-light .navbar-toggler {
  padding: 0;
  padding-top: 0.5rem;
  @media (max-width: 767px) {
    padding: 0rem !important;
  }
}
.navbar-light .navbar-toggler-icon {
  background-image: unset;
}
.navbar-brand {
  display: inline-block;
  padding-top: 0.3125rem;
  padding-bottom: 0.3125rem;
  margin-right: 1rem;
  font-size: 1.25rem;
  line-height: inherit;
  white-space: nowrap;
  @media (max-width: 767px) {
    padding: 0rem !important;
  }
  img {
    height: 40px;
  }
}
.navbar-nav {
  display: -ms-flexbox;
  display: flex;
  // -ms-flex-direction: column;
  // flex-direction: column;
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;
}
@media all and (min-width: 992px) {
  .navbar-nav .menu-item .dropdown-menu {
    display: none;
  }
  .navbar-nav .menu-item:hover .dropdown-menu {
    display: block;
  }
  .navbar-nav .menu-item .dropdown-menu {
    margin-top: 0;
    z-index: 99999999;
  }
}
</style>
