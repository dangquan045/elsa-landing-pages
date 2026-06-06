<template>
  <ElsaCheckoutSingleSelection v-model="selectedProduct" class="product-selection" :options="products" track-by="id">
    <template #selectedLabel="{ option }">
      <div class="selected-product">
        <span class="option-product__name">
          {{ option.label }}
        </span>
        <span v-if="option.label" class="option-product__price">
          <span v-if="option.pricePerMonth" class="option-product__price--month">
            {{ currencyFormat(option.pricePerMonth, option.currency, option.country_locale) }}/month
          </span>
          <span class="option-product__price--annual">
            billed
            {{ currencyFormat(option.price, option.currency, option.country_locale) }}
            {{ option.billing_label }}
          </span>
        </span>
      </div>
    </template>
    <template #dropdownIcon>
      <img src="@/assets/images/elsa-app/arrow-down.svg" />
    </template>
    <template #upIcon>
      <img src="@/assets/images/elsa-app/arrow-up.svg" />
    </template>
    <template #option="{ option }">
      <div class="selected-product">
        <span class="option-product__name">
          {{ option.label }}
        </span>
        <span v-if="option.label" class="option-product__price">
          <span v-if="option.pricePerMonth" class="option-product__price--month">
            {{ currencyFormat(option.pricePerMonth, option.currency, option.country_locale) }}/month
          </span>
          <span class="option-product__price--annual">
            billed
            {{ currencyFormat(option.price, option.currency, option.country_locale) }}
            {{ option.billing_label }}
          </span>
        </span>
      </div>
    </template>
  </ElsaCheckoutSingleSelection>
</template>

<script>
import { API_PAYMENTS_PRODUCTS } from '@/constants/apiUrl'
export default {
  data() {
    return {
      products: [],
      defaultCountry: 'US',
      country: 'US',
      countryCodeMapping: {
        ES: 'ES',
        JP: 'JA',
        KP: 'KO',
        KR: 'KO',
        PT: 'PT',
        BR: 'PT',
        VN: 'VI',
      },
      countryLocaleMapping: {
        ES: 'es-ES',
        JP: 'ja-JP',
        KP: 'ko',
        KR: 'ko-KR',
        PT: 'pt-PT',
        BR: 'pt-BR',
        VN: 'vi-VN',
      },
      codePrefix: '',
      discountCode: 'PROSUBEN',
      membership: '',
      selectedProduct: {},
      selectedPaymentMethod: '',
      membershipMapping: {
        lifetime_membership: 'life_time',
        two_years_credit: 'two_years',
        one_year_credit: 'one_year',
        six_months_credit: 'six_months',
        three_months_credit: 'three_months',
        one_month_credit: 'one_month',
        one_day_credit: 'one_day',
      },
    }
  },
  watch: {
    selectedProduct(val) {
      this.$emit('input', val)
      this.$emit('change', val)
    },
  },
  async mounted() {
    try {
      const { discount_code: discountCode, membership } = this.$route.query
      this.discountCode = discountCode || this.discountCode
      this.membership = this.membershipMapping[membership]
      await this.init()
    } catch (error) {
      // Error Handle
    }
  },
  methods: {
    async init() {
      const { data: products } = await this.$axios.get(process.env.paymentURL + API_PAYMENTS_PRODUCTS, {
        params: {
          codes: this.discountCode,
        },
      })
      const map = {
        one_month: { label: 'ELSA Pro - 1 Month', billing_label: 'monthly' },
        three_months: {
          label: 'ELSA Pro - 3 Months',
          billing_label: 'quarterly',
        },
        six_months: {
          label: 'ELSA Pro - 6 Months',
          billing_label: 'biannually',
        },
        one_year: { label: 'ELSA Pro - 1 Year', billing_label: 'annually' },
        two_years: { label: 'ELSA Pro - 2 Years', billing_label: 'two-yearly' },
        lifetime: { label: 'ELSA Pro - Lifetime', billing_label: 'lifetime' },
      }

      const INTERVAL = {
        ONE_MONTH: { key: 'one_month', value: 1 },
        THREE_MONTHS: { key: 'three_months', value: 3 },
        SIX_MONTHS: { key: 'six_months', value: 6 },
        ONE_YEAR: { key: 'one_year', value: 12 },
        TWO_YEARS: { key: 'two_years', value: 24 },
        LIFETIME: { key: 'lifetime', value: 0 },
      }
      products
        .filter((product) => product.interval !== 'six_months')
        .forEach((product) => {
          let pricePerMonth = 0
          if (product.interval === INTERVAL.TWO_YEARS.key) pricePerMonth = product.price / INTERVAL.TWO_YEARS.value
          else if (product.interval === INTERVAL.ONE_YEAR.key) pricePerMonth = product.price / INTERVAL.ONE_YEAR.value
          else if (product.interval === INTERVAL.SIX_MONTHS.key)
            pricePerMonth = product.price / INTERVAL.SIX_MONTHS.value
          else if (product.interval === INTERVAL.THREE_MONTHS.key)
            pricePerMonth = product.price / INTERVAL.THREE_MONTHS.value
          else if (product.interval === INTERVAL.ONE_MONTH.key) pricePerMonth = product.price / INTERVAL.ONE_MONTH.value

          // clean countrylocale: PROSUBEN -> EN
          const countryLocale = product.code.substring(product.code.length - 2, product.code.length) || 'EN'
          const ele = Object.assign(
            { pricePerMonth },
            map[product.interval],
            {
              country_locale: this.countryLocaleMapping[countryLocale.toUpperCase()] || 'en-US',
            },
            product
          )
          this.products.push(ele)
        })

      this.products.sort((a, b) => (a.price > b.price ? -1 : 1)).sort((a, b) => (a.code < b.code ? -1 : 1))
      // load selected product from pricing page
      let selectedIndex = 0
      if (this.membership !== undefined) {
        selectedIndex = this.products.findIndex((product) => product.interval === this.membership)
        if (selectedIndex === -1) {
          selectedIndex = 0
        }
      }

      this.selectedProduct = this.products[selectedIndex]
    },
    currencyFormat(number, currency = 'usd', locale = 'en-US') {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency.toUpperCase(),
      }).format(number)
    },
  },
}
</script>

<style lang="postcss" scoped>
.selected-product {
  @apply flex flex-row flex-grow flex-shrink justify-between items-center min-h-[50px];
}

.option-product__name {
  @apply text-base md:text-xl font-semibold text-[#ffffff] whitespace-nowrap;
}

.option-product__price {
  @apply text-base md:text-xl text-[#ffffff] flex flex-col items-end;
}

.option-product__price--month {
  @apply text-base text-[#ffffff] font-semibold leading-4;
}

.selected-product .option-product__price--annual {
  @apply text-[#949FB2] text-xs md:text-sm font-normal py-1 whitespace-nowrap;
}
</style>

<style lang="scss" scoped>
.product-selection {
  ::v-deep .single-selection__wrapper {
    border: 2px solid transparent;
    border-radius: 6px;
  }

  ::v-deep .single-selection__selected--focus {
    background-image: linear-gradient(#fff, #fff), linear-gradient(180deg, #29f4ff -46.11%, #5257ff 151.97%);
    background-origin: border-box;
    background-clip: content-box, border-box;

    .single-selection__selected {
      border-radius: 6px;
      background: rgba(56, 48, 124, 1);
    }
  }

  ::v-deep .single-selection__selected {
    border-radius: 6px;
    display: flex;
    flex-direction: row;
    padding-right: 0;
    align-items: center;
    background: #494184;
    border-color: #b5b2ce;
    padding-top: 0.2em;
    padding-bottom: 0.2em;
  }

  ::v-deep .single-selection__options {
    background-color: #40348b;
    max-height: 100vh;
  }

  ::v-deep .single-selection__option {
    &--selected,
    &:hover {
      background: #464b9f;
    }

    // background: black !important;
  }

  ::v-deep .single-selection__dropdown-icon {
    flex-basis: 50px;
    position: unset;
    display: flex;
    justify-content: center;
    border-left: 1px solid rgba(39, 39, 39, 0.271);
    height: 2.2em;
    margin-left: 15px;

    img {
      width: 20px;
    }
  }
}
</style>
