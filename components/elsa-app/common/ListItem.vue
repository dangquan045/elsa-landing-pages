<template>
  <div class="elsa-list-item" :class="{'elsa-list-item--hover': isHover}" @click="clickItem" @mouseover="isHover = true" @mouseleave="isHover = false">
    <div class="item">
      <img 
        :src="require(`@/assets/images/elsa-app/${image}`)" 
         alt=""
         data-not-lazy
      />
      <p>
        {{ text }}
        <small v-if="description">
          <br />
          {{ description }}
        </small>
      </p>
    </div>
    <img 
      :src="require('@/assets/images/elsa-app/right-arrow.svg')" 
      alt=""
      data-not-lazy
    />
  </div>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: undefined,
    },
    image: {
      type: String,
      required: true,
    },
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
.elsa-list-item {
  display: flex;
  justify-content: space-between;
  background: #40348b;
  border: 2px solid #40348b;
  border-radius: 1.2em;
  padding: 1.2em 1.5em;
  margin-top: 1.4em;

  &:active {
    background: #2F2667;
  }

  &--hover {
    background: rgba(52, 206, 255, 0.1);
    border: 2px solid #34ceff;
  }

  img {
    width: 16px;
  }

  .item {
    display: flex;
    justify-content: flex-start;
    align-items: center;

    img {
      width: 32px;
    }

    p {
      letter-spacing: -0.25px;
      color: #ffffff;
      font-weight: 500;
      font-size: 1.8em;
      margin-left: 0.9em;
      text-align: left;

      @media (min-width: 769px) {
        font-size: 1.35em;
      }

      small {
        opacity: 0.7;
        font-weight: 400;
      }
    }
  }
}
</style>
