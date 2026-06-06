<template>
  <ValidationProvider
    v-slot="{ classes, errors, dirty, validated }"
    class="w-full"
    :name="veeName"
    :rules="veeRules"
    :vid="veeId"
  >
    <label class="input-label">{{label}}</label>
    <div class="input-wrapper" :class="[classes, {'focus': isFocus}]">
      <input
        v-bind="$attrs"
        class="w-full placeholder-[#D1D1D6]"
        @keyup="$emit('hasError',errors.length)"
        @input="$emit('input', $event.target.value)"
        @focus="isFocus = true"
        @blur="isFocus = false"
      />
      <img
        v-if="veeId === 'password' || veeId === 'repassword'"
        class="msg-icon"
        :src="require('@/assets/images/redeem/view.svg')"
        alt=""
        data-not-lazy
        @click="$emit('hideShowPassword')"
      />
      <template v-if="veeRules !== '' && (dirty || validated)">
        <img
          v-if="!errors.length && info!=''"
          class="msg-icon"
          :src="require('@/assets/images/redeem/loading.svg')"
          alt=""
          data-not-lazy
        />
        <img 
          v-else-if="errors[0]"
          :class="(veeId === 'password' || veeId === 'repassword') ? 'eye-icon' : 'msg-icon'"
          :src="require('@/assets/images/redeem/warning.svg')"
          alt=""
          data-not-lazy
        />
        <img
          v-else-if="errors[0]==null && $attrs.value!=null"
          :class="(veeId === 'password' || veeId === 'repassword') ? 'eye-icon' : 'msg-icon'"
          :src="require('@/assets/images/redeem/success.svg')"
          alt=""
          data-not-lazy
        />
        
      </template>
    </div>
    <p v-if="errors.length" class="validate-msg" :class="errors.length ? 'visible' : 'invisible'" v-html="errors[0]">&nbsp;</p>
    <p v-else class="validating-msg visible">{{ info }}&nbsp;</p>
  </ValidationProvider>
</template>

<script>
import { ValidationProvider } from "vee-validate"
export default {
  components: {
    ValidationProvider
  },
  props: {
    veeName: {
      type: String,
      default: "",
    },
    veeRules: {
      type: [String, Object],
      default: ""
    },
    veeId: {
      type: String,
      default: "",
    },
    label: {
      type: String,
      default: "",
    },
    info: {
      type: String,
      default: "",
    }
  },
  data() {
    return {
      isFocus: false,
    }
  }
}
</script>
<style lang="scss" scoped>

  .input-wrapper {
    background-color: transparent;
    border-radius: 0.3em;
    border: 1px solid #c0c0c0;
    position: relative;
    img {
      position: absolute;
      width: 1.5em;
      right: 2px;
      top: 13px;
    }
    input {
      background: white;
      padding-right: 1.8em;
      padding-left: 0.5em;
    }
  }
  .focus {
    box-shadow: none;
    outline: 2px solid green;
  }
  .invalid {
    outline: 1px solid red;
  }
  .valid {
    outline: 1px solid green;
  }
  .msg-icon {
    margin-right: 10px;
  }
  .eye-icon {
    margin-right: 50px;
  }
  [type='email'], [type='text'], [type='password'] {
      background: transparent;
      border-radius: 0.3em;
      padding: 0;
      flex: 0 0 90%;
      height: 3em;
      border: 0;
      &:focus {
        box-shadow: none;
      }
    }
  .validate-msg {
    color: #f56565;
    font-size: 0.75em;
    font-style: italic;
    text-align: left;
    line-height: 1.3em;
    margin: 0.3em;
  }
  .validating-msg {
    color: #9b9b9b;
    font-size: 0.75em;
    font-style: italic;
    text-align: left;
    line-height: 1.3em;
    margin: 0.3em;
  }
  .input-label {
    letter-spacing: 0.25px;
    color: #8E8E93;
    font-size: 0.875rem;
    line-height: 2;
  }

</style>
