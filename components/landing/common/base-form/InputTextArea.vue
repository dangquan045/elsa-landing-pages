<template>
    <ValidationProvider v-slot="{ classes, errors, validated }" class="w-full" :name="veeName" :rules="computedRules"
        :vid="veeId">
        <div class="relative">
            <textarea v-bind="$attrs" :class="['input-textarea w-full min-h-[120px] border border-gray-300 text-base text-black transition-colors',
                'duration-300 ease-in-out outline-none box-border rounded-[8px]',
                'placeholder:text-[15px] lg:placeholder:text-[16px]',
                { 'no-resize': noResize },
                classes,
                { 'focus': isFocus }]" :placeholder="`${placeholder} ${isRequired ? '*' : ''}`" :rows="rows"
                :cols="cols" @input="$emit('input', $event.target.value)" @keyup="inputData" @focus="isFocus = true"
                @blur="isFocus = false"></textarea>
            <p v-if="validated && errors.length"
                class="absolute bottom-[-15px] lg:bottom-[-20px] left-0 text-red-400 text-[10px] lg:text-[12px] text-left leading-[18px] m-[0.3em] w-[31em]">
                {{
                    errors[0] }}&nbsp;
            </p>
        </div>
    </ValidationProvider>
</template>

<script>
import { ValidationProvider, extend } from "vee-validate"
import { ROW_TEXTAREA_DEFAULT, COL_TEXTAREA_DEFAULT, MAX_LENGTH_TEXT_AREA } from '../../../../constants/Landing'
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
        rows: {
            type: Number,
            default: ROW_TEXTAREA_DEFAULT
        },
        cols: {
            type: Number,
            default: COL_TEXTAREA_DEFAULT
        },
        noResize: {
            type: Boolean,
            default: false
        },
    },
    data() {
        return {
            error: {
                maxlengthTextArea: `${MAX_LENGTH_TEXT_AREA}文字以内で入力してください`
            },
            isFocus: false
        }
    },
    computed: {
        computedRules() {
            if (typeof this.veeRules === 'string') {
                return `${this.veeRules}|maxlengthTextArea`;
            } else if (typeof this.veeRules === 'object') {
                return {
                    ...this.veeRules,
                    maxlengthText: `${MAX_LENGTH_TEXT_AREA}`
                };
            }
            return 'maxlengthTextArea';
        }
    },
    mounted() {
        extend('maxlengthTextArea', {
            validate(value) {
                if (!value) {
                    return true;
                }
                return value.length <= MAX_LENGTH_TEXT_AREA;
            },
            params: ['max'],
            message: () => {
                return this.error.maxlengthTextArea;
            }
        });
    },
    methods: {
        inputData() {
            this.$emit('handleInput')
        }
    },
}
</script>
<style lang="scss" scoped>
.focus {
    box-shadow: none;
    border: 2px solid var(--primary-blue);
}

.invalid {
    border: 2px solid var(--color-red);
}

[type='email'],
[type='text'],
[type='password'] {
    background: transparent;
    border-radius: 0.3em;
    padding: 0;
    flex: 0 0 90%;
    height: 3em;
    border: 0;

    &:focus {
        box-shadow: none;
    }
}

.no-resize {
    resize: none;
}

.input-textarea::-webkit-scrollbar {
    width: 4px;
}

.input-textarea::-webkit-scrollbar-track {
    background-color: transparent;
}

.input-textarea::-webkit-scrollbar-thumb {
    background-color: var(--color-gray-light);
    border-radius: 4px;
}
</style>
