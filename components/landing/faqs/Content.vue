<template>
    <div class="pt-[100px] min-h-[70vh]">
        <CommonContainer>
            <div :class="[
                'flex flex-col gap-y-6 pt-[52px] pb-[88px]',
                'sm:gap-y-8 sm:py-[60px]'
            ]">
                <h1 :class="[
                    'font-semibold text-black-900 text-center',
                    'text-[28px] leading-[32px] sm:text-[40px] sm:leading-[46px]',
                    'min-w-[351px] ml-[-4px] sm:ml-0'
                ]">{{ title }}</h1>
                <div :class="[
                    'flex flex-col items-center',
                    'gap-y-7 sm:gap-y-10'
                ]">
                    <div :class="[
                        'flex flex-row gap-x-2',
                        'w-full overflow-x-scroll no-scrollbar',
                        'min-[870px]:justify-center'
                    ]">
                        <div v-for="(category, index) in categories" :key="index"
                            :class="[
                                'flex justify-center w-auto min-w-[161px] cursor-pointer md:w-[161px]',
                                'py-3 px-2 rounded-[30px]',
                                'hover:bg-blue-300 hover:border-blue-300 group',
                                currentCategoryIndex === index ? 'bg-blue-300' : 'border border-solid border-gray-300'
                            ]"
                            @click="showCategory(index)"
                        >
                            <p :class="[
                                'font-normal text-[14px] leading-[14px] group-hover:text-white text-nowrap',
                                currentCategoryIndex === index ? 'text-white' : 'text-gray-200'
                            ]">{{ category.name }}</p>
                        </div>
                    </div>
                    <div :class="[
                        'flex flex-col w-full max-w-[800px]',
                        'gap-y-4 sm:gap-y-6'
                    ]">
                        <div
                            v-for="(faq, index) in categories[currentCategoryIndex].faqs" :key="index"
                            ref="faq"
                            :class="[
                                'w-full border border-solid',
                                'py-5 pr-5 pl-5 sm:pl-6',
                                'faq-container flex flex-col gap-y-[22px]',
                                expandedIndex === index ? 'border-blue-300 bg-opacity-8 rounded-[20px]' : 'border-gray-150 rounded-[100px]'
                            ]"
                        >
                            <div :class="[
                                'flex flex-row justify-between items-center w-full gap-x-6',
                                'cursor-pointer',
                            ]"
                            @click="toggleExpand(index)"
                            >
                                <p :class="[
                                    'font-medium text-black-900',
                                    'text-[16px] leading-[20px] transition-all duration-500 sm:leading-[22px]',
                                    expandedIndex === index ? 'text-blue-300' : ''
                                ]">{{ faq.question }}</p>
                                <svg class="flex-shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"
                                :class="[
                                    expandedIndex === index ? 'hidden' : 'block'
                                ]"
                                >
                                    <path d="M8 2V14" stroke="#6D758F" stroke-width="1.32353" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M14 8H2" stroke="#6D758F" stroke-width="1.32353" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <svg class="flex-shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"
                                :class="[
                                    expandedIndex === index ? 'block' : 'hidden'
                                ]"
                                >
                                    <path d="M11.5492 2.45L2.44922 11.55" stroke="#6D758F" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M2.44922 2.45L11.5492 11.55" stroke="#6D758F" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </div>
                            <div ref="answer" class="answer-container" :style="getAnswerStyle(index)"  v-html="faq.answer"></div>
                        </div>
                    </div>
                </div>
            </div>
        </CommonContainer>
    </div>
</template>

<script>
import CommonContainer from '../common/layout/CommonContainer.vue';

export default {
    components: {
        CommonContainer
    },
    data() {
        return {
            title: "何かお手伝いしましょうか?",
            categories: [
                {
                    name: "はじめに",
                    faqs: [
                        {
                            question: "ELSAアカウントを管理する",
                            answer: '<p>設定では、アカウントを管理し、学習目標を設定し、ELSAサポートチームに連絡し、その他多くのことができます。プロフィールで設定を見つけるには、名前をクリックしてください。</p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2023/04/1ec03c35-b4d3-4212-a05c-6c80f2d5cf4b.png" width="202" height="343"></p><p><strong>プロフィールの編集</strong></p><ul><li>プロフィール写真を変更</li><li>メンバーシップの状態を表示</li><li>名前を変更</li><li>母国語を変更: あなたの言語での翻訳を有効にする</li><li>メールアドレスを変更（アカウントがFacebookまたはApple IDで登録されている場合は変更のオプションがありません）</li><li>パスワードを変更</li><li>表示言語を変更</li><li>アカウントを削除</li></ul><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2023/04/1d7105b0-89dd-444a-ac2c-d09f6639bb0c-589x1024.png" width="221" height="384"></p><p><strong>ラーニング＆サウンド設定</strong></p><p>学習目標を変更：<br>+ カジュアルな練習: 1日5レッスン<br>+ ミディアムな練習: 1日10レッスン<br>+ シリアスな練習: 1日15レッスン</p><p>難易度を変更: 採点方法を変更<br>効果音の音量を変更<br>毎日のリマインダーの時間を設定<br>競技モード: リーダーボードの有効化または無効化</p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2023/04/177a99bf-1f48-4bf7-98a4-4eff14ffb5a3-592x1024.png" width="251" height="434"></p><p><strong>フィードバックと共有</strong></p><p>ELSAを友達と共有<br>メールでチームに連絡<br>ユーザーID</p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2023/04/60aed2f9-86b5-4eef-82c4-5c1e326bbc6b-590x1024.png" width="249" height="432"></p>'
                        },
                        {
                            question: "ELSAの国内での利用可能性",
                            answer: '<p>ELSA Speakアプリケーションは、Google Play Store（Android）およびApp Store（Apple）を介してインストール可能です。国または地域によっては、ELSA Speakアプリケーションをインストールまたは利用できない場合があり、ELSAのアプリ内サブスクリプションを購入することもできません。</p><p>ELSAの利用可能性に関する詳細情報については、以下のページを参照してください。</p><p>Apple App-Store: <a href="https://support.apple.com/en-us/HT204411">Apple Media Servicesの利用可能性</a></p><p>Google Play Store<a href="https://support.google.com/googleplay/answer/143779?hl=ja&amp;sjid=16873468526205088725-AP">の有料アプリの利用可能性 – Google Play ヘルプ</a></p>'
                        },
                        {
                            question: "アプリをダウンロードする方法は?",
                            answer: '<p>Appleデバイスを使用している場合は、<a href="https://apps.apple.com/us/app/elsa-speak-english-learning/id1083804886?mt=8">こちら</a>をクリックしてアプリをインストールしてください。<br>Androidデバイスを使用している場合は、<a href="https://play.google.com/store/apps/details?id=us.nobarriers.elsa&amp;pli=1">こちら</a>をクリックしてアプリをインストールしてください。</p>'
                        },
                        {
                            question: "アカウントを作成する方法は?",
                            answer: '<p><iframe title="How to sign up for an ELSA Speak account" width="500" height="281" src="https://www.youtube.com/embed/rIHPyt-x7RE?feature=oembed&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" id="398891687" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: "アカウントにログインする方法は?",
                            answer: '<p><iframe title="How to log in to your ELSA Speak account" width="500" height="281" src="https://www.youtube.com/embed/y47q6wwvGwA?feature=oembed&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="259493803" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p><p>なにか問題があれば、お気軽にsupport@elsanow.ioまでお問い合わせください。</p>'
                        },
                        {
                            question: "ELSA Speakを選ぶ理由は何ですか？",
                            answer: '<p>ELSA Speakは、人工知能と独自の音声認識技術を使用して、各音節ごとに発音の誤りを修正するのに役立つ特別でユニークなアプリです。それはトップ5のアプリケーションとして投票されました。さらに、ELSAはフォーブスによって、世界を変えるためにA.I.を使用する4つの企業の1つとして評価されました。ELSAを使えば、母国語によって引き起こされる濃いアクセントを克服し、ネイティブアメリカンのように流暢に英語を話すことができます！</p><p>ELSAのハイライトは次のとおりです：</p><ul><li>手頃な価格</li><li>便利：いつでも、どこでもELSAで勉強できます。</li><li>正確：多くの言語センターは書き方や文法に焦点を当てていますが、話すことにはあまり注意を払いません。ELSAは、アメリカの発音と話し方の強固な基盤と理解を形成することにのみ焦点を当てており、それにより、あなたの発音と言葉遣いを大幅に改善します。ELSAのA.Iは、最高の精度であなたの発音を評価し、犯したエラーを特定し、それらを修正するためのアドバイスを提供します。</li></ul>'
                        },
                        {
                            question: "ELSAの最新情報やプロモーションをどうやって更新できますか？",
                            answer: '<p>その情報は以下の方法で見つけることができます：</p><p>Facebook: <a href="https://www.facebook.com/elsaspeak" target="_blank">https://www.facebook.com/elsaspeak</a></p><p>Twitter: <a href="https://twitter.com/ELSASpeak_Japan" target="_blank">https://twitter.com/ELSASpeak_Japan</a></p><p>Website: <a href="https://jp.elsaspeak.com/" target="_blank">https://jp.elsaspeak.com/</a></p>'
                        },
                        {
                            question: "バウチャーコードを有効化する方法は？",
                            answer: '<p>1. こちらをクリックしてください:&nbsp;<a href="https://elsaspeak.com/app/activate-voucher-code" rel="noreferrer" target="_blank">https://elsaspeak.com/app/activate-voucher-code</a><br>2. ELSAアカウントにログインします（ELSAアカウントがまだ作成されていない場合は、新しいア3. カウントを作成してください）。<br>4. コードを入力し、「交換する」をクリックします。<br>5. ELSAアプリに入り、ログアウトしてから再度ログインします。<br>6. 「プロファイル」のアカウントステータスが更新され、メンバーシップの期間が表示されます。</p>'
                        },
                        {
                            question: '無料アカウントと有料アカウントの違いは何ですか？',
                            answer: '<p><strong>無料アカウント：</strong></p><ul><li>ELSAアプリは完全無料でダウンロードでき、登録してELSAの無料版を利用できます。</li><li>各プラネット、トピック、ゲームタイプごとに2つの無料レッスンがあります。</li><li>AI辞書機能があり、任意の単語を検索し、発音を学習して練習することができます。</li><li>ELSAコミュニティからの学習セットを使って単語を練習できます。</li><li>個人用の学習セットを作成して語彙を向上させ、発音に即時フィードバックを得ることができます。</li><li>アセスメントテストで英語レベルをテストできます。</li></ul><p><strong>有料アカウント：</strong></p><ul><li>ELSA Proメンバーシップでは、ELSA Speakのすべてのレッスンとコンテンツにアクセスできます。</li><li>英語の発音をマスターするために必要な22のキーキルに編成された3,000以上のレッスンがあります。</li><li>ELSA Proの広告なしの体験があり、集中してレッスンを完了するのに役立ちます。</li><li>進んだフィードバックにアクセスし、改善のための最優先領域を特定できます。</li><li>ELSAは、あなたに特別に開発されたカスタマイズされた学習計画を提供し、速く進歩するのを助けます。</li><li>ELSAはあなたの進捗状況を追跡するので、どれだけ成長したかがわかります。自分がどれだけ速く成長するかに驚くかもしれません。</li></ul>'
                        },
                        {
                            question: 'アカウントを削除する方法',
                            answer: '<div dir="ltr">アカウントを削除すると、ELSAに保存されているすべてのファイルが削除され、今後この失われたデータを再度取得することはできなくなりますので、ご注意ください。 また、こちらをクリックして弊社のプライバシーポリシーを確認してください：<a href="https://elsaspeak.com/en/privacy" rel="noreferrer" target="_blank">https://elsaspeak.com/en/privacy</a></div><div dir="ltr">以下のステップのとおりにしてアプリからアカウントを削除することもできます。</div><div dir="ltr"><div dir="ltr"><div dir="ltr"></div><div>アカウントを削除するには、下記のステップに従ってください。<br>１．プロフィールの設定にアクセスします。<br>２．「プロフィールの編集」をタップします。</div><div><p>３．「お使いのアカウントを削除」をタップしてください。</p><div dir="ltr"><img class="common-image" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNDMwOTgyNTQsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.fXvRtzJQk9bvuT72nGhGX83BF0HopZMDOLkHuMfp7kc" data-id="31043098254"></div></div><div dir="ltr"></div><div dir="ltr"></div><div dir="ltr"><p>因みに、ELSA Proのサブスクリプションを使用している場合、サブスクリプションの自動更新をキャンセルしてください。</p><p><a href="https://support.apple.com/en-vn/HT202039" rel="noreferrer">こちら</a>をクリックしてAppleのサブスクリプションをキャンセルしてください。<br><a href="https://support.google.com/googleplay/answer/7018481?hl=en&amp;co=GENIE.Platform%3DAndroid" target="_blank" rel="noopener noreferrer">こちら</a>をクリックしてGoogleのサブスクリプションをキャンセルしてください。</p></div><div dir="ltr">ELSAウェブサイトからサブスクリプションを登録した場合、<b><a href="https://billing.stripe.com/p/login/eVa3gjez0dBDcykcMM" target="_blank">こちら</a></b>へアクセスして自動更新をキャンセルするか、support@elsanow.ioへお支払いのカードの下４桁とカードのオーナー名を提供してください。</div></div></div>'
                        },
                        {
                            question: 'アプリケーションに問題が発生した場合、誰に連絡すればよいですか？',
                            answer: '<p>ご質問やご心配事がございましたら、<a target="_new">support@elsanow.io</a>までメールでお問い合わせください。</p>'
                        }
                    ]
                },
                {
                    name: 'よくある問題',
                    faqs: [
                        {
                            question: 'アカウントを購入したのに、なぜまだ無料なのですか？',
                            answer: '<p>支払いが成功し、領収書を受け取ったことを確認してください。ELSAの支払いが銀行明細書で「保留中」にマークされている場合、成功していない可能性があります。支払いを行うと、銀行は資金を「保留中」として確保します。支払いが失敗すると、保留中のステータスが期限切れになり、資金が返金されます。</p><ol><li>再インストールして正しいアカウントにログインしてみてください。</li></ol><p>異なるアカウントでELSAにサインアップしている可能性があります。ELSAでは、Eメール/ Facebook/ Apple IDでアカウントを作成できます。異なる資格情報を使用してログインしてアカウントを見つけてみてください。</p><p>サブスクリプションをゲストアカウント（メールが登録されていないアカウント）で購入した場合は、こちらの指示に従ってください。</p><ol start="2"><li>プロフィールに移動 -&gt; アカウント名 -&gt; 購入を復元。<br><img src="https://elsaspeak.com/wp-content/uploads/2023/06/Screenshot_2023_06_27_16_43_18.jpg"></li><li>それでも問題が解決しない場合は、<a target="_new">support@elsanow.io</a> までお問い合わせいただき、支払いの領収書とユーザーIDを添えてください。</li></ol><p><strong><span dir="ltr">①お支払いのレシート</span></strong></p><p dir="ltr">1/ Appleのサブスクリプションに登録された場合：お客様のApple IDアカウントで、ORDER IDが記載されたAppleのレシートを見つけてください。</p><div dir="ltr"><p>確認方法は<a dir="ltr" href="https://support.apple.com/en-vn/HT204088" rel="noreferrer">こちら</a>です。</p><p>2/ Googleの定期購読をお申し込みの場合：GPA番号が記載されたGoogleの領収書をGoogleアカウントでご確認ください。</p></div><p dir="ltr">確認方法は<a dir="ltr" href="https://support.google.com/store/answer/13714320?hl=en%E3%80%82&amp;visit_id=638323561546847987-3243382388&amp;rd=1" rel="noreferrer">こちら</a>です。</p><p>3/ ELSAウェブサイトからクレジットカード/デビットカードで購読された場合:</p><div dir="ltr">このメールは、ELSA, Corp.より「Your receipt from ELSA, Corp.」という件名でお送りしました。<br>もしレシートが見つからない場合は、以下の情報をお知らせいただければと思います。<br>カードの下4桁<br>カード所有者の名前<br>また、可能であれば以下の情報もご提供いただければ助かります。<br>購入日<br>サブスクリプションの価格4/ PayPalでProライセンスを購入された場合: お支払いの領収書とPayPalアカウントのメールアドレスをお知らせください。別のメールアドレスで登録されている可能性がありますので、他のメールアドレスもすべてご確認ください。また、迷惑メールもご確認いただけますと幸いです。</div><p><strong><span dir="ltr">②利用しているアカウントのユーザーID</span></strong></p><p><strong><span dir="ltr">※ユ―ザーIDをコピーする方法：</span><span dir="ltr">&nbsp;</span></strong></p><p><span dir="ltr">1.　「プロフィール」の設定のページに移動します。</span></p><p><span dir="ltr">2.　「フィードバックと共有」を選択します 。</span></p><p><span dir="ltr">3.　「クリップボードにユーザーIDをコピー」を選択します。</span></p><p><span dir="ltr">4.　メールを開き、ユーザーIDをメールに貼り付けて送信します。</span></p><p><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNTA1OTAyMTQsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.nNVvE11eo6JWAdf2paHmFnAPpW8HXBojK_r-oRFwYVM" data-id="31050590214"></p>'
                        },
                        {
                            question: 'アプリの問題を報告する方法は？',
                            answer: '<p><strong>問題を報告する方法は？</strong></p><p>ELSAが正常に機能していないと考える場合は、お知らせいただければ、できる限り早く問題を解決いたします。</p><p>バグを報告するには：ELSAアプリに移動 &gt; アカウントにログイン &gt; 設定 &gt; フィードバック＆共有 &gt; バグを報告。</p><p>注意：Appleデバイスの場合は、メールアプリをインストールしてメールを送信する必要があるかもしれません。</p><p>そのメールにはユーザーIDが含まれており、これによりアカウントを識別できるようになりますので、削除しないでください。<br>問題が発生した際に行ったアクションのシーケンスを説明してください。例：モジュールAのレッスン1に移動 &gt; マイクボタンをクリック &gt; アプリがすぐにクラッシュ。</p><p>問題が発生する様子を示すスクリーンショットまたは画面録画を追加してください。<br>トラブルシューティングに試みた手順を含めてください：ネットワークの変更やアプリの再インストールなど。</p><p><img src="https://elsaspeak.com/wp-content/uploads/2023/06/Screenshot_2023_06_27_16_51_48.jpg"></p>'
                        },
                        {
                            question: 'アカウントにログインする方法/ログインできないか、アカウントが見つからない場合の問題',
                            answer: '<p>ステップ1： App StoreまたはGoogle Play Storeから、モバイルデバイスにELSA Speakアプリをインストールしてください。</p><p>対応デバイス： ELSA Speakは、iOSまたはAndroidオペレーティングシステムを搭載した電話/タブレットでのみ使用できるモバイルアプリです。現在、ELSAはWebブラウザ/コンピュータ/ラップトップではサポートされていません。</p><p>Appleデバイスを使用している場合は、<a href="https://apps.apple.com/us/app/elsa-speak-english-learning/id1083804886?mt=8">こちら</a>をクリックしてアプリをインストールしてください。<br>Androidデバイスを使用している場合は、<a href="https://play.google.com/store/apps/details?id=us.nobarriers.elsa&amp;pli=1">こちら</a>をクリックしてアプリをインストールしてください。<br>ステップ2： デバイス上でELSAアプリを開く &gt; ログインを選択</p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2023/06/image-2-494x1024.png" width="245" height="508"></p><p>ステップ3： アカウントの登録方法に応じて、4つのログインオプションから1つを選択してください。</p><p>注意: ELSAアカウントを作成する方法は4つあります（メールとパスワード、Facebook、Google、Apple ID）。最初にアカウントを登録した方法に基づいて正しいログイン資格情報を選択する必要があります。</p><p>例: Facebookでアカウントを登録したが、今はメールとパスワードでログインしている場合、システムはアカウントの資格情報を認識しません。</p><p>アカウントのログイン資格情報を思い出せない場合は、support@elsanow.ioにお問い合わせいただき、支払いのレシートを提供してください。</p><p><img src="https://elsaspeak.com/wp-content/uploads/2024/02/image.png"></p><p>– メールとパスワードでサインイン<br>– Facebookでサインイン<br>– Googleでサインイン<br>– Appleでサインイン（Appleデバイスの場合）</p>'
                        },
                        {
                            question: 'なぜ私はGoogle Play/Apple StoreでELSAをダウンロードできないのですか？',
                            answer: '<p>現在、ELSA Speakアプリは以下のオペレーティングシステムをサポートしています。</p><ul><li>iOS: OS 13以降、iPhone6 Plus以上</li><li>Android: 5.x.x Lollipop以降</li></ul>'
                        },
                        {
                            question: 'パスワードをお忘れですか？',
                            answer: 'パスワードを忘れた場合は、以下の手順に従ってパスワードをリセットしてください。</p><p><img src="https://lh3.googleusercontent.com/Tjr4I8MOkUz5LRIaOHVaa98-DvRWBUC1QAnArbqEWNrQO-iIkZH3MY0WCUVXV0FmYfENJGWKgEuMTsh3LamF8nblb3QBqcQRoh_IBfFtE7XFrzqojQPrqoBpxfIUHPsE3MuFjkaU"></p><p><img src="https://lh3.googleusercontent.com/KMPEIKgTAOkDifCt8BsQM8LGYDKl-fGgTsFmLvc4KOrlhWhdyjIktNKF3ckkwhbXzPJvVkIENSA-oPhw5ZE-Je_gR1IXfrWouiimudz2JUBPtAykvMe-mTyTzo2Xh6Zg1TLU__uH"></p>'
                        },
                        {
                            question: '私はELSAアカウントにログインせずにパッケージを購入しました（ゲストアカウント）',
                            answer: '<p>もしもEmail/Facebookに関連付けられたアカウントにログインせずに誤ってパッケージを購入した場合、アカウントはゲストアカウントの状態になります。このサブスクリプションを購入した携帯電話を使用して、以下の手順に従ってください。</p><div class="common-div-block">&nbsp;1. 現在のアカウントからログアウトして、最初な画面に「<span dir="ltr">スタート」</span>を選択します。</div><ul><li dir="ltr">プロフィールの設定へアクセスします。</li><li>ログアウトをタップしてください。</li></ul><div><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNDQ1MTM3ODAsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.E2fztJJOzZT47yOntsF5sCO6nmigFLmClHTqRPzi-f0" data-id="31044513780"></div><div dir="ltr"><span class="" dir="ltr" data-removeat="true" data-fr-verified="true">​</span><br>2.「次へ」をタップしていくつかの質問を答えた後、「進行状況を保存するにはアカウントを作成してください」とのページが表示します。このページで、ELSA<span dir="ltr">でサインアップしたことがないメールアドレス</span><span dir="ltr">、または&nbsp;Facebook、またはApple ID（iOS 端末のみ）</span>で新しいアカウントを登録してください。</div><div><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNTM2MDU0MzQsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.PTn11pq9i63VKTDoVv8rkAuoORf0vxdVa8HwbAboETg" data-id="31053605434"></div><div><span dir="ltr">&nbsp;</span></div><div dir="ltr">３．新しいアカウントを作成した後、プロフィールのタブにELSA会員のステータスをご確認いただけます。</div><div><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNTM2MDU0MzMsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.KeJu7z7hbQnbk8A72AhKswrAQ5fs1TVrf9wJMNyBFRg" width="184" height="347" data-id="31053605433"></div>'
                        },
                        {
                            question: 'アカウントを削除する方法は？',
                            answer: '<p>アカウントを削除する前に、アカウントを削除するとELSAでの履歴や学習進捗が削除され、将来的にこの失われたデータを取り戻すことができなくなりますので、ご注意ください。</p><p>ELSAのサブスクリプションを使用している場合、サブスクリプションの自動更新をキャンセルしてください。</p><ul><li><a href="https://support.apple.com/en-vn/HT202039" rel="noreferrer">こちら</a>をクリックしてAppleのサブスクリプションをキャンセルしてください。</li><li><a href="https://support.google.com/googleplay/answer/7018481?hl=en&amp;co=GENIE.Platform%3DAndroid" target="_blank" rel="noopener noreferrer">こちら</a>をクリックしてGoogleのサブスクリプションをキャンセルしてください。</li><li dir="ltr">ELSAウェブサイト経由でサブスクリプションを登録した場合、<strong>レシート</strong>、またはカードの下4桁をお添付してください。引き続き、ご支援させていただきたく存じます。</li></ul><div dir="ltr"></div><div>アカウントを削除するには、下記のステップに従ってください。<br>１．プロフィールの設定にアクセスします。<br>２．「プロフィールの編集」をタップします。</div><div>３．「お使いのアカウントを削除」をタップしてください。</div><p><img src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNDMwOTgyNTQsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.fXvRtzJQk9bvuT72nGhGX83BF0HopZMDOLkHuMfp7kc"></p><p>問題がある場合、support@elsanow.ioまでお問い合わせください。</p>'
                        },
                        {
                            question: 'アカウントを変更する方法（Apple ID/Facebookからメールに、別のメールに）',
                            answer: '<p><strong>１．Facebookからメールへの変更：</strong>ユーザID、新しいメール（ELSAで以前使用したことのないもの）と支払いの受領書を添えて、support@elsanow.io にリクエストを送信してください。</p><p><strong>２．Apple IDからメールへの変更：</strong>ユーザID、新しいメール（ELSAで以前使用したことのないもの）と支払いの受領書を添えて、support@elsanow.io にリクエストを送信してください。</p><p><strong><span dir="ltr">※ユ―ザーIDをコピーする方法：</span><span dir="ltr">&nbsp;</span></strong></p><p><span dir="ltr">1.　「プロフィール」の設定のページに移動します。</span></p><p><span dir="ltr">2.　「フィードバックと共有」を選択します 。</span></p><p><span dir="ltr">3.　「クリップボードにユーザーIDをコピー」を選択します。</span></p><p><span dir="ltr">4.　メールを開き、ユーザーIDをメールに貼り付けて送信します。</span></p><p><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNDMwMTMxMTQsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.gLq8QSqDUHV9mUfxkiXn9ExdtQp9KHZRzlma5Fl1nPw"></p><p><strong>３．ログインメールアドレスの変更</strong></p><div class="common-div-row"><span dir="ltr">ELSAアカウントのメールアドレスを変更</span><span dir="ltr">するため、以下の手順に従ってください。</span></div><div><p><span dir="ltr">１．[<strong>プロファイルの設定]</strong>で、[<strong>プロファイルの編集</strong>]を選択します。</span></p><div><span dir="ltr">２．[<strong>メールアドレスの編集</strong>]を選択します。</span></div><div><span dir="ltr">３．新しいメールアドレスを入力します。 これは、これまでELSAアカウントの作成に使用したことがない新しいメールである必要があることに注意してください。 セキュリティ手順として、ELSAアカウントのパスワードも入力する必要があります。 次に、[完了]を押します。</span></div><p><span dir="ltr"><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNDI0MzAzMDIsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.Bvm9hGraA2ea3NWmmH-7n4sLI0aL4kGbSmm4KP4b2Go" data-id="31042430302"></span></p></div><p>また、</p><ul><li>メールからFacebookへの変更：メールからFacebookへの切り替えはサポートされていません。</li><li>メールからApple IDへの変更：メールからApple IDへの切り替えはサポートされていません。</li></ul>'
                        }
                    ]
                },
                {
                    name: 'お支払いに関する情報',
                    faqs: [
                        {
                            question: 'サブスクリプションをキャンセルスる方法',
                            answer: '<div><span dir="ltr"><strong>ケース１：iPhone や iPad でサブスクリプションを解約する方法</strong><br>１．設定 App を開きます。<br>２．自分の名前をタップします。<br>３．「サブスクリプション」をタップします。</span></div><div><span dir="ltr"><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNTQyNjk5NzgsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.uKg9_S91rNPFLbk-4vcgY3Th7QgqvsGVZtRdFmNL8Po" width="163" height="171" data-id="31054269978"></span></div><div><span dir="ltr"><br>４．サブスクリプションをタップします。<br>５．「サブスクリプションをキャンセルする」をタップします 下にスクロールしないと、「サブスクリプションをキャンセルする」ボタンが表示されない場合があります。キャンセルボタンがない場合や、期限切れのメッセージが赤字で表示される場合、そのサブスクリプションは解約済みです。</span></div><div class="common-div-block"><span dir="ltr">詳細な案内を調べるためには</span><a href="https://support.apple.com/ja-jp/HT202039#:~:text=Windows%20%E3%83%91%E3%82%BD%E3%82%B3%E3%83%B3%E3%81%A7%E3%82%B5%E3%83%96%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%97%E3%82%B7%E3%83%A7%E3%83%B3%E3%82%92%E8%A7%A3%E7%B4%84%E3%81%99%E3%82%8B&amp;text=%E3%80%8C%E8%A8%AD%E5%AE%9A%E3%80%8D%E3%82%BB%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%81%BE%E3%81%A7%E3%82%B9%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%AB%E3%81%97,%E3%80%8D%E3%82%92%E3%82%AF%E3%83%AA%E3%83%83%E3%82%AF%E3%81%97%E3%81%BE%E3%81%99%E3%80%82%E3%80%8C" target="_blank" rel="noopener noreferrer"><span dir="ltr"><strong>こちら</strong></span></a><span dir="ltr">をクリックできます。</span></div><div><span dir="ltr"><strong>P/S：</strong></span></div><div><span dir="ltr">複数のApple IDをお持ちの場合は、それぞれのアカウントでサブスクリプションをご確認いただくことがおすすめです。</span></div><div class="common-div-block"><span dir="ltr">Appleの連絡先は</span><a href="https://www.apple.com/jp/contact/" target="_blank" rel="noopener noreferrer"><span dir="ltr"><strong>こちら</strong></span></a><span dir="ltr">です。</span></div><div><strong>ケース２：Android　<span dir="ltr">Google Play</span>&nbsp;経由でサブスクリプションを登録しました</strong></div><div><ol><li dir="ltr">定期購入にアクセスします。<ol><li>Google Play アプリ&nbsp;<img class="fr-fic fr-dii icon" title="Google Play" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwMzYwMDUyMDksImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.uEOGazMB4Dx_t4S5cNoZ0yP49emLFpjGQPZzq0vHWIE" alt="Google Play" width="auto" height="18" data-id="31036005209">&nbsp;を開きます。</li><li>右上のプロフィール アイコンをタップします。</li><li dir="ltr">[お支払いと定期購入]&nbsp;<img class="fr-fic fr-dii icon" title="and then" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwMzYwMDUyMDgsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.04CRzY_bVZ1cc53-JzFerTZQ4QHfUQ-DTgM_IxPdp4Q" alt="and then" width="18" height="18" data-id="31036005208">&nbsp;[定期購入] をタップします。</li></ol></li><li dir="ltr">[定期購入] にある定期購入のリストで、有効期限が切れた定期購入や、お支払い方法が承認されていない定期購入がないか確認します。</li></ol><div>詳しくは<a href="https://support.google.com/googleplay/answer/7018481?hl=ja&amp;co=GENIE.Platform%3DAndroid" target="_blank" rel="noopener noreferrer">ここ</a><span dir="ltr">をご覧ください。</span></div></div><div><strong>ケース３：ELSAのウェブサイト経由でサブスクリプション</strong></div><div><p>ELSASPEAK.COMのウェブサイトからクレジットカード/デビットカードを支払い方法として使用したサブスクリプション/トライアルにのみこの指示が適用されます。</p><p>オプション1：リンクをクリックして、ELSASアカウントのメールを追加してください。<a href="https://billing.stripe.com/p/login/eVa3gjez0dBDcykcMM" target="_blank">https://billing.stripe.com/p/login/eVa3gjez0dBDcykcMM</a></p><p>そこで、顧客ポータルにログインするためのメールが届きます。そこからサブスクリプションを管理できます。アクティブなサブスクリプションがある場合は、ELSASアカウントの正確なメールを使用してください。</p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2024/02/Stripe-cancel-1024x501.png" width="407" height="199"></p><p>オプション2：ELSASの領収書からキャンセル：ELSASの領収書を開き（あなたのメールELSASアカウントに送信されたもの）、キャンセルするための「サブスクリプションを管理」ボタンをクリックします。</p><p><img class="" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNTQ5MzM0NTQsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.k0A3WV9UyD0icSQuQ1XtoBgT7sgke-A0dYt5A9Iir74" width="343" height="182"></p><p>キャンセルに問題がある場合は、support@elsanow.io までご連絡ください。以下の情報を提供してください：サブスクリプションに使用されたクレジットカード/デビットカードの下４桁、カードオーナーの名前、および領収書など。</p></div>'
                        },
                        {
                            question: '返金リクエストを送信する方法',
                            answer: '<div><span dir="ltr"><strong dir="ltr">ケース１：</strong>Apple経由でのサブスクリプション</span></div><div class="common-div-col">（Appleは購入日から６０日間以内で返金対応です。）<a dir="ltr" href="https://idmsa.apple.com/signin?rv=0&amp;path=%2F__logged_in%2Freportaproblem.apple.com&amp;appIdKey=20379f32034f8867d352666ff2904d2152d5ff6843ee2db5ab5df863c14b1aef&amp;language=JP-JA" target="_blank" rel="noopener noreferrer">１．reportaproblem.apple.com にアクセスします。</a>２．Apple ID とパスワードでサインインします。（こちらはELSA-PROを購入したApple IDである必要があります）<br>３．「ご希望の項目を選択してください」をタップまたはクリックします。<br>４．「返金をリクエストする」を選択します。<br>５．返金を希望する理由を選択し、「次へ」を選択します。<br>６．ELSAアイテムを選択し (複数選択可)、「送信」を選択します。</div><div><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwMzM2MDAzODUsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.5oRLrM5_0yivt_Sg8Aqss2akL2Aqqhc1fUd0ek0tHYU" height="374px" data-id="31033600385" data-height="374"><p></p></div><div>Appleがリクエストを確認して応答するまでに48時間かかります。したがって、Appleからのさらに詳しい情報がある確認メールをお待ちください。</div><div>注：</div><div class="common-div-row">※<span style="color: #000000;">Appleが返金リクエストを受け入れて返金した後、サブスクリプションは自動的にキャンセルされますのでご安心ください。</span></div><div class="common-div-block">※払い戻しを確認した後、Appleアカウントにリンクされている支払い方法によって異なるため、すぐにアカウントにお金が入られない場合がございます。&nbsp;<a href="https://support.apple.com/en-us/HT210904" target="_blank" rel="noopener noreferrer">ここ</a><span dir="ltr">をクリックし、いつ返金されるかを確認してください。</span></div><div><span dir="ltr"><strong>ケース２：</strong>Google Play経由でのサブスクリプション</span></div><div>（Google Playは購入日から２日間以内で返金対応です。）</div><div class="common-div-block">１．<a href="https://support.google.com/googleplay/answer/2479637?hl=ja" target="_blank" rel="noopener noreferrer">こちら</a>をクリックしてください。</div><div>２．払い戻しをリクエストのボタンをタップして画面の案内に従ってGoogle Playへ返金リクエストを出してください。</div><div><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNDE3NDUzMTgsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.Y4AZ-AWjpIrX7tn_r0PTltBqPUWO4z6Q0HZkMBX5PhQ" data-id="31041745318"></div><div><span dir="ltr"><strong>ケース３</strong>：ELSAウェブサイト経由でのサブスクリプション</span></div><div>（ELSAは購入日から７日間以内で返金対応です。）</div><div dir="ltr">レシートとユーザーIDをsupport@elsanow.ioまでご連絡ください。</div><div dir="ltr">レシートが見当たらない場合、クレジットカード/デビットカードの下４桁、カードオーナーの名前をご提供ください。</div><div><div>ユ―ザーIDをコピーする方法：</div><div><img class="fr-fic fr-dii" src="https://attachment.freshdesk.com/inline/attachment?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6MzEwNDMwMTMxMTQsImRvbWFpbiI6ImVsc2Fub3cuZnJlc2hkZXNrLmNvbSIsImFjY291bnRfaWQiOjY0MDA4OX0.gLq8QSqDUHV9mUfxkiXn9ExdtQp9KHZRzlma5Fl1nPw" data-id="31043013114"></div></div>'
                        }
                    ]
                },
                {
                    name: '機能',
                    faqs: [
                        {
                            question: '診断テスト',
                            answer: '<p><iframe title="ELSA Speak Introduction: Assessment Test" width="500" height="281" src="https://www.youtube.com/embed/a3syep4SPBs?list=PLR8MMrXrJhyERE6bHI9fWf44ivz3sDYZv&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="59712987" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: 'トピック',
                            answer: '<p><iframe title="ELSA Speak Introduction: Topics" width="500" height="281" src="https://www.youtube.com/embed/L4SUl_onyNI?list=PLR8MMrXrJhyERE6bHI9fWf44ivz3sDYZv&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="6486366" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: 'スキル',
                            answer: '<p><iframe title="ELSA Speak Introduction: Skills - Planets" width="500" height="281" src="https://www.youtube.com/embed/Uu6Ao17llcg?list=PLR8MMrXrJhyERE6bHI9fWf44ivz3sDYZv&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="482563550" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: 'コーチ',
                            answer: '<p><iframe title="ELSA Speak Introduction: Coach" width="500" height="281" src="https://www.youtube.com/embed/FOQgHsfV1J4?list=PLR8MMrXrJhyERE6bHI9fWf44ivz3sDYZv&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="42393141" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: '「証明書をもらう」コース',
                            answer: '<p><iframe title="ELSA Speak Introduction: Certificate courses" width="500" height="281" src="https://www.youtube.com/embed/HgXtEDvbSks?list=PLR8MMrXrJhyERE6bHI9fWf44ivz3sDYZv&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="842787939" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: '発音を改善する',
                            answer: '<p><iframe title="ELSA Speak Introduction: Improve Pronunciation" width="500" height="281" src="https://www.youtube.com/embed/te2wyowfifE?list=PLR8MMrXrJhyERE6bHI9fWf44ivz3sDYZv&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="45995812" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: '辞書',
                            answer: '<p><iframe title="ELSA Speak Introduction: Dictionary" width="500" height="281" src="https://www.youtube.com/embed/icu3ssWZ9gc?list=PLR8MMrXrJhyERE6bHI9fWf44ivz3sDYZv&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="242595182" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: '単語帳',
                            answer: '<p><iframe title="ELSA Speak Introduction: Study Sets" width="500" height="281" src="https://www.youtube.com/embed/Ae1o56soQxo?list=PLR8MMrXrJhyERE6bHI9fWf44ivz3sDYZv&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="812039015" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: '学習モード',
                            answer: '<p>現在、発音と会話のレッスンには2つの学習モードがあります。</p><p>通常のフィードバック：ELSAは下線部の正確さを評価し、点数をつけて学習者が特定の音や音のグループを練習するように案内します。</p><p><img class="" src="https://lh3.googleusercontent.com/SmuTDDF1PhXJIo1lv1hpVknLGAtmtuQzK3qF0xYz8kiXNO3f1SC4lgKpaBADxowAAUYFkIGyHXRpUxKnR80WTyqKJ7RKoXRkvIgTW11nctGTrAOjTFV0Qs_o4U7WS5EwZQCmgGgp" width="156" height="279"></p><p>高度なフィードバック：評価システムは単語の発音全体を分析し、評価するので、生徒はどの部分が間違っているかを特定できます。</p><p><img class="" src="https://lh6.googleusercontent.com/9wkDPKLzoy-M9jSNTF8IZpOrh3gUWVBs_vDN2OIHC3NKiUzsmCZCtejAzbiSfdQwtwsAQkvjIFGbsOvEgapRIxfmmW9v8xAWAVrkM5PtyO7kaKpr7SQm-dbNg_SF9TPMm2PjXW44" width="164" height="295"></p><p>間違った発音の単語をクリックすると、詳細なフィードバックが表示され、どのように修正すればよいかを学ぶことができます。</p>'
                        },
                        {
                            question: 'リーダーボード',
                            answer: '<p>リーダーボードは、練習する際によりモチベーションが高まるのを助け、世界中の他の学習者と競い合って一緒に向上することができます。</p><p>リーダーボードには10つの異なる階層（リーグ）があります。リーダーボードに参加すると、すべてのユーザーはTier 1から始め、Tier 10で終了します。</p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2023/05/image.png" width="299" height="219"></p><p>リーダーボードは毎週実施され、日曜日の23:59（GTM+7）にリセットされます。リセット後、各ユーザーは新しい階層に昇進したり、同じ階層に留まったり、下の階層に降格したりすることができます。</p><p>毎週、ユーザーは常にポイントとランクがない状態から始めます。エントリー条件は、週に少なくとも1つのレッスンを完了することです。アプリ内の任意のレッスンを選択して競争を始めます。週のポイントは、各レッスンを完了すると更新されます。</p><p><strong>ポイントを獲得する方法は？</strong></p><p>1. レッスンを完了する：<br>1つ星 = 5ポイント<br>ユーザーはレッスンを初めて完了した = 5ポイント。<br>1つのレッスンの最大ポイント数は20です<br>1週間以内に同じレッスンを再生すると、ユーザーが前回のスターのスコアを上回る場合にのみポイントが付与されます。ユーザーは、獲得した追加のスターごとに5ポイントを受け取ります。<br>毎週のリーダーボードが終了した後、ユーザーは翌週の追加ポイントを獲得するためにすべてのレッスンを再生することができます。</p><p><strong>2. 連続勉強日：</strong></p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2022/12/81907831-2041-4ce3-b289-c6f3eb3d8323.png" width="210" height="165"></p><p>1日目に5ポイント<br>2日目に10ポイント<br>3日目に15ポイント<br>4日目に20ポイント<br>5日目に25ポイント<br>6日目に30ポイント<br>7日以上は50ポイント（最大到達、ユーザーは7日以上の連続で50ポイントを獲得します）</p><p><strong>3. デイリーゴール：</strong></p><p>10分間で50ポイント<br>15分間で75ポイント<br>20分間で100ポイント</p><p><strong>毎週の競争が終了した後：</strong>毎週の競争が終了すると、ユーザーは結果に応じて上の階層に昇進したり、下の階層に降格したり、同じ階層に留まったりします。</p><p>昇進/降格は、週の競争が終了した時点ですべてのユーザーに対して同時に発生します。</p><ul><li>上位5人のユーザーは上位リーグにランクアップします。</li><li>6位から25位のポジションは、プレイしたリーグに留まります。</li><li>最下位の5人のユーザーは下位リーグに降格します。</li></ul><p><strong>リーダーボードを無効にする方法：</strong></p><p>プロフィール設定に移動します &gt; 学習と音声設定 &gt; 競技モードをオフにします。</p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2022/04/Leaderboard.png" width="201" height="437"></p>'
                        }
                    ]
                },
                {
                    name: '学習コツ',
                    faqs: [
                        {
                            question: 'ELSA Speakを活用する方法？',
                            answer: '<p><iframe title="How to use ELSA Speak App" width="500" height="281" src="https://www.youtube.com/embed/9OozqlDGrjo?feature=oembed&amp;enablejsapi=1&amp;origin=https%3A%2F%2Felsaspeak.com" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen="" data-gtm-yt-inspected-6="true" data-gtm-yt-inspected-107="true" data-gtm-yt-inspected-112="true" data-gtm-yt-inspected-117="true" data-gtm-yt-inspected-122="true" data-gtm-yt-inspected-128="true" data-gtm-yt-inspected-133="true" data-gtm-yt-inspected-9629632_109="true" id="607116431" data-gtm-yt-inspected-9629632_111="true" data-gtm-yt-inspected-9629632_113="true" data-gtm-yt-inspected-9629632_115="true" data-gtm-yt-inspected-9629632_117="true" data-gtm-yt-inspected-9629632_207="true" data-gtm-yt-inspected-9629632_208="true" data-gtm-yt-inspected-9629632_209="true" data-gtm-yt-inspected-9629632_210="true" data-gtm-yt-inspected-9629632_226="true" data-gtm-yt-inspected-9629632_227="true" data-gtm-yt-inspected-9629632_228="true" data-gtm-yt-inspected-9629632_229="true" data-gtm-yt-inspected-9629632_230="true" data-gtm-yt-inspected-9629632_241="true" data-gtm-yt-inspected-9629632_242="true" data-gtm-yt-inspected-9629632_243="true" data-gtm-yt-inspected-9629632_244="true" data-gtm-yt-inspected-9629632_245="true" data-gtm-yt-inspected-9629632_246="true" data-gtm-yt-inspected-9629632_247="true" data-gtm-yt-inspected-9629632_248="true" data-gtm-yt-inspected-9629632_249="true" data-gtm-yt-inspected-9629632_250="true" data-gtm-yt-inspected-9629632_326="true" data-gtm-yt-inspected-9629632_327="true" data-gtm-yt-inspected-9629632_328="true" data-gtm-yt-inspected-9629632_329="true" data-gtm-yt-inspected-9629632_330="true"></iframe></p>'
                        },
                        {
                            question: 'ELSAのIPA転写について',
                            answer: '<p>Q: ELSAのIPA転写は、お気に入りのオンライン辞書で見つけるものとは異なります。ELSAはIPAに真剣ですか？</p><p>A: はい、真剣に取り組んでいます！ただし、異なる辞書やオンライン情報源には、同様に妥当だがわずかに異なる編集上の選好があることがよくあります。私たちはユーザーのために転写をできるだけシンプルに保ちつつ、主要な参照辞書と整合性を取ろうとしています。以下は、編集上の違いが最も顕著に現れる5つの領域です。</p><p>1. 予測可能な母音の長さ<br>英語の母音の長さ（または持続時間）は予測可能です。たとえば、/i/は常に長いですが、/ɪ/は常に短いです。その結果、一部の辞書は母音の長さを表さないことがあります。そうでない場合は、記号/ː/で表されます。簡便さのため、ELSAは母音の長さを表しません。</p><p><img src="https://elsaspeak.com/wp-content/uploads/2023/06/image-9.png"></p><p>2. 予測可能な変種<br>シュワは予測可能な文脈でしばしば省略されます。一部の辞書はこれらの単語をシュワを使って表現することを好む一方、他の辞書はシュワなしのバージョンを好むことがあります。ELSAはシュワを使った転写を使用しますが、常に両方の変種を受け入れます。</p><p><img src="https://elsaspeak.com/wp-content/uploads/2023/06/image-16.png"></p><p>3. 狭い転写<br>一部の人気オンラインソース（Wiktionaryなど）では、IPAの記号を修飾する追加の小さな記号が見つかるかもしれません。これらは言語病理学者、言語学者などが音の発音に関する追加の詳細を提供するために使用されます。辞書は通常これらを使用しないため、ELSAも同様です。</p><p><img src="https://elsaspeak.com/wp-content/uploads/2023/06/image-15.png"></p><p>4. /r/の場合<br>英語の「R」の音の正確なIPA記号は/ɹ/です。一部のオンラインソースでこの記号に出会うことがありますが、通常、辞書は便宜上通常の文字「r」を使用します。ELSAも同様です。</p><p><img src="https://elsaspeak.com/wp-content/uploads/2023/06/image-12.png"></p><p>5. 米国以外の英語の記号<br>参照しているソースが「R」の発音を表すためにシュワを使用する場合、それらはおそらくイギリス英語に焦点を当てています。同じことが「hot」のような単語で/sɒ/という記号を見る場合もあります。現時点では、ELSAはこれらの記号をサポートしておらず、米国英語の発音を表すもののみをサポートしています。</p><p><img src="https://elsaspeak.com/wp-content/uploads/2023/06/image-14.png"></p>'
                        },
                        {
                            question: '全てのレッスンが完了したらどうすればいいですか？',
                            answer: '<p>スキル/トピックス ページでのレッスンを完了した後、以下の方法で学習を継続できます：</p><p>1. 80%未満のプラネット（または3つ星以下のレッスン）を見つけて、以前に示された音を練習することができます。</p><p>2. 「トピックス」に移動して、仕事や生活に関連するトピックを検索して復習し、日常会話で実際に応用できる話し方に慣れることができます。</p><p>3. プロフィールページ =&gt; 進捗 =&gt; 評価スコア =&gt; テストをやり直して、評価テストを再受験することができます。</p><p>ELSAは新しいコンテンツを2週間から4週間ごとに更新します（ステージによってスケジュールが異なります）。新しいトピックは左上に「NEW」とラベルされ、最新のコンテンツについての情報を得るために「トピッス」セクションに移動することができます！</p>'
                        },
                        {
                            question: 'ELSAを他の言語を学ぶために使うことはできますか？',
                            answer: '<p>ELSAの使命は、すべての人々が自信を持って外国語を話すのを助けることであり、これにより人々がより良い人生とキャリアの機会を得るのに役立ちます。ただし、現時点では、ELSAは英語学習サービスの開発に焦点を当てており、将来的には他の言語のレッスンを開発する可能性があります。</p>'
                        },
                        {
                            question: 'ELSAは新しいレッスンを更新しましたか？',
                            answer: '<p>ELSAは、毎2週間から4週間ごとに新しいコンテンツを更新します（スケジュールは年度によって異なります）。新しいトピックは左上に「NEW」とラベルされます。定期的にログインして、「トピックス」セクションを確認し、より新しい更新されたトピックをフォローしてください。</p>'
                        },
                        {
                            question: 'ELSAでの練習に最適な条件は何ですか？',
                            answer: '<p>ELSAの発音を明確に聞くことができ、声を正確に録音するためには、以下の条件で練習することをお勧めします：</p><p>静かな環境<br>強力で安定した3G/4G/Wi-Fi接続（25-80 Mbps）<br>Bluetoothオーディオデバイスは、中断や切断のリスクがあるため避けてください。</p>'
                        },
                        {
                            question: 'ELSAを使って学ぶ方法は？',
                            answer: '<p>それぞれの人には効果的な学習方法がありますが、ELSAのA.I.技術を最適化するのに最も効果的と考えられる方法は以下の通りです：</p><p>１．「診断テスト」を受けて、カスタマイズされたレッスンプランを作成します。<br>２．ELSAと定期的に学習し、1日10分間で十分です！<br>３．ホーム画面に行って、パーソナライズされた毎日のレッスンを練習します。<br>４．メイン画面（学習タブのスキル機能）で「次へ」ボタンをタップして、レッスンプランに従います。システムはあなたの学習計画の次のレッスンに案内します。（毎日学習するようELSAにリマインダーをオンにするために、プロフィール→学習と音声設定→「毎日のリマインダー」をオンにするのを忘れないでください）<br>５．辞書に行って、カリキュラム外の単語で発音を練習します。学びたい単語をタイプ/話す/スキャンして、発音し、即座のフィードバックを得ます！</p>'
                        },
                        {
                            question: '私は初心者ですが、ELSAで勉強できますか？',
                            answer: '<p>言語学の専門家によると、適切な発音は言語学習の基盤です。そのため、言語を始めたばかりのユーザーは、ELSAを使って英語学習を始めるのに特に役立つと考えられます。英語学習者の80％が文法に焦点を当て、かなりうまくやっていますが、発音が標準的ではないため、ネイティブスピーカーとのコミュニケーションは学習者の間で依然として大きな恐れと問題です。</p><p>さらに、ELSAのレッスンは易しいものから難しいものまでレベル分けされています。さまざまなトピックや分野がありますので、初心者の方でもELSAで自由に勉強できます！</p><p>もし英語を話したことがない場合は、基本的な文法のクラスを受講し、同時にELSAアプリで発音の練習をすることをお勧めします。</p>'
                        },
                        {
                            question: 'ディスプレイ言語を変更し、翻訳を有効にする方法は？',
                            answer: '<p>プロフィールに移動→プロフィールを編集→母国語→希望の言語を選択します。</p><p><img class="" src="https://elsaspeak.com/wp-content/uploads/2023/06/Mother-tongue-EN-1-1024x733.png" width="519" height="372"></p><p>ディスプレイ言語は、アプリが表示される言語を決定します。</p><p>母国語は、レッスンの翻訳を決定します。</p><p>現在、アプリは以下の言語をサポートしています。</p><p>ベトナム語<br>日本語<br>スペイン語<br>ポルトガル語（ブラジル）<br>韓国語<br>タイ語<br>ヒンディー語<br>インドネシア語<br>フランス語<br>英語</p>'
                        },
                        {
                            question: '毎日のリマインダーを設定する方法は？',
                            answer: '<p>プロフィールページの設定に移動するだけです→学習と音声設定→「毎日のリマインダー」をオンにします→ELSAを使用する時間を選択し、アプリは選択した時間に毎日通知を送信して、勉強を思い出させます。この方法で、ELSAは定期的に勉強するのを手伝い、より良い進歩を遂げることができます。</p><p><img src="https://elsaspeak.com/wp-content/uploads/2023/06/Set-daily-reminder-EN-1-1024x736.png"></p>'
                        }
                    ]
                }
            ],
            currentCategoryIndex: 0,
            expandedIndex: -1,
            faqOffsetTops: [],
        }
    },
    mounted() {
        this.categories[this.currentCategoryIndex].faqs.forEach((item, index) => {
            this.$nextTick(() => {
                this.faqOffsetTops[index] = this.$refs.faq[index].offsetTop;
            });
        });
    },
    methods: {
        showCategory(currentIndex) {
            this.expandedIndex = -1;
            this.currentCategoryIndex = currentIndex;
            this.categories[currentIndex].faqs.forEach((item, index) => {
                this.$nextTick(() => {
                    this.faqOffsetTops[index] = this.$refs.faq[index].offsetTop;
                });
            });
        },
        toggleExpand(index) {
            if (this.expandedIndex !== index) {
                setTimeout(() => {
                    window.scrollTo({
                        top: this.faqOffsetTops[index] - 120,
                        behavior: 'smooth',
                    });
                }, 50);
            }
            this.expandedIndex = this.expandedIndex === index ? -1 : index;
        },
        getAnswerStyle(index) {
            return {
                display: this.expandedIndex === index ? "flex" : "none",
            };
        }
    }
}
</script>

<style>
    .answer-container {
        flex-direction: column;
        row-gap: 12px;
        display: none;
    }
    .answer-container > div {
        display: flex;
        flex-direction: column;
        row-gap: 12px;
    }
    .answer-container > *,
    .answer-container li {
        font-weight: 400;
        font-size: 14px;
        line-height: 21px;
        color: var(--gray-700);
    }
    .answer-container strong {
        font-weight: 600;
    }
    .answer-container img,
    .answer-container iframe {
        margin: 0 auto;
        max-width: 100% !important;
    }
    .answer-container ul {
        padding-left: 46px;
        list-style: disc;
        margin-top: -12px;
    }
    .answer-container ol {
        list-style: decimal;
        margin-left: 23px;
    }
    .answer-container .icon {
        display: inline;
        max-height: 24px;
    }
    .no-scrollbar::-webkit-scrollbar {
        display: none;
    }

    .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
    .answer-container a:hover {
        color: var(--primary-blue);
    }
    br + img {
        margin-top: 12px !important;
        margin-bottom: 12px !important;
    }
    .answer-container .common-div-col {
        flex-direction: column !important;
        gap: 0 !important;
    }
    .answer-container .common-div-row {
        flex-direction: row !important;
        gap: 0 !important;
    }
    .answer-container .common-div-block {
        display: block;
    }
    .answer-container .common-image {
        margin-top: 12px;
        margin-bottom: 12px;
    }
</style>