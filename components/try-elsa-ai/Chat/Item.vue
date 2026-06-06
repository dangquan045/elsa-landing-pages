<template>
    <div
        :class="textMessage.event == 'user_transcript' ? 'user-transcript-main':''"
    >
        <div
            :class="textMessage.event == 'user_transcript' ? 'self-end user-transcript chat-item' : 'chat-item'"
        >
            <p v-if="chat">
                {{ textMessage.text || textMessage.transcript }}
            </p>
        </div>
        <div
            v-if="textPillMessage"
            class="chat-item pill-message"
        >
            <img :src="require('@/assets/images/try-elsa-ai/info-img.svg')"/>
            <p>
                {{ textPillMessage.text }}
            </p>
        </div>
    </div>
</template>

<script>
import { createSound } from '@/utils/audio'
import { wait } from '@/utils/index'
export default {
    props: {
        chat: {
            type: Array,
            default: () => []
        },
        index: {
            type: Number,
            default: 0
        }
    },
    data() {
        return {
            isPlayingAudio: false,
            isAutoPlay: true,
            audio: null,
            speakingSpeed: 1,
            isActive: false,
            endingTurn: false,
        }
    },
    computed: {
        textMessage() {
            return this.chat[0]
        },
        audioMessage() {
            if(this.textPillMessage && this.textPillMessage.event === 'bot_text_pill')
                return this.chat[2]
            return this.chat[1]
        },
        isEndMessage() {
            return this.textMessage.isEndMessage
        },
        textPillMessage() {
            return this.chat.find((msg) => msg.event === 'bot_text_pill')
        }
    },
    methods: {
        setAudioPlaying(b) {
          this.isPlayingAudio = b;
        },
        async playBotAudio() {
            try {
                if (!this.textMessage || !this.audioMessage || !this.audioMessage.audio) {
                    // this.callClientLog({index: this.index, debug: 0})
                    this.onAudioEndedHandler()
                    return
                }
                if (this.audio) {
                    // this.audio.removeEventListener('ended', this.onAudioEndedHandler)
                    // this.audio.removeEventListener('error', this.onAudioEndedHandler)
                    this.audio.pause()
                    this.audio = null
                }

                if (this.audioMessage.muted) {
                    // this.callClientLog({index: this.index, debug: 1})
                    await wait(1000)
                    this.onAudioEndedHandler()
                    return
                }



                try {
                    // this.audio = new Audio(
                    //     `data:audio/wav;base64,${this.audioMessage.audio}`
                    // )
                    // this.audio.playbackRate = this.speakingSpeed
                  // this.audio.currentTime = 0;
                  this.audio = createSound(`data:audio/wav;base64,${this.audioMessage.audio}`)
                  this.audio.on('end', this.onAudioEndedHandler);
                  this.audio.on('loaderror', () => {
                    this.callClientLog({index: this.index, error: 'loaderror', audio: this.audioMessage.audio});
                    this.onAudioEndedHandler()
                  });
                  this.audio.on('playerror', () => {
                    this.callClientLog({index: this.index, error: 'playerror', audio: this.audioMessage.audio});
                    this.onAudioEndedHandler()
                  });
                  this.audio.play()
                } catch (error) {
                  // this.callClientLog({index: this.index, error: error.message});
                }
                // this.callClientLog({index: this.index, debug: 2});
                // this.trackAudio()
                this.trackAudioHowler()
                // this.audio.addEventListener('ended', this.onAudioEndedHandler)
                // this.audio.addEventListener('error', this.onAudioEndedHandler)
                this.setAudioPlaying(true)
                this.$emit('audio-started', this.isAutoPlay)
            } catch (error) {
                console.log(error)
                this.onAudioEndedHandler()
            }
        },
        callClientLog(info) {
          const bodyFormData = new FormData();
          bodyFormData.append('level', 'warn');
          bodyFormData.append('message', JSON.stringify(info));
          this.$axios({
            method: 'post',
            url: `${process.env.websiteURL}/internal/logit`,
            withCredentials: false,
            crossdomain: true,
            data: bodyFormData
          });
        },
        trackAudioHowler() {
          setTimeout(() => {
            // this.callClientLog({index: this.index, currentTime: this.audio.currentTime})
            if(this.audio && !this.audio.playing()) {
              this.onAudioEndedHandler();
            }
          }, 2000)
        },
        trackAudio() {
          setTimeout(() => {
            // this.callClientLog({index: this.index, currentTime: this.audio.currentTime})
            if(this.audio && this.audio.currentTime === 0) {
              this.$emit('audio-cant-play', {
                audioCode: this.audioMessage.audio,
                index: this.index,
                isAutoPlay: this.isAutoPlay,
                isEndMessage: this.isEndMessage
              })
            }
          }, 500)
          // const text = this.textMessage.text || this.textMessage.transcript
          // const l = text.split(' ').length
          // setTimeout(() => {
          //   if(this.isPlayingAudio) this.onAudioEndedHandler()
          // }, l*500)
        },
        async onAudioEndedHandler() {
            if(this.endingTurn) return;
            this.endingTurn = true;
            this.setAudioPlaying(false)
            await wait(10)
            this.$emit('audio-ended', this.index, this.isAutoPlay, this.isEndMessage)
            // this.isAutoPlay = false
        },
        async setActive() {
            this.setAudioPlaying(true)
            await this.$nextTick()
            await wait(100)
            this.isActive = true
            this.playBotAudio()
        }
    }
}
</script>

<style scoped lang="scss">
    .user-transcript-main {
        display: flex;
        justify-content: flex-end;
        width: 100%;
    }
    .chat-item {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        padding: 12px 16px;
        margin: 16px 0;
        width: max-content;
        max-width: 90%;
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
    .pill-message {
        border-radius: 8px !important;
        border: 1px solid var(--dark-gradients-03, #FDD24B) !important;
        background: var(--dark-background-surface-primary, #1F1B4E) !important;
        max-width: 100% !important;
        gap: 8px;
        font-size: 13px;
    }
    @media screen and (min-width: 768px) {
        .chat-item {
            max-width: 80%;
        }
    }
</style>
