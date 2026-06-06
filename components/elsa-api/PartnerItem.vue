<template>
  <div class="flex flex-col max-w-xs bg-box py-12 lg:pt-0 lg:pb-14 px-6">
    <div class="lg:mt-[-3rem]">
      <img :src="require(`@/assets/images/elsa-api/${image}.svg`)" alt="" class="block mx-auto" />
    </div>
    <div class="pt-6 pb-4 flex">
      <span class="bg-title text-base font-bold py-2 px-4">{{ title }}</span>
    </div>
    <div>
      <p class="text-left text-base lg:text-lg text-[#333333] tracking-[0.2px]">{{ desc }}</p>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      image: {
        type: String,
        default: ''
      },
      title: {
        type: String,
        default: ''
      },
      desc: {
        type: String,
        default: ''
      }
    }
  }
</script>

<style scoped>
.bg-title {
  background: rgba(66, 148, 255, 0.17);
  border-radius: 63px;
  color: #4294FF;
}
.bg-box {
  background: #FFFFFF;
  box-shadow: 0px 22px 34px 10px rgba(0, 0, 0, 0.05);
  border-radius: 24px;
}
</style>
