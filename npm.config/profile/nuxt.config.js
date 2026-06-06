// eslint-disable-next-line nuxt/no-cjs-in-config
const TerserPlugin = require("terser-webpack-plugin")
// const cheerio = require('cheerio')
// const scriptPattern = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi
export default {
  // Target: https://go.nuxtjs.dev/config-target
  target: 'static',
  srcDir: '../../',
  alias: {
    "~": "/../../",
    "@": "/../../",
  },
  assets: "/../../assets",
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'ELSA',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    ],
    script: [
      // { src: `https://www.google.com/recaptcha/api.js?render=${process.env.GOOGLE_RECAPTCHA_V3_SITE_KEY}` }
      { src:"https://jojotoo-static.oss-cn-shanghai.aliyuncs.com/resources/script/qrcode.min.js"}
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    '~/assets/css/main.scss',
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    // DO NOT PUT ANY PLUGIN HERE!!!
  ],

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // 'nuxt-delay-hydration',
    // 'nuxt-purgecss',
    '@nuxtjs/eslint-module',
    '@nuxtjs/tailwindcss',
    ['@nuxtjs/eslint-module', {
      fix: true
    }]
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
    '@nuxtjs/sentry',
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
            code: 'en',
            file: 'en.json',
            name: 'English'
          },
          {
            code: 'ja',
            file: 'ja.json',
            name: '日本語'
          },
          {
            code: 'es',
            file: 'es_MX.json',
            name: 'Español'
          },
          {
            code: 'pt',
            file: 'pt_BR.json',
            name: 'Português'
          },
          {
            code: 'vi',
            file: 'vi.json',
            name: 'Vietnamese'
          },
          {
            code: 'th',
            file: 'th.json',
            name: 'Thai'
          },
          {
            code: 'id',
            file: 'id.json',
            name: 'Indonesian'
          },
          {
            code: 'br',
            file: 'pt_BR.json',
            name: 'Português'
          }
        ],
        langDir: '~/i18n',
        defaultLocale: 'en',
        strategy: 'prefix',
        detectBrowserLanguage: {
          useCookie: true,
          cookieKey: 'i18n_redirected',
          alwaysRedirect: true,
          redirectOn: 'root',
        },
        vueI18n: {
          fallbackLocale: 'en',
        },
        parsePages: false,
      }
    ],
    '@nuxtjs/style-resources'
  ],
  styleResources: {
    scss: ['./assets/css/*.scss']
  },
  speedkit: {

    detection: {
      performance: true,
      browserSupport: true
    },
    /**
     * IntersectionObserver rootMargin for Compoennts and Assets
     */
    lazyOffset: {
      component: '0%',
      asset: '0%'
    },
  },

  purgeCSS: {
    // your settings here
    mode: 'postcss',
    // enabled: (process.env.NODE_ENV !== 'development'),
    extractors: [
      {
        extractor(content) {
          return content.match(/[\w-.:/]+(?<!:)/g)
        },
        extensions: ['html', 'vue', 'js']
      },
      {
        extractor(content) {
          return content.match(/[A-Za-z0-9-_:/]+/g)
        },
        extensions: ['js']
      },
    ]
  },

  env: {
    enviroment: process.env.ENV,
    baseURL: process.env.BASE_URL,
    websiteURL: process.env.WEBSITE_URL,
    paymentURL: process.env.PAYMENT_URL,
    beURL: process.env.BE_URL,
    googleRecaptchaInvisibleSiteKey: process.env.GOOGLE_RECAPTCHA_INVISIBLE_SITE_KEY,
    googleRecaptchaV3SiteKey: process.env.GOOGLE_RECAPTCHA_V3_SITE_KEY,
    brazeAPIKey: process.env.BRAZE_API_KEY,
    brazeSDKEndpoint: process.env.BRAZE_SDK_ENDPOINT,
    stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
    universalSigninUrl: process.env.UNIVERSAL_SIGNIN_URL
  },

  sentry: {
    dsn: process.env.SENTRY_DSN || '', // Enter your project's DSN here
    lazy: true,
    tracing: true,
    // Additional Module Options go here
    // https://sentry.nuxtjs.org/sentry/options
    config: {
      // Add native Sentry config here
      // https://docs.sentry.io/platforms/javascript/guides/vue/configuration/options/
      environment: process.env.NODE_ENV || 'production',
      release: process.env.SENTRY_RELEASE || 'Profile',
      ignoreErrors: [
        "Non-Error promise rejection captured with value: Timeout",
        "Non-Error promise rejection captured with keys: error",
        "zaloJSV2 is not defined",
        "Non-Error promise rejection captured with value: Timeout (h)",
        "Non-Error promise rejection captured with value: Timeout (u)",
        "Object captured as promise rejection with keys: error",
        "Cannot read properties of undefined (reading 'BrowserTracing')"
      ],
      beforeSend: (event, hint) => {
        const MessagesInWhiteList = [
          "Non-Error promise rejection captured with value: Timeout",
          "Non-Error promise rejection captured with keys: error",
          "zaloJSV2 is not defined",
          "Non-Error promise rejection captured with value: Timeout (h)",
          "Non-Error promise rejection captured with value: Timeout (u)",
          "Object captured as promise rejection with keys: error",
          "Cannot read properties of undefined (reading 'BrowserTracing')"
        ]
        if (MessagesInWhiteList.includes(hint?.originalException?.message)) {
          return null
        }
        if (event !== undefined && event.exception !== undefined && event.exception.values !== undefined
                      && event.exception.values.length > 0) {
            const e = event.exception.values[0];
            if (e.type === 'UnhandledRejection' && e.value && e.value.includes('promise rejection')) {
                return null;
            }
        }
        return event
      },
      tracesSampleRate: 0.01,
      debug: false,
    },
  },

  gtm: {
    id: process.env.GOOGLE_TAG_MANAGER,
    debug: process.env.NODE_ENV !== 'production',
    enabled: process.env.NODE_ENV === 'production'
  },

  build: {
    // splitChunks: {
    //   layouts: true,
    //   pages: true,
    //   commons: true
    // },
    extend (config) {
      config.module.rules.push({
        test: /\.mjs$/,
        include: /node_modules/,
        type: "javascript/auto"
      })
    },
    publicPath: process.env.BUILD_PATH,
    transpile: [
       "vee-validate/dist/rules"
    ],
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
    defaultLocale: 'en'
  },

  // stripe: {
  //   publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
  // },

  render: {
    bundleRenderer: {
      shouldPreload: (file, type) => {
        return false;
      }
    },
    resourceHints: false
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
    dir: 'profile_lp_nuxt',
    // exclude: ['/'],
    exclude: [/./], // this option will cause Nuxt crawler to ignore all except routes returned in routes()
    routes() {
      return ['/profile', '/en/profile', '/ja/profile', '/es/profile', '/vi/profile', '/pt/profile', '/id/profile', '/br/profile', '/th/profile',
              '/profile/upgrade-checkout', '/en/profile/upgrade-checkout', '/ja/profile/upgrade-checkout', '/es/profile/upgrade-checkout', '/vi/profile/upgrade-checkout', '/pt/profile/upgrade-checkout', '/id/profile/upgrade-checkout', '/br/profile/upgrade-checkout', '/th/profile/upgrade-checkout',
              '/profile/thank-you', '/en/profile/thank-you', '/ja/profile/thank-you', '/es/profile/thank-you', '/vi/profile/thank-you', '/pt/profile/thank-you', '/id/profile/thank-you', '/br/profile/thank-you', '/th/profile/thank-you',
              '/profile/account', '/en/profile/account', '/ja/profile/account', '/es/profile/account', '/vi/profile/account', '/pt/profile/account', '/id/profile/account', '/br/profile/account', '/th/profile/account',
              '/profile/login', '/en/profile/login', '/ja/profile/login', '/es/profile/login', '/vi/profile/login', '/pt/profile/login', '/id/profile/login', '/br/profile/login', '/th/profile/login',
              '/profile/signup', '/en/profile/signup', '/ja/profile/signup', '/es/profile/signup', '/vi/profile/signup', '/pt/profile/signup', '/id/profile/signup', '/br/profile/signup', '/th/profile/signup']
      // return default / all routes
    }
  },
  // Auto import components: https://go.nuxtjs.dev/config-components
  components: [
    {
      path: '~/components/common',
      prefix: 'Common',
    },
    {
      path: '~/components/profile/',
      prefix: 'Profile',
    },
    {
      path: '~/components/elsa/checkout',
      prefix: 'ElsaCheckout',
    }
  ],
  ignore: [
    'pages/*',
    '!pages/profile*'
  ],
}
