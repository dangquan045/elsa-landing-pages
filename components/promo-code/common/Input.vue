<template>
  <span
    class="w-full"
  >
    <label class="input-label">{{ $t('promo_code.label') }}</label>
    <div class="input-wrapper">
      <input
        v-bind="$attrs"
        class="w-full placeholder-[#D1D1D6]"
        :class="($attrs.value!=='' && !isLoading) ? (isValid ? 'success-border' : 'error-border'):''"
        @keyup="$emit('validate')"
        @input="$emit('input', $event.target.value)"
        
      />
      <template v-if="$attrs.value!==''">
        <img
          v-if="isLoading"
          class="msg-icon"
          :src="require('@/assets/images/promo-code/loading.svg')"
          alt=""
          data-not-lazy
        />
        <img 
          v-else-if="!isValid"
          class="msg-icon"
          :src="require('@/assets/images/promo-code/error.svg')"
          alt=""
          data-not-lazy
        />
        <img
          v-else-if="isValid"
          class="msg-icon"
          :src="require('@/assets/images/promo-code/success.svg')"
          alt=""
          data-not-lazy
        />
        
      </template>
    </div>
    <p v-if="!isValid && $attrs.value!=='' && !isLoading" class="validate-msg">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M6.99967 12.8359C3.77734 12.8359 1.16517 10.2238 1.16517 7.00144C1.16517 3.77969 3.77734 1.1681 6.99967 1.1681C10.222 1.16752 12.833 3.77969 12.833 7.00144C12.8336 10.2238 10.222 12.8359 6.99967 12.8359ZM6.99967 11.9609C7.65545 11.968 8.30613 11.845 8.91405 11.599C9.52196 11.353 10.075 10.9888 10.5413 10.5276C11.0075 10.0664 11.3777 9.51728 11.6303 8.91206C11.8829 8.30685 12.013 7.65755 12.013 7.00173C12.013 6.34591 11.8829 5.69661 11.6303 5.09139C11.3777 4.48618 11.0075 3.93708 10.5413 3.47587C10.075 3.01466 9.52196 2.6505 8.91405 2.40446C8.30613 2.15843 7.65545 2.03541 6.99967 2.04252C5.69373 2.05668 4.44608 2.58541 3.5276 3.5139C2.60912 4.44239 2.09396 5.6957 2.09396 7.00173C2.09396 8.30775 2.60912 9.56106 3.5276 10.4896C4.44608 11.4181 5.69373 11.9468 6.99967 11.9609ZM7.00201 7.8776C6.89618 7.87774 6.7939 7.83952 6.7141 7.77002C6.6343 7.70051 6.5824 7.60444 6.56801 7.4996L6.56392 7.4401L6.56159 4.2306C6.56045 4.11897 6.60204 4.01112 6.67783 3.92915C6.75362 3.84717 6.85788 3.79728 6.96927 3.78967C7.08065 3.78207 7.19073 3.81733 7.27696 3.88824C7.36319 3.95915 7.41904 4.06035 7.43309 4.1711L7.43659 4.23002L7.43892 7.43952C7.43892 7.55555 7.39283 7.66683 7.31078 7.74888C7.22874 7.83093 7.11746 7.87702 7.00142 7.87702L7.00201 7.8776ZM6.99909 9.91752C6.92105 9.91999 6.84331 9.90675 6.77048 9.87859C6.69766 9.85043 6.63124 9.80793 6.57516 9.7536C6.51908 9.69927 6.47449 9.63422 6.44405 9.56232C6.4136 9.49043 6.39791 9.41314 6.39791 9.33506C6.39791 9.25698 6.4136 9.1797 6.44405 9.1078C6.47449 9.0359 6.51908 8.97086 6.57516 8.91653C6.63124 8.8622 6.69766 8.81969 6.77048 8.79153C6.84331 8.76337 6.92105 8.75013 6.99909 8.7526C7.15038 8.75739 7.29387 8.82086 7.39919 8.92957C7.50451 9.03828 7.56341 9.1837 7.56341 9.33506C7.56341 9.48643 7.50451 9.63185 7.39919 9.74056C7.29387 9.84927 7.15038 9.91273 6.99909 9.91752Z" fill="#EF2E2E"/>
      </svg>
      {{ $t(message) }}
    </p>
  </span>
</template>

<script>
export default {
  props: {
    isValid: {
      type: Boolean,
      default: false,
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    message: {
      type: String,
      default: '',
    }
  }
}
</script>
<style lang="scss" scoped>

  .input-wrapper {
    background-color: transparent;
    border-radius: 0.3em;
    border: 1.5px solid #999A9B;
    position: relative;
    img {
      position: absolute;
      width: 1.5em;
      right: 2px;
      top: 13px;
    }
    input {
      background: white;
      padding-right: 1.8em;
      padding-left: 0.5em;
      font-size: 1rem;
      text-transform: uppercase;
    }
  }

  .success-border {
    border: 2px solid green !important;
  }
  .msg-icon {
    margin-right: 10px;
  }
  .eye-icon {
    margin-right: 50px;
  }
  .error-border {
    border: 2px solid red !important;
  }

  [type='email'], [type='text'], [type='password'] {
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
  .validate-msg {
    color: #f56565;
    font-size: 0.75em;
    text-align: left;
    line-height: 1.3em;
    margin: 0.5em 0;
    border-radius: 0.25rem;
    background: rgba(239, 46, 46, 0.20);
    backdrop-filter: blur(10px);
    padding: 0.5rem;
    display: flex;
    gap: 0.25rem;
    width: max-content;
    @media screen and (max-width: 540px) {
      font-size: 0.6255em;
    }
  }
  .input-label {
    letter-spacing: 0.25px;
    color: #2B2B2B;
    font-size: 1rem;
    line-height: 2;
    font-weight: 500;
    @media screen and (max-width: 992px) {
      text-align: left !important;
    }
  }

</style>
