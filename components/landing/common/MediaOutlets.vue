<template>
    <div class="bg-blue-50 h-[678px] md:h-auto">
        <CommonContainer :class="[
            'md:py-[64px]',
            'py-[40px]'
        ]">
            <div>
                <h2 :class="['text-center font-semibold mb-[20px] text-[32px] whitespace-nowrap leading-[32px]',
                    'lg:text-[40px]',
                    'md:text-[38px]',
                ]">{{ title }}</h2>
                <p :class="['text-center text-[13px] font-medium text-black-500 leading-[20px]',
                    'lg:text-[17px]',
                    'md:text-[15px]'
                ]">{{ mediaCoverageText }}</p>
                <p :class="['text-center text-[13px] font-medium text-black-500 mb-[32px] leading-[20px]',
                    'lg:text-[17px]',
                    'md:text-[15px] md:mb-[52px]'
                ]">{{
                    innovativeApproachText }}</p>
                <!-- screen md -> xxl -->
                <div v-if="medias.length > 0" :class="[
                    'hidden',
                    'md:flex md:flex-row md:gap-x-[24px] md:gap-y-[24px] md:flex-wrap md:justify-center'
                ]">
                    <MediaInfo v-for="(media, index) in (showAllMedias ? medias : medias.slice(0, 6))" :key="index"
                        :title="media.title" :image-url="media.imageUrl" :redirect-url="media.redirectUrL"
                        :content="media.content" :date="media.date" />
                </div>
                <div v-if="isShowMore" :class="[
                    'md:mt-[28px] md:flex md:justify-center',
                    'hidden'
                ]">
                    <button :class="[
                        ' w-[240px] h-[48px] rounded-[100px] bg-button text-white pt-2 pr-5 pb-2 pl-5 flex gap-[8px] items-center justify-center'
                    ]" @click="showAllMedias = !showAllMedias">{{
                            textButton }} <img :class="{ 'rotate-180': showAllMedias }"
                            src="@/assets/images/landing/school/media-outlets/icon-arrow-right.svg"
                            alt="no image"></button>
                </div>

                <!-- screen xs -> sm -->
                <div v-if="medias.length > 0" :class="[
                    'flex flex-col justify-center items-center',
                    'md:hidden',
                ]">
                    <MediaInfo :title="medias[currentIndex].title" :image-url="medias[currentIndex].imageUrl"
                        :redirect-url="medias[currentIndex].redirectUrL" :content="medias[currentIndex].content"
                        :date="medias[currentIndex].date" />
                    <div class="mt-[24px] w-full flex justify-center gap-[16px]">
                        <div class="w-[54px] h-[54px] flex justify-center items-center bg-white rounded-full cursor-pointer"
                            :class="[
                                currentIndex === 0 ? 'opacity-[0.5]' : 'opacity-[1]'
                            ]" @click="prevItem()">
                            <img data-not-lazy src="@/assets/images/landing/school/media-outlets/icon-next-small.svg"
                                alt="icon next small">
                        </div>
                        <div class="w-[54px] h-[54px] rotate-180 flex justify-center items-center bg-white rounded-full cursor-pointer"
                            :class="[
                                currentIndex === medias.length - 1 ? 'opacity-[0.5]' : 'opacity-[1]'
                            ]" @click="nextItem()">
                            <img data-not-lazy src="@/assets/images/landing/school/media-outlets/icon-next-small.svg"
                                alt="icon next small">
                        </div>
                    </div>
                </div>
            </div>
        </CommonContainer>
    </div>
</template>

<script>
import MediaInfo from './MediaInfo.vue';
import CommonContainer from './layout/CommonContainer.vue';

export default {
    components: {
        CommonContainer,
        MediaInfo
    },
    props: {
        medias: {
            type: Array,
            default: () => [],
            require: true
        },
        mediaCoverageText: {
            type: String,
            default: ''
        },
        innovativeApproachText: {
            type: String,
            default: ''
        },
        title: {
            type: String,
            default: ''
        }
    },
    data() {
        return {
            showAllMedias: false,
            buttonShowMoreText: 'もっと見る',
            buttonShowLessText: '閉じる',
            currentIndex: 0
        }
    },
    computed: {
        textButton() {
            return this.showAllMedias ? this.buttonShowLessText : this.buttonShowMoreText
        },
        isShowMore() {
            return this.medias.length > 6
        }
    },
    methods: {
        prevItem() {
            if (this.currentIndex > 0) {
                this.currentIndex--;
            }
        },
        nextItem() {
            if (this.currentIndex < this.medias.length - 1) {
                this.currentIndex++;
            }
        },
    }
}
</script>
