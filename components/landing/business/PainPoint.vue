<template>
    <div :class="['bg-white relative overflow-hidden',
        'w-full h-fit']">
        <CommonContainer>
            <div :class="[
                'flex flex-col items-center gap-[34px] px-[0px] py-[40px]',
                'lg:flex-row lg:items-start lg:py-[64px] lg:gap-[25px]'
            ]">
                <div :class="['flex flex-col items-center gap-y-[24px] max-w-[286px] w-full text-center',
                    'lg:text-left lg:gap-y-[26px] lg:max-w-[364px]'
                ]">
                    <h2 :class="['text-[28px] leading-[38px] max-w-[336px] font-semibold text-black-900',
                        'lg:text-[34px] lg:leading-[51px] lg:max-w-[340px]'
                    ]">
                        {{ questionText }}
                    </h2>
                    <img data-not-lazy :class="['w-full max-w-[260px] max-h-[194px]',
                        'lg:max-w-full lg:max-h-full'
                    ]" src="@/assets/images/landing/business/pain-point/business-team-solving-problem.svg"
                        alt="business-team-solving-problem">
                </div>
                <div :class="['flex flex-col gap-[20px] w-full items-center',
                    'sm:w-[70%]',
                    'lg:w-full lg:gap-[24px] lg:items-start'
                ]">
                    <div v-for="(content, index) in contents" :key="index" :class="[
                        'flex flex-row gap-[32px] p-[20px] shadow-businessContentPainPoint rounded-[20px] z-10',
                        'items-center justify-between xl:items-start xl:justify-start',
                        'max-w-[343px] sm:max-w-[550px] lg:max-w-full',
                        { 'flex-row-reverse': index % 2 == 1 },
                    ]">
                        <div :class="['max-w-[323px] w-full aspect-[323/215] hidden',
                            'lg:block'
                        ]">
                            <img class="w-full h-full object-cover" data-not-lazy :src="content.imageUrl"
                                alt="depressed-business-woman">
                        </div>
                        <div :class="[
                            'flex flex-col justify-center items-center w-full',
                            'xl:mt-[7px]'
                        ]">
                            <span
                                :class="['w-[56px] h-[56px] rounded-full text-[24px] font-semibold leading-[36px] text-center p-2 text-white', content.customClass]">{{
                                    content.circleText }}</span>
                            <img :class="['w-full max-w-[299px] h-[199px] lg:object-cover block mt-[16px]',
                                'lg:hidden'
                            ]" data-not-lazy :src="content.imageUrl" alt="depressed-business-woman">
                            <p :class="['text-black-900 font-medium text-center lg:mt-[26px]',
                                'lg:text-left sm:w-auto lg:text-[17px] lg:leading-[26px]',
                                { 'mt-[36px]': index === 0 }, { 'mt-[28px]': index === 1 }, { 'mt-[24px]': index === 2 },
                                'text-[14px] leading-[21px]'
                            ]">
                                {{ content.text }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </CommonContainer>
        <img :class="['absolute bottom-0 left-0 hidden',
            'lg:block'
        ]" data-not-lazy src="@/assets/images/landing/business/pain-point/elsa-logo.svg" alt="elsa logo">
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
            questionText: '英語研修を実施する際にこんな課題に直面していませんか？',
            contents: [
                {
                    customClass: 'bg-button',
                    circleText: '01',
                    text: '地域間での社員のコミュニケーションが英語力不足により低下し、業務効率やビジネスの生産性に影響が出ている。その結果、グローバル展開や国際事業の強化が思うように進んでいない。',
                    imageUrl: require('@/assets/images/landing/business/pain-point/depressed-business-woman.webp')
                },
                {
                    customClass: 'bg-painPointSecond',
                    circleText: '02',
                    text: '多くの社員は英語の基礎知識はあるものの、職場での実践的な英語コミュニケーションに自信を持てないため、グローバルビジネスに積極的に関わることができていない。',
                    imageUrl: require('@/assets/images/landing/business/pain-point/businessman-working-on-task.webp')
                },
                {
                    customClass: 'bg-painPointThird',
                    circleText: '03',
                    text: '英語力向上のための研修が一時的なものになりがちで、社員一人ひとりに合わせたパーソナライズされた学習体験が不足している。そのため、長期的な社員の成長支援が難しくなっている。',
                    imageUrl: require('@/assets/images/landing/business/pain-point/business-woman-under-work-pressure.webp')
                }
            ]
        }
    }
}
</script>