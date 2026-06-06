<template>
  <section class="experience bg-[#F4F8FF] md:bg-[#ff000000] bg-[url('@/assets/images/elsa-api/bg-ex.svg')] bg-contain md:bg-cover bg-no-repeat mt-[-4rem] py-0 pb-12 md:py-12 lg:py-16">
    <div class="exp-heading md:max-w-xs lg:max-w-2xl mx-auto pb-8 md:pb-12 lg:pb-16 text-center">
      <p id="experience" class="font-bold text-2xl lg:text-5xl leading-7 lg:leading-[4.5rem]">
        ELSA API can detect<br/> speech errors at various levels
      </p>
    </div>
    <div class="flex justify-center items-center">
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="px-4 md:p-4 lg:py-0">
          <ElsaApiExperienceItem
            title="Word Pronunciation"
            desc="Speak the word and get pronunciation feedback for each sound."
            style-number="1"
          >
            <p class="text-5xl leading-tight font-bold pb-1">interesting</p>
            <p class="text-xl leading-8 pb-6">/ˈɪn.trɪ.stɪŋ/</p>
            <p>
              <img src="https://d1t11jpd823i7r.cloudfront.net/homepage/speaker.svg" alt="" />
            </p>
          </ElsaApiExperienceItem>
        </div>
        <div class="px-4 md:p-4 lg:py-0">
          <ElsaApiExperienceItem
            title="Sentence Pronunciation"
            desc="Receive feedback on your pronunciation, intonation, and fluency on a sentence."
            style-number="2"
          >
            <p class="text-2xl font-bold pb-3">Would you like to try?</p>
            <p class="text-xl leading-8 pb-6">/wʊd ju laɪk tə traɪ/</p>
            <p>
              <img src="https://d1t11jpd823i7r.cloudfront.net/homepage/speaker.svg" alt="" />
            </p>
          </ElsaApiExperienceItem>
        </div>
        <div class="px-4 md:p-4 lg:py-0">
          <ElsaApiExperienceItem
            title="Unscripted Speech"
            desc="Receive feedback on your pronunciation, vocabulary, grammar &amp; more for your speech."
            style-number="3"
          >
            <div class="flex">
              <div>
                <img class="w-20 mt-2" src="@/assets/images/elsa-api/speaker-avatar.svg">
              </div>
              <div class="grow">
                <p class="exp-text-4">Express yourself in English and get detailed feedback on your speech.</p>
              </div>
            </div>
            <div class="flex">
              <div class="grow">
                <div class="exp-text-5">
                  <p>
                    That’s c<span class="text-red-500">oo</span>l<span style="color:black">!</span> Let me try<span style="color:black">...</span>
                  </p>
                  <p class="flex items-center mt-3">
                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" class="mr-3">
                      <circle cx="15" cy="15" r="14.4375" fill="url(#paint0_linear_223_835)" stroke="#EAEAEC" stroke-width="1.125" />
                      <path d="M15.4999 20.625L10.8845 17.25H7.99988V12.75H10.8845L15.4999 9.375V20.625Z" fill="#33B6FF" stroke="#33B6FF"
                        stroke-width="1.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M18 16.9886C18.8333 15.9323 18.8333 14.295 18 13.2386" stroke="#33B6FF" stroke-width="1.5"
                        stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M19.875 18.75C21.5417 16.6831 21.5417 13.3169 19.875 11.25" stroke="#33B6FF" stroke-width="1.5"
                        stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                      <defs>
                        <linearGradient id="paint0_linear_223_835" x1="15" y1="0" x2="15" y2="30" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#FAFAFA" />
                          <stop offset="0.0001" stop-color="white" />
                          <stop offset="1" stop-color="#F4F4F4" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="15" cy="15" r="14.4375" fill="url(#paint0_linear_223_836)" stroke="#EAEAEC" stroke-width="1.125" />
                      <path
                        d="M13.125 13.4148C13.125 12.8691 13.2327 12.341 13.4449 11.8428C13.6493 11.3612 13.9425 10.9293 14.3157 10.5592C14.6889 10.188 15.1232 9.89751 15.6064 9.69315C16.1062 9.48215 16.6382 9.375 17.1869 9.375C17.7356 9.375 18.2666 9.48215 18.7686 9.69315C19.2529 9.89641 19.6861 10.188 20.0593 10.5592C20.4325 10.9304 20.7246 11.3623 20.9301 11.8428C21.1423 12.341 21.25 12.8702 21.25 13.4148C21.25 13.4236 21.25 13.4314 21.2489 13.4391C21.1734 14.62 20.7957 15.528 20.1293 16.1378C19.9238 16.3267 19.7272 16.4538 19.5384 16.5775C19.2818 16.7443 19.0607 16.8879 18.8297 17.1729C18.5176 17.5573 18.3243 18.0334 18.2566 18.5902C18.2566 18.5935 18.2555 18.5979 18.2555 18.6012C18.1844 19.7291 17.238 20.625 16.0862 20.625C14.8877 20.625 13.9125 19.6551 13.9125 18.4632"
                        stroke="#33B6FF" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                      <path
                        d="M17.1881 11.25C15.9815 11.25 15 12.2433 15 13.4644C15 13.6934 15.1841 13.8797 15.4104 13.8797C16.0002 13.8797 16.4798 14.3651 16.4798 14.962C16.4798 15.5589 16.0002 16.0443 15.4104 16.0443C15.1841 16.0443 15 16.2306 15 16.4597C15 16.6887 15.1841 16.875 15.4104 16.875C15.5758 16.875 15.7387 16.8536 15.8959 16.8109C15.9088 16.8097 15.9217 16.8074 15.9357 16.805C16.2699 16.7338 16.7835 16.589 17.3253 16.303C18.1402 15.8734 18.7277 15.2824 19.0713 14.5467C19.2202 14.2275 19.3211 13.8833 19.3715 13.5225C19.3738 13.5036 19.375 13.4644 19.375 13.4644C19.375 12.2433 18.3935 11.25 17.1881 11.25Z"
                        fill="#33B6FF" />
                      <path d="M7.5 16.9886C8.33333 15.9323 8.33333 14.295 7.5 13.2386" stroke="#33B6FF" stroke-width="1.5"
                        stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M9.375 18.75C11.0417 16.6831 11.0417 13.3169 9.375 11.25" stroke="#33B6FF" stroke-width="1.5"
                        stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                      <defs>
                        <linearGradient id="paint0_linear_223_836" x1="15" y1="0" x2="15" y2="30" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#FAFAFA" />
                          <stop offset="0.0001" stop-color="white" />
                          <stop offset="1" stop-color="#F4F4F4" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </p>
                </div>
              </div>
              <div>
                <img class="w-10 mt-2" src="@/assets/images/elsa-api/avatar-male.svg">
              </div>
            </div>
          </ElsaApiExperienceItem>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.exp-text-4 {
  font-size: 0.875rem;
  line-height: 1.5rem;
  color: #121131;
  padding: 1.15rem 0.75rem;
  box-shadow: 0px 0px 20px rgb(0 0 0 / 10%);
  border-radius: 0px 16px 16px 16px;
  margin: 0.5rem 1rem 2.5rem 0.5rem;
  @media (max-width: 767px) {
    padding: 1.15rem 0.5rem;
    margin: 0.5rem 0.25rem 2.5rem 0.25rem;
  }
}

.exp-text-5 {
  font-size: 0.875rem;
  line-height: 1.5rem;
  padding: 1.15rem 0.75rem;
  box-shadow: 0px 0px 20px rgb(0 0 0 / 10%);
  border-radius: 16px 0px 16px 16px;
  margin: 0.5rem 0.5rem 1rem 1rem;
  color: #27AE60;
}

.experience {
  @media (max-width: 2560px) {
    margin-top: -7rem;
    .exp-heading {
      padding-top: 7rem;
    }
  }
  @media (max-width: 1920px) {
    margin-top: -5rem;
    .exp-heading {
      padding-top: 5rem;
    }
  }
  @media (max-width: 1536px) {
    margin-top: -4rem;
    .exp-heading {
      padding-top: 4rem;
    }
  }
  @media (max-width: 767px) {
    margin-top: 0rem;
    position: relative;
    z-index: 9999;
    top: -1.5rem;
    .exp-heading {
      padding-top: 4rem;
    }
  }
}
</style>
