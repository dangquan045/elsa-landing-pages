<template>
  <ul v-if="isShow" class="text-[#8793a5] text-sm" @mouseenter="showOptions" @mouseleave="hideOptions">
    <li>
      <a class="flex items-center gap-2">
        <img
          :src="require(`@/assets/images/flags/${currentLocale.code}.png`)"
          :title="currentLocale.name"
          :alt="currentLocale.name"
          width="16"
          height="11"
          style="width: 16px; height: 11px"
        />
        <span>{{ currentLocale.name }}</span>
        <span class="border-2 border-t-transparent border-l-transparent rotate-45 border-blue-400" />
      </a>
      <ul v-show="isShowOption" class="bg-white rounded-lg py-2 text-[#8793a5] absolute z-40">
        <li v-for="(lang, index) in locales.filter((locale) => locale.code !== currentLocale.code)" :key="index">
          <a
            class="flex items-center gap-1 cursor-pointer py-1 px-3 hover:text-[#231a67]"
            @click="changeLocale(lang.code)"
          >
            <img
              :src="require(`@/assets/images/flags/${lang.code}.png`)"
              :title="lang.name"
              :alt="lang.name"
              width="16"
              height="11"
            /><span style="margin-left: 0.3em">{{ lang.name }}</span>
          </a>
        </li>
      </ul>
    </li>
  </ul>
</template>
<script>
export default {
  data() {
    return {
      isShowOption: false,
      isShow: false,
    }
  },
  computed: {
    currentLocale() {
      return this.locales.find((lang) => lang.code === this.$i18n.localeProperties.code)
    },
    locales() {
      return this.$i18n.locales
    },
  },
  mounted() {
    this.isShow = true
  },
  methods: {
    showOptions() {
      this.isShowOption = true
    },
    hideOptions() {
      this.isShowOption = false
    },
    changeLocale(locale) {
      this.$i18n.setLocale(locale)
      this.isShowOption = false
    },
  },
}
</script>
