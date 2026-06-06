<template>
    <div class="mt-[64px] mb-[55px] ">
        <CommonContainer>
            <div class="flex flex-col justify-center items-center">
                <h2 :class="[
                    'text-black text-[28px] leading-[32px] font-semibold text-center',
                    'lg:text-[40px] lg:leading-[46px]'
                ]">{{ title }}</h2>

                <div :class="['mt-[44px] w-full max-w-[90%]', 'lg:max-w-[800px]']">
                    <div v-for="(item, index) in faqItems" :id="`answer-${index}`" :key="`answer-${index}`"
                        class="border border-gray-150 p-[20px] cursor-pointer mb-4 overflow-hidden" :class="[
                            item.showAnswer ? 'rounded-[20px] !border-blue-100 faq-item' : 'rounded-[100px]'
                        ]">
                        <div :class="['flex justify-between items-center']" @click.stop="toggleAnswer(index)">
                            <h3 class="text-[16px] leading-[22px] font-medium"
                                :class="[{ 'text-blue-100 font-semibold': item.showAnswer }]">{{ item.question }}</h3>
                            <div @click.stop="toggleAnswer(index)">
                                <LandingBusinessPricingPlusIcon :class="item.showAnswer ? 'rotate-45' : ''" />
                            </div>
                        </div>
                        <div v-show="item.showAnswer" class="ml-[15px] mt-2">
                            <div class="answer-container answer-pricing text-left md:text-justify text-[14px] font-normal leading-[21px]"
                                v-html="item.answer"></div>
                        </div>
                    </div>
                </div>
            </div>
        </CommonContainer>
    </div>
</template>

<script>
import CommonContainer from '@/components/landing/common/layout/CommonContainer.vue';

export default {
    components: {
        CommonContainer
    },
    props: {
        faqs: {
            type: Array,
            default: () => [],
        },
    },
    data() {
        return {
            title: 'Frequently asked questions',
            faqItems: this.faqs.map((faq) => ({
                ...faq,
                showAnswer: false
            }))
        }
    },
    methods: {
        toggleAnswer(index) {
            this.faqItems[index].showAnswer = !this.faqItems[index].showAnswer;
            this.$nextTick(() => {
                const elementId = `answer-${index}`;
                const element = document.getElementById(elementId);

                if (element && this.faqItems[index].showAnswer) {
                    const topPosition = element.getBoundingClientRect().top + window.scrollY - 120;
                    window.scrollTo({
                        behavior: 'smooth',
                        top: topPosition
                    });
                }
            });
        }
    }
}
</script>

<style>
.faq-item {
    background: #3CADFF14;
}
.answer-pricing {
    display: flex !important;
}
</style>
