<template>
    <div class="overflow-hidden">
        <LandingCommonLayoutHeader />
        <LandingBusinessBanner />
        <LandingBusinessClientSection />
        <LandingBusinessCustomerVoice />
        <LandingBusinessPainPoint />
        <LandingBusinessElsaDescription />
        <LandingBusinessElsaAiAndFeedbackSection />
        <LandingCommonVideo 
            :content="schoolVideo.content" 
            :youtube-link="schoolVideo.youtubeLink" 
            :current-organization="currentOrganization"/>
        <LandingBusinessBrochure />
        <LandingCommonMediaOutlets :medias="schoolMediaOulets.medias" :title="schoolMediaOulets.title"
            :innovative-approach-text="schoolMediaOulets.innovativeApproachText"
            :media-coverage-text="schoolMediaOulets.mediaCoverageText" />
        <LandingBusinessLeadForm />
        <LandingCommonLayoutFooter :logo-url="logoFooterUrl" />
    </div>
</template>
<script>
import { ORGANIZATION_TYPE } from '@/constants/Landing.js';
export default {
    data() {
        return {
            currentOrganization: ORGANIZATION_TYPE.BUSINESS,
            logoFooterUrl: require('@/assets/images/landing/business/footer/footer-logo-business.svg'),
            schoolVideo: {
                content: '2分で分かる新機能ELSA AIの活用方法はここから',
                youtubeLink: 'https://www.youtube.com/embed/tYvoTlIPfEM?si=aJ-AcM0oNxWtfEeb'
            },
            schoolMediaOulets: {
                title: 'メディア掲載',
                mediaCoverageText: 'ELSA は各主要メディアでも多く取り上げられています。',
                innovativeApproachText: 'ELSAの革新的なアプローチと教育への影響についてご覧ください。',
                medias: [
                    {
                        title: '仕事でも勉強でも大活躍する英語アプリはこれだ',
                        content: 'AIと簡単に英会話ができる時代になった。',
                        date: '2024年1月18日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets2.webp'),
                        redirectUrL: 'https://toyokeizai.net/articles/-/726779'
                    },
                    {
                        title: '11月26日のスクール革命！は「ホントに役立つ英会話」',
                        content: '放送日時11月26日（日）11:45～12:45 ゲスト先生藤井サチ先生なかやまきんに君先生 放送内容今...',
                        date: '2023年11月26日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets3.webp'),
                        redirectUrL: 'https://www.ntv.co.jp/s-kakumei/articles/222rlamjat9u3a2s2sz.html'
                    },
                    {
                        title: '特集：AI独学英語術',
                        content: 'ChatGPTからアプリまで、最新技術で英語学習は激変。ビジネスの効率と質も上げる最強のAI学...',
                        date: '2023年11月7日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets4.webp'),
                        redirectUrL: 'https://www.newsweekjapan.jp/magazine/470415.php'
                    },
                    {
                        title: '発音矯正アプリで「ネイティブ並み」に！『ELSA Speak』で英語に自信がついた【今日のライフハックツール】',
                        content: '英語のスピーキングスキルを身につけるのにおすすめアプリ「ELSA」の使用レビュー。正しい発...',
                        date: '2022年10月5日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets7.webp'),
                        redirectUrL: 'https://www.lifehacker.jp/article/2210_lht_elsa_app_english_speaking_skill/'
                    },
                    {
                        title: '【最先端】アジア人起業家が挑む、英会話分析AIがすごい ',
                        content: 'スマホで気軽に英語の発音を練習できるサービス「ELSA Speak」が世界中で人気を集めている。',
                        date: '2022年7月19日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets8.webp'),
                        redirectUrL: 'https://newspicks.com/news/7327503/?ref=user_7928202'
                    },
                    {
                        title: '「英語の発音をネイティブに近づけてくれるアプリ」創業者の思い',
                        content: '今年3月、グーグルのAIファンド「グラディエント・ベンチャーズ」がアジアで初めて投資した...',
                        date: '2019年7月19日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets9.webp'),
                        redirectUrL: 'https://forbesjapan.com/articles/detail/28463'
                    }
                ]
            },
            meta: {
                title: 'ELSA Business | 業界特化型 AI英会話アプリ',
                description: '【法人向けAI英会話アプリ】今必要なのは業界を生き抜く英語力。業界特化型で仕事で本当に必要な英語を身につけられるので、英語スキルが売り上げアップにつながる',
                metaImageUrl: require('@/assets/images/landing/meta/meta-image.webp'),
                url: `${process.env.WEBSITE_URL}/ja/english-for-companies/homepage`,
            }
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