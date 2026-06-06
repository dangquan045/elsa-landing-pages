<template>
  <div id="elsa">
    <Loading v-if="isGlobalLoading" />
    <Nuxt />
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