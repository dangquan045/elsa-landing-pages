<template>
  <div>
    <ElsaAmbassadorHeader 
      @click-CTA="showModal = true"
    />
    <ElsaAmbassadorHeroBanner />
    <ElsaAmbassadorWhoWeAre />
    <ElsaAmbassadorProgramBenefits />
    <ElsaAmbassadorHowToJoin />
    <ElsaAmbassadorFAQ />
    <ElsaAmbassadorDownloadPopup 
      v-show="showModal"
      :cta-position="ctaPosition"
      @close-modal="showModal = false"
    />
    <ElsaAmbassadorFooter
      @click-CTA="clickCTA" 
    />
  </div>
</template>

<script>
export default {
  data () {
    return {
      showModal: false,
      ctaPosition: null
    }
  },
  head: () => ({
    title: 'ELSA | AMBASSADOR',
  }),
  methods: {
    clickCTA (ctaPosition) {
      const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
      if (width >= 840) {
        this.showModal = true
        this.ctaPosition = ctaPosition
      }
    }
  }
}
</script>
