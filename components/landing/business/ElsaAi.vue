<template>
    <div class="bg-elseAiBg bg-cover bg-center">
        <CommonContainer>
            <div :class="[
                'flex flex-col items-center relative',
            ]">
                <div :class="[
                    'flex items-center',
                    'w-full pt-10 relative z-10',
                    'lg:flex-row lg:py-10 lg:gap-x-[68px] gap-y-[28px] flex-col'
                ]">
                    <div :class="[
                        'flex flex-col items-center gap-y-[24px]',
                        'w-full lg:gap-y-6 lg:items-start max-w-[590px]'
                    ]">
                        <h2 :class="[
                            'font-extrabold text-white',
                            'lg:text-[48px] lg:leading-[62px] lg:text-left',
                            ' text-[28px] leading-[36px] text-center'
                        ]">{{ title }}</h2>
                        <div :class="['flex flex-col w-full lg:mt-[-16px] items-center lg:items-start']">
                            <p :class="[
                                'font-normal text-white',
                                'lg:text-[16px] lg:leading-[24px] lg:text-left',
                                'text-[14px] leading-[21px] text-center'
                            ]">{{ description }}</p>
                            <p :class="[
                                'font-normal text-white',
                                'lg:text-[16px] lg:leading-[24px] lg:text-left',
                                'text-[14px] leading-[21px] text-center',
                                'max-[375px]:max-w-[330px]'
                            ]">{{ subdescription }}</p>
                        </div>
                        <a :class="[
                            'rounded-[200px] bg-button w-fit cursor-pointer',
                            'px-6 py-4 lg:px-8'
                        ]" :href="ctaUrl" target="_blank">
                            <span :class="[
                                'font-semibold text-white',
                                'text-[16px] leading-[16px] lg:text-[20px] lg:leading-[32px]'
                            ]">{{ ctaText }}</span>
                        </a>
                    </div>
                    <div :class="[
                        'flex-grow aspect-[542/390] rounded-lg overflow-hidden',
                        'sm:max-w-[486px] sm:max-h-[390px] lg:max-w-[542px]'
                    ]">
                        <img class="w-full h-full object-cover"
                            src="@/assets/images/landing/business/elsa-ai/elsa-ai-thumbnail.webp"
                            alt="elsa ai thumbnail" />
                    </div>
                </div>
                <div :class="[
                    'flex flex-col gap-y-6 lg:gap-y-[46px] items-center',
                    'w-full max-w-[1002px]',
                    'lg:pt-[60px] lg:pb-[78px] pt-[50px] pb-[68px]'
                ]">
                    <p :class="[
                        'font-semibold text-white',
                        'lg:text-[48px] lg:leading-[65px] lg:text-left',
                        'text-[32px] leading-[44px] text-center'
                    ]">{{ subtitle }}</p>
                    <div :class="[
                        'flex w-full relative z-10 backdrop-blur-[5px]',
                        'lg:flex-row lg:gap-x-[30px]',
                        'flex-col gap-y-[24px]',
                        'sm:max-w-[486px] lg:max-w-full'
                    ]">
                        <div :class="[
                            'w-full py-7',
                            'bg-opacity-32 rounded-[30px] border border-solid border-white shadow-elsaAiVideo',
                            'flex flex-col gap-y-[8px]',
                            'lg:w-[calc(50%-15px)] '
                        ]">
                            <p :class="[
                                'font-semibold text-white pl-4 lg:pl-9',
                                'text-[24px] leading-[32px]'
                            ]">{{ chooseSituation }}</p>
                            <div v-for="(video, index) in videos" :key="index" :class="[
                                'flex flex-row gap-x-4 py-2 px-4 items-center',
                                'cursor-pointer hover:bg-opacity-33',
                                'lg:px-8',
                                currentVideoIndex === index ? 'bg-opacity-33' : ''
                            ]" @click="showVideo(index)">
                                <div :class="[
                                    'w-[73px] h-[73px]',
                                    'flex-shrink-0 aspect-[1/1]',
                                    'border-[4px] border-solid rounded-2xl shadow-elsaAiVideoThumbnail',
                                    'hover:border-blue-100 overflow-hidden',
                                    'lg:w-[100px] lg:h-[100px]',
                                    currentVideoIndex === index ? 'border-blue-100' : 'border-opacity-18'
                                ]">
                                    <img :class="[
                                        'w-full h-full object-cover'
                                    ]" :src="require(`@/assets/images/landing/business/elsa-ai/${video.thumbnail.url}`)"
                                        :alt="video.thumbnail.alt" />
                                </div>
                                <div :class="['flex flex-col gap-y-1']">
                                    <p :class="[
                                        'font-semibold text-[18px] leading-[24px] text-white whitespace-nowrap',
                                        'lg:text-[20px] lg:leading-[27px]'
                                    ]">{{ video.title }}</p>
                                    <p :ref="'label' + index" :class="[
                                        'font-normal text-[14px] leading-[20px] text-blue-400',
                                        'lg:text-[16px] lg:leading-[22px]'
                                    ]">{{ index === 0 ? clickOnPlayButton : '' }}</p>
                                </div>
                            </div>
                            <div :class="[
                                'mt-3 px-4 lg:px-8',
                            ]">
                                <div ref="downloadElsaAi" :class="[
                                    'rounded-[20px] lg:bg-downloadElseAiBgDesktop bg-downloadElseAiBgMobile bg-cover bg-center',
                                    'py-5 lg:pt-[10px] lg:pb-[9px]',
                                    'flex flex-col items-center gap-y-[12px]',
                                    'lg:flex-row lg:gap-y-0 lg:items-start lg:px-[35px]'
                                ]">
                                    <div :class="[
                                        'font-semibold text-[24px] leading-[24px] text-white',
                                        'w-full max-w-[240px]',
                                    ]">
                                        <p :class="[
                                            'lg:text-left text-center lg:leading-[32px]',
                                        ]">今すぐELSA AIを</p>
                                        <p :class="[
                                            'lg:text-left text-center lg:leading-[32px]',
                                        ]">ダウンロードしよう！</p>
                                    </div>
                                    <img :class="[
                                        'flex-shrink-0 w-[102px] h-[102px] object-cover'
                                    ]" src="@/assets/images/landing/business/elsa-ai/qr-code.webp" alt="qr code" />
                                </div>
                            </div>
                        </div>
                        <div :class="[
                            'w-full aspect-[486/608]',
                            'relative shadow-elsaAiVideo',
                            'lg:w-[calc(50%-15px)] '
                        ]">
                            <video v-for="(video, index) in videos" :key="'video-' + index" :ref="'video' + index"
                                controls="" playsinline="" width="100%" height="auto"
                                :poster="require(`@/assets/images/landing/business/elsa-ai/${video.poster}`)" :class="[
                                    'w-full aspect-[486/608] rounded-[30px] overflow-hidden',
                                    currentVideoIndex === index ? 'block' : 'hidden'
                                ]" @play="handlePlay(index)" @pause="handlePause(index)">
                                <source :src="video.source" type="video/mp4">
                                <track kind="captions"
                                    :src="`/wp-content/themes/theme_lp_b2b/dist/landing/subtitles/${video.subtitle}`"
                                    srclang="ja" label="Japan" default />
                            </video>
                        </div>
                    </div>
                </div>
                <div :class="[
                    'w-[294px] h-[294px] sm:w-[633px] sm:h-[633px]',
                    'absolute top-[138px] left-[-140px] sm:top-[184px] sm:left-[-334px]'
                ]">
                    <img class="h-full w-full object-cover" src="@/assets/images/landing/business/opacity-logo.webp"
                        alt="opacity logo" />
                </div>
                <div :class="[
                    'w-[262px] h-[262px] sm:w-[585px] sm:h-[585px]',
                    'absolute bottom-[-106px] left-[-102px] sm:bottom-[-266px] sm:right-[-350px] sm:left-auto'
                ]">
                    <img class="h-full w-full object-cover" src="@/assets/images/landing/business/opacity-logo.webp"
                        alt="opacity logo" />
                </div>
            </div>
        </CommonContainer>
    </div>
</template>

<script>
import CommonContainer from '../common/layout/CommonContainer.vue';
import { ScreenSizeWidth } from '@/constants/Landing';

export default {
    components: {
        CommonContainer
    },
    data() {
        return {
            title: "プレゼンテーションやミーティングで使える英語力を高めましょう。",
            description: "Speech Analyzer は、AIを活用した英語のスピーキングスキルを向上させるパーソナルコーチです。",
            subdescription: "あなたのスピーチを正確に記録し、すぐにフィードバックを提供します。",
            subtitle: "ELSA AIと英語で会話してみよう！",
            ctaText: "無料トライアルを試してみる",
            ctaUrl: "https://speechanalyzer.elsaspeak.com/?lang=ja",
            chooseSituation: "シチュエーションを選ぶ",
            clickOnPlayButton: "再生ボタンを押してください",
            play: "再生中...",
            videos: [
                {
                    title: "面接対策",
                    thumbnail: {
                        url: "interview-preparation.webp",
                        alt: 'interview preparation'
                    },
                    poster: 'job-interview-poster.webp',
                    source: 'https://d1t11jpd823i7r.cloudfront.net/experience/job-interview.mp4',
                    subtitle: 'job-interview.vtt'
                },
                {
                    title: "セールスパーソンとの会話",
                    thumbnail: {
                        url: "conversation.webp",
                        alt: 'conversation'
                    },
                    poster: 'sales-poster.webp',
                    source: 'https://d1t11jpd823i7r.cloudfront.net/experience/talk-to-a-salesperson.mp4',
                    subtitle: 'talk-to-salesperson.vtt'
                },
                {
                    title: "道を尋ねる",
                    thumbnail: {
                        url: "asking-for-directions.webp",
                        alt: 'asking for directions'
                    },
                    poster: 'directions-poster.webp',
                    source: 'https://d1t11jpd823i7r.cloudfront.net/experience/ask-for-directions.mp4',
                    subtitle: 'ask-for-directions.vtt'
                },
            ],
            currentVideoIndex: 0
        }
    },

    methods: {
        showVideo(index) {
            const video = this.$refs['video' + this.currentVideoIndex][0];
            const prevLabel = this.$refs['label' + this.currentVideoIndex][0];
            if (video && prevLabel) {
                video.pause();
                prevLabel.innerText = "";
            }
            const currentLabel = this.$refs['label' + index][0];
            if (currentLabel) {
                currentLabel.innerText = this.clickOnPlayButton;
            }
            this.currentVideoIndex = index;
            const screenWidth = window.innerWidth;
            const downloadElsaAi = this.$refs.downloadElsaAi;
            if (downloadElsaAi && screenWidth < ScreenSizeWidth.LG) {
                downloadElsaAi.scrollIntoView({ behavior: "smooth" });
            }
        },
        handlePlay(index) {
            const label = this.$refs['label' + index][0];
            if (label) {
                label.innerText = this.play;
            }
        },
        handlePause(index) {
            const label = this.$refs['label' + index][0];
            if (label.innerText === this.play) {
                label.innerText = this.clickOnPlayButton;
            }
        }
    }
}
</script>
<style scoped>
video::cue {
    font-size: 12px;
    line-height: 8px !important;
}
</style>
