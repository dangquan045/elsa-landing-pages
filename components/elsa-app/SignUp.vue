<template>
  <div class="elsa-signup">
    <ElsaAppCommonTitle
      :text="$t('elsa_app.screens.signup.title')"
    />
    <ValidationObserver ref="form">
      <ElsaAppCommonInputBox
        v-model="form.email"
        type="email"
        :placeholder="$t('elsa_app.screens.signup.input_placeholder')"
        vee-id="email"
        vee-name="Work email"
        vee-rules="required|email"
        @handleInput="handleInput"
      />
      <ElsaAppCommonButton
        :text="$t('elsa_app.screens.signup.button_signup')"
        @click="onSubmit"
      />
    </ValidationObserver>
  </div>
</template>

<script>
import { extend , ValidationObserver } from 'vee-validate'
import { required, email } from "vee-validate/dist/rules"
import { mapActions, mapState } from 'vuex'

export default {
  components: {
    ValidationObserver
  },
  props: [],
  data() {
    return {
      form: {
        email: undefined,
      }
    }
  },
  computed: {
    ...mapState('selection',['userSelections']),
  },
  mounted() {
    this.form.email = this.userSelections.firstEmail || ''
    extend("required", {
      ...required,
      message: () => {
        return this.$t('elsa_app.form.login.required');
      }
    });
    extend("email", {
      ...email,
      message: this.$t('elsa_app.form.login.enter_email')
    });
  },
  methods: {
    ...mapActions('selection', ['setFirstEmail']),
    handleInput() {
      this.$emit('addEmail')
    },
    async onSubmit() {
      const isValid = await this.$refs.form.validate()
      if (isValid) {
        this.$emit('click')
        this.$emit('input', this.form.email)
        this.setFirstEmail(this.form.email)
        // this.$gtm.push({ event: 'setUserEmail', 'userEmail': this.form.email })
        // braze
        window.braze.logCustomEvent("Email Provided", {
          'email': this.form.email
        })
        window.braze.getUser().setCustomUserAttribute('elsaweb_last_step', 'email_provided')
        window.braze.getUser().setEmail(this.form.email)
        window.braze.getUser().addAlias(this.form.email, 'EMAIL');
        window.braze.requestImmediateDataFlush()
        window.braze.requestPushPermission(() => {
          // console.log(`You are registered for push!`);
        }, () => {
          // console.log(`Something went wrong.`);
        })
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.elsa-signup {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  span {
    width: 100%;

    @media (min-width: 769px) {
      width:31.65em;
    }
  }

  h1 {
    margin-bottom: 1em;

    @media (min-width: 769px) {
      font-size: 3.6em;
    }
  }

  input {
    &:focus {
        border: none;
    }
    @media (min-width: 769px) {
        width: 29em;
        font-size: 1.1em;
        padding: 0.83em 1.15em;
    }
  }

  button {
    margin-top: 2.5em;
    margin-bottom: 1em;
    width: 21.75em;
    @media (min-width: 769px) {
      width: 18em;
    }
  }
}
</style>
