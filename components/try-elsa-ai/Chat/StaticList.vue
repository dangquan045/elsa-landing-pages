<template>
    <div>
        <audio id="soundForUnlocking0"  style="visibility: hidden;position: fixed;top: 0;left: 0;">
          <source src="https://d1t11jpd823i7r.cloudfront.net/assessment/audio/mic_start_sound.mp3" type="audio/mpeg">
        </audio>
        <div class="flex">
            <div class="chat-item">
                <p>Hi! Welcome to ELSA AI.</p>
            </div>
        </div>
        <div class="flex">
            <div class="chat-item">
                <p>Please select one of the following role plays:</p>
            </div>
        </div>
    </div>
</template>

<script>
// import { wait } from '@/utils/index'
import { audioWelcome, audioScenario } from '@/utils/audio'
export default {
    props: {
        message: {
            type: Object,
            default: () => {}
        }
    },
    data () {
      return {
        audioCannotPlayCalled: false,
        audioPlaying: false,
        audioEndedCalled: false,
        audio1: null,
        audio2: null,
      }
    },
    async mounted() {
        this.unlockAudio()
        // await wait(1000)
        this.loadAudio()
        await this.play();
    },
    methods: {
      loadAudio() {
        this.audio1 = new Audio();
        // const response1 = await fetch('https://d1t11jpd823i7r.cloudfront.net/experience/welcome.txt', {priority: 'high', mode: 'no-cors'})
        // const base64AudioString1 = await response1.text()
        this.audio1.src = `data:audio/mp3;base64,${audioWelcome}`;
        this.audio2 = new Audio();
        // const response2 = await fetch('https://d1t11jpd823i7r.cloudfront.net/experience/scenarioMessage.txt', {priority: 'high', mode: 'no-cors'})
        // const base64AudioString2 = await response2.text()
        this.audio2.src = `data:audio/mp3;base64,${audioScenario}`;
      },
      unlockAudio() {
          const audio0 = document.getElementById("soundForUnlocking0");
          const playPromise = audio0.play();
          if (playPromise !== undefined) {
            playPromise.then(_ => {
              // Automatic playback started!
              // We can now safely pause video...
              audio0.pause();
            })
            .catch(error => {
              console.log(error)
            });
          }
          // audio0.pause();
          this.$emit('audioUnlocked')
      },
      checkAudioPlay(audio) {
        setTimeout(() => {
          if(audio.currentTime > 0) {
            this.audioPlaying = true;
            this.$emit('audioPlaying')
          } else this.audioCannotPlay()
        }, 500)
      },
      audioCannotPlay() {
        if(this.audioCannotPlayCalled) return;
        if(!this.audioPlaying) {
          this.audioCannotPlayCalled = true;
          this.$emit('audioCannotPlay')
        }

      },
      audioEnded() {
        if(this.audioEndedCalled) return;
        this.audioEndedCalled = true;
        this.$emit('audioEnded')

      },
      async audioPlay(audio) {
        try {
          await new Promise((resolve) => {
            audio.onended = resolve;
            audio.play();
          });
        } catch (error) {

        }

      },
      async play() {

        try {
          // const audio = new Audio();
          // const response = await fetch('https://d1t11jpd823i7r.cloudfront.net/experience/welcome.txt')
          // const base64AudioString = await response.text()
          // audio.src = `data:audio/mp3;base64,${base64AudioString}`;
          const that = this;
          this.audio1.addEventListener('suspend',  function(){
            // on safari playing fire before suspend
            that.checkAudioPlay(that.audio1)
          })
          document.body.appendChild(this.audio1);
          // audio.play()
          this.$emit('audioStarted')
          await this.audioPlay(this.audio1)
          setTimeout(() => !this.audioPlaying&&this.checkAudioPlay(this.audio1), 500)
          await this.play2()
        } catch (error) {
          this.checkAudioPlay(this.audio1)
        }
      },

      async play2() {
        try {
          // const audio = new Audio();
          // const response = await fetch('https://d1t11jpd823i7r.cloudfront.net/experience/scenarioMessage.txt')
          // const base64AudioString = await response.text()
          // audio.src = `data:audio/mp3;base64,${base64AudioString}`;
          // const that = this;
          // audio.addEventListener('ended', () => {
          //   that.audioEnded();
          // });
          document.body.appendChild(this.audio2);
          // audio.play();
          await this.audioPlay(this.audio2)
          this.audioEnded()
        } catch (err) {
          this.audioEnded()
        }
        // setTimeout(() => !audioEnded&&this.$emit('audioEnded'), 4000)
      }
    },

}
</script>

<style lang="scss" scoped>
.chat-item {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    padding: 12px 16px;
    margin: 16px 0;
    border-radius: 5px;
    width: max-content;
    max-width: 80%;
    font-size: 16px;
    line-height: 24px;
    color: #F1F1F1;
    border-radius: 2px 16px 16px 16px;
    border: 1px solid rgba(255, 255, 255, 0.06);
    background: #27234D;
}
.user-transcript {
    border-radius: 16px 2px 16px 16px !important;
    border: 1px solid rgba(255, 255, 255, 0.06) !important;
    background: #0C0C24 !important;
}
</style>
