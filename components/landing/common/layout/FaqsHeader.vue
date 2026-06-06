<template>
    <div class="w-full fixed z-50 shadow-[0_1px_6px_rgba(0,0,0,0.2)] bg-white">
        <div :class="['m-auto w-full max-w-[1440px] px-[16px] lg:px-[32px] xl:px-[60px]',
            'flex justify-center py-[22px] lg:py-[17px]']">
            <div class="shrink-0">
                <img :class="[
                    'hidden',
                    'lg:block'
                ]" src="@/assets/images/landing/logo.svg" alt="logo" />
                <img :class="[
                    'lg:hidden'
                ]" src="@/assets/images/landing/mobile-logo.svg" alt="logo" />
            </div>
        </div>
    </div>
</template>
