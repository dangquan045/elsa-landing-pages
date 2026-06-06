<template>
  <div>
    <ElsaApiHeader />
    <ElsaApiHeroBanner />
    <ElsaApiSolution />
    <ElsaApiHow />
    <ElsaApiStatistics />
    <ElsaApiExperience />
    <ElsaApiPricing ref="pricing" @set-plan="setPlan" />
    <ElsaApiForm ref="requestForm" />
    <ElsaApiFooter />
  </div>
</template>

<script>
export default {
  head: () => ({
    title: 'ELSA | API',
  }),
  methods: {
    setPlan(value) {
      this.$refs.requestForm.setPlan(value);
    }
  }
}
</script>
