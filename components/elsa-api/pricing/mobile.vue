<template>
  <div class="pricing">
    <div
      class="pricing__header pt-14 flex flex-col items-center text-[#333333]"
    >
      <h1 class="text-2xl font-bold">Simple, flexible pricing</h1>
      <p class="text-base font-normal max-w-xs text-center pt-4">
        No overcharges or hidden fees. <br />
        We prefer simple and transparent.
      </p>
      <div
        class="pricing-header__price w-full shadow-md shadow-[#cccccc] mt-14"
      >
        <div
          class="w-full border-t border-[#cccccc] border-t-solid flex flex-row items-center pt-4"
        >
          <div class="flex-grow pl-4">
            <span
              class="text-transparent bg-clip-text bg-gradient-to-r from-[#4294FF] to-[#35CDFF] text-lg font-bold tracking-[0.14375px]"
              >STANDARD</span
            >
          </div>
          <div class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
            <div
              class="absolute top-[-40px] bg-gradient-to-r from-[#4294FF] via-[#3BB2FF] to-[#35CDFF] w-[88px] height-[28px] rounded-tl-xl rounded-tr-xl"
            >
              <span class="text-white font-bold text-xs">Scripted</span>
            </div>
            <span
              class="text-2xl tracking-[0.132743px] text-[#18104A] text-center"
              >$0.008</span
            >
          </div>
          <div class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
            <div
              class="absolute top-[-40px] bg-gradient-to-r from-[#4294FF] via-[#3BB2FF] to-[#35CDFF] w-[88px] height-[28px] rounded-tl-xl rounded-tr-xl"
            >
              <span class="text-white font-bold text-xs">Unscripted</span>
            </div>
            <span class="text-2xl tracking-[0.132743px] text-[#18104A]">
              $0.02
            </span>
          </div>
        </div>
        <div class="w-full flex flex-row items-center pb-4 mt-1">
          <div class="flex-grow pl-4">
            <span class="text-xs font-normal text-[#18104A]"
              >Per every 15s of audio</span
            >
          </div>
          <div class="flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
            <button
              id="pricing scripted-standard"
              class="border border-[#60b9f9] border-solid text-[#60b9f9] font-bold text-xs pl-2 pr-2 pt-1 pb-1 rounded-full"
            >
              Get Started
            </button>
          </div>
          <div class="flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
            <button
              id="pricing unscripted-standard"
              class="border bg-gradient-to-t from-[#4294FF] via-[#3BB2FF] to-[#35CDFF] text-white font-bold text-xs pl-2 pr-2 pt-1 pb-1 rounded-full"
            >
              Get Started
            </button>
          </div>
        </div>
        <div
          class="w-full border-t border-[#cccccc] border-t-solid flex flex-row items-center pt-4"
        >
          <div class="flex-grow pl-4">
            <span
              class="text-transparent bg-clip-text bg-gradient-to-r from-[#FC2AC2] to-[#FFB84E] text-lg font-bold tracking-[0.14375px]"
              >PREMIUM</span
            >
          </div>
          <div class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
            <span
              class="text-2xl tracking-[0.132743px] text-[#18104A] text-center font-light"
              >$0.01</span
            >
          </div>
          <div class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
            <span class="text-2xl tracking-[0.132743px] text-[#18104A]">
              $0.025
            </span>
          </div>
        </div>
        <div class="w-full flex flex-row items-center pb-4 mt-1">
          <div class="flex-grow pl-4">
            <span class="text-xs font-normal text-[#18104A]"
              >Per every 15s of audio</span
            >
          </div>
          <div class="flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
            <button
              id="pricing scripted-premium"
              class="border border-[#60b9f9] border-solid text-[#60b9f9] font-bold text-xs pl-2 pr-2 pt-1 pb-1 rounded-full"
            >
              Get Started
            </button>
          </div>
          <div class="flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
            <button
              id="pricing unscripted-premium"
              class="border bg-gradient-to-t from-[#4294FF] via-[#3BB2FF] to-[#35CDFF] text-white font-bold text-xs pl-2 pr-2 pt-1 pb-1 rounded-full"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="w-full shadow-lg shadow-[#cccccc] pb-4">
      <div class="bg-[#efeff3] pl-4 pt-2 pb-2">
        <h3 class="text-sm font-medium">
          AUDIO LENGTH <span class="text-sm font-thin">(PER REQUEST)</span>
        </h3>
      </div>
      <div class="w-full flex flex-row items-center pt-4 text-xs">
        <div class="flex-grow pl-4"></div>
        <div class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
          <span>Scripted</span>
        </div>
        <div class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center">
          <span> Unscripted </span>
        </div>
      </div>
      <div class="w-full flex flex-row items-center pt-3">
        <div class="flex-grow pl-4">
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-[#4294FF] to-[#35CDFF] text-xs font-bold tracking-[0.14375px]"
            >STANDARD</span
          >
        </div>
        <div
          class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center text-[#18104A]"
        >
          <span class="text-xs">Up to <font class="font-bold">20s</font></span>
        </div>
        <div
          class="relative flex-shrink-0 grow-0 w-[88px] mr-4 text-center text-[#18104A]"
        >
          <span class="text-xs">
            Up to <font class="font-bold">20s</font>
          </span>
        </div>
      </div>
      <div class="w-full flex flex-row items-center pb-4 mt-1">
        <div class="flex-grow pl-4">
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-[#FC2AC2] to-[#FFB84E] text-xs font-bold tracking-[0.14375px]"
            >PREMIUM</span
          >
        </div>
        <div
          class="flex-shrink-0 grow-0 w-[88px] mr-4 text-center text-[#18104A]"
        >
          <span class="text-xs">
            Up to <font class="font-bold">45s</font>
          </span>
        </div>
        <div
          class="flex-shrink-0 grow-0 w-[88px] mr-4 text-center text-[#18104A]"
        >
          <span class="text-xs">
            Up to <font class="font-bold">150s</font>
          </span>
        </div>
      </div>
    </div>

    <!-- USAGE -->
    <div class="w-full shadow-lg shadow-[#cccccc] pb-4">
      <div class="bg-[#efeff3] pl-4 pt-2 pb-2">
        <h3 class="text-sm font-medium">USAGE</h3>
      </div>

      <ElsaApiPricingRowMobile
        title="Word pronunciation"
        :show-hr="false"
        :show-column-title="true"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Sentence pronunciation"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Multiple choice pronunciation"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Fluency assessment"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Spontaneous speech assessment"
        :standard-script="false"
        :standard-unscipt="true"
        :medium-script="false"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="IELTS assessment"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="false"
        :medium-unscript="true"
      />
    </div>

    <!-- FEEDBACK PROVIDED -->
    <div class="w-full shadow-lg shadow-[#cccccc] pb-4">
      <div class="bg-[#efeff3] pl-4 pt-2 pb-2">
        <h3 class="text-sm font-medium">FEEDBACK PROVIDED</h3>
      </div>
      <ElsaApiPricingRowMobile
        title="Sentence, word and phoneme scores"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Sentence and phoneme mispronunciations and feedback hints"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Word stress, reading speed, mispronunciation rate and pausing metrics"
        :standard-script="true"
        :standard-unscipt="true"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Fluency and intonation metrics"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="true"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Spoken transcript"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="false"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Grammar score and feedback"
        :standard-script="false"
        :standard-unscipt="true"
        :medium-script="false"
        :medium-unscript="true"
      />
      <ElsaApiPricingRowMobile
        title="Vocabulary score and feedback"
        :standard-script="false"
        :standard-unscipt="false"
        :medium-script="false"
        :medium-unscript="true"
      />
    </div>
  </div>
</template>

<script>
import check from '@/assets/images/check.svg'
import unCheck from '@/assets/images/uncheck.svg'
export default {
  data() {
    return {
      check,
      unCheck,
    }
  },
}
</script>

<style></style>
