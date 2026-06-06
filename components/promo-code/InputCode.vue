<template>
    <div class="content">
        <img 
          :src="require('@/assets/images/promo-code/promo-code-img2.svg')" 
          alt="Logo" 
          data-not-lazy
          class="promo-code-img"
        />
        <div class="sub-content">
          <PromoCodeCommonTitle
              :text="isValid ? $t('promo_code.title') : $t('promo_code.error_title')"
          />
          <p>
              {{ isValid ? $t('promo_code.description') : $t('promo_code.error_description') }}
              <a href="/faqs/about-promo-codes/">{{ $t('promo_code.hyperlink') }}</a>
          </p>
          <div class="w-full">
            <PromoCodeCommonInput
              v-model="form.promoCode"
              type="text"
              :placeholder="$t('promo_code.placeholder')"
              msg-class="bg-red-700 text-white z-10 rounded-sm px-2"
              :is-valid="isValid"
              :is-loading="isLoading"
              :message="errorMessage"
              @validate="$parent.submitPromoCode(form.promoCode)"
            />
          </div>
          <div id="inputcode-recaptcha1" class="g-recaptcha"></div>
          <p v-if="captchaMessage" class="captcha-error">{{ captchaMessage }}</p>
          <PromoCodeCommonButton
              :text="isValid ? $t('promo_code.button') : $t('promo_code.error_button')"
              :disabled="isLoading || !form.promoCode"
              :custom-class="(isLoading || !form.promoCode) ? 'redeem-button-disabled' : ''"
              @click="$parent.buttonClick(form.promoCode)"
          />
          <p>
              {{$t('promo_code.voucher_text') }}
              <br class="block md:hidden" />
              <a href="/app/activate-voucher-code">{{ $t('promo_code.voucher_link') }}</a>
          </p>
        </div>
    </div>
</template>

<script>
export default {
  props: {
    isLoading: {
      type: Boolean,
      default: true
    },
    isValid: {
      type: Boolean,
      default: true
    },
    captchaMessage: {
      type: String,
      default: null
    },
    errorMessage: {
      type: String,
      default: '',
    }
  },
    data() {
    return {
      form: {
        promoCode: '',
      }
    }
  }
}

</script>

<style lang="scss" scoped>
.content {
  padding-bottom: 2.5rem;
  position: relative;
  max-width: 62.5rem;
  width: 100%;
  height: auto;
  gap: 32px;
  margin: 11.25rem auto;
  background: #FFFFFF;
  box-shadow: 0px 0px 4rem rgba(0, 0, 0, 0.1);
  border-radius: 1rem;
  padding: 3rem 5rem;
  display: flex;
  flex-direction: row-reverse;
  flex-wrap: wrap;
  @media screen and (max-width: 992px) {
    padding: 2rem 2rem;
    width: 70%;
    flex-direction: column;
    padding: 1rem;
  }
  @media screen and (max-width: 768px) {
    max-width: 343px;
    width: 100%;
    gap: 0;
    margin: 5rem 0;
    .promo-code-img {
      width: 177px;
      margin: auto;
    }
  }
  .sub-content {
    position: relative;
    height: auto;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    flex: 1 1;
  }
  .promo-code-error {
    flex-grow: 0.3;
  }
  .g-recaptcha {
    margin: auto;
    margin-top: 1rem;
  }
  .captcha-error {
    color: red;
    font-size: 0.875rem;
    margin: 0;
  }
  p {
    font-size: 1.125rem;
    letter-spacing: 0.25px;
    color: #2B2B2B;
    margin: 0;
    margin-bottom: 1.5rem;
    @media screen and (max-width: 992px) {
      text-align: center;
      font-size: 1rem;
      margin-bottom: 1rem;
    }
    a {
      color: #3CADFF;
      text-decoration: none;
      cursor: pointer;
    }
  }
  .redeem-button-disabled {
    background: linear-gradient(180deg, #D1D1D6 -46.11%, #D1D1D6 151.97%);
  }
}

</style>