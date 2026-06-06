<template>
  <div>
    <CreatorsHeader
      @click-CTA="showModal = true"
    />
    <CreatorsHeroBanner />
    <CreatorsWhoWeAre />
    <CreatorsBenefits />
    <CreatorsHowToJoin />
    <CreatorsFAQ />
    <CreatorsDownloadPopup
      v-show="showModal"
      :cta-position="ctaPosition"
      @close-modal="showModal = false"
    />
    <CreatorsFooter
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
    title: 'ELSA Creators Program',
    meta: [
      { 
        hid: 'description', 
        name: 'description', 
        content: "Join ELSA's Creators Program and start earning commissions on every eligible sale. Joining is fast, easy, and free." 
      },
      { 
        name: 'format-detection', 
        content: 'telephone=no' 
      },
      { 
        hid: 'keywords', 
        name: 'keywords', 
        content: 'Ambassadors, Educational programs for affiliates, Affiliates, Learn English, Improve English pronunciation and conversation' 
      },
      { 
        hid: 'author', 
        name: 'author', 
        content: 'ELSA Corporation' 
      },
      { 
        hid: 'google-site-verification', 
        name: 'google-site-verification', 
        content: '' 
      }, 
      { 
        hid: 'og:title', 
        property: 'og:title', 
        content: 'ELSA Creators Program' 
      }, 
      { 
        hid: 'og:image', 
        property: 'og:image', 
        content: 'https://elsaspeak.com/wp-content/themes/elsatheme/images/elsa-logo-og.png' 
      } 
   
    ],
    script: [
      {
          src: `/api/hmaccreatorapi.js`,
          defer: true
      }
    ]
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
