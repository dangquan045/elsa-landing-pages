<template>
  <div class="benefit-box">
    <img v-if="image" :src="image" alt="" class="benefit-box__image">
    <ProfileCommonTitle
      :text="title"
      custom-class="title"
    />
    <div class="content">
      <div v-for="(item, i) in items" :key="i">
        <img :src="item.icon_url?item.icon_url:require(`@/assets/images/profile/`+(i+1)+`.png`)" alt="">
        <div>
          <h2>{{ item.title }}</h2>
          <p>{{ item.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
    props: {
      image: {
        type: String,
        default: "https://vn.elsaspeak.com/wp-content/themes/elsa-tot/pages/nova/images/register/elsa-premium.png"
      },
      title: {
        type: String,
        default: 'Premium Benefits'
      },
      items: {
        type: Array,
        default() {
          return [];
        }
      }
    },
    data() {
    return {
    }
  }
}
</script>

<style lang="scss" scoped>

.benefit-box {
  width: 100%;
  border-radius: 2.5em;
  background: #F7F7F7;
  padding: 2.4em 4em;
  display: flex;
  flex-direction: column;
  gap: 1.6em;
  margin-bottom: 2em;
  &__image {
    width: 100%;
  }
  .title {
    font-size: 1.8em;
    text-align: left;
    letter-spacing: 0.08rem;
  }
  .content {
    position: relative;
    height: auto;
    display: flex;
    flex-direction: column;
    gap: 1.6em;
    div {
      display: flex;
      gap: 1.6em;
      img {
        width: 4.8em;
        height: 4.8em;
      }
      div {
        flex-direction: column;
        gap: 0;
        h2 {
          font-size: 1.6em;
          font-weight: 500;
          color: #1F1D44;
          line-height: 1.5;
        }
        p {
          font-size: 1.4em;
          font-weight: 400;
          color: $light-neutral-typography-content-icons-tertiary;
          line-height: 1.5;
        }
      }
    }

  }
}

@media (max-width: 840px) {
  .benefit-box {
    padding: 1.6em;
  }
}

</style>
