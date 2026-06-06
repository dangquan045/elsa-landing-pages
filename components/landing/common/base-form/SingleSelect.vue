<template>
    <ValidationProvider v-slot="{ classes, errors, validated }" :name="veeName" :rules="veeRules" :vid="veeId">
        <div ref="dropdown" class="relative inline-block w-full">
            <div class="relative">
                <input id="dropdown-input" :value="selectedOptionLabel"
                    :placeholder="`${placeholder} ${isRequired ? '*' : ''}`" :class="[' w-full py-2 px-4 pr-10 border rounded-full',
                        'placeholder-gray-400 outline-none border-gray-350 overflow-hidden text-ellipsis whitespace-nowrap',
                        'h-[48px] lg:h-[50px] mxl:h-[56px]',
                        { 'focus': readonly },
                        readonly ? 'text-gray-500 bg-gray-380' : 'text-gray-700 bg-white',
                        classes
                    ]" :disabled="readonly" readonly @click="openDropDown()">
                <span v-if="!readonly"
                    class="absolute inset-y-0 right-0 top-0 flex items-center pr-3 text-gray-600 pointer-events-none">
                    <svg class="transform" :class="{ 'rotate-180': !isDropDownVisible }" width="12" height="8"
                        viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.41 7.41L6 2.83L10.59 7.41L12 6L6 0L0 6L1.41 7.41Z" fill="#3A7DF6" />
                    </svg>
                </span>
                <p v-if="validated && errors.length"
                    class="absolute bottom-[-20px] text-red-400 text-[10px] lg:text-[12px] text-left leading-[18px] mt-[0px] lg:mt-[2px]">
                    {{ errors[0] }}&nbsp;
                </p>
            </div>
            <Transition>
                <div v-if="isDropDownVisible && !readonly"
                    class="overflow-hidden dropdown-content absolute mt-1 w-full bg-white border rounded-lg shadow-lg border-gray-300 z-[999]">
                    <input v-model="search" type="text" placeholder="検索..." :class="[
                        'input-search block w-full px-4 py-2 text-black bg-white',
                    ]" @click.stop />
                    <ul v-if="filteredOptions.length > 0" ref="optionsList"
                        class="options-container max-h-64 overflow-y-auto mt-[1px]">
                        <li v-for="(option, index) in filteredOptions" :key="index" ref="menuItem"
                            class="block px-4 py-2 text-black cursor-pointer"
                            :class="['option-item', { 'selected': selectedOption === option }]"
                            @click="toggleOptionSelect(option)" @mouseover="hoveredOption = option"
                            @mouseleave="hoveredOption = null">{{ option.label }}</li>
                    </ul>
                    <ul v-else class="options-container max-h-64 overflow-y-auto mt-[1px]">
                        <li class="block px-4 py-2 text-black text-center">データがありません。</li>
                    </ul>
                </div>
            </Transition>
        </div>
    </ValidationProvider>
</template>

<script>
import { ValidationProvider } from "vee-validate";
export default {
    components: {
        ValidationProvider
    },
    props: {
        options: {
            type: Array,
            default: () => [],
        },
        veeName: {
            type: String,
            default: "",
        },
        veeRules: {
            type: [String, Object],
            default: ""
        },
        veeId: {
            type: String,
            default: "",
        },
        value: {
            type: String,
            default: ''
        },
        placeholder: {
            type: String,
            default: ''
        },
        isRequired: {
            type: Boolean,
            default: false
        },
        readonly: {
            type: Boolean,
            default: false
        },
        isEmit: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            isDropDownVisible: false,
            search: '',
            selectedOption: null,
            hoveredOption: null,
        };
    },
    computed: {
        selectedOptionValue: {
            get() {
                return this.value;
            },
            set(newValue) {
                this.$emit('input', newValue);
            }
        },
        selectedOptionLabel() {
            let option = null;
            if (this.selectedOption)
                option = this.options.find((item) => item.value === this.selectedOptionValue && item.iso2 === this.selectedOption.iso2);
            else {
                option = this.options.find((item) => item.value === this.selectedOptionValue);
            }
            return option ? option.label : '';
        },
        filteredOptions() {
            return this.options.filter(option =>
                option.label.toLowerCase().includes(this.search.toLowerCase())
            );
        }
    },
    watch: {
        selectedOptionLabel(newValue) {
            if (newValue) {
                const option = this.options.find((option) => option.label === newValue);
                this.setSelectedOption(option);
            }
        }
    },
    mounted() {
        document.addEventListener('click', this.handleClickOutside);
        this.selectedOption = this.options.find((item) => item.value === this.selectedOptionValue);
    },
    beforeDestroy() {
        document.removeEventListener('click', this.handleClickOutside);
    },
    methods: {
        closeDropDown() {
            this.isDropDownVisible = false;
            this.search = "";
        },
        openDropDown() {
            this.isDropDownVisible = !this.isDropDownVisible;
            this.$nextTick(() => {
                if (this.isDropDownVisible && this.selectedOption) {
                    const selectedElement = this.$refs.menuItem.find(
                        (el, index) => this.filteredOptions[index].value === this.selectedOption.value && this.filteredOptions[index].iso2 === this.selectedOption.iso2
                    );
                    if (selectedElement) {
                        selectedElement.scrollIntoView({
                            block: 'nearest',
                            inline: 'nearest',
                            behavior: 'auto'
                        });
                    }
                }
            });
        },
        toggleOptionSelect(option) {
            this.selectedOptionValue = option.value;
            this.selectedOption = option;
            this.closeDropDown();
            if (this.isEmit) {
                this.$emit('setIso2', option.iso2);
            }
        },
        handleClickOutside(event) {
            if (this.$refs.dropdown && !this.$refs.dropdown.contains(event.target)) {
                this.closeDropDown();
            }
        },
        setSelectedOption(value) {
            this.selectedOption = value;
        }
    }
}
</script>

<style scoped>
.option-item.selected {
    background-color: var(--light-blue-pastel) !important;
}

.option-item:hover {
    background-color: #f1f1f1;
}

.options-container li:not(:last-of-type) {
    border-bottom: 1px solid var(--color-gray-light);
}

.v-enter-active,
.v-leave-active {
    transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
    opacity: 0;
}

.options-container::-webkit-scrollbar {
    width: 4px;
}

.options-container::-webkit-scrollbar-track {
    background-color: transparent;
}

.options-container::-webkit-scrollbar-thumb {
    background-color: var(--color-gray-light);
    border-radius: 4px;
}

.invalid {
    border: 1px solid var(--color-red);
}

.input-search {
    border: none;
    border-bottom: 1px solid #CCCCCC;
    outline: none;
}

.input-search:focus {
    border-bottom: 1px solid var(--primary-blue) !important;
    box-shadow: none !important;
}

.focus {
    border: 1px solid var(--color-gray-light) !important;
    box-shadow: none !important;
    outline: none !important;
}
</style>