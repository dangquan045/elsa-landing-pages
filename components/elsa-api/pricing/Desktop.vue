<template>
  <div class="pricing">
    <div
      class="pricing__header pl-12 flex flex-col items-center text-[#333333]"
    >
      <h1 class="md:text-3xl lg:text-5xl font-bold mt-12 mb-4">
        Simple, flexible pricing
      </h1>
      <p class="md:text-xl lg:text-2xl font-normal text-center mb-14">
        No overcharges or hidden fees. We prefer simple and transparent.
      </p>
    </div>
    <!-- header -->
    <div class="w-full">
      <div class="w-full flex flex-row items-center pt-4">
        <div class="flex-grow"></div>
        <div class="flex-shrink-0 grow-0 md:w-[300px] lg:w-[450px] text-center">
          <div
            class="bg-gradient-to-r from-[#4294FF] via-[#3BB2FF] to-[#35CDFF] font-bold md:text-xl lg:text-2xl text-white pt-2 pb-2 rounded-t-3xl"
          >
            Scripted
          </div>
          <div
            class="w-full flex flex-row pt-4 border-l border-[#cccccc] border-l-solid"
          >
            <div class="w-1/2 pb-8 border-r border-[#cccccc] border-r-solid">
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-[#4294FF] to-[#35CDFF] md:text-xl lg:text-2xl font-bold tracking-[0.14375px]"
              >
                STANDARD
              </span>
              <div class="w-full flex flex-col items-center">
                <span
                  class="md:text-[40px] lg:text-[54px] tracking-[0.132743px] text-[#18104A] text-center"
                  >$0.008</span
                >
                <span
                  class="mb-4 md:text-sm lg:text-xl font-normal text-[#18104A]"
                  >Per every 15s of audio</span
                >
                <button
                  id="pricing scripted-standard"
                  class="md:w-[120px] lg:w-[165px] border border-[#60b9f9] border-solid text-[#60b9f9] font-bold md:text-sm lg:text-xl pl-2 pr-2 pt-2 pb-2 rounded-full"
                  @click="setPlan('Standard (Scripted)')"
                >
                  Get Started
                </button>
              </div>
            </div>
            <div class="w-1/2 pb-8">
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-[#FC2AC2] to-[#FFB84E] md:text-xl lg:text-2xl font-bold tracking-[0.14375px]"
              >
                PREMIUM
              </span>
              <div class="w-full flex flex-col items-center">
                <span
                  class="md:text-[40px] lg:text-[54px] tracking-[0.132743px] text-[#18104A] text-center"
                  >$0.01</span
                >
                <span
                  class="mb-4 md:text-sm lg:text-xl font-normal text-[#18104A]"
                  >Per every 15s of audio</span
                >
                <button
                  id="pricing scripted-premium"
                  class="md:w-[120px] lg:w-[165px] bg-gradient-to-t from-[#4294FF] via-[#3BB2FF] to-[#35CDFF] text-white font-bold md:text-sm lg:text-xl pl-2 pr-2 pt-2 pb-2 rounded-full border"
                  @click="setPlan('Premium (Scripted)')"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="flex-shrink-0 grow-0 md:w-[300px] lg:w-[450px] text-center">
          <div
            class="bg-gradient-to-r from-[#4294FF] via-[#3BB2FF] to-[#35CDFF] font-bold md:text-xl lg:text-2xl text-white pt-2 pb-2 rounded-t-3xl"
          >
            Unscripted
          </div>
          <div
            class="w-full flex flex-row pt-4 border-l border-[#cccccc] border-l-solid"
          >
            <div class="w-1/2 pb-8 border-r border-[#cccccc] border-r-solid">
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-[#4294FF] to-[#35CDFF] md:text-xl lg:text-2xl font-bold tracking-[0.14375px]"
                >STANDARD</span
              >
              <div class="w-full flex flex-col items-center">
                <span
                  class="md:text-[40px] lg:text-[54px] tracking-[0.132743px] text-[#18104A] text-center"
                  >$0.02</span
                >
                <span
                  class="mb-4 md:text-sm lg:text-xl font-normal text-[#18104A]"
                  >Per every 15s of audio</span
                >
                <button
                  id="pricing unscripted-standard"
                  class="md:w-[120px] lg:w-[165px] border border-[#60b9f9] border-solid text-[#60b9f9] font-bold md:text-sm lg:text-xl pl-2 pr-2 pt-2 pb-2 rounded-full"
                  @click="setPlan('Standard (Unscripted)')"
                >
                  Get Started
                </button>
              </div>
            </div>
            <div class="w-1/2 pb-8">
              <span
                class="text-transparent bg-clip-text bg-gradient-to-r from-[#FC2AC2] to-[#FFB84E] md:text-xl lg:text-2xl font-bold tracking-[0.14375px]"
                >PREMIUM</span
              >
              <div class="w-full flex flex-col items-center">
                <span
                  class="md:text-[40px] lg:text-[54px] tracking-[0.132743px] text-[#18104A] text-center"
                  >$0.025</span
                >
                <span
                  class="mb-4 md:text-sm lg:text-xl font-normal text-[#18104A]"
                  >Per every 15s of audio</span
                >
                <button
                  id="pricing unscripted-premium"
                  class="md:w-[120px] lg:w-[165px] bg-gradient-to-t from-[#4294FF] via-[#3BB2FF] to-[#35CDFF] text-white font-bold md:text-sm lg:text-xl pl-2 pr-2 pt-2 pb-2 rounded-full border"
                  @click="setPlan('Premium (Unscripted)')"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- end header -->
    <!-- body -->
    <div class="w-full">
      <div class="bg-[#efeff3] pl-4 pt-2 pb-2 text-center">
        <h3 class="text-lg text-[#18104A] font-medium">
          <b>AUDIO LENGTH</b> <span class="text-lg font-thin">(PER REQUEST)</span>
        </h3>
      </div>
      <div class="flex flex-row">
        <div class="flex-grow border-r border-[#cccccc] border-r-solid" />
        <div
          class="md:w-[150px] lg:w-[225px] pt-6 pb-8 border-r border-[#cccccc] border-r-solid text-center"
        >
          <span class="md:text-sm lg:text-xl"
            >Up to <font class="font-bold">20s</font></span
          >
        </div>
        <div
          class="md:w-[150px] lg:w-[225px] pt-6 pb-8 border-r border-[#cccccc] border-r-solid text-center"
        >
          <span class="md:text-sm lg:text-xl"
            >Up to <font class="font-bold">45s</font></span
          >
        </div>
        <div
          class="md:w-[150px] lg:w-[225px] pt-6 pb-8 border-r border-[#cccccc] border-r-solid text-center"
        >
          <span class="md:text-sm lg:text-xl"
            >Up to <font class="font-bold">20s</font></span
          >
        </div>
        <div class="md:w-[150px] lg:w-[225px] pt-6 pb-8 text-center">
          <span class="md:text-sm lg:text-xl"
            >Up to <font class="font-bold">150s</font></span
          >
        </div>
      </div>
      <div class="bg-[#efeff3] pl-4 pt-2 pb-2 text-center">
        <h3 class="text-lg text-[#18104A] font-bold">USAGE</h3>
      </div>
      <ElsaApiPricingRowDesktop
        title="Word pronunciation"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Sentence pronunciation"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Multiple choice pronunciation"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Fluency assessment"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Spontaneous speech assessment"
        :standard-script="false"
        :standard-unscipt="true"
        :medium-script="false"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="IELTS assessment"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="false"
        :medium-unscript="true"
      />
      <div class="bg-[#efeff3] pl-4 pt-2 pb-2 text-center">
        <h3 class="text-lg text-[#18104A] font-bold">FEEDBACK PROVIDED</h3>
      </div>
      <ElsaApiPricingRowDesktop
        title="Sentence, word and phoneme scores"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Sentence and phoneme mispronunciations and feedback hints"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Word stress, reading speed, mispronunciation rate and pausing metrics"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Fluency and intonation metrics"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="true"
        :medium-unscript="true"
      />

      <ElsaApiPricingRowDesktop
        title="Spoken IELTS score estimate"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Spoken transcript"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="false"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Grammar score and feedback"
        :standard-script="false"
        :standard-unscipt="true"
        :medium-script="false"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowDesktop
        title="Vocabulary score and feedback"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="false"
        :medium-unscript="true"
        :show-border="false"
      />
    </div>
    <!-- end body -->
  </div>
</template>

<script>
export default {
  methods: {
    setPlan(value) {
      this.$emit('set-plan', value)
    }
  }
}
</script>
