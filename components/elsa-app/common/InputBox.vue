<template>
  <div :class="{'shadow-[0_0_0_0.2rem_#007bff40]': isFocus, [wrapClass]:true}">
    <template v-if="isRequired">
      <ValidationProvider
        v-slot="{ errors, dirty, validated }"
        :name="veeName"
        :rules="veeRules"
        :vid="veeId"
      >
        <slot>
          <input
            v-bind="$attrs"
            class="form-input"
            @keyup="inputData"
            @input="$emit('input', $event.target.value)"
            @focus="isFocus = true"
            @blur="isFocus = false"
          />
        </slot>
        <span v-if="dirty || validated" class="msg-icon">
          <img
            v-if="errors[0] && !isFocus"
            :src="require('@/assets/images/elsa-app/warning.svg')"
            alt=""
            data-not-lazy
          />
          <img
            v-if="errors[0]==null && $attrs.value!=null"
            :src="require('@/assets/images/elsa-app/success.svg')"
            alt=""
            data-not-lazy
          />
        </span>
        <p v-show="(dirty || validated) && errors.length && !isFocus" :class="msgClass">{{ errors[0] }}</p>
      </ValidationProvider>
    </template>
    <template v-else>
      <slot></slot>
      <span :class="msgClass"></span>
    </template>
  </div>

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
    isRequired: {
      type: Boolean,
      default: true,
    },
    wrapClass: {
      type: String,
      default: "",
    },
    msgClass: {
      type: String,
      default: "text-red-600"
    }
  },
  data() {
    return {
      isFocus: false,
    }
  },
  methods: {
    inputData() {
      this.$emit('handleInput')
    }
  }
}
</script>

<style lang="scss" scoped>
[type='email'], [type='text'], [type='password'] {
  background: #352a7a;
  border: 1px solid #6D64A4;
  border-radius: 0.3em;
  padding: 0;
  flex: 0 0 90%;
  height: 3em;

  &:focus {
    box-shadow: unset;
  }

  span {
    display: flex;
    flex-wrap: wrap;
  }
}

.form-input {
  display: block;
  height: 3em;
  width: 100%;
  padding: 0.75em 1.15em;
  font-size: 1em;
  border: unset;
  background: #352a7a00;
  color: rgb(255, 255, 255);
}

.msg-icon {

  img {
    width: 1.5em;
  }
}

.msg-text {
  color: red;
}

</style>
