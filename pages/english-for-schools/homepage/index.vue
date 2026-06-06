<template>
    <div>
        <LandingCommonLayoutHeader />
        <LandingSchoolBanner />
        <LandingSchoolClientSection />
        <LandingSchoolProblemSection />
        <LandingSchoolWhyChooseUsSection />
        <LandingSchoolFeedbackSection />
        <LandingCommonVideo :content="schoolVideo.content" :youtube-link="schoolVideo.youtubeLink" />
        <LandingSchoolBrochure />
        <LandingCommonMediaOutlets :medias="schoolMediaOulet.medias" :title="schoolMediaOulet.title"
            :innovative-approach-text="schoolMediaOulet.innovativeApproachText"
            :media-coverage-text="schoolMediaOulet.mediaCoverageText" />
        <LandingSchoolLeadForm />
        <LandingCommonLayoutFooter :logo-url="logoFooterUrl" />
    </div>
</template>
<script>
export default {
    data() {
        return {
            logoFooterUrl: require('@/assets/images/landing/school/footer/footer-logo-school.svg'),
            schoolVideo: {
                content: '大阪府知事の吉村洋文さんがELSA Speakの可能性を語る',
                youtubeLink: 'https://www.youtube.com/embed/KrgkwfR-J2A?si=92WNN1KoemMjm0pI'
            },
            schoolMediaOulet: {
                title: 'メディア掲載',
                mediaCoverageText: 'ELSA は各主要メディアでも多く取り上げられています。',
                innovativeApproachText: 'ELSAの革新的なアプローチと教育への影響についてご覧ください。',
                medias: [
                    {
                        title: '英会話の先生は生成AI　つくば市、学習ロボで授業',
                        content: '茨城県つくば市で人工知能（AI）を学校の授業で使う試みが始まった。入力した情報で文章や会...',
                        date: '2024年2月12日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets1.webp'),
                        redirectUrL: 'https://www.nikkei.com/article/DGXZQOCC07EH50X00C24A2000000/'
                    },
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
                        title: '中学校の英会話学習に生成AI　習熟度に合わせ活用　京都・京丹後',
                        content: '京都府京丹後市教委は22日、市立中全6校の2、3年生（836人）を対象に、10月から生成AI（人...',
                        date: '2023年9月27日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets5.webp'),
                        redirectUrL: 'https://mainichi.jp/articles/20230927/k00/00m/040/054000c'
                    },
                    {
                        title: '京丹後 中学校で生成ＡＩ活用した英会話学習 導入へ',
                        content: '【NHK】京都府北部の京丹後市の中学校で、来月（１０月）から生成ＡＩを活用した英会話学習...',
                        date: '2023年9月22日',
                        imageUrl: require('@/assets/images/landing/school/media-outlets/media-outlets6.webp'),
                        redirectUrL: 'https://www3.nhk.or.jp/lnews/kyoto/20230922/2010018514.html'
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
                title: 'ELSA AI',
                description: '英語教育に特化した最先端のAI英会話アプリで、生徒の英語力を飛躍的に向上させ、先生方の業務効率を改善します。',
                metaImageUrl: require('@/assets/images/landing/meta/meta-image.webp'),
                url: `${process.env.WEBSITE_URL}/ja/english-for-schools/homepage`,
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