// eslint-disable-next-line nuxt/no-cjs-in-config
const TerserPlugin = require('terser-webpack-plugin')
// const cheerio = require('cheerio')
// const scriptPattern = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi
export default {
  // Target: https://go.nuxtjs.dev/config-target
  target: 'static',
  srcDir: '../../',
  alias: {
    '~': '/../../',
    '@': '/../../',
  },
  assets: '/../../assets',

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'ELSA',
    htmlAttrs: {
      lang: 'ja',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content:
          'Got an ELSA promo code? Click here to redeem, subscribe and start improving your conversational English and pronunciation. Start Learning English with us TODAY!',
      },
      { name: 'format-detection', content: 'telephone=no' },
      {
        name: 'keywords',
        content:
          'Elsa Speak Redeem Promo Code, Elsa Speak Discounts and Promotions, Elsa Speak Exclusive Offers, Elsa Speak Promotional Discounts, Elsa Speak Limited Time Offers, Elsa Speak Best Deals, Elsa Speak Holiday Promotions, Elsa Speak Verified Coupons, Elsa Speak Learn Conversational English And pronunciation',
      },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['~/assets/css/landing.css'],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    // DO NOT PUT ANY PLUGIN HERE!!!
  ],

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    'nuxt-delay-hydration',
    // 'nuxt-purgecss',
    '@nuxtjs/eslint-module',
    '@nuxtjs/tailwindcss',
    [
      '@nuxtjs/eslint-module',
      {
        fix: true,
      },
    ],
  ],
  // delayHydration: {
  //   mode: 'mount'
  // },
  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // 'nuxt-speedkit',
    '@nuxtjs/axios',
    // 'nuxt-lazy-load',
    '@nuxtjs/gtm',
    'vue-toastification/nuxt',
    [
      'vue-toastification/nuxt',
      {
        draggable: false,
      },
    ],
    // '@nuxtjs/sentry',
    [
      '@nuxtjs/recaptcha',
      {
        hideBadge: true,
        siteKey: process.env.GOOGLE_RECAPTCHA_INVISIBLE_SITE_KEY,
        // language: 'en',
        version: 2,
        size: 'invisible',
      },
    ],
    // 'nuxt-stripe-module',
    [
      '@nuxtjs/i18n',
      {
        locales: [
          {
            code: 'ja',
            file: 'ja.json',
            name: '日本語',
          },
        ],
        langDir: '~/i18n',
        defaultLocale: 'ja',
        strategy: 'prefix',
        detectBrowserLanguage: {
          useCookie: true,
          cookieKey: 'i18n_redirected',
          alwaysRedirect: true,
          redirectOn: 'root',
        },
        vueI18n: {
          fallbackLocale: 'ja',
        },
        parsePages: false,
      },
    ],
  ],
  speedkit: {
    detection: {
      performance: true,
      browserSupport: true,
    },
    /**
     * IntersectionObserver rootMargin for Compoennts and Assets
     */
    lazyOffset: {
      component: '0%',
      asset: '0%',
    },
  },

  purgeCSS: {
    // your settings here
    mode: 'postcss',
    // enabled: (process.env.NODE_ENV !== 'development'),
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
    extractors: [
      {
        extractor(content) {
          return content.match(/[\w-.:/]+(?<!:)/g)
        },
        extensions: ['html', 'vue', 'js'],
      },
      {
        extractor(content) {
          return content.match(/[A-Za-z0-9-_:/]+/g)
        },
        extensions: ['js'],
      },
    ],
  },

  env: {
    enviroment: process.env.ENV,
    baseURL: process.env.BASE_URL,
    beURL: process.env.BE_URL,
    websiteURL: process.env.WEBSITE_URL,
    paymentURL: process.env.PAYMENT_URL,
    b2bURL: process.env.B2B_URL,
    googleRecaptchaInvisibleSiteKey: process.env.GOOGLE_RECAPTCHA_INVISIBLE_SITE_KEY,
    googleRecaptchaV3SiteKey: process.env.GOOGLE_RECAPTCHA_V3_SITE_KEY,
    brazeAPIKey: process.env.BRAZE_API_KEY,
    brazeSDKEndpoint: process.env.BRAZE_SDK_ENDPOINT,
    stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
  },

  // sentry: {
  //   dsn: process.env.SENTRY_DSN || '', // Enter your project's DSN here
  //   // Additional Module Options go here
  //   // https://sentry.nuxtjs.org/sentry/options
  //   config: {
  //     // Add native Sentry config here
  //     // https://docs.sentry.io/platforms/javascript/guides/vue/configuration/options/
  //     environment: process.env.NODE_ENV || 'production',
  //     release: process.env.SENTRY_RELEASE || 'Elsa4Web'
  //   },
  // },

  gtm: {
    id: process.env.GOOGLE_TAG_MANAGER,
    debug: process.env.NODE_ENV !== 'production',
    enabled: process.env.NODE_ENV === 'production',
    noscript: true,
  },

  build: {
    // splitChunks: {
    //   layouts: true,
    //   pages: true,
    //   commons: true
    // },
    publicPath: '/wp-content/themes/theme_lp_b2b/dist/landing/',
    transpile: ['vee-validate/dist/rules'],
    // extractCSS: true, // its break safari and reduce score
    optimization: {
      minimize: true,
      minimizer: [new TerserPlugin()],
      // splitChunks: {
      //   chunks: 'all',
      //   cacheGroups: {
      //     styles: {
      //       name: 'styles',
      //       test: /\.(css|vue)$/,
      //       chunks: 'all',
      //       enforce: true
      //     }
      //   }
      // }
    },
  },

  i18n: {
    strategy: 'prefix',
    defaultLocale: 'ja',
  },

  // stripe: {
  //   publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
  // },

  render: {
    bundleRenderer: {
      shouldPreload: (file, type) => {
        return false
      },
    },
    resourceHints: false,
  },
  // hooks: {
  //   generate: {
  //     page(page) {
  //       console.log('-----------cc-------')
  //       let _paths = page.route.split('/');
  //       if (page.route == '/learn-english' || (_paths.length == 3 && _paths[2] == 'learn-english')) {
  //         console.log(page.route)
  //         const doc = cheerio.load(page.html);
  //         doc(`body script`).remove();
  //         page.html = doc.html();
  //       }
  //     }
  //   }
  // },
  generate: {
    dir: 'landing_lp_nuxt',
    exclude: ['/'],
    routes() {
      return [
        '/ja/english-for-schools/homepage',
        '/ja/english-for-companies/homepage',
        '/ja/elsa-faqs/homepage',
        '/ja/english-for-schools/plans',
        '/ja/english-for-companies/plans',
      ]
      // return default / all routes
    },
  },
  // Auto import components: https://go.nuxtjs.dev/config-components
  components: [
    {
      path: '~/components/landing/',
      prefix: 'Landing',
    },
    {
      path: '~/components/landing/common',
      prefix: 'LandingCommon',
    },
    {
      path: '~/components/landing/business',
      prefix: 'LandingBusiness',
    },
    {
      path: '~/components/landing/school',
      prefix: 'LandingSchool',
    },
    {
      path: '~/components/landing/common/layout',
      prefix: 'LandingCommonLayout',
    },
    {
      path: '~/components/landing/faqs',
      prefix: 'LandingFaqs',
    },
    {
      path: '~/components/landing/school-pricing',
      prefix: 'LandingSchoolPricing',
    },
  ],
  ignore: [
    'pages/*',
    '!pages/english-for-companies*',
    '!pages/english-for-schools*',
    '!pages/elsa-faqs*',
    'pages/english-for-companies/plans*',
    'pages/english-for-schools/plan*',
  ],
}

// trick for rebuild the page: add timestamp here to force it to rebuild : 1736224059
