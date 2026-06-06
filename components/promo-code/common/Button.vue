<template>
  <button
    v-bind="$attrs"
    :class="`elsa-button ${customClass}`"
    @click="clickButton"
  >
    {{ text }}
  </button>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      default: ''
    },
    customClass: {
      type: String,
      default: ""
    },
  },

  methods: {
    clickButton() {
      this.$emit('click')
    },
  },
}
</script>

<style lang="scss" scoped>
.elsa-button {
  background: linear-gradient(180deg, #29F4FF -46.11%, #5257FF 151.97%);
    border-radius: 3.25rem;
    width: 10rem;
    height: 3rem;
    font-weight: 600;
    font-size: 1rem;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    letter-spacing: 0.25px;
    border: none;
    color: #FFFFFF;
    cursor: pointer; 
    margin-top: 0.5rem; 
    margin-bottom: 2rem; 
    margin-top: 1rem !important;  
    @media screen and (max-width: 992px) {
      margin: auto; 
      margin-bottom: 2rem; 
    }
    @media screen and (max-width: 768px) {
      margin-bottom: 1rem; 
    }

}
</style>
