<template>
    <div class="loading">
      <div class="loading__wrapper" />
      <svg class="animate-[spin_1.5s_linear_infinite] text-white" width="65" height="65" xmlns="http://www.w3.org/2000/svg" xml:space="preserve">
        <path class="opacity-75" fill="currentColor"
          d="M50.253 54.377c-5.734 4.631-12.956 6.836-20.288 6.12-5.79-.552-11.192-2.812-15.547-6.506h7.112v-4.41H7.196v14.334h4.41v-6.56a32.227 32.227 0 0 0 17.973 7.497c1.047.11 2.04.165 3.032.165 7.442 0 14.61-2.536 20.398-7.277 10.53-8.49 14.665-22.328 10.53-35.228l-4.19 1.323c3.528 11.247 0 23.21-9.096 30.542zm3.804-46.254C42.369-2.187 24.562-2.903 12.102 7.24 1.628 15.73-2.508 29.458 1.517 42.304l4.19-1.323c-3.473-11.082.11-22.99 9.152-30.267 10.86-8.821 26.352-8.16 36.441.882h-7.167v4.41h14.334V1.673h-4.41v6.45z"
          stroke="null" />
      </svg>
    </div>
  </template>
  
  <style lang="postcss" scoped>
  
  .loading {
    @apply fixed left-0 top-0 flex justify-center items-center w-full h-full truncate z-[2] opacity-50
  }
  .loading__wrapper {
    @apply absolute bg-black w-full h-full
  }
  
  </style>
  