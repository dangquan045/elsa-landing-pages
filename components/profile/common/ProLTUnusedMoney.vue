<template v-if="preLTPrice > info.total">
  <div class="unused-money">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" fill="none">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M0.995312 1.9786C1.21103 1.55523 1.55523 1.21103 1.9786 0.995312C2.26238 0.850717 2.5573 0.797229 2.85381 0.773004C3.13473 0.750051 3.47581 0.750062 3.87117 0.750076L7.31845 0.750038C7.62362 0.749754 7.89268 0.749504 8.15401 0.812244C8.38359 0.867362 8.60306 0.958272 8.80438 1.08164C9.03353 1.22206 9.22361 1.41249 9.43919 1.62848L15.2567 7.44605C15.6836 7.87295 16.036 8.22528 16.2995 8.53574C16.5733 8.8582 16.795 9.18449 16.9213 9.57302C17.117 10.1756 17.117 10.8246 16.9213 11.4271C16.795 11.8157 16.5733 12.142 16.2995 12.4644C16.036 12.7749 15.6836 13.1272 15.2567 13.5541L13.5541 15.2567C13.1272 15.6836 12.7749 16.036 12.4644 16.2995C12.142 16.5733 11.8157 16.795 11.4271 16.9213C10.8246 17.117 10.1756 17.117 9.57302 16.9213C9.18449 16.795 8.8582 16.5733 8.53574 16.2995C8.22528 16.036 7.87296 15.6836 7.44606 15.2567L1.62848 9.4392C1.41249 9.22361 1.22206 9.03353 1.08164 8.80438C0.958271 8.60306 0.867361 8.38359 0.812244 8.15401C0.749503 7.89267 0.749754 7.62361 0.750038 7.31844L0.750076 3.87117C0.750062 3.47581 0.750051 3.13473 0.773004 2.85381C0.79723 2.5573 0.850717 2.26238 0.995312 1.9786ZM6.00009 4.5C5.17166 4.5 4.50009 5.17157 4.50009 6C4.50009 6.82843 5.17166 7.5 6.00009 7.5C6.82852 7.5 7.50009 6.82843 7.50009 6C7.50009 5.17157 6.82852 4.5 6.00009 4.5Z" fill="#FF9500"/>
    </svg>
    <i18n  
      tag="p"
      path="profile.prolt_unused_monney"
      class="title"
      >
        <template #amount>
          {{ formatedMoney }}
        </template>
    </i18n>  
  </div>
</template>

<script>
import { mapState } from 'vuex'
import { currencyFormat } from '@/utils/index'

export default {
  props: {
    info: {
      type: Object,
      default() {
        return {}
      },
    },
    packageOptions: {
      type: Array,
      default() {
        return []
      }
    }
  },
  data() {
    return {
      isFocus: false,
      countryLocaleMapping: {
        ES: 'es-ES',
        JP: 'ja-JP',
        KP: 'ko',
        KR: 'ko-KR',
        PT: 'pt-PT',
        BR: 'pt-BR',
        VN: 'vi-VN',
      }
    }
  },
  computed: {
    ...mapState(['country']),
    formatedMoney() {
      const amount = this.preLTPrice - this.info.total;
      return currencyFormat(amount, this.info.currency, this.countryLocaleMapping[this.country]);
    },
    preLTPrice() {
      const premiumPackage = this.packageOptions.find((item) => item.code === 'premium');
      if (premiumPackage && premiumPackage.variants.length) {
        const preLTPackage = premiumPackage.variants.find((item) => item.interval === 'lifetime');
        return preLTPackage.price;
      }
      return 0;
    },
  }
}
</script>
<style lang="scss" scoped>
  .unused-money {
    display: flex;
    align-items: center;
    gap: 2.4em;
    justify-content: flex-start;
    height: auto;
    padding: 0.8em 1.6em;
    border-radius: 1.2em;
    margin-top: 2.4em;
    background: $light-colour-background-surface-warning-light;
    svg {
      width: 1.8em;
      height: 1.8em;
    }
    .title {
      color: $light-colour-typography-content-icons-warning;
      font-size: 1.4em;
      font-weight: 400;
    }
  }
</style>
