<template>
  <div 
    :class="(selected?'content active-item':'content') + ($parent.$parent.isLifetime?' p-0':'')"
    @click="selectOption(index)"
  >
    <div v-if="$parent.$parent.isLifetime" class="add-on-content">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M4.125 1.5C4.125 1.08579 3.78921 0.75 3.375 0.75C2.96079 0.75 2.625 1.08579 2.625 1.5V2.625H1.5C1.08579 2.625 0.75 2.96079 0.75 3.375C0.75 3.78921 1.08579 4.125 1.5 4.125H2.625V5.25C2.625 5.66421 2.96079 6 3.375 6C3.78921 6 4.125 5.66421 4.125 5.25V4.125H5.25C5.66421 4.125 6 3.78921 6 3.375C6 2.96079 5.66421 2.625 5.25 2.625H4.125V1.5Z" fill="white"/>
        <path d="M4.125 12.75C4.125 12.3358 3.78921 12 3.375 12C2.96079 12 2.625 12.3358 2.625 12.75V13.875H1.5C1.08579 13.875 0.75 14.2108 0.75 14.625C0.75 15.0392 1.08579 15.375 1.5 15.375H2.625V16.5C2.625 16.9142 2.96079 17.25 3.375 17.25C3.78921 17.25 4.125 16.9142 4.125 16.5V15.375H5.25C5.66421 15.375 6 15.0392 6 14.625C6 14.2108 5.66421 13.875 5.25 13.875H4.125V12.75Z" fill="white"/>
        <path d="M10.45 1.98077C10.3386 1.69112 10.0603 1.5 9.75 1.5C9.43967 1.5 9.16139 1.69112 9.04999 1.98077L7.74936 5.36241C7.52406 5.9482 7.45326 6.117 7.35642 6.25319C7.25924 6.38985 7.13985 6.50925 7.00319 6.60642C6.867 6.70326 6.6982 6.77406 6.11241 6.99936L2.73077 8.29999C2.44112 8.41139 2.25 8.68967 2.25 9C2.25 9.31033 2.44112 9.58861 2.73077 9.70001L6.11241 11.0006C6.6982 11.2259 6.867 11.2967 7.00319 11.3936C7.13985 11.4908 7.25924 11.6102 7.35642 11.7468C7.45326 11.883 7.52406 12.0518 7.74936 12.6376L9.04999 16.0192C9.16139 16.3089 9.43967 16.5 9.75 16.5C10.0603 16.5 10.3386 16.3089 10.45 16.0192L11.7506 12.6376C11.9759 12.0518 12.0467 11.883 12.1436 11.7468C12.2408 11.6102 12.3602 11.4908 12.4968 11.3936C12.633 11.2967 12.8018 11.2259 13.3876 11.0006L16.7692 9.70001C17.0589 9.58861 17.25 9.31033 17.25 9C17.25 8.68967 17.0589 8.41139 16.7692 8.29999L13.3876 6.99936C12.8018 6.77406 12.633 6.70326 12.4968 6.60642C12.3602 6.50925 12.2408 6.38985 12.1436 6.25319C12.0467 6.117 11.9759 5.9482 11.7506 5.36241L10.45 1.98077Z" fill="white"/>
      </svg>
      {{ $t('profile.add_on_option_text') }}
    </div>
    <div :class=" ($parent.$parent.isLifetime?'info p-1':'info')">
      <div class="item">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
          <path d="M15.9987 5.33325C10.082 5.33325 5.33203 10.1249 5.33203 15.9999C5.33203 21.9166 10.082 26.6666 15.9987 26.6666C21.8737 26.6666 26.6654 21.9166 26.6654 15.9999C26.6654 10.1249 21.8737 5.33325 15.9987 5.33325ZM15.9987 24.6666C11.207 24.6666 7.33203 20.7916 7.33203 15.9999C7.33203 11.2499 11.207 7.33325 15.9987 7.33325C20.7487 7.33325 24.6654 11.2499 24.6654 15.9999C24.6654 20.7916 20.7487 24.6666 15.9987 24.6666Z" fill="#8181A5"/>
          <path v-if="selected" d="M15.9987 5.33325C10.082 5.33325 5.33203 10.1249 5.33203 15.9999C5.33203 21.9166 10.082 26.6666 15.9987 26.6666C21.8737 26.6666 26.6654 21.9166 26.6654 15.9999C26.6654 10.1249 21.8737 5.33325 15.9987 5.33325ZM15.9987 24.6666C11.207 24.6666 7.33203 20.7916 7.33203 15.9999C7.33203 11.2499 11.207 7.33325 15.9987 7.33325C20.7487 7.33325 24.6654 11.2499 24.6654 15.9999C24.6654 20.7916 20.7487 24.6666 15.9987 24.6666Z" fill="url(#paint1_linear_2401_4624)"/>
          <path v-if="selected" fill-rule="evenodd" clip-rule="evenodd" d="M9.33203 15.9999C9.33203 12.3237 12.3225 9.33325 15.9987 9.33325C19.6749 9.33325 22.6654 12.3242 22.6654 15.9999C22.6654 19.6756 19.6749 22.6666 15.9987 22.6666C12.3225 22.6666 9.33203 19.6761 9.33203 15.9999Z" fill="url(#paint0_linear_2401_4624)"/>
          <defs v-if="selected">
            <linearGradient id="paint0_linear_2401_4624" x1="19.1382" y1="19.7575" x2="6.28857" y2="14.6547" gradientUnits="userSpaceOnUse">
            <stop stop-color="#713FF4"/>
            <stop offset="1" stop-color="#CD55FF"/>
            </linearGradient>
            <linearGradient id="paint1_linear_2401_4624" x1="21.022" y1="22.012" x2="0.462495" y2="13.8476" gradientUnits="userSpaceOnUse">
            <stop stop-color="#713FF4"/>
            <stop offset="1" stop-color="#CD55FF"/>
            </linearGradient>
          </defs>
        </svg>
        <p>
          <span :class="selected?'name':''">{{option.interface.package_name}}</span>
          <br>
          <span v-if="option.type=='subscription' && option.first_cycle_price<option.price" class="price">{{ $t('profile.next_billing') }} {{currencyFormat(option.price, option.currency, countryLocaleMapping[country])}}</span>
        </p>
      </div>
        <p class="value">{{currencyFormat(price, option.currency, countryLocaleMapping[country])}}</p>
    </div>
  </div>
</template>
<script>
  import { mapState } from 'vuex'
export default {
  props: {
    option: {
      type: Object,
      default: () => {},
    },
    index: {
      type: Array,
      default: () => [0, 0],
    }, 
    selectedOption: {
      type: Array,
      default: () => [0, 0],
    }
  },
  data() {
    return {
      countryLocaleMapping: {
        ES: 'es-ES',
        JP: 'ja-JP',
        KP: 'ko',
        KR: 'ko-KR',
        PT: 'pt-PT',
        BR: 'pt-BR',
        VN: 'vi-VN',
      },
    }
  },
  computed: {
    ...mapState(['country']),
    price () {
      const price = this.option.first_cycle_price > 0?this.option.first_cycle_price:this.option.price;
      return price || 0;
    },
    selected() {
      return this.index[0] === this.selectedOption[0] && this.index[1] === this.selectedOption[1];   
    },
    formatedMoney() {
      // return this.option.price + this.option.currency;
      return this.currencyFormat(this.price, this.option.currency, this.countryLocaleMapping[this.country]);
    },
    billingPeriod() {
      const mapp = {
        'one_month': this.$t('profile.Monthly'),
        'three_months': this.$t('profile.Quaterly'),
        'six_months': this.$t('profile.Semi_Annually'),
        'one_year': this.$t('profile.Yearly'),
        'two_years': this.$t('profile.2years'),
        'one_day': this.$t('profile.daily'),
      }
      if (this.option.type !== 'onetime') {
        return mapp[this.option.interval] || '';
      }
      return  this.$t('profile.Onetime');
    },
    formatedMonthlyMoney() {
      const mapp = {
        'one_month': 1,
        'three_months': 3,
        'six_months': 6,
        'one_year': 12,
        'two_years': 24,
      }
      if (this.option.interval in mapp) {
        const months = mapp[this.option.interval];
        return this.currencyFormat((this.price/months).toFixed(2), this.option.currency, this.countryLocaleMapping[this.country]) + '/ ' + this.$t('profile.month');
      }
      return  this.currencyFormat(this.price, this.option.currency, this.countryLocaleMapping[this.country]);
    },
    
  },
  methods: {
    currencyFormat(number, currency = 'usd', locale = 'en-US') {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency.toUpperCase(),
      }).format(number)
    },
    selectOption(index) {
      this.$emit('selectOption', index)
    }
    
  },
  
}
</script>

<style lang="scss" scoped>
  .content {
    position: relative;
    height: auto;
    margin: auto;
    margin-top: 1.6em;
    border-radius: 1.2em;
    border: 0.25em solid #D7D6D6;
    padding: 1.6em 2.4em;
    .add-on-content {
      border-radius: 0.7em 0.7em 0px 0px;
      background: var(--dark-gradients-07, linear-gradient(292deg, #713FF4 25.14%, #CD55FF 104.99%));
      display: flex;
      padding: 0.3em 1.15em;
      font-size: 1.4em;
      color: white;
      align-items: center;
      gap: 0.6em;
    }
    .info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .item {
        display: flex;
        gap: 1.6em;
        align-items: center;
        flex-direction: row;
        display: flex;
        p {
          font-size: 1.8em;
          letter-spacing: -0.25px;
          color: #1F1D44;
          font-weight: 500;
          .price {
            color: #8F8EA1;
            font-size: 0.8em;
            font-weight: 400;
          }
          .name {
            background: linear-gradient(314deg, #713FF4 0%, #CD55FF 100%);
            background-clip: text;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        }
        .title  {
          font-size: 1.6em;
        }
        svg {
          width: 3.2em;
          height: 3.2em;
          flex-shrink: 0;
        }
      }
      .value {
        font-size: 1.8em;
        font-weight: 600;
        text-align: right;
        letter-spacing: -0.25px;
      }
    }
  }
  .active-item {
    border-color: #713FF4;
  }

  .p-0 {
    padding: 0 !important;
  }

  .p-1 {
    padding: 1em !important;
  }

@media (max-width: 840px) {
  .content {
    padding: 1.2em 1.6em;
    .info {
      .item {
        gap: 0.8em;
        p {
          font-size: 1.6em;
        }
      }
      .value {
        font-size: 1.6em;
        font-weight: 700;
      }
    }
  }
}

</style>