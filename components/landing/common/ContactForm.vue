<template>
    <div class="w-full h-auto rounded-[16px] p-[32px_16px] lg:p-[46px_24px] bg-white">
        <ValidationObserver ref="contractForm">
            <div :class="[
                'form-contract flex flex-col gap-y-[16px] lg:gap-y-[20px]',
            ]">
                <div :class="['grid grid-cols-1 [&>span]:!h-auto gap-y-[16px]', 'lg:grid-cols-2 lg:gap-x-[12px]']">
                    <LandingCommonBaseFormInputText v-model="form.firstName" type="text"
                        :placeholder="placeholder.firstName" vee-id="firstName" vee-name="firstName"
                        vee-rules="required" is-required />
                    <LandingCommonBaseFormInputText v-model="form.lastName" type="text"
                        :placeholder="placeholder.lastName" vee-id="lastName" vee-name="lastName" vee-rules="required"
                        is-required />
                </div>
                <div class="grid grid-cols-1 [&>span]:!h-auto">
                    <LandingCommonBaseFormInputText v-model="form.email" type="text" :placeholder="placeholder.email"
                        vee-id="email" vee-name="email" vee-rules="required|email" is-required />
                </div>
                <div :class="['grid grid-cols-1 [&>span]:!h-auto gap-y-[16px]', 'lg:grid-cols-2 lg:gap-x-[12px]']">
                    <LandingCommonBaseFormSingleSelect ref="countrySelect" v-model="form.countryCode"
                        :options="countryList" vee-id="countryCode" vee-name="countryCode" is-emit @setIso2="setIso2" />
                    <LandingCommonBaseFormInputPhone v-model="form.phoneNumber" :code="form.countryCode" is-required
                        :placeholder="placeholder.phoneNumber" vee-id="phoneNumber" vee-name="phoneNumber"
                        vee-rules="required|phone" />
                </div>
                <div class="grid grid-cols-1 [&>span]:!h-auto">
                    <LandingCommonBaseFormInputText v-model="form.jobTitle" type="text"
                        :placeholder="type === organizationType.SCHOOL ? placeholder.schoolJobTitle : placeholder.businessJobTitle"
                        vee-id="jobTitle" vee-name="jobTitle" vee-rules="required" is-required />
                </div>
                <div :class="['grid grid-cols-1 [&>span]:!h-auto gap-y-[16px]', 'lg:grid-cols-2 lg:gap-x-[12px]']">
                    <LandingCommonBaseFormInputText v-model="form.organization_name" type="text"
                        :placeholder="type === organizationType.SCHOOL ? placeholder.schoolName : placeholder.companyName"
                        vee-id="organization_name" vee-name="organization_name" vee-rules="required" is-required />
                    <LandingCommonBaseFormInputText v-model="form.organization_size" type="text"
                        :placeholder="type === organizationType.SCHOOL ? placeholder.schoolSize : placeholder.companySize"
                        vee-id="organization_size" vee-name="organization_size" vee-rules="number" />
                </div>
                <div class="grid grid-cols-1 [&>span]:!h-auto">
                    <LandingCommonBaseFormInputTextArea v-model="form.note" :placeholder="placeholder.note"
                        vee-id="note" vee-name="note" no-resize />
                </div>
            </div>
            <div class="w-full flex justify-center">
                <button :class="[
                    'w-full h-[56px] mt-[32px] rounded-[300px] bg-button hover:!text-white text-white outline-none',
                    'lg:mt-[40px] lg:text-[20px] lg:w-[224px] lg:h-[72px] lg:leading-[24px] lg:rounded-[123px]',
                ]" @click="submitForm()">
                    <span v-if="isLoading" class="loading w-[24px] h-[24px] lg:w-[30px] lg:h-[30px]"></span>
                    <span v-else>{{ textButton }}</span>
                </button>
            </div>
        </ValidationObserver>
    </div>
</template>
<script>
import { ValidationObserver, extend } from 'vee-validate';
import { email, required } from 'vee-validate/dist/rules'
import { COUNTRY_JAPAN, COUNTRYCODE_JAPAN, REGEX, ORGANIZATION_TYPE, ERROR_SUBMIT, MAX_LENGTH_PHONE, COUNTRY_DATA } from '../../../constants/Landing'
export default {
    components: {
        ValidationObserver
    },
    props: {
        type: {
            type: String,
            default: ""
        }
    },
    data() {
        return {
            isSubmitForm: false,
            isLoading: false,
            organizationType: ORGANIZATION_TYPE,
            countryList: COUNTRY_DATA.map((item) => ({
                label: item.name,
                value: item.dialCode,
                iso2: item.iso2
            })),
            form: {
                firstName: '',
                lastName: '',
                email: '',
                jobTitle: '',
                country: COUNTRY_JAPAN,
                countryCode: COUNTRYCODE_JAPAN,
                phoneNumber: '',
                organization_name: '',
                organization_size: null,
                note: '',
            },
            error: {
                firstName: {
                    required: '名前を入力してください'
                },
                lastName: {
                    required: '名字を入力してください'
                },
                email: {
                    required: 'メールアドレスを入力してください',
                    invalidEmail: '有効なメールアドレスを入力してください'
                },
                phoneNumber: {
                    required: '電話番号を入力してください',
                    invalidPhoneRegex: '電話番号が無効です',
                    invalidCharRegex: '半角数字を入力してください',
                    invalidMaxLength: `${MAX_LENGTH_PHONE}数字以内で入力してください`,
                },
                jobTitle: {
                    schoolRequired: '役職を入力してください',
                    businessRequired: '部門・役職を入力してください'
                },
                organization_name: {
                    required: '会社名を入力してください'
                },
                organization_size: {
                    schoolInvalidNumber: '生徒数は数値でなければなりません',
                    businessInvalidNumber: '従業員数は数値でなければなりません',
                    schoolInvalidMaxLength: '5数字以内で入力してください',
                    businessInvalidMaxLength: '7数字以内で入力してください'
                }
            },
            placeholder: {
                firstName: '名',
                lastName: '姓',
                email: '勤務先Eメールアドレス',
                schoolJobTitle: '役職',
                businessJobTitle: '部門・役職',
                country: '',
                phoneNumber: '電話番号',
                schoolName: '学校名',
                schoolSize: '生徒数',
                companyName: '会社名',
                companySize: '従業員数',
                note: 'お問合せに関する詳細をご記載ください \n例）見積もりがほしい。試してみたい。',
            },
            textButton: '送信',
            maxLengthOrganizationSizeSchool: 5,
            maxLengthOrganizationSizeBusiness: 7,
            iso2: null
        }
    },
    watch: {
        'form.countryCode'(newCode) {
            if (newCode) {
                const country = this.countryList.find((country) => country.value === newCode && country.iso2 === this.iso2);
                if (country) {
                    this.form.country = country.label
                }
            }
        },
        'form.organization_size'(newValue) {
            if (newValue === '0') {
                this.form.organization_size = '';
            }
        },
        iso2(newValue) {
            if (newValue) {
                const country = this.countryList.find((country) => country.value === this.form.countryCode && country.iso2 === newValue);
                if (country) {
                    this.form.country = country.label
                }
            }
        },
    },
    mounted() {
        extend('required', {
            ...required,
            message: (field) => {
                return this.getErrorRequiredMessageByField(field);
            }
        })
        extend('email', {
            ...email,
            message: () => {
                return this.error.email.invalidEmail
            }
        })
        extend('phone', {
            validate: (value) => {
                if (value.length < 10) {
                    return true;
                }
                const hasLetters = REGEX.LETTER_REGEX.test(value);
                if (hasLetters) {
                    return this.error.phoneNumber.invalidCharRegex;
                }
                if (value.length > MAX_LENGTH_PHONE) {
                    return this.error.phoneNumber.invalidMaxLength;
                }
                if (!REGEX.PHONE_NUMBER.test(value)) {
                    return this.error.phoneNumber.invalidPhoneRegex;
                }
                return true;
            }
        })
        extend('number', {
            validate: (value) => {
                if (isNaN(value) || value.trim() === '' || Number(value) <= 0) {
                    return this.type === this.organizationType.SCHOOL ? this.error.organization_size.schoolInvalidNumber : this.error.organization_size.businessInvalidNumber;
                }
                const maxLength = this.type === this.organizationType.SCHOOL ? this.maxLengthOrganizationSizeSchool : this.maxLengthOrganizationSizeBusiness;
                if (value.length > maxLength) {
                    return this.type === this.organizationType.SCHOOL
                        ? this.error.organization_size.schoolInvalidMaxLength
                        : this.error.organization_size.businessInvalidMaxLength;
                }
                return true;
            },
        });
    },
    methods: {
        async submitForm() {
            if (this.isSubmitForm === true) {
                return;
            }
            const success = await this.$refs.contractForm.validate();
            if (success) {
                this.isLoading = true;
                this.isSubmitForm = true;
                const params = {
                    type: this.type,
                    email: this.form?.email?.trim() || '',
                    phone: `${this.form?.countryCode || ''}${this.form?.phoneNumber?.trim() || ''}`,
                    name: `${this.form?.firstName?.trim() || ''} ${this.form?.lastName?.trim() || ''}`,
                    organization_name: this.form?.organization_name?.trim() || '',
                    ...(this.type === this.organizationType.SCHOOL ? {
                        number_of_students: this.form?.organization_size?.trim() || ''
                    } : { number_of_employees: this.form?.organization_size?.trim() || '' }),
                    job_title: this.form?.jobTitle?.trim() || '',
                    note: this.form?.note?.trim() || '',
                    country: this.form?.country || '',
                };
                this.$axios.post(
                    `${process.env.websiteURL}/api/elsab2bsolution`,
                    params,
                )
                    .then(() => {
                        this.$emit('open');
                        this.clearForm();
                        requestAnimationFrame(() => {
                            this.$refs.contractForm.reset();
                        });
                        this.isSubmitForm = false;
                        this.isLoading = false;
                    })
                    .catch((error) => {
                        this.isSubmitForm = false;
                        this.isLoading = false;
                        if (error?.response?.data?.error_code === ERROR_SUBMIT.VALIDATION_ERROR && error?.response?.data?.msg?.includes(ERROR_SUBMIT.INVALID_EMAIL)) {
                            this.$toast.error(this.error.email.invalidEmail);
                            return;
                        }
                        if (error?.response?.data?.msg === ERROR_SUBMIT.CONTACT_ALREADY_EXISTS) {
                            this.$toast.error(ERROR_SUBMIT.CONTACT_ALREADY_EXISTS_MESSAGE);
                            return;
                        }
                        this.$toast.error(ERROR_SUBMIT.GENERAL_ERROR_MESSAGE);
                    });
            }
        },
        getErrorRequiredMessageByField(field) {
            switch (field) {
                case 'firstName':
                    return this.error.firstName.required;
                case 'lastName':
                    return this.error.lastName.required;
                case 'email':
                    return this.error.email.required;
                case 'phoneNumber':
                    return this.error.phoneNumber.required;
                case 'jobTitle':
                    return this.type === this.organizationType.SCHOOL ? this.error.jobTitle.schoolRequired : this.error.jobTitle.businessRequired;
                case 'organization_name':
                    return this.error.organization_name.required;
                default:
                    return '※ 必須項目'
            }
        },
        clearForm() {
            if (this.form.country !== COUNTRY_JAPAN && this.form.countryCode !== COUNTRYCODE_JAPAN) {
                this.$refs.countrySelect.setSelectedOption(null);
            }
            this.iso2 = 'jp';
            this.form.firstName = '';
            this.form.lastName = '';
            this.form.email = '';
            this.form.jobTitle = '';
            this.form.country = COUNTRY_JAPAN;
            this.form.countryCode = COUNTRYCODE_JAPAN;
            this.form.phoneNumber = '';
            this.form.organization_name = '';
            this.form.organization_size = null;
            this.form.note = '';
        },
        setIso2(value) {
            if (value)
                this.iso2 = value
        }
    },
}
</script>
<style>
.loading {
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: white;
    animation: spin 1s linear infinite;
    display: inline-block;
    margin-right: 8px;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}
</style>