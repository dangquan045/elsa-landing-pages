<template>
    <ValidationProvider v-slot="{ classes, errors, validated }" :name="veeName" :rules="veeRules" :vid="veeId">
        <div class="relative box-border h-[48px] lg:h-[50px] mxl:h-[56px]">
            <div class="flex items-center border border-gray-350 rounded-full px-2 overflow-hidden w-full h-full outline-none"
                :class="[classes, { 'focus': isFocus }]">
                <span class="text-base font-normal text-gray-800 mr-2">{{ `+${code}` }}</span>
                <div class="max-w-[80%]">
                    <input v-bind="$attrs" type="tel" :class="[
                        'flex-1 border-none outline-none text-base text-black placeholder-gray-500 focus:outline-none focus:ring-0 py-2 pl-0',
                        'placeholder:text-[15px] lg:placeholder:text-[16px] w-full h-full'
                    ]" :placeholder="`${placeholder} ${isRequired ? '*' : ''}`" @input="handleInput($event)"
                        @focus="isFocus = true" @blur="isFocus = false" />
                </div>
            </div>
            <p v-show="validated && errors.length"
                class="text-red-400 text-[10px] lg:text-[12px] text-left leading-[18px] mt-[0px] lg:mt-[2px]">
                {{ errors[0] }}
            </p>
        </div>
    </ValidationProvider>
</template>

<script>
import { ValidationProvider } from "vee-validate"
import { REGEX } from '../../../../constants/Landing';

export default {
    components: {
        ValidationProvider
    },
    props: {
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
        isRequired: {
            type: Boolean,
            default: false
        },
        placeholder: {
            type: String,
            default: ''
        },
        code: {
            type: String,
            default: ''
        },
    },
    data() {
        return {
            isFocus: false,
        }
    },
    methods: {
        toHalfWidth(str) {
            return str.replace(REGEX.FULL_WIDTH_REGEX, function (ch) {
                return String.fromCharCode(ch.charCodeAt(0) - 0xfee0);
            }).replace(REGEX.FULL_WIDTH_SPACE, '');
        },
        handleInput(event) {
            let inputValue = event.target.value;
            inputValue = this.toHalfWidth(inputValue);
            inputValue = inputValue.replace(REGEX.NON_DIGIT_REGEX, '').replace(REGEX.DASH_SPACE_REGEX, '');
            this.$emit('input', inputValue);
        }
    }
}
</script>

<style scoped>
.focus {
    box-shadow: none;
    border: 2px solid var(--primary-blue);
}

.invalid {
    border: 2px solid var(--color-red);
}
</style>
