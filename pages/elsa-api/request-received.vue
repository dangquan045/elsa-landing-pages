<template>
  <div>
    <Header />
    <div class="flex flex-col justify-center items-center p-4 lg:p-20">
      <p>
        <img src="@/assets/images/elsa-api/request-received.svg" alt="" />
      </p>
      <div class="flex flex-col justify-center items-center text-center">
        <h1 class="font-bold text-2xl lg:text-4xl p-4 lg:p-9">Thank you!</h1>
        <p class="text-base lg:text-2xl lg:leading-10 pb-2">We have received your inquiry and will reach out shortly with more information.</p>
        <p class="text-base lg:text-2xl lg:leading-10 max-w-3xl">Meanwhile, please feel free to check out some of our best resources for English speaking training at scale.</p>
        <div class="grid lg:grid-cols-3 gap-8 mt-4 lg:mt-[7.25rem]">
          <ElsaApiPartnerItem
            image="logo-nas"
            title="IT &amp; Consulting"
            desc="NashTech saw an improvement in spoken English in 93% of their employees"
          />
          <ElsaApiPartnerItem
            image="logo-rice"
            title="Education"
            desc="RICE University students improved pronunciation skills by 14% after 3 months studying with ELSA"
          />
          <ElsaApiPartnerItem
            image="logo-atad"
            title="Organization"
            desc="100% of ATAD Steel Structure employees  showed improvement after 6 months with top performer practicing 24 minutes/ day"
          />
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script>
export default {
  head: () => ({
    title: 'ELSA | Request Received',
  }),
}
</script>
