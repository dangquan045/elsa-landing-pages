<template>
    <div class="app-download">
      <img
      class="apple"
      :src="require(`@/assets/images/redeem/app-store.svg`)"
      alt=""
      data-not-lazy
      @click="appDownload('apple-store')"
      />
      <img
      class="google-play"
      :src="require(`@/assets/images/redeem/google-play.svg`)"
      alt=""
      data-not-lazy
      @click="appDownload('google-play')"
      />
    </div>
</template>

<script>
export default {
  methods: {
    appDownload(source) {
      if (source === 'apple-store') {
        window.open(
          'https://apps.apple.com/us/app/elsa-speak-accent-reduction/id1083804886'
        )
      } else {
        window.open(
          'https://play.google.com/store/apps/details?id=us.nobarriers.elsa&hl=en_US'
        )
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.app-download {
  display: flex;
  margin-top: 2.5rem;
  margin-bottom: 3rem;
  justify-content: space-between;
  img {
    cursor: pointer;
  }
  .apple {
    width: 10.55rem;
    height: 3.15rem;
    margin-right: 1.25rem;
  }
  .google-play {
    width: 9.44rem;
  }
}
</style>
