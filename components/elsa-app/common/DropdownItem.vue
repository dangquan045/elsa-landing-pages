<template>
  <div class="elsa-dropdown-item">
    <p>
      ELSA Pro - {{ plan }}
    </p>
    <p>
      {{ monthlyPrice }}/month
      <br>
      <span>
        billed {{ annualPrice }} annually
      </span>
    </p>
  </div>
</template>

<script>
export default {
  props: {
    plan: {
      type: String,
      default: ''
    },
    monthlyPrice: {
      type: String,
      default: ''
    },
    annualPrice: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="scss" scoped>
.elsa-dropdown-item {
  display: flex;
  justify-content: space-between;
  padding: 0.8em 1.6em;
  align-items: center;

  &:hover {
    background: rgba(52, 206, 255, 0.1);
  }

  p {
    color: #ffffff;
    font-weight: 500;
    font-size: 1.6em;

    span {
      color: #949fb2;
      font-weight: 500;
      font-size: 0.75em;
    }
  }
}
</style>
