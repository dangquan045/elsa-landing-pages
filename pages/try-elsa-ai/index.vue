<template>
  <div class="elsa-ai">
    <div id="inputcode-recaptcha2" class="invisible"></div>

    <audio id="soundForUnlocking" style="visibility: hidden; position: fixed; top: 0; left: 0">
      <source src="https://d1t11jpd823i7r.cloudfront.net/assessment/audio/mic_start_sound.mp3" type="audio/mpeg" />
    </audio>

    <TryElsaAiLoader v-if="pageLoaded === false" />

    <div v-else class="wrapper">
      <TryElsaAiHeader
        :show-toggle="screenType !== 'maintenance'"
        @showAboutPopup="showAboutModal = true"
        @showClosePopup="showCloseModal = true"
      />

      <div
        ref="mainEl"
        :class="screenType !== 'maintenance' ? `wrapper-container` : `maintenance-container`"
        @click="closeInput"
      >
        <TryElsaAiChatStaticList
          v-if="screenType == 'scenarioSelection' && playAudio"
          ref="audioStatic"
          @audioEnded="enableScenario"
          @audioStarted="audioStarted = true"
          @audioUnlocked="
            audioUnlocked = true
            allowAudio()
          "
          @audioPlaying="
            audioPlaying = true
            loadRecaptcha()
          "
          @audioCannotPlay="showInfoModal = true"
        />

        <TryElsaAiScenarioList
          v-if="screenType == 'scenarioSelection' && playAudio"
          :enable-scenario="scenarioEnabled"
          @selectScenario="selectScenario"
        />

        <TryElsaAiChatSelectedItem v-if="screenType == 'conversation'" />

        <TryElsaAiRolePlayBox
          v-if="screenType == 'conversation'"
          :title="startRolePlay.title"
          :text="startRolePlay.text"
          :out-of-turns="true"
        />

        <TryElsaAiChatList
          v-if="screenType == 'conversation' && filteredMessages"
          ref="chatEl"
          :messages="filteredMessages"
          @set-enable="onSetMicEnableHandler"
          @end-role-play="onRolePlayEndHandler"
        />

        <div v-if="screenType == 'conversation'" class="flex justify-between">
          <TryElsaAiChatTyping class="mt-[10px]" :class="{ 'opacity-0': !showBotTyping }" />

          <TryElsaAiChatTyping right-direction class="mt-[10px]" :class="{ 'opacity-0': !showUserTyping }" />
        </div>

        <TryElsaAiRolePlayBox
          v-if="screenType == 'conversation' && rolePlayCompleted && viewAssessment"
          :title="endRolePlay.title"
          :text="endRolePlay.text"
          :out-of-turns="outOfTurns"
          @click="getAssessment"
        />

        <TryElsaAiSummaryBox
          v-if="screenType == 'conversation' && viewAssessment"
          :title="summary.title"
          :text="summary.text"
          :items="summary.items"
        />

        <TryElsaAiMaintenanceScreen
          v-if="screenType == 'maintenance'"
          :title="maintenance.title"
          :text="maintenance.text"
          :button="maintenance.button"
          @backToHome="backToLP"
        />
      </div>

      <TryElsaAiDownloadBox
        v-if="screenType == 'conversation' && viewAssessment"
        :title="downloadBox.title"
        :text="downloadBox.text"
        :qrcode="downloadBox.qrcode"
        :onelink="downloadBox.onelink"
      />

      <TryElsaAiDownloadPopup
        v-if="showDownloadModal"
        :title="downloadPopup.title"
        :text="downloadPopup.text"
        :qrcode="downloadPopup.qrcode"
        :onelink="downloadPopup.onelink"
        @close="showDownloadModal = false"
      />

      <TryElsaAiAboutPopup
        v-if="showAboutModal"
        :title="aboutPopup.title"
        :text="aboutPopup.text"
        :items="aboutPopup.items"
        @close="showAboutModal = false"
      />

      <TryElsaAiClosePopup
        v-if="showCloseModal && screenType == 'scenarioSelection'"
        :title="closePopupFirst.title"
        :text="closePopupFirst.text"
        :buttons="closePopupFirst.buttons"
        @close="showCloseModal = false"
        @exit="exitRolePlay"
      />

      <TryElsaAiClosePopup
        v-if="showCloseModal && screenType == 'conversation'"
        :title="closePopupSecond.title"
        :text="closePopupSecond.text"
        :buttons="closePopupSecond.buttons"
        @close="showCloseModal = false"
        @viewResult="viewResult"
        @exit="exitRolePlay"
      />

      <TryElsaAiInfoPopup
        v-if="showInfoModal"
        :title="infoPopup.title"
        :text="infoPopup.text"
        :button-text="infoPopup.buttonText"
        @unlockAudio="unlockAudioFromPopup"
      />

      <TryElsaAiSuggestionList
        v-if="showSuggestionList"
        :items="suggestions"
        @selectHint="selectHint"
        @close="showSuggestionList = false"
      />

      <TryElsaAiKeyboardInputBox v-if="showInput" @hideInput="showInput = false" @sendText="sendMessage" />

      <div
        v-if="!viewAssessment && screenType !== 'maintenance' && !hideButton"
        :class="showSuggestionList ? `hint-buttons-bg buttons` : `buttons`"
      >
        <TryElsaAiRolePlayEndIcon :enabled="enableButtons" @endRolePlay="endRolePlayClick" />

        <TryElsaAiMicrophone :recording-state="recordingState" :show-input="showInput" @clicked="onClickButtonHandler" />

        <div class="grid grid-flow-col gap-4">
          <TryElsaAiKeyboardIcon :enabled="enableButtons" :show-input="showInput" @showInput="showKeyboard" />

          <TryElsaAiSuggestionIcon
            :enabled="enableButtons"
            :loading="hintLoading"
            :suggestion-icon-show="!showSuggestionList"
            :has-hints="hasHints"
            @showSuggestionList="clickHintButton"
          />
        </div>
      </div>
    </div>

    <TryElsaAiDownloadPopup
      v-if="showTrialEndModal"
      :title="trialEndPopup.title"
      :text="trialEndPopup.text"
      :qrcode="trialEndPopup.qrcode"
      :onelink="trialEndPopup.onelink"
      @close="showTrialEndModal = false"
    />
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { useStreamAudio } from '@/composables/useStreamAudio'
import { RECORD_STATE_NORMAL, RECORD_STATE_RECORDING, RECORD_STATE_DISABLED } from '@/constants/RecordState.js'
import { AI_TUTOR_CONFIG_MESSAGE, AIWebSocketServerEvent, AIWebSocketClientEvent } from '@/constants/AiTutor'
import { wait, groupBy } from '@/utils/index'
export default {
  data() {
    return {
      showDownloadModal: false,
      pageLoaded: false,
      audioUnlocked: false,
      audioStarted: false,
      audioPlaying: false,
      showAboutModal: false,
      showCloseModal: false,
      showInfoModal: false,
      showSuggestionList: false,
      screenType: 'scenarioSelection',
      selectedScenario: ['Job interview'],
      EXLUDES_MESSAGES_ID: [],
      INCLUDES_EVENTS: ['bot_text', 'user_text', 'user_transcript', 'bot_audio', 'bot_text_pill'],
      WELCOME_MESSAGE_IDS: [0, 1],
      OVERVIEW_MESSAGE_ID: 0,
      FEEDBACK_MESSAGE_ID: null,
      EXCLUDE_EVENT_ID: [],
      DEFAULT_SCENARIO: '0004_interview',
      messages: [],
      originalMessages: [],
      audioStreamer: null,
      recordingState: RECORD_STATE_DISABLED,
      hasReceivedSignal: false,
      currentEventId: 1,
      showBotTyping: true,
      showUserTyping: false,
      viewAssessment: false,
      chatEl: null,
      mainEl: null,
      msgId: null,
      feedbackMetric: null,
      overallMsgId: '',
      scenarioEnabled: false,
      pronunciationFeedbackMsgId: '',
      grammarFeedbackMsgId: '',
      vocabularyFeedbackMsgId: '',
      overallFbTrans: null,
      pronunciationFbTrans: null,
      grammarFbTrans: null,
      vocabularyFbTrans: null,
      showResult: false,
      token: null,
      playingMouthAnimate: false,
      rolePlayCompleted: false,
      outOfTurns: false,
      outOfTrials: false,
      grecaptcha: null,
      showInput: false,
      hintLoading: false,
      hintGenerated: false,
      userTurns: 0,
      hasHints: false,
      showScenarioSelection: false,
      showTrialEndModal: false,
      playAudio: true,
      hasSocketError: false,
      microphoneAccess: true,
      hideButton: false,
      startRolePlay: {
        text: 'Say ‘Finish role-play’ to stop anytime',
        title: '🎬 Role-play Started!',
      },
      endRolePlay: {
        text: 'Out of turn. Tap to see assessment.',
        title: '🎉 Role-play ended!',
      },
      downloadPopup: {
        title: 'Download the ELSA Speak app to unlock.',
        text: 'These scenarios are only available in the app now.',
        qrcode: require('@/assets/images/try-elsa-ai/2h78pkfr_qr_code.png'),
        onelink: 'https://elsaspeak.onelink.me/rEuf/2h78pkfr',
      },
      trialEndPopup: {
        title: 'We have run out of free trial for one day.',
        text: 'Try again later or download the app for better experience.',
        qrcode: require('@/assets/images/try-elsa-ai/foepwr8h_qr_code.png'),
        onelink: 'https://elsaspeak.onelink.me/rEuf/foepwr8h',
      },
      aboutPopup: {
        title: 'EXPERIENCE ELSA AI',
        text: 'Practice your spoken English',
        items: [
          {
            text: 'You have 11 speaking turns per role-play per day',
            icon: '💬',
          },
          {
            text: 'Do not enter any personal information',
            icon: '👩‍💼',
          },
          {
            text: 'Get actionable feedback on your spoken English skills',
            icon: '🎙️',
          },
        ],
      },
      closePopupFirst: {
        title: 'Looking to end Role-play?',
        text: "If you exit the role-play now, you'll lose the one free trial allowed for today.",
        buttons: [
          {
            text: 'Go back to role-play',
            type: 'continue',
          },
          {
            text: 'Exit',
            type: 'exit',
          },
        ],
      },
      closePopupSecond: {
        title: 'Looking to end Role-play?',
        text: 'Tap ‘view results’ to see your assessment report',
        buttons: [
          {
            text: 'View results',
            type: 'end',
          },
          {
            text: 'Go back to chat',
            type: 'continue',
          },
          {
            text: 'Exit',
            type: 'exit',
          },
        ],
      },
      infoPopup: {
        title: 'Welcome!',
        text: 'Please allow ELSA AI to play audio and start the conversion.',
        buttonText: 'Allow',
      },
      downloadBox: {
        title: 'Enjoying ELSA AI?',
        text: 'ELSA AI is best experienced in the ELSA Speak app.',
        qrcode: require('@/assets/images/try-elsa-ai/v0hfsmrg_qr_code.png'),
        onelink: 'https://elsaspeak.onelink.me/rEuf/v0hfsmrg',
      },
      suggestions: [],
      summary: {
        title: 'Assessment Summary',
        text: 'could be improved. With a little more practice, you could improve your grammar and syntax, and be able to express yourself more clearly and effectively.',
        items: [
          {
            key: 'Pronunciation',
            feedback: 'Beginner',
            icon: require('@/assets/images/try-elsa-ai/pronunciation.svg'),
          },
          {
            key: 'Vocabulary',
            feedback: 'Intermediate',
            icon: require('@/assets/images/try-elsa-ai/vocabulary.svg'),
          },
          {
            key: 'Grammar',
            feedback: 'Advanced',
            icon: require('@/assets/images/try-elsa-ai/grammar.svg'),
          },
        ],
      },
      maintenance: {
        title: 'We are Under Maintenance.',
        text: 'Will be back soon!',
        button: 'Back to Home',
      },
    }
  },
  head: () => ({
    title: 'ELSA | AI TUTOR',
    // script: [
    //     {
    //         hid: 'captcha',
    //         src: `https://www.google.com/recaptcha/api.js?render=${process.env.googleRecaptchaInvisibleSiteKey}`,
    //         defer: true,
    //         async: true
    //     }
    //     ]
  }),
  computed: {
    filteredMessages() {
      const arr = this.originalMessages.filter((msg) => {
        return (
          msg.role !== 'option' &&
          msg.role !== 'feedback' &&
          (msg.text || msg.audio || msg.transcript) &&
          !this.EXLUDES_MESSAGES_ID.includes(msg.message_id) &&
          this.INCLUDES_EVENTS.includes(msg.event) &&
          !this.EXCLUDE_EVENT_ID.includes(msg.event_id) &&
          msg.transcript !== 'Job interview'
        )
      })
      return groupBy(arr, 'message_id')
    },
    enableButtons() {
      return this.screenType === 'conversation' && this.recordingState === RECORD_STATE_NORMAL
    },
  },
  mounted() {
    // this.unlockAudio()
    // if (this.isSafariOnMac() || this.isIOS()) {
    //     this.showInfoModal = true
    // }
    // else {
    //     this.playAudio = true
    // }

    this.pageLoaded = true
    // setTimeout(() => {
    //   this.handleMessage({data: JSON.stringify({
    //       error_message: '',
    //       event: 'error',
    //       error_type: 'out_of_free_gameplays'
    //     })
    //   })
    // }, 5000)
  },
  async beforeDestroy() {
    // TODO: add beforeUnmount when migrate to vue3
    this.onEndHandler()
    this.stopAudio()
    await wait(200)
    if (!this.audioStreamer) {
      return
    }
    this.audioStreamer.closeStream()
    this.audioStreamer.stopAudioTracks()
  },

  methods: {
    ...mapActions('localStorage', ['setItemWithExpiry', 'getItemWithExpiry']),

    isSafariOnMac() {
      const userAgent = navigator.userAgent.toLowerCase()
      return userAgent.includes('safari') && !userAgent.includes('chrome') && userAgent.includes('macintosh')
    },
    isIOS() {
      return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream
    },
    backToLP() {
      window.location.href = '/en/ai?variant=B'
    },
    allowAudio() {
      this.showInfoModal = false
    },
    unlockAudioFromPopup() {
      console.log('unlockAudio by popup', this.audioUnlocked)
      if (!this.audioUnlocked) {
        this.unlockAudio()
      }
      this.allowAudio()
      if (!this.audioPlaying) this.$refs.audioStatic.play()
    },
    unlockAudio() {
      const audio1 = document.getElementById('soundForUnlocking')
      audio1.play()
      audio1.pause()
    },
    stopAudio() {
      this.chatEl && this.chatEl.stopAudio()
    },
    viewResult() {
      this.showCloseModal = false
      if (this.enableButtons && !this.rolePlayCompleted) this.endRolePlayClick()
      this.scrollToBottom()
    },
    showKeyboard() {
      if (this.microphoneAccess === false) {
        this.allowMicrophonePopup()
        return
      }
      if (this.hasSocketError) {
        this.showTrialEndModal = true
        return
      }
      this.showInput = !this.showInput
      this.showSuggestionList = false
      this.hideButtons()
    },
    closeInput() {
      this.showInput = false
      this.hideButton = false
    },
    hideButtons() {
      if (window.innerWidth < 768) this.hideButton = true
    },
    exitRolePlay() {
      window.close()
    },
    sendMessage(text) {
      const data = {
        event: AIWebSocketClientEvent.USER_TEXT,
        event_id: this.currentEventId,
        text,
      }
      this.increaseEventId()
      this.audioStreamer.send(JSON.stringify(data))
      this.showSuggestionList = false
      this.hideButton = false
    },
    endRolePlayClick() {
      if (this.hasSocketError) {
        this.showTrialEndModal = true
        return
      }
      if (this.microphoneAccess === false) {
        this.allowMicrophonePopup()
        return
      }
      const data = {
        event: AIWebSocketClientEvent.USER_TEXT,
        event_id: this.currentEventId,
        text: 'Finish role-play',
      }
      this.rolePlayCompleted = true
      this.showInput = false
      this.increaseEventId()
      this.audioStreamer.send(JSON.stringify(data))
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const mainEl = this.$refs.mainEl
        if (mainEl) {
          mainEl.scrollTop = mainEl.scrollHeight + 300
        }
      })
    },
    totalUserTurns() {
      const arr = this.originalMessages.filter((msg) => {
        return msg.transcript !== '...' && msg.event === 'user_transcript'
      })
      this.userTurns = arr.length
      return arr.length
    },
    getAssessment() {
      if (this.viewAssessment) {
        return
      }

      this.viewAssessment = true
      this.scrollToBottom()
      this.scrollToBottom()
    },
    enableScenario() {
      this.scenarioEnabled = true
    },
    loadRecaptcha() {
      // const script = document.createElement('script');
      // script.src = `https://www.google.com/recaptcha/api.js`;
      // // script.onload = () => {}
      // document.head.appendchild(script);
    },
    async accessToken() {
      let recaptchaToken = ''
      if (window.grecaptcha) {
        this.grecaptcha = window.grecaptcha.render('inputcode-recaptcha2', {
          sitekey: process.env.googleRecaptchaInvisibleSiteKey,
          size: 'invisible',
        })
        window.grecaptcha.execute(this.grecaptcha)
        recaptchaToken = window.grecaptcha.getResponse(0)
      }
      const elsaAIToken = localStorage.getItem('elsa_ai_token')
      const formData = new FormData()
      formData.append('token', elsaAIToken)
      formData.append('g-recaptcha-response', recaptchaToken)
      try {
        const resp = await this.$axios.post(`${process.env.websiteURL}/api/proxy/ai`, formData)
        if (resp.data.error_code === 'STOP') {
          this.screenType = 'maintenance'
          this.outOfTrials = true
          return
        }
        const { xt, ok, en } = resp.data
        this.token = xt + ok + en
      } catch (error) {
        const resp = error.response
        if (resp.status === 400) {
          if (resp.data.error_code === 'INVALID_CAPTCHA') {
            this.trialEndPopup.title = 'Oops! Something went wrong.'
            this.trialEndPopup.text =
              'Failed to connect to server. For a better experience, you can try ELSA AI for free in the app.'
          }
        } else if (resp.status === 403 || resp.status === 429) {
          this.trialEndPopup.title = 'Too many requests!!!'
        }
        this.outOfTrials = true
        this.showTrialEndModal = true
      }
    },
    async selectScenario(index) {
      this.unlockAudio()
      if (index === 0 && this.scenarioEnabled === true) {
        await this.accessToken()
        if (this.outOfTrials === false) {
          this.screenType = 'conversation'
          this.showBotTyping = true
          // this.recordingState = RECORD_STATE_NORMAL
          this.initStreamAudio()
          this.sendToGTM('start-role-play', 'B', 'job_interview')
        } else if (this.screenType !== 'maintenance') this.showTrialEndModal = true
      } else this.showDownloadModal = true
    },
    async initStreamAudio() {
      try {
        if (this.audioStreamer) {
          return
        }
        const authorization = encodeURIComponent(this.token)
        window.aiTutorEndPoint = process.env.aiTutorEndPoint
        console.log(process.env.aiTutorEndPoint)
        const url = `${process.env.aiTutorEndPoint}?Authorization=ELSA ${authorization}`
        this.audioStreamer = await useStreamAudio({
          url,
          onMessage: (_, evt) => {
            this.handleMessage(evt)
          },
          onError: () => {
            this.hasSocketError = true
            this.onErrorHandler(new Error('Cannot connect to server!'))
            this.trialEndPopup.title = 'Oops! Something went wrong.'
            this.trialEndPopup.text =
              'Failed to connect to server. For a better experience, you can try ELSA AI for free in the app.'
            this.showTrialEndModal = true
          },
          onConnected: () => {
            this.startStream()
          },
        })
        this.audioStreamer.open()
      } catch (error) {
        if (error.name && (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError')) {
          this.allowMicrophonePopup()
          this.microphoneAccess = false
        }
        this.onErrorHandler(error)
      }
    },
    createPillMessage(message, pillMessage) {
      const cloneMessage = { ...message }
      cloneMessage.event = 'bot_text_pill'
      cloneMessage.text = pillMessage
      return cloneMessage
    },
    callClientLog(info) {
      const bodyFormData = new FormData()
      bodyFormData.append('level', 'warn')
      bodyFormData.append('message', JSON.stringify(info))
      this.$axios({
        method: 'post',
        url: `${process.env.websiteURL}/internal/logit`,
        withCredentials: false,
        crossdomain: true,
        data: bodyFormData,
      })
    },
    async handleMessage(evt) {
      if (!evt.data) {
        return
      }

      const message = JSON.parse(evt.data)
      let cloneMessage = null
      if (message) {
        switch (message?.message_id) {
          case this.OVERVIEW_MESSAGE_ID: {
            if (message.text) {
              message.is_introduce = true
              message.delay = 1000
              cloneMessage = this.createPillMessage(message, 'You have 11 speaking turns per role-play per day.')
            }
            break
          }
          default:
            break
        }
        if (message?.role === 'feedback' || message?.message_id === this.FEEDBACK_MESSAGE_ID) {
          if (message?.text) this.summary.text = message.text
          this.FEEDBACK_MESSAGE_ID = message.message_id
          return
        }
        await wait(100)
        if (message?.text && message?.text.includes('Role play completed. Well done!')) {
          message.isEndMessage = true
        }
        this.messages.push(message)
        if (cloneMessage) {
          this.messages.push(cloneMessage)
        }
        switch (message?.event) {
          case AIWebSocketServerEvent.ENGINE_EVENT: {
            if (message?.name === AIWebSocketServerEvent.FEEDBACK_METRICS) {
              this.recordingState = RECORD_STATE_DISABLED
              this.rolePlayCompleted = true
              this.sendToGTM('finish-role-play', 'B', 'job_interview')
              const { Grammar, Pronunciation, Vocabulary } = message.data
              this.summary.items[0].feedback = Pronunciation
              this.summary.items[1].feedback = Vocabulary
              this.summary.items[2].feedback = Grammar
            }
            break
          }
          case AIWebSocketServerEvent.AWAITING_USER_TURN: {
            await wait(200)
            this.originalMessages = [...this.messages]
            this.hintGenerated = false
            this.scrollToBottom()
            if (this.showBotTyping) {
              this.showBotTyping = false
            }
            if (this.feedbackMetricMessage) {
              this.getAssessment()
            }
            this.hasHints = true
            break
          }
          case AIWebSocketServerEvent.ERROR: {
            if (!this.hasSocketError) {
              this.trialEndPopup.title = 'Oops, something went wrong!'
              this.trialEndPopup.text = 'Try again or download the app for better experience.'
              if (message?.error_type === 'out_of_free_gameplays') {
                this.trialEndPopup.title = 'We have run out of free trial for one day.'
                this.trialEndPopup.text = 'Try again or download the app for better experience.'
              }
              this.showTrialEndModal = true
              this.hasSocketError = true
              this.onErrorHandler(new Error(message?.error_type || message?.message || 'unknown'))
            }

            break
          }
          case AIWebSocketServerEvent.SUGGESTIONS:
            this.setHint(message)
            this.hintGenerated = true
            break
          case AIWebSocketServerEvent.USER_TRANSCRIPT:
            if (message.transcript === '...') {
              this.callClientLog(message)
            }
            await wait(100)
            this.showUserTyping = false
            this.showBotTyping = true
            this.originalMessages = [...this.messages]
            await wait(100)
            this.scrollToBottom()
            break
          default:
            break
        }
      }
    },
    startStream() {
      this.hasReceivedSignal = false
      const config = {
        standalone_scenario_id: this.DEFAULT_SCENARIO,
      }
      const configMessage = { ...AI_TUTOR_CONFIG_MESSAGE, ...{ config } }
      this.audioStreamer.sendConfigMessage(configMessage)
    },
    increaseEventId() {
      this.currentEventId++
    },
    sendUserClick(text) {
      const data = {
        event: AIWebSocketClientEvent.USER_CLICK,
        event_id: this.currentEventId,
        text,
      }
      this.increaseEventId()
      this.audioStreamer.send(JSON.stringify(data))
    },
    sendUserTurnFinished(text) {
      const data = {
        event: AIWebSocketClientEvent.USER_TURN_FINISHED,
        event_id: this.currentEventId,
      }

      this.increaseEventId()
      this.audioStreamer.send(JSON.stringify(data))
      this.showSuggestionList = false
    },
    onErrorHandler(err) {
      this.showBotTyping = false
      console.log(err)
      if (this.audioStreamer) {
        this.audioStreamer.closeStream()
        this.audioStreamer.stopAudioTracks()
      }
      this.recordingState = RECORD_STATE_NORMAL
    },
    onSetMicEnableHandler(enabled) {
      if (this.showBotTyping || this.showUserTyping) {
        this.recordingState = RECORD_STATE_DISABLED
        return
      }
      if (this.rolePlayCompleted) {
        return
      }
      this.playingMouthAnimate = !enabled
      const state = enabled ? RECORD_STATE_NORMAL : RECORD_STATE_DISABLED
      this.recordingState = state
    },
    onEndHandler() {
      try {
        const data = {
          event: AIWebSocketClientEvent.END,
          event_id: this.currentEventId,
        }

        this.increaseEventId()
        this.audioStreamer.send(JSON.stringify(data))
      } catch (error) {
        console.log(error)
      }
    },
    onRolePlayEndHandler() {
      this.recordingState = RECORD_STATE_DISABLED
      this.rolePlayCompleted = true
      this.outOfTurns = true
      if (this.totalUserTurns() < 11) {
        this.outOfTurns = false
        this.getAssessment()
      }
    },
    outOfTurnsHandler() {
      try {
        const data = {
          event: AIWebSocketClientEvent.USER_TEXT,
          event_id: this.currentEventId,
          text: 'Finish role-play',
        }

        this.increaseEventId()
        this.recordingState = RECORD_STATE_DISABLED
        this.rolePlayCompleted = true
        this.outOfTurns = true
        this.getAssessment()
        this.audioStreamer.send(JSON.stringify(data))
      } catch (error) {
        console.log(error)
      }
    },
    async onClickButtonHandler() {
      if (this.hasSocketError) {
        this.showTrialEndModal = true
        return
      }
      if (this.recordingState === RECORD_STATE_RECORDING) {
        this.recordingState = RECORD_STATE_DISABLED
        await wait(200)
        this.showUserTyping = true
        this.audioStreamer.pauseRecording()
        await wait(200)
        this.sendUserTurnFinished()
      }
      if (this.recordingState === RECORD_STATE_NORMAL) {
        if (this.microphoneAccess === false) {
          this.allowMicrophonePopup()
          return
        }
        if (this.totalUserTurns() >= 11) {
          this.recordingState = RECORD_STATE_DISABLED
          this.outOfTurnsHandler()
          return
        }
        this.recordingState = RECORD_STATE_RECORDING
        this.audioStreamer.startStreamingAudio()
      }
    },

    sendToGTM(event, variant, scenario_name = null) {
      if (window.dataLayer) {
        window.dataLayer.push({
          event,
          eventValue: {
            variant,
            scenario_name,
          },
        })
      }
    },
    selectHint(text) {
      this.sendToGTM('select-hint', 'B', 'job_interview')
      this.showSuggestionList = false
      this.initChoseHint(text)
    },
    async clickHintButton() {
      if (this.hasSocketError) {
        this.showTrialEndModal = true
        return
      }
      if (this.microphoneAccess === false) {
        this.allowMicrophonePopup()
        return
      }
      if (!this.hintGenerated) {
        this.hintLoading = true
        this.initHints()
        await wait(2000)
        this.hintLoading = false
      }
      this.showSuggestionList = !this.showSuggestionList
      this.showInput = false
      this.sendToGTM('hint-button-click', 'B', 'job_interview')
    },
    initHints() {
      const lastedMessage = this.messages.reduce((result, curr) => {
        if (curr.event !== 'bot_text') return result
        if (curr.role !== 'actor') return result
        if (!result.event_id) return curr
        if (curr.event_id > result.event_id) return curr

        return result
      }, {})
      const messageId = lastedMessage.message_id
      const eventId = this.currentEventId
      const data = {
        event: AIWebSocketClientEvent.GENERATE_SUGGESTIONS,
        event_id: eventId,
        message_id: messageId,
      }
      this.audioStreamer.send(JSON.stringify(data))
      this.increaseEventId()
    },
    async initChoseHint(hint) {
      const data = {
        event: AIWebSocketClientEvent.USER_CLICK,
        event_id: this.currentEventId,
        text: hint,
      }
      this.audioStreamer?.pauseRecording()
      await wait(100)
      this.audioStreamer.send(JSON.stringify(data))
      this.increaseEventId()
    },
    setHint(message) {
      this.suggestions = message.suggestions
      this.suggestions.push('Finish role-play')
    },
    allowMicrophonePopup() {
      this.infoPopup.title = 'Allow Microphone'
      this.infoPopup.text = 'Please allow microphone and refresh the page to continue.'
      this.infoPopup.buttonText = 'Close'
      this.showInfoModal = true
    },
  },
}
</script>

<style lang="scss" scoped>
.elsa-ai {
  background-color: #131031;
  background-image: url('https://d1t11jpd823i7r.cloudfront.net/experience/elsa-ai-bg-m.png');
  color: white;
  height: 100vh;
  width: 100vw;
  overflow-y: scroll;
  padding: 16px;
  .wrapper {
    max-width: 600px;
    margin: 0 auto;
    .buttons {
      position: fixed;
      bottom: 0;
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      left: 0;
      z-index: 9;
      background-color: #131031;
      background-image: url('https://d1t11jpd823i7r.cloudfront.net/experience/elsa-ai-bg-m.png');
      background-position: bottom;
      .circle {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background-color: white;
        box-shadow: 1px 1px 8px 1px rgba(0, 0, 0, 0.25);
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
    .hint-buttons-bg {
      background: var(--states-hover-tertiary, #3d3aa1);
    }
    .wrapper-container {
      height: 80vh;
      overflow-y: scroll;
      &::-webkit-scrollbar {
        -webkit-appearance: none;
        display: none;
      }
      margin-top: 16px;
    }
    .maintenance-container {
      overflow-y: visible !important;
    }
  }
}
@media screen and (min-width: 768px) {
  .elsa-ai {
    background-image: url('https://d1t11jpd823i7r.cloudfront.net/experience/elsa-ai-bg-desk.png');
    background-size: cover;
    background-position: center;
    padding: 32px;
    .wrapper {
      .buttons {
        position: absolute;
        left: unset;
        max-width: 600px;
        margin: auto;
        background-color: unset;
        background-image: unset;
      }
      .wrapper-container {
        height: 68vh !important;
        overflow-y: scroll;
        &::-webkit-scrollbar {
          -webkit-appearance: none;
          display: none;
        }
      }
    }
  }
}
</style>
