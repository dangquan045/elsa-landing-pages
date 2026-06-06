<template>
    <div class="input-main">
        <div class="input-box">
            <input
                ref="inputBox"
                v-model="typedText"
                type="text"
                class="input-text"
                placeholder="Type here..."
                @keyup.enter="sendText"
            />
            <button @click="sendText">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M21.1016 11.957C21.9664 12.4687 21.9045 13.74 20.9941 14.1653L4.77904 21.7398C3.95027 22.127 3 21.522 3 20.6073L3 12.2765C3 11.5861 3.55965 11.0265 4.25 11.0265H10.0323C10.5845 11.0265 11.0323 11.4742 11.0323 12.0265C11.0323 12.5787 10.5845 13.0265 10.0323 13.0265H5L5 19.4292L18.8602 12.9547L5 4.75366L5 8.16565C5 8.71793 4.55228 9.16565 4 9.16565C3.44772 9.16565 3 8.71793 3 8.16565L3 3.43843C3 2.47024 4.05327 1.8696 4.88654 2.36264L21.1016 11.957Z" fill="#EFF2F8"/>
                </svg>
            </button>
        </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        showInput: false,
        typedText: ''
      };
    },
    mounted() {
      this.$refs.inputBox.focus()
    },
    methods: {
      sendText() {
        this.$emit('sendText', this.typedText);
        this.typedText = '';
        this.$emit('hideInput')
      }
    }
  };
  </script>

  <style lang="scss" scoped>
    .input-main {
        position: absolute;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 72px;
        box-sizing: content-box;
        z-index: 999999;
        background: rgba(0, 0, 0, 0.60);
        backdrop-filter: blur(4px);
        left: 0;
        bottom: 0;
    }
    .input-box {
        position: absolute;
        width: 92%;
        margin: auto;
        height: 67%;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 8px;
        border: 1px solid var(--Primary-blue, #478DFF);
        background: var(--Primary-black, #121131);
    }
    .input-text {
        width: 87%;
        border: none;
        background: none;
        outline: none;
        box-shadow: none;
    }

    @media screen and (min-width: 768px) {
        .input-main {
          position: absolute;
          width: 600px;
          left: unset;
          bottom: 10%;
          background: unset;
          -webkit-backdrop-filter: unset;
          backdrop-filter: unset
        }
    }
  </style>
  