<template>
    <div class="circle-border">
        <div v-if="loading">
            <!--write down html code for 3 dots and make it looks like loading animation in below css-->
            <div class="spinner-box">
                <div class="three-quarter-spinner"></div>
            </div>
        </div>
        <div v-else-if="enabled" @click="showSuggestionList">
            <div v-if="suggestionIconShow">
                <div
                    v-show="hasHints"
                    class="notify-suggestion"
                >
                    <div class="relative w-full h-full">
                        <span class="animate-has-suggestion">
                            <div>
                            </div>
                        </span>
                        <span
                            class="absolute h-[8px] w-[8px] bg-[#38C7A6] rounded-[50%] z-[1] left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%]"
                        >
                        </span>
                    </div>
                </div>
                <svg   xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M10.9291 11.8923L12.03 11.3523L12.5363 10.178L13.0425 11.3523L14.1434 11.8923L13.0425 12.4323L12.5363 13.6066L12.03 12.4323L10.9291 11.8923Z" fill="white"/>
                    <path d="M10.8809 8.4123L10.1256 10.178L9.3702 8.4123L7.71484 7.60658L9.3702 6.80087L10.1256 5.03516L10.8809 6.80087L12.5363 7.60658L10.8809 8.4123Z" fill="white"/>
                    <path d="M8.78571 21.1071C8.78571 21.6964 9.26786 22.1786 9.85714 22.1786L10.1165 22.6972C10.2859 23.036 10.6321 23.25 11.0109 23.25H12H12.9891C13.3679 23.25 13.7141 23.036 13.8835 22.6972L14.1429 22.1786C14.7321 22.1786 15.2143 21.6964 15.2143 21.1071V20.0357H8.78571V21.1071ZM12 0.75C7.86429 0.75 4.5 4.11429 4.5 8.25C4.5 10.8 5.775 13.0393 7.71429 14.4V16.8214C7.71429 17.4107 8.19643 17.8929 8.78571 17.8929H15.2143C15.8036 17.8929 16.2857 17.4107 16.2857 16.8214V14.4C18.225 13.0393 19.5 10.8 19.5 8.25C19.5 4.11429 16.1357 0.75 12 0.75ZM15.0536 12.6429L14.1429 13.2857V15.75H9.85714V13.2857L8.94643 12.6429C7.5 11.6357 6.64286 9.99643 6.64286 8.25C6.64286 5.29286 9.04286 2.89286 12 2.89286C14.9571 2.89286 17.3571 5.29286 17.3571 8.25C17.3571 9.99643 16.5 11.6357 15.0536 12.6429Z" fill="white"/>
                </svg>
            </div>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5.70711 4.29289C5.31658 3.90237 4.68342 3.90237 4.29289 4.29289C3.90237 4.68342 3.90237 5.31658 4.29289 5.70711L10.5859 12.0001L4.29289 18.293C3.90237 18.6836 3.90237 19.3167 4.29289 19.7073C4.68342 20.0978 5.31658 20.0978 5.70711 19.7073L12.0001 13.4143L18.2929 19.7071C18.6834 20.0976 19.3166 20.0976 19.7071 19.7071C20.0976 19.3166 20.0976 18.6834 19.7071 18.2929L13.4143 12.0001L19.7071 5.70726C20.0976 5.31673 20.0976 4.68357 19.7071 4.29304C19.3166 3.90252 18.6834 3.90252 18.2929 4.29304L12.0001 10.5859L5.70711 4.29289Z" fill="white"/>
            </svg>
        </div>
        <div v-else>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M10.9291 11.8923L12.03 11.3523L12.5363 10.178L13.0425 11.3523L14.1434 11.8923L13.0425 12.4323L12.5363 13.6066L12.03 12.4323L10.9291 11.8923Z" fill="#656488"/>
                <path d="M10.8809 8.4123L10.1256 10.178L9.3702 8.4123L7.71484 7.60658L9.3702 6.80087L10.1256 5.03516L10.8809 6.80087L12.5363 7.60658L10.8809 8.4123Z" fill="#656488"/>
                <path d="M8.78571 21.1071C8.78571 21.6964 9.26786 22.1786 9.85714 22.1786L10.1165 22.6972C10.2859 23.036 10.6321 23.25 11.0109 23.25H12H12.9891C13.3679 23.25 13.7141 23.036 13.8835 22.6972L14.1429 22.1786C14.7321 22.1786 15.2143 21.6964 15.2143 21.1071V20.0357H8.78571V21.1071ZM12 0.75C7.86429 0.75 4.5 4.11429 4.5 8.25C4.5 10.8 5.775 13.0393 7.71429 14.4V16.8214C7.71429 17.4107 8.19643 17.8929 8.78571 17.8929H15.2143C15.8036 17.8929 16.2857 17.4107 16.2857 16.8214V14.4C18.225 13.0393 19.5 10.8 19.5 8.25C19.5 4.11429 16.1357 0.75 12 0.75ZM15.0536 12.6429L14.1429 13.2857V15.75H9.85714V13.2857L8.94643 12.6429C7.5 11.6357 6.64286 9.99643 6.64286 8.25C6.64286 5.29286 9.04286 2.89286 12 2.89286C14.9571 2.89286 17.3571 5.29286 17.3571 8.25C17.3571 9.99643 16.5 11.6357 15.0536 12.6429Z" fill="#656488"/>
            </svg>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        enabled: {
            type: Boolean,
            default: false
        },
        suggestionIconShow: {
            type: Boolean,
            default: false
        
        },
        loading: {
            type: Boolean,
            default: false
        },
        hasHints: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        showSuggestionList() {
            this.$emit('showSuggestionList');
        }
    }
}
</script>
<style scoped lang="scss">
.circle-border {
    border-radius: 42px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 8px;
    cursor: pointer;
}
@keyframes spin {
  from {
    transform: rotate(0);
  }
  to{
    transform: rotate(359deg);
  }
}
.spinner-box {
  width: 23px;
  height: 23px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: transparent;
}
.three-quarter-spinner {
  width: 20px;
  height: 20px;
  border: 3px solid #e5e5e5;
  border-top: 3px solid transparent;
  border-radius: 50%;
  animation: spin .5s linear 0s infinite;
}

.notify-suggestion {
    position: absolute;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1px solid #38c7a6;
    z-index: 1;
    top: 20px;
    right: 15px;
}
.animate-has-suggestion {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;

  & > div {
    width: 8px;
    height: 8px;
    animation: pulsate-aminate 1s linear infinite;
    background-color: #38c7a63e;
    border-radius: 50%;
  }
}

@keyframes pulsate-aminate {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.5);
  }
}

</style>