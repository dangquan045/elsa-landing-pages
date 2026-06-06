<template>
    <div :class="[
        'flex flex-col',
        'max-w-[343px] lg:max-w-[384px]'
    ]">
        <div class="relative">
            <img data-not-lazy :class="['w-full rounded-[24px]',
                'lg:w-full',
                'h-[220px]'
            ]" :src="imageUrl" :alt="title">
            <a :href="redirectUrl" target="_blank">
                <div :class="[
                    'blur-icon icon bg-white-100 p-[12px] border border-white',
                    'border-solid max-w-[48px] max-h-[48px] z-4 absolute bottom-[12px] right-[11px] cursor-pointer rounded-[123px]'
                ]">
                    <img :class="[
                        'w-[24px] h-[24px]'
                    ]" src="@/assets/images/landing/school/media-outlets/icon-arrow-up-right.svg"
                        alt="icon-arrow-up-right">
                </div>
            </a>
        </div>
        <div :class="[
            'flex flex-col gap-y-[8px] mt-[20px]'
        ]">
            <a :href="redirectUrl" target="_blank">
                <h3 :class="['w-full overflow-hidden text-ellipsis whitespace-nowrap text-black-900',
                    'font-semibold text-[20px] leading-[32px] lg:text-[24px]'
                ]">
                    {{ title }}</h3>
            </a>
            <p :class="[
                'w-full overflow-hidden text-ellipsis line-clamp-2 h-[44px] lg:h-[48px] sxl:h-[52px]',
                'lg:text-[16px] text-[14px] leading-[22px] lg:leading-[26px] text-gray-400'
            ]">{{ content }}
            </p>
        </div>
        <div>
            <p class="mt-[20px] text-[14px] font-normal text-gray-400">{{ date }}</p>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        imageUrl: {
            type: String,
            default: '',
            require: true,
        },
        title: {
            type: String,
            default: '',
            require: true,
        },
        redirectUrl: {
            type: String,
            default: '',
            require: true,
        },
        content: {
            type: String,
            default: '',
            require: true,
        },
        date: {
            type: String,
            default: '',
            require: true,
        }
    }
}
</script>

<style>
.blur-icon {
    backdrop-filter: blur(32px);
}
</style>