<template>
    <ProfileCommonSingleSelection v-model="selectedProduct" 
        class="product-selection" 
        :options="products" 
        track-by="id">
      <template #selectedLabel="{ option }">
        <div class="selected-product">
            <span>
                <span class="option-product__name">
                    {{ option.label }}
                </span>
                <br>
                <span v-if="option.type=='subscription' && option.first_cycle_price<option.price" class="option-product__price--annual">
                    {{$t('profile.next_billing')}}
                    {{ $parent.$parent.currencyFormat(option.price, option.currency, option.country_locale) }}
                </span>
            </span>
          
          <span v-if="option.label" class="option-product__price">
            <span class="option-product__price--month">
              {{ $parent.$parent.currencyFormat(option.first_cycle_price>0?option.first_cycle_price:option.price, option.currency, option.country_locale) }}
            </span>
          </span>
        </div>
      </template>
      <template #dropdownIcon>
        <img src="@/assets/images/profile/arrow-down.svg" />
      </template>
      <template #upIcon>
        <img src="@/assets/images/elsa-app/arrow-up.svg" />
      </template>
      <template #option="{ option }">
        <div class="selected-product">
            <span>
                <span class="option-product__name">
                    {{ option.label }}
                </span>
                <br>
                <span v-if="option.type=='subscription' && option.first_cycle_price<option.price" class="option-product__price--annual">
                    {{$t('profile.next_billing')}}
                    {{ $parent.$parent.currencyFormat(option.price, option.currency, option.country_locale) }}
                    </span>
            </span>
          
            <span v-if="option.label" class="option-product__price">
                <span class="option-product__price--month">
                {{ $parent.$parent.currencyFormat(option.first_cycle_price>0?option.first_cycle_price:option.price, option.currency, option.country_locale) }}
                </span>
            </span>
        </div>
      </template>
    </ProfileCommonSingleSelection>
  </template>
  
  <script>
  export default {
    props: {
        products: {
            type: Array,
            default: () => []
        },
        initProduct: {
            type: Object,
            default: () => {}
        }
    },
    data() {
      return {
        selectedPaymentMethod: '',
        selectedProduct: this.initProduct || {}
      }
    },
    // computed: {
    //     selectedProduct: {
    //        get(){
    //          return this.cSelectedProduct;
    //        },
    //        set(val){
    //           this.cSelectedProduct = val;
    //        } 
    //     }
    // },
    watch: {
        initProduct(val) {
            this.selectedProduct = val;
        },
        selectedProduct(val) {
            this.$emit('input', val)
            this.$emit('change', val)
        },
    },
    async mounted() {
      
    },
    methods: {
      
    },
  }
  </script>
  
  <style lang="postcss" scoped>
  .selected-product {
    @apply flex flex-row flex-grow flex-shrink justify-between items-center min-h-[50px];
  }
  
  .option-product__name {
    @apply text-base font-medium text-[#1F1D44] whitespace-nowrap;
  }
  
  .option-product__price {
    @apply text-base md:text-xl text-[#1F1D44] flex flex-col items-end;
  }
  
  .option-product__price--month {
    @apply text-base text-[#1F1D44] font-semibold leading-4;
  }
  
  .selected-product .option-product__price--annual {
    @apply text-[#949FB2] text-xs md:text-sm font-normal py-1 whitespace-nowrap;
  }
  </style>
  
  <style lang="scss" scoped>
  .option-product__name {
    font-size: 1rem;
    white-space: normal;
    word-break: break-word;
    @media (min-width: 1024px) {
      font-size: 1.125rem;
    }
  }
  .single-selection__selected .option-product__price--month {
    color: var(--light-neutral-typography-content-icons-primary, #1F1D44);
    text-align: right;
    /* Speech Analyzer -> SF Pro/Copy -> Bold */
    font-family: SF Pro Display;
    font-size: 1rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.5; /* 133.333% */
    letter-spacing: -0.025rem;
    @media (min-width: 1024px) {
      font-size: 1.125rem;
    }
  }
  .product-selection {
    ::v-deep .single-selection__wrapper {
    //   border: 2px solid transparent;
      border-radius: 6px;
    }
  
    ::v-deep .single-selection__selected--focus {
      background-image: linear-gradient(#fff, #fff), linear-gradient(180deg, #29f4ff -46.11%, #5257ff 151.97%);
      background-origin: border-box;
      background-clip: content-box, border-box;
    }
  
    ::v-deep .single-selection__selected {
      padding: 0.875rem 1rem;
      border-radius: 12px;
      display: flex;
      flex-direction: row;
      align-items: center;  
      border: 0.2em solid #713FF4;

      @media (min-width: 1024px) {
        padding: 1rem 1.5rem;
      }
      & .option-product__name {
        background: linear-gradient(314deg, #713FF4 0%, #CD55FF 100%);
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }
  
    ::v-deep .single-selection__options {
      max-height: 100vh;
      border-radius: 12px;
      box-shadow: 2px 4px 12px 0px rgba(0, 0, 0, 0.16);
    }
  
    ::v-deep .single-selection__option {
      padding: 0.875rem 1rem;
      @media (min-width: 1024px) {
        padding: 1rem 1.5rem;
      }
      &--selected,
      &:hover {
        background: #F3E8FC;
        & .option-product__name {
            background: linear-gradient(314deg, #713FF4 0%, #CD55FF 100%);
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
      }
      
    }
  
    ::v-deep .single-selection__dropdown-icon {
      flex-basis: 32px;
      position: unset;
      display: flex;
      justify-content: flex-end;
      border-left: 1px solid rgba(39, 39, 39, 0.271);
      height: 2.2em;
      margin-left: 0.5rem;
      padding-right: 0;
      @media (min-width: 1024px) {
        margin-left: 15px;
      }
  
      img {
        width: 20px;
      }
    }
  }
  </style>
  