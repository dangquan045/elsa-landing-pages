<template>
    <div>
        <div class="bg-blue-700">
            <CommonContainer>
                <div class="flex lg:flex-row text-white">
                    <div class="w-full">
                        <div :class="[
                            'mt-[32px] ',
                            'lg:flex lg:flex-row xl:justify-between lg:gap-x-[10px] xl:gap-x-[74px] lg:mb-[48px]',
                            'flex-col'
                        ]">
                            <div class="flex flex-col gap-y-[24px] xmd:w-full lg:max-w-[450px] xl:max-w-[555px]">
                                <div class="flex">
                                    <img data-not-lazy :src="logoUrl" alt="footer-logo-school" />
                                </div>
                                <div class="flex flex-col gap-y-[15px]">
                                    <div class="flex gap-3 text-sm/[14px] items-center">
                                        <img :class="[
                                            'lg:w-[20px] lg:h-[20px]'
                                        ]" data-not-lazy src="@/assets/images/landing/school/footer/icon-mail.svg"
                                            alt="icon-mail" />
                                        <p class="hover:text-yellow-300"><a :href="mailtoLink">{{ elsa.mail }}</a></p>
                                    </div>
                                    <div class="lg:w-[80%]">
                                        <div class="flex items-start gap-3">
                                            <img :class="[
                                                'lg:w-[20px] lg:h-[20px]'
                                            ]" data-not-lazy
                                                src="@/assets/images/landing/school/footer/icon-location.svg"
                                                alt="icon-location" />
                                            <div class="text-sm/[14px] flex flex-col">
                                                <p :class="[
                                                    'leading-[20px]'
                                                ]">{{ elsa.nameCompany }}</p>
                                                <p class="leading-[20px] xl:whitespace-nowrap hover:text-yellow-300">
                                                    <a :href="googleMapsLinkJapanese" target="_blank">{{
                                                        elsa.addressJapanese }}
                                                    </a>
                                                </p>
                                                <p class="leading-[20px] xl:whitespace-nowrap hover:text-yellow-300">
                                                    <a :href="googleMapsLinkEnglish" target="_blank">{{
                                                        elsa.addressEnglish }}
                                                    </a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div :class="['flex', 'flex-col gap-y-[40px]',
                                'lg:w-[45%] lg:flex-row lg:justify-between lg:mt-0 lg:gap-x-[50px] xl:gap-x-[73px]',
                                'mt-[40px]'
                            ]">
                                <div :class="[
                                    'flex flex-col gap-y-[24px]'
                                ]">
                                    <p :class="[
                                        'title font-semibold whitespace-nowrap',
                                        'text-[20px]  leading-[32px]'
                                    ]">{{ customerHelpInfo.title }}</p>
                                    <p :class="['text-[16px] hover:text-yellow-300']"><a :href="faqsLink">{{
                                        customerHelpInfo.faqs
                                            }}</a></p>
                                </div>
                                <div class="flex flex-col gap-y-[24px]">
                                    <div>
                                        <p :class="[
                                            'title font-semibold whitespace-nowrap',
                                            'text-[20px]'
                                        ]">{{ download.title }}</p>
                                    </div>
                                    <div :class="['w-fit']">
                                        <div class="flex gap-x-[12px]">
                                            <img class="cursor-pointer" data-not-lazy
                                                src="@/assets/images/landing/school/footer/image-app-store.svg"
                                                alt="Image app store"
                                                @click="openDownloadModal(app.appStore.ImageUrl, app.appStore.link)">
                                            <img class="cursor-pointer" data-not-lazy
                                                src="@/assets/images/landing/school/footer/image-ch-play.svg"
                                                alt="Image ch play"
                                                @click="openDownloadModal(app.chPlay.ImageUrl, app.chPlay.link)">
                                        </div>
                                        <a :href="productHuntLink" target="_blank">
                                            <img data-not-lazy class="mt-[20px]"
                                                src="@/assets/images/landing/school/footer/image-product-hunt.svg"
                                                alt="Image product hunt">
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div :class="[
                    'flex justify-center h-auto w-full',
                ]">
                    <div :class="['block my-[40px]', 'lg:hidden']">
                        <div :class="['flex gap-6 items-center']">
                            <a v-for="(elsaLink, index) in elsaLinks" :key="index" :href="elsaLink.href"
                                target="_blank">
                                <img data-not-lazy :src="elsaLink.src" :alt="elsaLink.alt">
                            </a>
                        </div>
                    </div>
                </div>
            </CommonContainer>
        </div>
        <div class="bg-blue-900 text-white w-full h-[52px] flex content-center">
            <CommonContainer>
                <div :class="[
                    'flex h-auto w-full',
                    'lg:justify-between text-[14px]',
                    'justify-center'
                ]">
                    <div>
                        {{ copyrightNotice }}
                    </div>
                    <div :class="['hidden', 'lg:block']">
                        <div :class="['lg:flex lg:gap-6 lg:items-end']">
                            <a v-for="(elsaLink, index) in elsaLinks" :key="index" :href="elsaLink.href"
                                target="_blank">
                                <img data-not-lazy :src="elsaLink.src" :alt="elsaLink.alt">
                            </a>
                        </div>
                    </div>
                </div>
            </CommonContainer>
        </div>
        <DownloadModal :qr-image="qrUrl" :is-open="isOpenDownLoadModal" @close="closeDownloadModal" />
    </div>
</template>
<script>
import DownloadModal from '../DownloadModal.vue';
import CommonContainer from './CommonContainer.vue';
export default {
    components: {
        CommonContainer,
        DownloadModal
    },
    props: {
        logoUrl: {
            type: String,
            default: '',
            require: true
        }
    },
    data() {
        return {
            elsa: {
                mail: 'cojp@elsanow.io',
                nameCompany: 'ＥＬＳＡ　Ｊａｐａｎ合同会社',
                addressJapanese: '東京都渋谷区千駄ヶ谷５丁目２７番５号リンクスクエア新宿１６ＦELSA Japan G.K.',
                addressEnglish: '5 Chome-27-5 Sendagaya, Link Square Shinjuku 16F, Shibuya City, Tokyo, Japan 151-0051'
            },
            customerHelpInfo: {
                title: 'カスタマーヘルプ',
                faqs: 'FAQs'
            },
            download: {
                title: 'アプリダウンロード',
            },
            copyrightNotice: '著作権 © 2024ELSA, 無断複製禁止',
            elsaLinks:
                [
                    {
                        src: require('@/assets/images/landing/school/footer/icon-facebook.svg'),
                        href: 'https://www.facebook.com/elsaspeak/',
                        alt: 'facebook-logo'
                    },
                    {
                        src: require('@/assets/images/landing/school/footer/icon-instagram.svg'),
                        href: 'https://www.instagram.com/elsa_speak/',
                        alt: 'instagram-logo'
                    },
                    {
                        src: require('@/assets/images/landing/school/footer/icon-xcorp.svg'),
                        href: 'https://x.com/elsa_speak?lang=ja',
                        alt: 'xcorp-logo'
                    },
                    {
                        src: require('@/assets/images/landing/school/footer/icon-youtube.svg'),
                        href: 'https://www.youtube.com/channel/UC-ytFRrtZ2s3xASXa47VDiQ',
                        alt: 'youtube-logo'
                    },
                    {
                        src: require('@/assets/images/landing/school/footer/icon-linkedIn.svg'),
                        href: 'http://links.elsaspeak.io/ls/click?upn=u001.nPKStKcR-2BYH3ZeClr6fYcwEqB82xqUsC-2Fwsuo8STxOTdTwM9iiISkb2MmWyE3dCZSNYaovNEjMIjQbe-2BNo276Q-3D-3DL4O__euCfMz3Re-2BE-2FyCiMxa988NgYlvyQXdeabPIWHryRpLKn17c4uh90gSU2OcP21gg9P9q4j2zl3DdPB0FCH97bLFEuOGBsE2ctW2qUM539aAVSwPPWuKuX812ct7-2BdLkXVSZzrbA8ozJ-2B0c7hJtdTAjCGA2RG4wMFndpgx0teEiPH3aSPXtRfMlvBeApSRrbSPiD-2B7RQkHYhN95CSbUBrlvQ-3D-3D',
                        alt: 'linked-in-logo'
                    }
                ]
            ,
            faqsLink: '/ja/elsa-faqs/homepage',
            productHuntLink: 'https://www.producthunt.com/products/elsa?utm_source=badge-featured&utm_medium=badge#elsa-speech-analyzer',


            isOpenDownLoadModal: false,
            app: {
                appStore: {
                    ImageUrl: require('@/assets/images/landing/download-app-store.webp'),
                    link: 'https://elsaspeak.onelink.me/A06P/3k8z12te'
                },
                chPlay: {
                    ImageUrl: require('@/assets/images/landing/download-ch-play.webp'),
                    link: 'https://elsaspeak.onelink.me/l4WW/48f2a05u'
                }
            },
            qrUrl: require('@/assets/images/landing/download-ch-play.webp'),

            mobileRegex: /mobile|iPad|Android|Tablet/i,
            appStoreUrl: 'https://elsaspeak.onelink.me/A06P/3k8z12te',
            chPlayUrl: 'https://elsaspeak.onelink.me/l4WW/48f2a05u'
        }
    },
    computed: {
        mailtoLink() {
            return `mailto:${this.elsa.mail}`;
        },
        googleMapsLinkJapanese() {
            return `https://www.google.com/maps?q=${encodeURIComponent(this.elsa.addressJapanese)}`;
        },
        googleMapsLinkEnglish() {
            return `https://www.google.com/maps?q=${encodeURIComponent(this.elsa.addressEnglish)}`;
        },
    },
    methods: {
        openDownloadModal(imageUrl, link) {
            const userAgent = navigator.userAgent;
            if (this.mobileRegex.test(userAgent)) {
                window.open(link, '_blank');
            } else {
                this.qrUrl = imageUrl
                this.isOpenDownLoadModal = true
            }
        },
        closeDownloadModal() {
            this.isOpenDownLoadModal = false
        },
    }
}
</script>