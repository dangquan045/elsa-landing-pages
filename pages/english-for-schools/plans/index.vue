<template>
    <div>
        <LandingCommonLayoutPricingHeader />
        <PlanSection />
        <LandingSchoolLeadForm />
        <LandingCommonLayoutFooter :logo-url="logoFooterUrl" />
    </div>
</template>
<script>
import PlanSection from '~/components/landing/school-pricing/PlanSection.vue';
export default {
    components: {
        PlanSection
    },
    data() {
        return {
            logoFooterUrl: require('@/assets/images/landing/school/footer/footer-logo-school.svg'),
            meta: {
                title: 'ELSA AI',
                description: '英語教育に特化した最先端のAI英会話アプリで、生徒の英語力を飛躍的に向上させ、先生方の業務効率を改善します。',
                metaImageUrl: require('@/assets/images/landing/meta/meta-image.webp'),
                url: `${process.env.WEBSITE_URL}/ja/english-for-schools/plans`,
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