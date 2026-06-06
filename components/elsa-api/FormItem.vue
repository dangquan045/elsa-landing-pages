<template>
  <div :class="wrapClass">
    <template v-if="isRequired">
      <ValidationProvider
        v-slot="{ errors }"
        :name="veeName"
        :rules="veeRules"
        :vid="veeId"
      >
        <slot>
          <input
            v-bind="$attrs"
            :class="itemClass"
            @input="$emit('input', $event.target.value)"
          />
        </slot>
        <span class="text-xs text-red-600 px-4 md:px-6 top-[-0.3rem] relative">{{ errors[0] }}</span>
      </ValidationProvider>
    </template>
    <template v-else>
      <slot></slot>
      <span class="text-xs text-red-600 px-6"></span>
    </template>
  </div>
</template>

<script>
import { ValidationProvider } from "vee-validate"
export default {
  components: {
    ValidationProvider
  },
  inheritAttrs: false,
  props: {
    veeName: {
      type: String,
      default: ''
    },
    veeRules: {
      type: String,
      default: ''
    },
    veeId: {
      type: String,
      default: ''
    },
    wrapClass: {
      type: String,
      default: ''
    },
    itemClass: {
      type: String,
      default: ''
    },
    isRequired: {
      type: Boolean,
      default: true,
    },
  },
}
</script>

<style lang="postcss" scoped>
.form-e-item {
  @apply block rounded-full w-full h-9 lg:h-12 px-4 md:px-6 text-sm lg:text-lg lg:leading-5 border-gray-300;
}
.form-e-bg {
  @apply bg-[#FFFFFF] shadow-[0_22_24_10_rgba(0,0,0,0.05)] border border-solid rounded-3xl max-w-2xl w-full p-6 lg:p-9 mx-auto;
}
.form-e-btn {
  @apply bg-sky-500 px-6 py-4 text-xl leading-6 rounded-full font-semibold text-white inline-flex items-center justify-center min-w-[8.5rem] w-auto;
}
.form-e-txt {
  @apply block rounded-[24px] w-full px-6 py-5 text-sm lg:text-lg lg:leading-5 border-gray-300;
}
</style>
