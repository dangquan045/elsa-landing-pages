<template>
  <div :class="`classic-user-message ${customClass}`">
    <h3>{{ title }}</h3>
    <p>{{ text }}</p>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: ''
    },
    text: {
      type: String,
      default: ''
    },
    customClass: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="scss" scoped>
.classic-user-message {
  margin-top: 20px;
  color: #1e711e;
  font-size: 14px;
}
.classic-user-message h3 {
  font-weight: bold;
  margin-bottom: 5px;
  font-size: 1.125em;
}
</style>
