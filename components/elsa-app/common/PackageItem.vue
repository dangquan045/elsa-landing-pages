<template>
  <div class="elsa-package-item" :class="{ 'active' : label==selectedItem.label, 'elsa-package-item--hover': isHover }" @click="clickItem" @mouseover="isHover = true" @mouseleave="isHover = false">
    <div class="item">
      <p>
        {{ price }}/{{ label }}
        <small>
          <br />
          {{ monthlyPrice }}/{{$t('elsa_app.screens.benefits.month')}}
        </small>
      </p>
    </div>
    <p v-if="label== $t('elsa_app.screens.benefits.year')" class="popular">{{ $t('elsa_app.screens.benefits.most_popular') }}</p>
  </div>
</template>

<script>
export default {
  props: {
    price: {
      type: String,
      required: true,
    },
    monthlyPrice: {
      type: String,
      default: undefined,
    },
    label: {
      type: String,
      default: undefined,
    },
    selectedItem: {
      type: Object,
      default: undefined,
    }
  },
  data() {
    return {
      isHover: false
    }
  },
  methods: {
    clickItem() {
      this.$emit('click')
    },
  },
}
</script>

<style lang="scss" scoped>
.elsa-package-item {
  display: flex;
  justify-content: space-between;
  background: #40348b;
  border: 2px solid #40348b;
  border-radius: 1.2em;
  padding: 1.2em 1.6em;
  margin-top: 1.4em;
  align-items: center;

  &:active {
    background: #2F2667;
  }

  &--hover {
    // background: rgba(52, 206, 255, 0.1);
    border: 2px solid #34ceff;
  }

  img {
    width: 16px;
  }

  .popular { 
    background: linear-gradient(180deg, #29F4FF -46.11%, #5257FF 151.97%);
    border-radius: 10em;
    color: #FFFFFF;
    width: 9.2em;
    height: 2.4em;
    width: 7.67em;
    height: 2em;
    display: flex;
    font-weight: 700;
    font-size: 1.2em;
    align-items: center;
    justify-content: center;

    @media (min-width: 769px) {
      font-size: 0.9em;
    }
  }

  .item {
    display: flex;
    justify-content: flex-start;
    align-items: center;

    img {
      width: 32px;
    }

    p {
      letter-spacing: -0.5px;
      color: #ffffff;
      font-weight: 500;
      font-size: 2em;
      text-align: left;
      line-height: 1.125em;

      @media (min-width: 769px) {
        font-size: 1.55em;
      }

      small {
        opacity: 0.7;
        font-weight: 400;
        font-size: 0.7em;
      }
    }
  }
}

.active {
  // background: rgba(52, 206, 255, 0.1);
  border: 2px solid #34ceff;
}
</style>
