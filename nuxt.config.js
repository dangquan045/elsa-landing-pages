// const cheerio = require('cheerio')
export default {
  // Target: https://go.nuxtjs.dev/config-target
  target: 'static',

  generate: {
    dir: '_nuxt',
  },

  build: {
    publicPath: process.env.BUILD_PATH,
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
  // }
  components: [],
  ignore: [
    'pages/*',
    '!pages/index.vue',
  ],
}
