<template>
  <div>
    <div class="flex flex-col max-w-sm h-[664px] box-word">
      <div class=" h-[6.5rem] w-full flex justify-center items-center rounded-tl-[32px] rounded-tr-[32px]" :class="'header-bg-' + styleNumber">
        <p class="text-2xl leading-9 font-medium text-white">{{ title }}</p>
      </div>
      <div class="py-4 pl-3 pr-0" :class="'desc-bg-' + styleNumber">
        <p class="text-[#121131]">{{ desc }}</p>
      </div>
      <div class="p-4 grow">
        <slot>
          {{ body }}
        </slot>
      </div>
      <div class="pb-14 flex items-center justify-center">
        <a class="a-button font-bold uppercase text-white flex items-center justify-center  ga-track" href="https://elsaspeak.com/en/experience" target="_blank">
          <svg width="19" height="24" viewBox="0 0 19 24" fill="none" class="mr-2" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M9.5001 16.7062C6.70869 16.7062 4.44516 14.4994 4.44516 11.7769V4.92834C4.44516 2.20683 6.70869 0 9.5001 0C12.2915 0 14.555 2.20683 14.555 4.92834V11.7769C14.555 14.4994 12.2915 16.7062 9.5001 16.7062ZM19 11.3984C19 16.2098 15.2168 20.1731 10.3998 20.6166V22.2445H12.7723C13.2692 22.2445 13.6721 22.6373 13.6721 23.1217C13.6721 23.6062 13.2692 24 12.7723 24H6.22769C5.73079 24 5.32788 23.6062 5.32788 23.1217C5.32788 22.6373 5.73079 22.2445 6.22769 22.2445H8.60019V20.6166C3.7832 20.1731 0 16.2098 0 11.3984C0 10.914 0.402915 10.5212 0.899811 10.5212C1.39671 10.5212 1.79962 10.914 1.79962 11.3984C1.79962 15.5382 5.25389 18.906 9.5 18.906C13.7461 18.906 17.2004 15.5382 17.2004 11.3984C17.2004 10.914 17.6033 10.5212 18.1002 10.5212C18.5971 10.5212 19 10.914 19 11.3984Z"
              fill="white" />
          </svg>
          Click here to Try
        </a>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      title: {
        type: String,
        default: ''
      },
      desc: {
        type: String,
        default: ''
      },
      body: {
        type: String,
        default: ''
      },
      styleNumber: {
        type: String,
        default: '0'
      }
    }
  }
</script>

<style scoped>
.header-bg-1 {
  background: linear-gradient(180deg, #29F4FF -46.11%, #5257FF 151.97%);
}
.header-bg-2 {
  background: linear-gradient(180deg, #FFF35C -54.1%, #EF7B32 100%);
}
.header-bg-3 {
  background: linear-gradient(0deg, #579CFF 0%, #5CE578 89.51%);
}
.desc-bg-1 {
  background: #EDF6FF;
}
.desc-bg-2 {
  background: #FFF7F3;
}
.desc-bg-3 {
  background: #F0FFED;
}
.a-button {
  background: linear-gradient(180deg, #29F4FF -46.11%, #5257FF 151.97%);
  border-radius: 123px;
  padding: 1rem 0rem;
  width: 17rem;
  text-align: center;
}
.a-button:hover {
  background: linear-gradient(270deg, #29f4ff -46.11%, #5257ff 151.97%);
}
.box-word {
  background: #FFFFFF;
  box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.1);
  border-radius: 32px;
}
</style>
