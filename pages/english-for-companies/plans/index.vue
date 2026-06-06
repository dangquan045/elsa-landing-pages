<template>
    <div>
        <LandingCommonLayoutPricingHeader />
        <PaySection />
        <LandingBusinessLeadForm />
        <LandingCommonLayoutFooter :logo-url="logoFooterUrl" />
    </div>
</template>
<script>
import PaySection from '~/components/landing/business-pricing/Pay.vue';

export default {
    components: {
        PaySection
    },
    data() {
        return {
            logoFooterUrl: require('@/assets/images/landing/business/footer/footer-logo-business.svg'),
            meta: {
                title: 'ELSA Business | 業界特化型 AI英会話アプリ',
                description: '【法人向けAI英会話アプリ】今必要なのは業界を生き抜く英語力。業界特化型で仕事で本当に必要な英語を身につけられるので、英語スキルが売り上げアップにつながる',
                metaImageUrl: require('@/assets/images/landing/meta/meta-image.webp'),
                url: `${process.env.WEBSITE_URL}/ja/english-for-companies/plans`,
            },
        }
    },
    head() {
        return {
            title: this.meta.title,
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content: this.meta.description,
                },
                { hid: 'og:title', property: 'og:title', content: this.meta.title },
                { hid: 'og:description', property: 'og:description', content: this.meta.description },
                { hid: 'og:image', property: 'og:image', content: this.meta.metaImageUrl },
                { hid: 'og:type', property: 'og:type', content: 'website' },
                { hid: 'og:url', property: 'og:url', content:  this.meta.url},
                { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
                { hid: 'twitter:title', name: 'twitter:title', content: this.meta.title },
                { hid: 'twitter:description', name: 'twitter:description', content: this.meta.description },
                { hid: 'twitter:image', name: 'twitter:image', content: this.meta.metaImageUrl }
            ]
        }
    },
}
</script>
<style></style>