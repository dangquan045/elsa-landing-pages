<template>
  <section
    class="hidden justify-center md:bg-[url('@/assets/images/elsa-api/bg-pricing.png')] bg-cover bg-no-repeat relative py-7 px-4"
  >
    <div id="pricing" class="w-[840px] lg:w-[1180px]">
      <ElsaApiPricingMobile class="md:hidden" @set-plan="setPlan" />
      <ElsaApiPricingDesktop class="hidden md:block" @set-plan="setPlan" />
    </div>
  </section>
</template>

<script>
export default {
  methods: {
    setPlan(value) {
      this.$emit('set-plan', value);
      window.location.hash = 'request-form';
      const element = document.querySelector("#request-form");
      element.scrollIntoView();
    }
  }
}
</script>
