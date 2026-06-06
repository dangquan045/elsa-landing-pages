<template>
  <div
    class="flex flex-row"
    :class="{ 'border-b border-[#cccccc] border-b-solid': showBorder }"
  >
    <div
      class="flex-grow border-r pt-3 pb-3 text-[#18104A] border-[#cccccc] border-r-solid flex items-center"
    >
      {{ title }}
    </div>
    <div
      class="md:w-[150px] lg:w-[225px] pt-4 pb-4 border-r border-[#cccccc] border-r-solid flex shrink-0 justify-center"
    >
      <img width="17" :src="standardScript ? check : unCheck" />
    </div>
    <div
      class="md:w-[150px] lg:w-[225px] pt-4 pb-4 border-r border-[#cccccc] border-r-solid flex shrink-0 justify-center"
    >
      <img width="17" :src="mediumScript ? check : unCheck" />
    </div>
    <div
      class="md:w-[150px] lg:w-[225px] pt-4 pb-4 border-r border-[#cccccc] border-r-solid flex shrink-0 justify-center"
    >
      <img width="17" :src="standardUnscipt ? check : unCheck" />
    </div>
    <div
      class="md:w-[150px] lg:w-[225px] pt-4 pb-4 flex justify-center shrink-0"
    >
      <img width="17" :src="mediumUnscript ? check : unCheck" />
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
    showBorder: {
      type: Boolean,
      default: true,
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
