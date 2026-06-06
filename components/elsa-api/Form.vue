<template>
  <section class="bg-[#19114C]">
    <div class="bg-[url('@/assets/images/elsa-api/bg-form.svg')] bg-cover bg-no-repeat p-4 lg:p-14">
      <div class="text-center px-8 py-9">
        <h1 id="request-form" class="font-bold text-2xl lg:text-4xl leading-7 lg:leading-10 text-white w-full">
          Ready to learn more about ELSA API?
        </h1>
      </div>
      <div class="form-e-bg">
        <ValidationObserver ref="form">
          <div class="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-2">
            <ElsaApiFormItem
              v-model="form.first_name"
              type="text"
              placeholder="First name (*)"
              item-class="form-input form-e-item"
              vee-id="first_name"
              vee-name="First name"
              vee-rules="required"
            />
            <ElsaApiFormItem
              v-model="form.last_name"
              type="text"
              placeholder="Last name (*)"
              item-class="form-input form-e-item"
              vee-name="Last name"
              vee-rules="required"
            />
            <ElsaApiFormItem
              v-model="form.email"
              type="email"
              placeholder="Work email (*)"
              item-class="form-input form-e-item"
              vee-id="email"
              vee-name="Work email"
              vee-rules="required|email"
            />
            <ElsaApiFormItem
              v-model="form.company_name"
              type="text"
              placeholder="Company name (*)"
              item-class="form-input form-e-item"
              vee-id="company_name"
              vee-name="Company name"
              vee-rules="required"
            />
            <ElsaApiFormItem
              :is-required="false"
            >
              <select
                v-model="form.country"
                class="form-select form-e-item"
                @change="handleCountryChange"
              >
                <option
                  v-for="{ name, iso2 } in countryList"
                  :key="iso2"
                  :value="iso2"
                >
                  {{ name }}
                </option>
              </select>
            </ElsaApiFormItem>
            <ElsaApiFormItem
              vee-id="phone_number"
              vee-name="Phone number"
              :vee-rules="`${touched ? 'required' : ''}|valid`"
            >
              <vue-tel-input
                ref="telInput"
                v-model="form.phone"
                v-bind="bindTelInputProps"
                class="form-input w-full h-9 md:h-12 pl-1 md:pl-3"
                @input="handleTelInputChange"
                @blur="handlePhoneBlur"
              />
            </ElsaApiFormItem>
            <ElsaApiFormItem
              :is-required="false"
              wrap-class="lg:col-span-2"
            >
              <select
                v-model="form.plan"
                class="form-select form-e-item"
              >
                <option v-for="plan in plans" :key="plan" :value="plan">Plan: {{ plan }}</option>
              </select>
            </ElsaApiFormItem>
            <ElsaApiFormItem
              vee-id="inquiry"
              vee-name="Detailed inquiry"
              vee-rules="required"
              wrap-class="lg:col-span-2"
            >
              <textarea
                v-model="form.inquiry"
                class="form-textarea form-e-txt"
                placeholder="Please provide more details about your request (*)"
                rows="5"
              >
              </textarea>
            </ElsaApiFormItem>
            <div class="lg:col-span-2 flex items-center justify-center">
              <button
                class="btn form-e-btn"
                :disabled="loading"
                @click="onSubmit"
              >
                <template v-if="loading">
                  <svg class="motion-reduce:hidden animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </template>
                <template v-else>
                  Submit
                </template>
              </button>
            </div>
            <div v-if="isError" class="lg:col-span-2 flex items-center justify-center lg:pt-4 text-red-600 text-sm lg:text-lg lg:leading-5">
              Oops. You already sent an inquiry. We’ll reach out soon.
            </div>
          </div>
        </ValidationObserver>
      </div>
    </div>
    <!--Toast-->
    <div v-if="isError" class="'alert-toast fixed top-0 right-0 m-8 w-5/6 md:w-full max-w-sm">
      <div class="flex items-start justify-between w-full p-5 bg-white h-24 rounded shadow-lg text-sm lg:text-lg">
        <svg viewBox="64 64 896 896" data-icon="close-circle" width="32" height="32" fill="currentColor" aria-hidden="true" focusable="false" class="text-red-600 mr-2 pt-1">
          <path d="M685.4 354.8c0-4.4-3.6-8-8-8l-66 .3L512 465.6l-99.3-118.4-66.1-.3c-4.4 0-8 3.5-8 8 0 1.9.7 3.7 1.9 5.2l130.1 155L340.5 670a8.32 8.32 0 0 0-1.9 5.2c0 4.4 3.6 8 8 8l66.1-.3L512 564.4l99.3 118.4 66 .3c4.4 0 8-3.5 8-8 0-1.9-.7-3.7-1.9-5.2L553.5 515l130.1-155c1.2-1.4 1.8-3.3 1.8-5.2z"></path>
          <path d="M512 65C264.6 65 64 265.6 64 513s200.6 448 448 448 448-200.6 448-448S759.4 65 512 65zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"></path>
        </svg>
        Oops. You already sent an inquiry. <br/> We’ll reach out soon.
        <label class="close cursor-pointer" title="close" @click="isError = !isError">
          <svg class="fill-current" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 18 18">
            <path d="M14.53 4.53l-1.06-1.06L9 7.94 4.53 3.47 3.47 4.53 7.94 9l-4.47 4.47 1.06 1.06L9 10.06l4.47 4.47 1.06-1.06L10.06 9z"></path>
          </svg>
        </label>
      </div>
    </div>
  </section>
</template>

<script>
import { extend, ValidationObserver } from 'vee-validate'
import { required, email } from "vee-validate/dist/rules"
import 'vue-tel-input/dist/vue-tel-input.css'
import { VueTelInput } from 'vue-tel-input'
import COUNTRY_DATA from '../../constants/countryData'


export default {
  components: {
    VueTelInput,
    ValidationObserver
  },
  data() {
    return {
      loading: false,
      countryList: COUNTRY_DATA,
      isValidPhone: false,
      touched: false,
      form: {
        first_name: undefined,
        last_name: undefined,
        email: undefined,
        country: undefined,
        phone_number: undefined,
        company_name: undefined,
        plan: 'Premium (Unscripted)',
        inquiry: undefined,
      },
      bindTelInputProps: {
        mode: 'auto',
        required: true,
        dropdownOptions: {
          showDialCodeInList: true,
          showDialCodeInSelection: true,
          showFlags: true,
        },
        inputOptions: {
          showDialCode: false,
          placeholder: 'Phone number (*)',
        },
        autoFormat: false,
      },
      plans: ['Standard (Scripted)', 'Premium (Scripted)', 'Standard (Unscripted)', 'Premium (Unscripted)'],
      isError: false,
    }
  },
  computed: {
    contact() {
      return this.form.email + '|' + this.form.phone_number;
    }
  },
  watch: {
    contact (newValue, oldValue) {
      if (newValue !== oldValue) {
        this.isError = false
      }
    }
  },
  mounted() {
    extend('valid', {
      validate: this.validatePhone,
      message: 'Please include a phone number.',
    })
    extend("required", {
      ...required,
      message: (fieldName, placeholders) => {
        if (fieldName === 'Phone number') return 'Please include a phone number.';
        if (fieldName === 'Work email') return 'Please correct your work email.';
        if (fieldName === 'Company name') return 'Please let us know where you work.';
        if (fieldName === 'Detailed inquiry') return 'Please provide more details about your request.';
        return `Please let us know your ${fieldName.toLowerCase()}.`;
      }
    });
    extend("email", {
      ...email,
      message: 'Please correct your work email'
    });
  },
  methods: {
    async onSubmit() {
      this.touched = true
      const isValid = await this.$refs.form.validate()
      if (isValid && this.isValidPhone) {
        const data = Object.assign({}, this.form)
        const countrySelected = COUNTRY_DATA.find(item => item.iso2 === data.country)
        const country = countrySelected ? countrySelected.name : 'Vietnam'
        data.country = country

        try {
          this.loading = true
          const resp = await this.$axios.$post(process.env.websiteURL + '/api/request-api-key', data)
          if (resp.success) {
            await this.$router.push(`/en/elsa-api/request-received`)
          } else {
            this.isError = true
          }
        } catch (error) {
          this.isError = true
          this.loading = false
        }
      }
    },
    handleTelInputChange(number, phoneObject) {
      if (this.form.country !== phoneObject?.country?.iso2) {
        this.setCountry(phoneObject?.country?.iso2)
      }
      if (phoneObject?.valid) {
        this.form.phone_number = phoneObject?.number
      }
      this.isValidPhone = phoneObject?.valid || false
      if (this.isValidPhone) {
        this.form.phone = phoneObject?.nationalNumber
        this.$refs.telInput.phone = phoneObject?.nationalNumber

      }
    },
    setCountry(iso2) {
      this.form.country = iso2.toLowerCase()
    },
    handleCountryChange(event) {
      this.$refs.telInput.choose(event.target.value.toUpperCase())
    },
    handlePhoneBlur() {
      this.touched = true
    },
    validatePhone() {
      return this.isValidPhone
    },
    setPlan(value) {
      this.form.plan = value
    },
  },
}
</script>

<style lang="postcss" scoped>
.form-e-item {
  @apply block rounded-full w-full h-9 lg:h-12 px-4 md:px-6  text-sm lg:text-lg lg:leading-5 border-gray-300;
}
.form-e-bg {
  @apply bg-[#FFFFFF] shadow-[0_22_24_10_rgba(0,0,0,0.05)] border border-solid rounded-3xl max-w-2xl w-full px-4 py-6 md:p-6 lg:p-9 mx-auto;
}
.form-e-btn {
 @apply bg-sky-500 px-6 py-4 text-lg md:text-xl leading-6 rounded-full font-semibold text-white inline-flex items-center justify-center min-w-[13rem] md:min-w-[8.5rem] w-auto;
}
.form-e-txt {
  @apply block rounded-[24px] w-full px-4 md:px-6 py-4 md:py-5  text-sm lg:text-lg lg:leading-5 border-gray-300;
}
</style>

<style scoped>
.btn:hover {
  background: linear-gradient(270deg, #29f4ff -46.11%, #5257ff 151.97%);
}
.vue-tel-input {
  border-radius: 9999px;
  border-color: rgb(209 213 219);
}
::v-deep .vti__dropdown:hover {
  background-color: unset;
}
::v-deep .vti__selection .vti__country-code {
  padding-right: 5px;
  font-size: 0.875rem;
  line-height: 1.25rem;
}
::v-deep .vti__input {
  font-size: 0.875rem;
  line-height: 1.25rem;
}
@media (min-width: 1024px) {
  ::v-deep .vti__selection .vti__country-code, ::v-deep .vti__input {
    font-size: 1.125rem;
    line-height: 1.25rem;
  }
}
/* Toast open/load animation */
.alert-toast {
  -webkit-animation: slide-in-right 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
  animation: slide-in-right 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
}

@-webkit-keyframes slide-in-right {
  0% {
    -webkit-transform: translateX(1000px);
    transform: translateX(1000px);
    opacity: 0
  }

  100% {
    -webkit-transform: translateX(0);
    transform: translateX(0);
    opacity: 1
  }
}

@keyframes slide-in-right {
  0% {
    -webkit-transform: translateX(1000px);
    transform: translateX(1000px);
    opacity: 0
  }

  100% {
    -webkit-transform: translateX(0);
    transform: translateX(0);
    opacity: 1
  }
}
</style>
