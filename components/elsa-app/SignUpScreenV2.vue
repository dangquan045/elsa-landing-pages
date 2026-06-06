<template>
  <div class="elsa-signup-form">
    <ElsaAppCommonTitle
      :text="title"
      letter-spacing="-0.75px"
      font-weight="500"
    />
    <ElsaAppCommonSubText :text="description" />
    <div class="form-wrapper">
      <p class="form-sub-text">
        <template v-if="screenType === 'signup'">Already have an account?</template>
        <template v-else>Don't have an account? </template>
        <a class="hover:cursor-pointer" @click="switchScreen">{{ screenType === 'signup' ? 'Login' : 'Sign up' }}</a>
      </p>
      <ElsaAppBaseFormFacebookAuth :type="screenType" />
      <span class="text-white/50 text-sm mb-3 mt-2">OR</span>
      <ElsaAppBaseFormSignUp v-if="screenType === 'signup'" :default-email="defaultEmail"/>
      <ElsaAppBaseFormLogin v-else/>
      <recaptcha/>
      <p v-if="screenType === 'signup'" class="text-[#AEAACA] text-xs leading-5">By creating an account, you agree to ELSA’s
        <a href="http://elsaspeak.com" target="_blank">Terms Of Use</a> and
        <a href="http://elsaspeak.com" target="_blank">Privacy Policy.</a>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    defaultEmail: {
      type: String,
      default: ''
    },
  },
  data () {
    return {
      description: 'You’ll use this email address and password to log in to the ELSA Speak app.',
      screenType: 'signup',
    }
  },
  computed:{
    title() {
      return this.screenType === 'signup' ? 'Create your free account' : 'Login to your account'
    },
  },
  methods: {
    switchScreen() {
      this.email = ''
      this.name = ''
      this.password = ''
      this.repassword = ''
      this.errorMsg = ''
      this.$refs.form?.reset()
      this.$refs.formLogin?.reset()
      this.screenType = this.screenType === 'signup' ? 'login' : 'signup'
    },
  }
}
</script>
<style lang="postcss" scoped>
.form-wrapper {
  @apply flex flex-col items-center mt-3;
}
</style>
<style lang="scss" scoped>
.form-wrapper {
    padding: 20px;
    background: #403184bf;
    border-radius: 10px;
  .form-sub-text {
    font-size: 1.6em;
    color: #FFFFFF;
  }
  a {
    color:#3eaeff;
    text-decoration: underline;
  }

}
</style>
