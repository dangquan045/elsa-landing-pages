# Global web static pages

## Setup

```bash
# install dependencies
$ yarn install

# serve with hot reload at localhost:3000
add  `--config-file nuxt.config/<filename>.nuxt.config.js` to package.json `scripts` so you can run

$ yarn stag

Or

$ yarn stag:profile
```

For detailed explanation on how things work, check out the [documentation](https://nuxtjs.org).

## Special Directories

You can create the following extra directories, some of which have special behaviors. Only `pages` is required; you can delete them if you don't want to use their functionality.

### `assets`

The assets directory contains your uncompiled assets such as Stylus or Sass files, images, or fonts.

Example: 

```js
<img src="~/assets/your_image.png" />
```

More information about the usage of this directory in [the documentation](https://nuxtjs.org/docs/2.x/directory-structure/assets).

### `components`

The components directory contains your Vue.js components. Components make up the different parts of your page and can be reused and imported into your pages, layouts and even other components.

More information about the usage of this directory in [the documentation](https://nuxtjs.org/docs/2.x/directory-structure/components).

### `composables`

Use the composables/ directory to auto-import your Vue composables into your application.

More information about the usage of this directory in [the documentation](https://nuxt.com/docs/guide/directory-structure/composables).

### `layouts`

Layouts are a great help when you want to change the look and feel of your Nuxt app, whether you want to include a sidebar or have distinct layouts for mobile and desktop.

More information about the usage of this directory in [the documentation](https://nuxtjs.org/docs/2.x/directory-structure/layouts).


### `pages`

This directory contains your application views and routes. Nuxt will read all the `*.vue` files inside this directory and setup Vue Router automatically.

More information about the usage of this directory in [the documentation](https://nuxtjs.org/docs/2.x/get-started/routing).

### `plugins`

The plugins directory contains JavaScript plugins that you want to run before instantiating the root Vue.js Application. This is the place to add Vue plugins and to inject functions or constants. Every time you need to use `Vue.use()`, you should create a file in `plugins/` and add its path to plugins in `nuxt.config.js`.

More information about the usage of this directory in [the documentation](https://nuxtjs.org/docs/2.x/directory-structure/plugins).

### `static`

This directory contains your static files. Each file inside this directory is mapped to `/`.

Example: `/static/robots.txt` is mapped as `/robots.txt`.

```js
<!-- Static image from static directory -->
<img src="/my-image.png" />
```

More information about the usage of this directory in [the documentation](https://nuxtjs.org/docs/2.x/directory-structure/static).

### `store`

This directory contains your Vuex store files. Creating a file in this directory automatically activates Vuex.

More information about the usage of this directory in [the documentation](https://nuxtjs.org/docs/2.x/directory-structure/store).

## Code

### Referral

- CSS framework: [Tailwind CSS](https://tailwindcss.com/docs/guides/nuxtjs)
- Nuxt.js modules: [Axios - Promise based HTTP client](https://github.com/nuxt-community/axios-module)

### Implement Example

`pages/index.vue`

Component: `PaymentStripeForm`

- path: `components/payment/StripeForm.vue`

```html
<template>
  <div class="payment-stripe-form"></div>
</template>
```

- style: `assets/css/components/_payment.scss`

```css
.payment-stripe-form {}
```

### Deploy
- The Gitlab CI auto trigger staging deployment job manually once have a new commit and trigger production deployment manually once a MR is merged to master or a new release is created.
- Each static page need a separate configuration file. You can copy sample file `testing-static-lp.nuxt.config.js.sample`

- To deploy one page, update the .env.staging or .env.production and set `PAGES_DEPLOY=<configuration-file-prefix>*`
- To config the routes, go to the `website/templates/configmap.yaml` in `argocd-app` repo. Ex:
```yaml
  location = /creators {
    proxy_pass         http://{{ .Values.nginx.s3_url }};
    proxy_redirect     off;
    proxy_set_header   Host $host;
  }
  location ~ "^/([a-z]{2,2}/)(creators)" { # Ex: https://elsaspeak.com/en/creators
    proxy_pass         http://{{ .Values.nginx.s3_url }};
    proxy_redirect     off;
    proxy_set_header   Host $host;
  }
```
