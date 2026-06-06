<template>
    <ValidationProvider v-slot="{ classes, errors, validated }" :name="veeName" :rules="computedRules" :vid="veeId">
        <div class="relative box-border h-[48px] lg:h-[50px] mxl:h-[56px]">
            <div :class="[classes, { 'focus': isFocus },
                'flex items-center bg-transparent border border-gray-350 rounded-full relative px-[1.0rem] w-full h-full outline-none',
            ]">
                <input v-bind="$attrs"
                    :class="['w-full h-full text-black border-none outline-none', 'placeholder:text-[15px] lg:placeholder:text-[16px]']"
                    :placeholder="`${placeholder} ${isRequired ? '*' : ''}`"
                    @input="$emit('input', $event.target.value)" @focus="isFocus = true" @blur="isFocus = false" />
            </div>
            <p v-if="validated && errors.length"
                class=" text-red-400 text-[10px] lg:text-[12px] text-left leading-[18px] mt-[0px] lg:mt-[2px]">
                {{
                    errors[0] }}</p>
        </div>
    </ValidationProvider>
</template>

<script>
import { ValidationProvider, extend } from "vee-validate"
import { MAX_LENGTH_TEXT } from '../../../../constants/Landing'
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
    },
    data() {
        return {
            isFocus: false,
            error: {
                maxlengthText: `${MAX_LENGTH_TEXT}文字以内で入力してください`
            }
        }
    },
    computed: {
        computedRules() {
            if (typeof this.veeRules === 'string') {
                return `${this.veeRules}|maxlengthText`;
            } else if (typeof this.veeRules === 'object') {
                return {
                    ...this.veeRules,
                    maxlengthText: `${MAX_LENGTH_TEXT}`
                };
            }
            return 'maxlengthText';
        }
    },
    mounted() {
        extend('maxlengthText', {
            validate(value) {
                if (!value) {
                    return true;
                }
                return value.length <= MAX_LENGTH_TEXT;
            },
            params: ['max'],
            message: () => {
                return this.error.maxlengthText;
            }
        });
    },
    methods: {

    }
}
</script>
<style lang="scss" scoped>
.focus {
    box-shadow: none;
    border: 2px solid var(--primary-blue) !important;
}

.invalid {
    border: 2px solid var(--color-red) !important;
}

.msg-icon {
    margin-right: 10px;
}

[type='email'],
[type='number'],
[type='text'],
[type='password'] {
    background: transparent;
    border-radius: 0.3em;
    padding: 0;
    flex: 0 0 90%;
    height: 38px;
    border: 0;

    &:focus {
        box-shadow: none;
    }
}
</style>
