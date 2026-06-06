<template>
  <div class="elsa-list">
    <ElsaAppCommonListItem
      v-for="(item, index) in items"
      :key="item.id"
      :index="index"
      :text="item.text"
      :image="item.image"
      :description="item.description"
      @click="clickItem(item)"
    />
    <p v-if="note">{{ note }}</p>
  </div>
</template>

<script>
export default {
  props: {
    items: {
      type: Array,
      required: true,
    },
    note: {
      type: String,
      default: undefined
    },
  },

  methods: {
    clickItem(item) {
      this.$emit('click', item)
    },
  },
}
</script>

<style lang="scss" scoped>
.elsa-list {
    p {
        font-size: 1.2em;
        opacity: 0.7;
        margin-top: 1.4em;
        color: white;
    }
}
</style>
