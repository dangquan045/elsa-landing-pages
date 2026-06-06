<template>
    <div
        ref = "chatListEl"
        class="flex flex-col chat-list"
    >
        <TryElsaAiChatItem
            v-for="(obj, idx) in Object.keys(messages)"
            ref="items"
            :key="idx"
            :chat="messages[obj]"
            :index="idx"
            @audio-ended="onAudioEndedHandler"
            @audio-started="onAudioStartedHandler"
            @audio-cant-play="onAudioIssueHandler"
        />
        <TryElsaAiInfoPopup
                v-if="showInfoModal"
                :title="infoPopup.title"
                :text="infoPopup.text"
                :button-text="infoPopup.buttonText"
                @unlockAudio="playIssueAudio"
            />
    </div>
</template>

<script>
import { wait } from '@/utils/index'
export default {
    props: {
        messages: {
            type: Object,
            default: () => {}
        }
    },
    data() {
        return {
            itemRefs: [],
            disabledItem: false,
            chatListEl: null,
            isStopping: false,
            currentIndex: -1,
            showInfoModal: false,
            issueAudio: {
              audioCode: null,
              index: null,
              isAutoPlay: null,
              isEndMessage: null
            },

            infoPopup: {
                title: 'Hi!',
                text: 'Play the audio?',
                buttonText: 'Allow'
            },
        }
    },
    computed: {
        totalMessages() {
            return Object.keys(this.messages).length
        }
    },
    watch: {
        messages: {
            immediate: true, // To trigger the watcher immediately on component mount
            handler(newValue, oldValue) {
                // this.callClientLog({watch: 'watching'})
                if (newValue !== oldValue) {
                  // this.callClientLog({currentIndex: this.currentIndex})
                    if (this.currentIndex >= 0) {
                        const item = this.$refs.items[this.currentIndex];

                        if (item && item.isPlayingAudio) {
                          // this.callClientLog({currentIndex: this.currentIndex, isPlayingAudio: item.isPlayingAudio})
                            return;
                        }

                        this.setActiveMessage(this.currentIndex + 1);
                    } else {
                        this.setActiveMessage(0);
                    }
                }
            },
        },
    },
    methods: {
        playIssueAudio() {
          this.showInfoModal = false;
          const item = this.$refs.items[this.issueAudio.index];
          item && item.setActive()
          // const audio = new Audio(
          //     `data:audio/wav;base64,${this.issueAudio.audioCode}`
          // )
          // audio.playbackRate = 1
          // audio.play()
          // audio.addEventListener('ended', () => {
          //   this.onAudioEndedHandler(this.issueAudio.index, this.issueAudio.isAutoPlay, this.issueAudio.isEndMessage)
          // })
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
        onAudioIssueHandler(issueAudio) {
          this.issueAudio = issueAudio;
          this.showInfoModal = true;
        },
        onAudioStartedHandler(isAutoPlay) {
            this.disabledItem = true
            this.$emit('set-enable', false)
            if (isAutoPlay) {
                this.$parent.scrollToBottom()
            }
        },
        getNextItem(index) {
            return this.$refs.items[index]
        },
        async onAudioEndedHandler(index, isAutoPlay, isEndMessage) {
            // const item = this.$refs.items[index];
            // item && item.setAudioPlaying(false);
            if (isEndMessage) {
                this.$emit('end-role-play')
            }
            this.disabledItem = false
            const nextItem = this.getNextItem(index + 1)
            if (!nextItem || !nextItem.audio || nextItem.isActive) {
                this.$emit('set-enable', true, isEndMessage)
            }
            if (!isAutoPlay) {
                return
            }
            await wait(100)
            if (index + 1 >= this.totalMessages) {
                // this.callClientLog({index, totalMessages: this.totalMessages})
                await wait(500)
                // this.callClientLog({index, totalMessages: this.totalMessages})
                return
            }
            this.setActiveMessage(index + 1)
        },
        async setActiveMessage(index) {
            // this.callClientLog({setActiveMessage: index})
            if (this.isStopping) {
                return
            }
            // this.callClientLog({nextTick: 'waiting'})
            await this.$nextTick()
            // this.callClientLog({nextTick: 'pass'})
            const length = this.$refs.items ? this.$refs.items.length : 0
            const newIndex = index > length - 1 ? length - 1 : index
            // this.callClientLog({setActiveMessage: index, newIndex})
            const item = this.$refs.items ? this.$refs.items[newIndex] : null
            if (item && !item.isActive) {
                item.setActive()
            } else {
              // this.callClientLog({setActiveMessage: index, isActive: item.isActive})
            }

            this.currentIndex = newIndex

            await wait(200)
            this.$parent.scrollToBottom()
        },
        stopAudio() {
          // this.callClientLog({stopAudio: 'stopAudio'})
            this.isStopping = true
            const currChatItemEl = this.$refs.items[this.currentIndex]
            if (!currChatItemEl) {
                return
            }
            currChatItemEl.stopBotAudio()
        }
    }
}
</script>

<style lang="scss" scoped>
@media screen and (min-width: 768px) {
    .chat-list {
        position: relative;
    }
}
</style>
