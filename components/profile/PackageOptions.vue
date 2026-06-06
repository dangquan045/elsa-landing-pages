<template>
  <div class="package-options">
    <ProfileCommonTitle 
      :text="getTitle()"
      custom-class="title"
    />
    <template v-for="(cat, index1) in packageOptions">
      <ProfileCommonOption 
      
      v-for="(option, index2) in cat.variants"
      :key="`${index1}-${index2}`"
      ref="option"
      :index="[index1, index2]"
      :option="option"
      :selected-option="selectedOption"
      @selectOption="selectOption(index1, index2)"
    />
    </template>
    
  </div>
</template>

<script>
export default {
  props: {
    packageOptions: {
      type: Array,
      default() {
        return []
      }
    }
  },
  data() {
    return {
      selectedOption: [0,0]
    }
  },
  computed: {

  },
  mounted() {
    this.selectedOption = this.optionSelected();
    this.$emit('optionSelect', this.selectedOption[0], this.selectedOption[1])
  },
  methods: {
    selectOption(index1, index2) {
      this.selectedOption=[index1, index2];
      console.log(this.selectedOption);
      this.$emit('optionSelect', index1, index2)
    },
    getTitle() {
      if(this.$parent.isLifetime)
        return this.$t('profile.add_on_features')
      else
        return this.$t('profile.upgrade_to_premium')
    },
    selectedPackageReferer() {
      if (process.client) {
        return localStorage.selected_package || '';
      }
      return '';
    },
    optionSelected() {
      const selectedPackage = this.selectedPackageReferer();
      // const packages = JSON.parse(localStorage.profile_upgrade_api).catalogs;
      // console.log(packages)
      if(selectedPackage && document.referrer!=='') {
        for(let i=0; i<this.packageOptions.length; i++) {
          for(let j=0; j<this.packageOptions[i].variants.length; j++) {
            if(this.packageOptions[i].variants[j].interface.package === selectedPackage) {
              return [i,j];
            }
          }
        }
      }
      else {
        return [0,0];
      }
      return [0,0]
    }
  }
}
</script>

<style lang="scss" scoped>

.package-options {
  width: 100%;
  margin-top: 2.4em;
  .title {
    font-size: 2.4em;
    text-align: left;
    letter-spacing: -0.03em;
    font-family: $font-sf-pro;
  }
}

@media (max-width: 840px) {
  .package-options {
    .title {
      font-size: 2em;
    }
  }
}

</style>