<template>
    <CommonContainer custom-class="flex justify-center">
        <div :class="[
            'flex flex-col gap-y-[40px] xl:gap-y-[52px] items-center',
            'lg:py-[64px] py-[40px]',
            'lg:w-full lg:max-w-[896px] xl:max-w-[1080px] mxl:max-w-none',
        ]">
            <div :class="[
                'flex flex-col gap-y-4 xl:gap-y-5 w-full items-center'
            ]">
                <h2 :class="[
                    'font-semibold text-black-900 text-center',
                    'lg:text-[36px] lg:leading-[50px] xl:text-[40px] xl:leading-[54px]',
                    'text-[32px] leading-[44px] '
                ]">{{ title }}</h2>
                <p :class="[
                    'font-medium text-center text-black-500 hidden lg:block',
                    'lg:text-[16px] lg:leading-[22px] xl:text-[17px] xl:leading-[25.5px] ',
                    'text-[14px] leading-[21px]'
                ]">{{ description }}</p>
                <div :class="['max-w-[320px] sm:max-w-none','lg:hidden']">
                    <p :class="[
                        'font-medium text-center text-black-500',
                        'text-[14px] leading-[21px]'
                    ]">{{ mobileDescription }}</p>
                    <p :class="[
                        'font-medium text-center text-black-500',
                        'text-[14px] leading-[21px]',
                    ]">{{ mobileSubdescription }}</p>
                </div>
            </div>
            <div :class="[
                'relative w-full h-[430px] xl:h-[635px]',
                'lg:flex justify-center pt-[82px] xl:pt-[116px]',
                'hidden'
            ]">
                <div :class="[
                    'h-[284px] w-[284px] xl:h-[472.6px] xl:w-[472.6px]',
                    'rounded-full border-[4px] border-dashed border-blue-300',
                    'flex justify-center items-center'
                ]">
                    <div :class="[
                        'h-[202px] w-[202px] xl:h-[338px] xl:w-[338px]'
                    ]">
                        <img :class="[
                            'w-full h-full object-cover'
                        ]" src="@/assets/images/landing/school/why-choose-us/center.webp" alt="center" />
                    </div>
                </div>
                <div :class="[
                    'absolute top-0 left-[50%] translate-x-[-50%]',
                    'flex flex-col-reverse items-center',
                    'w-[420px] xl:w-[492px]',
                    'gap-y-4 xl:gap-y-5'
                ]">
                    <div :class="[
                        'w-[56px] h-[56px] xl:w-[94px] xl:h-[94px]'
                    ]">
                        <img :class="['w-full h-full object-cover']" :src="firstReason.icon.url"
                            :alt="firstReason.icon.alt" />
                    </div>
                    <p :class="[
                        'font-medium text-black-900 text-center',
                        'text-[15px] leading-[20px] xl:text-[17px] xl:leading-[25.5px]'
                    ]">{{ firstReason.content }}</p>
                </div>
                <div :class="[
                    'absolute top-[108px] xl:top-[159px] left-[534px] xl:left-[676px] mxl:left-[738px]',
                    'flex flex-row gap-x-4 xl:gap-x-[21px] items-center',
                    'w-[382px] xl:w-[456px]'
                ]">
                    <div :class="[
                        'w-[56px] h-[56px] xl:w-[94px] xl:h-[94px] flex-shrink-0'
                    ]">
                        <img :class="['w-full h-full object-cover']" :src="secondReason.icon.url"
                            :alt="secondReason.icon.alt" />
                    </div>
                    <p :class="[
                        'font-medium text-black-900',
                        'text-[15px] leading-[20px] xl:text-[17px] xl:leading-[25.5px]'
                    ]">{{ secondReason.content }}</p>
                </div>
                <div :class="[
                    'absolute top-[230px] xl:top-[358px] left-[558px] xl:left-[722px] mxl:left-[780px]',
                    'flex flex-row gap-x-4 xl:gap-x-[19px] items-center',
                    'w-[318px] xl:w-[400px]'
                ]">
                    <div :class="[
                        'w-[56px] h-[56px] xl:w-[94px] xl:h-[94px] flex-shrink-0'
                    ]">
                        <img :class="['w-full h-full object-cover']" :src="thirdReason.icon.url"
                            :alt="thirdReason.icon.alt" />
                    </div>
                    <p :class="[
                        'font-medium text-black-900',
                        'text-[15px] leading-[20px] xl:text-[17px] xl:leading-[25.5px]'
                    ]">{{ thirdReason.content }}</p>
                </div>
                <div :class="[
                    'absolute top-[322px] xl:top-[515px] left-[484px] xl:left-[600px] mxl:left-[660px]',
                    'flex flex-row gap-x-[28px] xl:gap-x-[41px]',
                    'w-[340px] xl:w-[440px]'
                ]">
                    <div :class="[
                        'w-[56px] h-[56px] xl:w-[94px] xl:h-[94px] flex-shrink-0'
                    ]">
                        <img :class="['w-full h-full object-cover']" :src="fourthReason.icon.url"
                            :alt="fourthReason.icon.alt" />
                    </div>
                    <p :class="[
                        'font-medium text-black-900 text-start',
                        'text-[15px] leading-[20px] xl:text-[17px] xl:leading-[25.5px]',
                        'mt-[38px] xl:mt-[50px]'
                    ]">{{ fourthReason.content }}</p>
                </div>
                <div :class="[
                    'absolute top-[322px] xl:top-[515px] left-[16px] xl:left-[6px] mxl:left-[58px]',
                    'flex flex-row-reverse gap-x-[28px] xl:gap-x-[41px]',
                    'w-[390px] xl:w-[482px]'
                ]">
                    <div :class="[
                        'w-[56px] h-[56px] xl:w-[94px] xl:h-[94px] flex-shrink-0'
                    ]">
                        <img :class="['w-full h-full object-cover']" :src="fifthReason.icon.url"
                            :alt="fifthReason.icon.alt" />
                    </div>
                    <p :class="[
                        'font-medium text-black-900 text-end',
                        'text-[15px] leading-[20px] xl:text-[17px] xl:leading-[25.5px]',
                        'mt-[50px]'
                    ]">{{ fifthReason.content }}</p>
                </div>
                <div :class="[
                    'absolute top-[230px] xl:top-[358px] left-[10px] xl:left-[-50px] mxl:left-[7px]',
                    'flex flex-row-reverse gap-x-4 xl:gap-x-5 items-center',
                    'w-[330px] xl:w-[413px]'
                ]">
                    <div :class="[
                        'w-[56px] h-[56px] xl:w-[94px] xl:h-[94px] flex-shrink-0'
                    ]">
                        <img :class="['w-full h-full object-cover']" :src="sixthReason.icon.url"
                            :alt="sixthReason.icon.alt" />
                    </div>
                    <p :class="[
                        'font-medium text-black-900 text-end',
                        'text-[15px] leading-[20px] xl:text-[17px] xl:leading-[25.5px]'
                    ]">{{ sixthReason.content }}</p>
                </div>
                <div :class="[
                    'absolute top-[108px] xl:top-[159px] left-[-5px] xl:left-[-52px] mxl:left-[12px]',
                    'flex flex-row-reverse gap-x-4 xl:gap-x-5 items-center',
                    'w-[372px] xl:w-[456px]'
                ]">
                    <div :class="[
                        'w-[56px] h-[56px] xl:w-[94px] xl:h-[94px] flex-shrink-0'
                    ]">
                        <img :class="['w-full h-full object-cover']" :src="seventhReason.icon.url"
                            :alt="seventhReason.icon.alt" />
                    </div>
                    <p :class="[
                        'font-medium text-black-900 text-end',
                        'text-[15px] leading-[20px] xl:text-[17px] xl:leading-[25.5px]'
                    ]">{{ seventhReason.content }}</p>
                </div>
            </div>


            <!-- mobile -->
            <div :class="[
                'lg:hidden',
                'block w-full'
            ]">
                <div :class="[
                    'flex flex-col gap-[12px]'
                ]">
                    <div v-for="(reason, index) in reasons" :key="index" :class="[
                        'w-full flex flex-col gap-[12px]'
                    ]">
                        <div :class="[
                            'flex flex-row gap-[12px] items-center'
                        ]">
                            <div :class="[
                                'w-[71px] h-[71px] flex-shrink-0'
                            ]">
                                <img class="w-full h-full object-cover" :src="reason.icon.url" :alt="reason.icon.alt">
                            </div>
                            <div class="w-full h-auto">
                                <p :class="[
                                    'text-[14px] font-medium leading-[21px]',
                                    ' sm:mt-[18px]',
                                    index === 0 && 'max-[375px]:max-w-[246px]',
                                    index === 4 && '!text-[13px]'
                                ]">{{ reason.content }}</p>
                            </div>
                        </div>
                        <img v-if="index !== reasons.length - 1" class="w-[16px] h-[20px] ml-7"
                            src="@/assets/images/landing/school/why-choose-us/icon-v.svg" alt="arrow icon">
                    </div>
                </div>
            </div>
            <div :class="[
                'rounded-[123px] bg-button w-fit cursor-pointer',
                'px-[35px] py-5 lg:px-[48px] xl:px-[62px] min-w-[264px]',
            ]" @click="scrollToFormSection">
                <p :class="[
                    'font-semibold text-white text-center',
                    'text-[16px] leading-[16px] lg:text-[18px] lg:leading-[26px] xl:text-[22px] xl:leading-[32px]'
                ]">{{ ctaText }}</p>
            </div>
        </div>
    </CommonContainer>
</template>
<script>
import CommonContainer from '../common/layout/CommonContainer.vue'
import { FORM_SECTION_ID } from '@/constants/Landing'

export default {
    components: {
        CommonContainer
    },
    data() {
        return {
            title: "ELSAが選ばれる理由",
            description: "Google AI投資部門から出資を受けて誕生したELSA Speak：世界190ヶ国以上で5,000万人のユーザーに活用されております。",
            mobileDescription: "Google AI投資部門から出資を受けて誕生した",
            mobileSubdescription: "ELSA Speak：世界190ヶ国以上で5,000万人のユーザーに活用されております。",
            firstReason: {
                content: "音素レベルで即座に具体的なフィードバックが得られるので、正しい発音を繰り返し練習できる！",
                icon: {
                    url: require('@/assets/images/landing/school/why-choose-us/headphone.webp'),
                    alt: "headphone"
                }
            },
            secondReason: {
                content: "教科書の内容に連動させるなど、課題を自由に作成できるので、授業でも活用しやすい！",
                icon: {
                    url: require('@/assets/images/landing/school/why-choose-us/search.webp'),
                    alt: "search"
                }
            },
            thirdReason: {
                content: "学習指導要領に対応したAI ロールプレイで実践力を磨きます！",
                icon: {
                    url: require('@/assets/images/landing/school/why-choose-us/book.webp'),
                    alt: "book"
                }
            },
            fourthReason: {
                content: "ダッシュボードから、各生徒の学習状況の詳細レポートを提供します！",
                icon: {
                    url: require('@/assets/images/landing/school/why-choose-us/email.webp'),
                    alt: "email"
                }
            },
            fifthReason: {
                content: "IELTSスピーキングスコア予測ツールも搭載！課題の進捗や学習時間も確認できます！",
                icon: {
                    url: require('@/assets/images/landing/school/why-choose-us/clock.webp'),
                    alt: "clock"
                }
            },
            sixthReason: {
                content: "聖光学院、武蔵中高、京都府京丹後市、駿台予備学校など、全国の60以上の教育機関で導入されています。",
                icon: {
                    url: require('@/assets/images/landing/school/why-choose-us/global.webp'),
                    alt: "global"
                }
            },
            seventhReason: {
                content: "最先端AIで安全性と公平性を重視したシステムを構築！生徒でも安心して学習することができます。",
                icon: {
                    url: require('@/assets/images/landing/school/why-choose-us/student.webp'),
                    alt: "student"
                }
            },
            ctaText: "デモを申し込む",

            reasons: [
                {
                    content: "音素レベルで即座に具体的なフィードバックが得られるので、正しい発音を繰り返し練習できる！",
                    icon: {
                        url: require('@/assets/images/landing/school/why-choose-us/headphone.webp'),
                        alt: "headphone"
                    }
                },
                {
                    content: "教科書の内容に連動させるなど、課題を自由に作成できるので、授業でも活用しやすい！",
                    icon: {
                        url: require('@/assets/images/landing/school/why-choose-us/search.webp'),
                        alt: "search"
                    }
                },
                {
                    content: "学習指導要領に対応したAI ロールプレイで実践力を磨きます！",
                    icon: {
                        url: require('@/assets/images/landing/school/why-choose-us/book.webp'),
                        alt: "book"
                    }
                },
                {
                    content: "ダッシュボードから、各生徒の学習状況の詳細レポートを提供します！",
                    icon: {
                        url: require('@/assets/images/landing/school/why-choose-us/email.webp'),
                        alt: "email"
                    }
                },
                {
                    content: "IELTSスピーキングスコア予測ツールも搭載！課題の進捗や学習時間も確認できます！",
                    icon: {
                        url: require('@/assets/images/landing/school/why-choose-us/clock.webp'),
                        alt: "clock"
                    }
                },
                {
                    content: "聖光学院、武蔵中高、京都府京丹後市、駿台予備学校など、全国の60以上の教育機関で導入されています。",
                    icon: {
                        url: require('@/assets/images/landing/school/why-choose-us/global.webp'),
                        alt: "global"
                    }
                },
                {
                    content: "最先端AIで安全性と公平性を重視したシステムを構築！生徒でも安心して学習することができます。",
                    icon: {
                        url: require('@/assets/images/landing/school/why-choose-us/student.webp'),
                        alt: "student"
                    }
                },
            ]
        }
    },
    methods: {
        scrollToFormSection() {
            const section = document.getElementById(FORM_SECTION_ID);
            if (section) {
                window.scrollTo({
                    top: section.offsetTop - 100,
                    behavior: 'smooth',
                });
            }
        }
    }
}
</script>
