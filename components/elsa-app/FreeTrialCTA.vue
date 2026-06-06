<template>
  <div>
    <ElsaAppCommonTitle :text="$t('elsa_app.screens.benefits.title')" letter-spacing="-0.75px" font-weight="500"/>
    <ElsaAppCommonCTABenefits
      v-for="(benefit, index) in benefits"
      :key="index"
      :text="benefit"
    />
    <div class="packages">
      <ElsaAppCommonPackageItem
        v-for="(item, index) in items"
        :key="item.id"
        :index="index"
        :price="item.totalPrice"
        :label="item.label"
        :selected-item="selectedProduct"
        :monthly-price="item.pricePerMonth"
        @click="selectProduct(index)"
      />
    </div>
    <div class="cta-button-section">
      <ElsaAppCommonSubText
        :text="$t('elsa_app.screens.benefits.cancel_anytime')"
      />
      <ElsaAppCommonButton
        :text="$t('elsa_app.screens.benefits.free_7_days')"
        @click="submit"
      />
      <a class="signup-link" @click="submit">{{$t('elsa_app.screens.benefits.button_continue')}}</a>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    items: {
      type: Array,
      required: true,
    },
    benefits: {
      type: Array,
      required: true,
    },
    selectedProduct: {
      type: Object,
      default: undefined,
    }
  },
  mounted() {
    // Always set default product
    if (!this.selectedProduct.id) {
      this.$emit('selectProduct',0)
    }
  },
  methods: {
    submit() {
      this.$emit('click')
    },
    selectProduct(index) {
      this.$emit('selectProduct',index)
    }
  },
}
</script>

<style lang="scss" scoped>
.benefits-text {

  @media (min-width: 769px) {
    font-size: 1.2em !important;
  }
}

.elsa-title {
  margin: 0 0 0.85em 0 !important;
}

.packages {
  margin-top: 3.2em;
  margin-bottom: 2em;
}

.signup-link {
  color: #8692A7;
  opacity: 0.7;
  font-size: 1.4em;
  font-weight: 600;
  margin-top: 0.5em;
  text-decoration: underline;
  cursor: pointer;

  @media (min-width: 769px) {
    font-size: 1.1em !important;
  }
}

.cta-button-section {
  display: flex;
  align-items: center;
  flex-direction: column;
}

.elsa-sub-text {
  @media (min-width: 769px) {
    font-size: 1.1em !important;
  }
}
</style>
