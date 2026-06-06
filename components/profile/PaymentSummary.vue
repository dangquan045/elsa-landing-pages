<template>
  <div class="summary">
    <h2 class="summary__title">{{$t('profile.upgrade.payment_summary')}}</h2>
    <p class="summary__subtitle mb-3 lg:mb-4">{{$t('profile.upgrade.your_subscription')}}:</p>
    <div class="row">
      <div class="selected-product">
          <span>
              <span class="option-product__name">
                  {{ selectedProduct.label }}
              </span>
              <br>

          </span>

        <span v-if="selectedProduct.label" class="option-product__price">
          <span class="option-product__price--annual">
            {{ $parent.$parent.currencyFormat(selectedProduct.first_cycle_price>0?selectedProduct.first_cycle_price:selectedProduct.price, selectedProduct.currency, selectedProduct.country_locale) }}
          </span>
          <span v-if="false" class="option-product__price--month">
            {{ $parent.$parent.currencyFormat(selectedProduct.pricePerMonth, selectedProduct.currency, selectedProduct.country_locale) }}/month
          </span>
        </span>
      </div>
      <hr class="mb-3 lg:mb-4 mt-3 lg:mt-4"/>
    </div>
    <div v-if="unusedMoney.total" class="row">
      <template v-if="isLifetime">
        <p class="text-sm italic text-orange-500 mb-1">Your Lifetime Pro membership has already covered part of the upgrade.</p>
      </template>
      <template v-else>
        <span class="unused-money mb-3 lg:mb-5">
          <span class="unused-money__title">
            {{$t('profile.upgrade.remaining_balance_from_current_membership')}}
            <span v-tooltip:top.tooltip="tooltipText">
              <img src="@/assets/images/profile/information.svg" />
            </span>
          </span>
          <span class="unused-money__money">-{{ $parent.$parent.currencyFormat(unusedMoney.total, selectedProduct.currency, selectedProduct.country_locale) }}</span>
        </span>
      </template>
    </div>
    <div class="row">
      <span class="total-payment">
        <span class="total-payment__title">{{$t('profile.upgrade.total_payment')}}</span>
        <span class="total-payment__money">{{ $parent.$parent.currencyFormat((selectedProduct.first_cycle_price>0?selectedProduct.first_cycle_price:selectedProduct.price) - unusedMoney.total, selectedProduct.currency, selectedProduct.country_locale) }}</span>
      </span>
    </div>
    <hr class="mb-3 lg:mb-4 mt-3 lg:mt-4"/>
    <div class="w-full text-center submit-button mb-3 lg:mb-4">
      <ProfileCommonButton :text="buttonText" :disabled="paymentMethod === ''" @click="clickBuy" />
    </div>
    <div class="row">
      <i18n
        v-if="selectedProduct.type==='subscription' && unusedMoney.total"
        tag="p"
        path="profile.upgrade.summary_footer_text_1"
        class="text-sm text-[#8F8EA1] mb-4 leading-6"
      >
        <template #unusedMoney>
          <b>{{ $parent.$parent.currencyFormat(unusedMoney.total, selectedProduct.currency, selectedProduct.country_locale) }}</b>
        </template>
        <template #paymentTotal>
          <b>{{ $parent.$parent.currencyFormat((selectedProduct.first_cycle_price>0?selectedProduct.first_cycle_price:selectedProduct.price) - unusedMoney.total, selectedProduct.currency, selectedProduct.country_locale) }}</b>
        </template>
        <template #nextBilling>
          <b>{{ $parent.$parent.currencyFormat(selectedProduct.price, selectedProduct.currency, selectedProduct.country_locale) }}</b>
        </template>
        <template #nextBillingDate>
          <b>{{ nextBillingDate }}</b>
        </template>
        <template #termsOfService>
          <a target="_blank" class='text-[#3CADFF] underline' href='https://elsaspeak.com/terms'>{{$t('profile.upgrade.terms_of_service')}}</a>
        </template>
      </i18n>
      <i18n
        v-else-if="selectedProduct.type==='subscription'"
        tag="p"
        path="profile.upgrade.summary_footer_text_1_1"
        class="text-sm text-[#8F8EA1] mb-4 leading-6"
      >
        <template #nextBilling>
          <b>{{ $parent.$parent.currencyFormat(selectedProduct.price, selectedProduct.currency, selectedProduct.country_locale) }}</b>
        </template>
        <template #nextBillingDate>
          <b>{{ nextBillingDate }}</b>
        </template>
        <template #termsOfService>
          <a target="_blank" class='text-[#3CADFF] underline' href='https://elsaspeak.com/terms'>{{$t('profile.upgrade.terms_of_service')}}</a>
        </template>
      </i18n>
      <i18n
        v-if="selectedProduct.type==='subscription'"
        tag="p"
        path="profile.upgrade.summary_footer_text_2"
        class="text-sm text-[#8F8EA1] leading-6"
      >
        <template #supportEmail>
          <a class='text-[#3CADFF] underline' href='mailto:support@elsanow.io'>support@elsanow.io</a>
        </template>
        <template #termsOfService>
          <a target="_blank" class='text-[#3CADFF] underline' href='https://elsaspeak.com/terms'>{{$t('profile.upgrade.terms_of_service')}}</a>
        </template>
      </i18n>
      <i18n
        v-else
        tag="p"
        path="profile.upgrade.summary_footer_text_2_1"
        class="text-sm text-[#8F8EA1] leading-6"
      >
        <template #supportEmail>
          <a class='text-[#3CADFF] underline' href='mailto:support@elsanow.io'>support@elsanow.io</a>
        </template>
        <template #termsOfService>
          <a target="_blank" class='text-[#3CADFF] underline' href='https://elsaspeak.com/terms'>{{$t('profile.upgrade.terms_of_service')}}</a>
        </template>
      </i18n>
    </div>
  </div>
</template>

<script>
export default {
  directives: {
    tooltip: (el, binding) => {
      const position = binding.arg || "top"
      const tooltipText = binding.value || "Tooltip text"

      el.setAttribute("position", position)
      el.setAttribute("tooltip", tooltipText)
    }
  },
  props: {
    unusedMoney: {
      type: Object,
      default: () => {}
    },
    selectedProduct: {
      type: Object,
      default: () => {}
    },
    isLifetime: {
      type: Boolean,
      default: false
    },
  },
  data() {
    return {
      paymentMethods: [],
      paymentMethod: ''
    }
  },
  computed: {
    nextBillingDate() {
      if (this.selectedProduct.interval) {
        const year = new Date().getFullYear()
        const month = new Date().getMonth()
        const day = new Date().getDate()
        let date = new Date(year, month, day)
        const INTERVAL = {
          ONE_MONTH: { key: 'one_month', value: 1 },
          THREE_MONTHS: { key: 'three_months', value: 3 },
          SIX_MONTHS: { key: 'six_months', value: 6 },
          ONE_YEAR: { key: 'one_year', value: 12 },
          TWO_YEARS: { key: 'two_years', value: 24 },
          LIFETIME: { key: 'lifetime', value: 0 },
          ONE_DAY: { key: 'one_day', value: 1 },
        }
        const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        // For Pro2Premium upgrading, do not apply Trial
        // if (this.selectedProduct.trial_period_days > 0) {
        //   date = new Date(year, month, day + this.selectedProduct.trial_period_days)
        // } else
        if (this.selectedProduct.interval === INTERVAL.TWO_YEARS.key) {
          date = new Date(year + 2, month, day)
        } else if (this.selectedProduct.interval === INTERVAL.ONE_YEAR.key) {
          date = new Date(year + 1, month, day)
        } else if (this.selectedProduct.interval === INTERVAL.SIX_MONTHS.key) {
          date = new Date(year, month + INTERVAL.SIX_MONTHS.value, day)
        } else if (this.selectedProduct.interval === INTERVAL.THREE_MONTHS.key) {
          date = new Date(year, month + INTERVAL.THREE_MONTHS.value, day)
        } else if (this.selectedProduct.interval === INTERVAL.ONE_DAY.key) {
          date = new Date(year, month, day + INTERVAL.ONE_DAY.value)
        }

        return date.getDate() + 'th ' + shortMonths[date.getMonth()] + ' ' + date.getFullYear()
      }
      return '';
    },
    buttonText() {
      if(this.selectedProduct.type === 'subscription' && this.unusedMoney.total && this.selectedProduct.product_type === 'premium') return this.$t('profile.upgrade.buttonText.upgrade_to_premium')
      else if (this.selectedProduct.type === 'subscription' && this.unusedMoney.total) return this.$t('profile.upgrade.buttonText.upgrade')
      else if (this.selectedProduct.type === 'subscription') return this.$t('profile.upgrade.buttonText.subscribe')
      else return this.$t('profile.upgrade.buttonText.purchase')
    },
    tooltipText() {
      return this.$t('profile.upgrade.tooltip_text', { unusedMoney: this.$parent.$parent.currencyFormat(this.unusedMoney.metadata.exchange[1], this.selectedProduct.currency, this.selectedProduct.country_locale) })
    }
  },
  created() {
    this.paymentMethods.push({
        text: 'Add a new card',
        id: 'new',
    })
    this.paymentMethod = this.paymentMethods[0]?.id
  },
  methods: {
    clickBuy() {
      this.$emit('clickbuy');
    }
  }
}
</script>

<style lang="postcss" scoped>
  .selected-product {
    @apply flex flex-row flex-grow flex-shrink justify-between items-start min-h-[50px];
  }

  .option-product__name {
    @apply text-base font-medium text-[#1F1D44] whitespace-nowrap;
  }

  .option-product__price {
    @apply text-base md:text-xl text-[#1F1D44] flex flex-col items-end;
  }

  .option-product__price--annual {
    @apply text-lg lg:text-2xl text-[#1F1D44] font-bold leading-4;
  }

  .option-product__price--month {
    @apply text-[#949FB2] text-xs md:text-sm font-medium py-1 whitespace-nowrap;
  }
</style>

<style lang="scss" scoped>
  .summary {
    border-radius: 1rem;
    background: #F7F7F7;
    margin-top: 1.5rem;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    width: 100%;
    @media (min-width: 1024px) {
      width: 50%;
      padding: 1.5rem 2.5rem;
    }
    &__title {
      color: var(--light-neutral-typography-content-icons-primary, #1F1D44);
      font-size: 1.25rem;
      font-style: normal;
      font-weight: 700;
      line-height: 2rem; /* 160% */
      margin-bottom: 0.5rem;
      @media (min-width: 1024px) {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
      }
    }
    &__subtitle {
      color: var(--light-neutral-typography-content-icons-tertiary, #8F8EA1);
      font-size: 1rem;
      font-style: normal;
      font-weight: 500;
      line-height: 1.5rem; /* 150% */
    }
  }
  .unused-money {
    display: flex;
    justify-content: space-between;
    font-style: normal;
    line-height: 1.5rem; /* 133.333% */
    letter-spacing: -0.025rem;
    &__title {
      font-weight: 400;
      font-size: 0.875rem;
      display: flex;
      gap: 0.5rem;
      width: 52%;
      @media (min-width: 1024px) {
        font-size: 1.125rem !important;
        width: unset;
      }
    }
    &__money {
      font-weight: 700;
      font-size: 1rem;
      @media (min-width: 1024px) {
        font-size: 1.125rem !important;
      }
    }
  }

  .total-payment {
    display: flex;
    justify-content: space-between;
    &__title {
      font-size: 1rem;
      font-style: normal;
      line-height: 1.5rem; /* 133.333% */
      letter-spacing: -0.025rem;
      font-weight: 700;
      @media (min-width: 1024px) {
        font-size: 1.125rem;
      }
    }
    &__money {
      font-size: 1.125rem;
      font-style: normal;
      font-weight: 700;
      line-height: 2rem; /* 133.333% */
      letter-spacing: -0.075rem;
      @media (min-width: 1024px) {
        font-size: 1.5rem;
      }
    }
  }
  .submit-button {
    font-size: 0.625rem;
  }
  .option-product__name {
    font-size: 1.125rem;
    white-space: normal;
    word-break: break-word;
    @media (min-width: 1024px) {
      font-size: 1.5rem;
    }
  }

  .selected-product {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    & .option-product__name {
      background: linear-gradient(314deg, #713FF4 0%, #CD55FF 100%);
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  [tooltip] {
  &:before,
  &:after {
    font-size: 0.875rem; /* opinion 3 */
    line-height: 1.5;
    letter-spacing: 1px;
    font-weight: 400;
  }
  &:after {
    min-width: 292px;
    background: #121131;
    text-align: left;
    padding: 0.375rem 0.75rem;
  }
}

</style>
