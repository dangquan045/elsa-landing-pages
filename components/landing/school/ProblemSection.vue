<template>
    <div :class="[
        'bg-schoolIssueBg'
    ]">
        <CommonContainer>
            <div :class="[
                'flex items-center flex-col gap-y-[12px] pb-[60px] pt-[60px]',
                'lg:gap-y-[80px] lg:pt-[127px] lg:items-start'
            ]">
                <h2 :class="[
                    'font-semibold text-[32px] leading-[48px] text-black-900 max-w-[412px] text-center',
                    'lg:text-[40px] lg:leading-[60px] lg:max-w-[508px] lg:text-left'
                ]">{{ title }}</h2>
                <div :class="[
                    'relative flex flex-col-reverse',
                    'lg:block'
                ]">
                    <div :class="[
                        'flex flex-col gap-[24px]',
                        'lg:flex-row lg:gap-6 lg:flex-wrap lg:justify-center'
                    ]">
                        <div v-for="(issue, index) in issues" :key="index" :class="[
                            'relative flex flex-col justify-between gap-y-2',
                            'lg:min-h-[537px] w-full lg:w-[calc(33%-16px)]',
                            'px-5 pt-6 pb-7 lg:px-7 lg:pt-7 lg:pb-[30px] rounded-2xl bg-white shadow-issueCard'
                        ]">
                            <p :class="[
                                'font-medium text-[20px] leading-[32px] text-black-900',
                                'lg:text-[24px] lg:leading-[36px]'
                            ]">{{ issue.content }}</p>
                            <img :class="[
                                'object-cover w-[120px] h-[120px] md:ml-[28px]',
                                'lg:w-[132px] lg:h-[132px] lg:ml-[26px]'
                            ]" :src="issue.icon.url" :alt="issue.icon.alt" />
                            <div :class="[
                                'h-[95px] w-[65px]',
                                'lg:w-[80px]',
                                'flex items-center justify-center',
                                'absolute bottom-0 right-4',
                                index === 0 && 'bg-schoolIssueNumber1',
                                index === 1 && 'bg-schoolIssueNumber2',
                                index === 2 && 'bg-schoolIssueNumber3',
                            ]">
                                <p :class="[
                                    'font-semibold text-[40px] leading-[60px] text-white'
                                ]">{{ index + 1 }}</p>
                            </div>
                        </div>
                    </div>
                    <img :class="[
                        'lg:top-[-294px] lg:right-[64px]',
                        'lg:absolute w-full lg:max-w-[450px] object-cover', 'md:max-h-fit'
                    ]" src="@/assets/images/landing/school/issues/business-woman-facing-business-problem.webp"
                        alt="business woman facing business problem" />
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
            title: "英語教育でこんなお悩みはございませんか？",
            issues: [
                {
                    content: "生徒たちは日常生活で英語に触れる機会が少なく、その結果、スピーキングやリスニングのスキル向上が難しくなっています。これにより、英語を話す際に自信を持てず、恥ずかしさやためらいを感じることがあります。",
                    icon: {
                        url: require('@/assets/images/landing/school/issues/headphone.webp'),
                        alt: "Headphone"
                    }
                },
                {
                    content: "限られた時間の中で生徒を指導するため、一人一人に対して個別のサポートやフィードバックを提供することが難しいです。　特に、Speakingの指導には時間の余裕がありません。",
                    icon: {
                        url: require('@/assets/images/landing/school/issues/schedule.webp'),
                        alt: "Schedule"
                    }
                },
                {
                    content: "生徒一人一人のパフォーマンスを評価するには、時間も手間も要します。また、公平に評価を出すのも難しいです。どう評価すべきかの指標も無く、いつも悩んでおります。",
                    icon: {
                        url: require('@/assets/images/landing/school/issues/online-education.webp'),
                        alt: "Online education"
                    }
                }
            ]
        }
    }
}
</script>
