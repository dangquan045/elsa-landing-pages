<template>
  <div
    class="chat-bubble"
    :class="{ 'chat-bubble--right': rightDirection }"
  >
    <div class="typing">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    rightDirection: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style scoped lang="scss">
.chat-bubble {
  display: inline-block;
  color: white;
  border-radius: 4px 24px 24px 24px;
  transform-origin: top left;
  background: #27234D;
  padding: 10px 16px;

  &--right {
    border-radius: 24px 4px 24px 24px;
    color: white;
    background: #0C0C24;
    .typing .dot {
      background-color: white;
    }
  }
}
.typing {
  align-items: center;
  display: flex;
  height: 17px;
}
.typing .dot {
  animation: mercuryTypingAnimation 1.8s infinite ease-in-out;
  background-color: #ffffff;
  border-radius: 50%;
  height: 7px;
  margin-right: 4px;
  vertical-align: middle;
  width: 7px;
  display: inline-block;
}
.typing .dot:nth-child(1) {
  animation-delay: 200ms;
}
.typing .dot:nth-child(2) {
  animation-delay: 300ms;
}
.typing .dot:nth-child(3) {
  animation-delay: 400ms;
}
.typing .dot:last-child {
  margin-right: 0;
}

@keyframes mercuryTypingAnimation {
  0% {
    transform: translateY(0px);
  }
  28% {
    transform: translateY(-7px);
  }
  44% {
    transform: translateY(0px);
  }
}
</style>
