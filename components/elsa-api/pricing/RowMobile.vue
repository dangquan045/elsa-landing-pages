<template>
  <div>
    <div v-if="showHr" class="pl-4 pr-4">
      <hr />
    </div>
    <h4 class="pt-2 pl-4 text-lg font-normal">{{ title }}</h4>
    <div
      v-if="showColumnTitle"
      class="w-full flex flex-row items-center pt-2 text-xs"
    >
      <div class="flex-grow pl-4"></div>
      <div class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
        <span> Scripted </span>
      </div>
      <div class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
        <span> Unscripted </span>
      </div>
    </div>
    <div class="w-full flex flex-row items-center pt-3">
      <div class="flex-grow pl-4">
        <span
          class="text-transparent bg-clip-text bg-gradient-to-r from-[#4294FF] to-[#35CDFF] text-xs font-bold tracking-[0.14375px]"
          >STANDARD</span
        >
      </div>
      <div
        class="relative flex-shrink-0 grow-0 w-[88px] mr-4 flex justify-center"
      >
        <img :src="standardScript ? check : unCheck" />
      </div>
      <div
        class="relative flex-shrink-0 grow-0 w-[88px] mr-4 flex justify-center"
      >
        <img :src="standardUnscipt ? check : unCheck" />
      </div>
    </div>
    <div class="w-full flex flex-row items-center pb-4 mt-1">
      <div class="flex-grow pl-4">
        <span
          class="text-transparent bg-clip-text bg-gradient-to-r from-[#FC2AC2] to-[#FFB84E] text-xs font-bold tracking-[0.14375px]"
          >PREMIUM</span
        >
      </div>
      <div
        class="relative flex-shrink-0 grow-0 w-[88px] mr-4 flex justify-center"
      >
        <img :src="mediumScript ? check : unCheck" />
      </div>
      <div
        class="relative flex-shrink-0 grow-0 w-[88px] mr-4 flex justify-center"
      >
        <img :src="mediumUnscript ? check : unCheck" />
      </div>
    </div>
  </div>
</template>

<script>
import check from '@/assets/images/check.svg'
import unCheck from '@/assets/images/uncheck.svg'
export default {
  props: {
    title: {
      type: String,
      default: '',
    },
    standardScript: {
      type: Boolean,
      default: true,
    },
    standardUnscipt: {
      type: Boolean,
      default: true,
    },
    mediumScript: {
      type: Boolean,
      default: true,
    },
    mediumUnscript: {
      type: Boolean,
      default: true,
    },
    showHr: {
      type: Boolean,
      default: true,
    },
    showColumnTitle: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      check,
      unCheck,
    }
  },
}
</script>

<style></style>
