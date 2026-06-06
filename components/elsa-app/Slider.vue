<template>
  <div id="slider">
    <div class="slides">
      <transition-group
        name="slide"
        mode="out-in"
        enter-class="slide-in"
        leave-class="slide-out"
        enter-active-class="animated slide-in-active"
        leave-active-class="animated slide-out-active"
      >
        <div v-for="(value, index) in slides" :key="index">
          <ElsaAppCommonSliderItem
            v-if="index == active - 1"
            v-my-event:mouseover="stopSlide"
            v-my-event:mouseleave="startSlide"
            :text="value.text" 
            :image="value.image"
            :animation="value.animation"
          />
        </div>
      </transition-group>
    </div>
    <ul class="dots">
      <li
        v-for="(dot, index) in slides"
        :key="index"
        :class="{ active: ++index === active }"
        @click="jump(index)"
      ></li>
    </ul>
  </div>
</template>

<script>
import * as animationData from "@/assets/animations/logo_floating.json";
export default { 
  directives: {
    'myEvent': {
      bind(el, binding) {
        el.addEventListener(binding.arg, binding.value)
      }
    }
  },
  data() {
    return {
      active: 1,
      interval: 0,
      slides: [
        {
          text: this.$t('elsa_app.screens.slider_text_1'),
          image: 'ai.gif',
          animation: ''
        },
        {
          text: this.$t('elsa_app.screens.slider_text_2'),
          image: '',
          animation: animationData
        },
        {
          text: this.$t('elsa_app.screens.slider_text_3'),
          image: 'slider-item-3.png',
          animation: ''
        },
      ],
    }
  },
  mounted() {
    this.interval = setInterval(() => this.move(1), 3000)
  }, 
  methods: {
    move(amount) {
      let newActive
      const newIndex = this.active + amount
      if (newIndex > this.slides.length) newActive = 1
      if (newIndex === 0) newActive = this.slides
      this.active = newActive || newIndex
      this.stopSlide()
      if(this.active === 2) 
        this.interval = setInterval(() => this.move(1), 14000)
      else
        this.interval = setInterval(() => this.move(1), 4000)
    },

    jump(index) {
      this.active = index
      this.stopSlide()
      if(this.active === 2) 
        this.interval = setInterval(() => this.move(1), 14000)
      else
        this.interval = setInterval(() => this.move(1), 4000)
    },

    startSlide() {
      this.stopSlide()
      this.interval = setInterval(() => this.move(1), 4000)
    },
    stopSlide() {
      clearInterval(this.interval)
      this.interval = undefined
    }
  }
}


</script>

<style lang="scss" scoped>
.dots {
  display: block;
  width: 100%;
  text-align: center;

  li {
    width: 0.8em;
    height: 0.8em;
    border-radius: 0.3em;
    background: white;
    opacity: 0.2;
    display: inline-block;
    margin: 0 0.3em;
    cursor: pointer;
    transition: opacity 0.4s ease-in-out,
      width 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);

    &.active {
      opacity: 1;
    }
  }
}

.slides {
  .animated {
    transition: all 400ms;
    position: absolute;
    transform: translate(-50%, -50%);
  }

  .slide-in {
    opacity: 0;
    transform: translate(-40%, -50%);
  }

  .slide-in-active {
    transition-delay: 150ms;
  }

  .slide-out {
    opacity: 1;
  }

  .slide-out-active {
    opacity: 0;
    transform: translate(-60%, -50%);
  }
}
</style>
