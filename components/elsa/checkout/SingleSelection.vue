<template>
  <div class="single-selection">
    <div class="single-selection__wrapper" :class="{ 'single-selection__selected--focus': isShowOption }">
      <button type="button" class="single-selection__selected" @click="isShowOption = !isShowOption">
        <slot name="selectedLabel" :option="value">
          <span class="flex items-center">
            <span class="ml-3 block truncate"> {{ value.label }} </span>
          </span>
        </slot>
        <span class="single-selection__dropdown-icon">
          <slot v-if="!isShowOption" name="dropdownIcon">
            <svg
              class="h-5 w-5 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </slot>
          <slot v-else name="upIcon">
            <svg
              class="h-5 w-5 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </slot>
        </span>
      </button>
      <ul v-show="isShowOption" class="single-selection__options" role="listbox">
        <li
          v-for="(option, index) in options"
          :key="index"
          :class="{
            'single-selection__option--selected': option[trackBy] === value[trackBy],
          }"
          class="single-selection__option"
          role="option"
          @click="onSelect(option)"
        >
          <slot name="option" :option="option">
            <div class="flex items-center">
              <span class="ml-3 block truncate"> {{ option[label] }} </span>
            </div>
          </slot>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    options: {
      type: Array,
      default: () => [
        {
          label: 'Label 1',
          value: 1,
        },
        {
          label: 'Label 2',
          value: 2,
        },
        {
          label: 'Label 3',
          value: 3,
        },
      ],
    },
    trackBy: {
      type: String,
      default: 'value',
    },
    label: {
      type: String,
      default: 'label',
    },
    value: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      isShowOption: false,
    }
  },
  computed: {
    selectedValue() {
      return (this.value && this.value[this.trackBy]) || ''
    },
  },
  watch: {
    selectedValue(val) {
      this.$emit('change', val)
    },
  },
  methods: {
    onSelect(option) {
      this.$emit('input', option)
      this.isShowOption = false
    },
  },
}
</script>

<style lang="postcss" scoped>
.single-selection__wrapper {
  @apply mt-1 relative;
}

.single-selection__selected {
  @apply relative w-full bg-white border border-gray-300 rounded-md shadow-sm pl-3 pr-10 py-2 text-left cursor-default sm:text-sm;
}

/* .single-selection__selected--focus {
    @apply focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500
  } */
.single-selection__dropdown-icon {
  @apply ml-3 absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none;
}

.single-selection__options {
  @apply absolute z-10 mt-1 w-full bg-white shadow-lg max-h-56 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm;
}

/* .single-selection__options--transition {
    @apply transition ease-in duration-100;
  } */

.single-selection__option--selected {
  @apply font-semibold bg-[#EBF8FF];
}

.single-selection__option {
  @apply hover:text-[#322F65] hover:bg-[#EBF8FF] cursor-default select-none relative py-2 pl-3 pr-9 text-gray-900 font-normal;
}
</style>
