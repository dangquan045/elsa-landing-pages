import { useWebSocket, useOnline } from '@vueuse/core'
import {
  SPEECH_PAUSE_MESSAGE,
  SPEECH_END_OF_FILE_MESSAGE
} from '../constants/SpeechConfig'
import { stringToUint8Array } from '../utils/index'
import { useRecorder } from '@/composables/useRecorder'


let recorder = null
const isOnline = useOnline()

export const useStreamAudio = async ({
  url = 'ws://websocketurl',
  autoReconnect,
  onConnected,
  onDisconnected,
  onError,
  onMessage
}) => {
  const onBlobDataAvailableHandler = (blob) => {
    blob && sendBlobAudio(blob)
  }

  if (recorder) {
    recorder.destroy()
    recorder = null
  }

  recorder = await useRecorder()
  recorder.eventDataAvailable.on(onBlobDataAvailableHandler)

  const { status, data, send, open, close } = useWebSocket(url, {
    onConnected,
    onDisconnected,
    onError,
    onMessage,
    immediate: false,
    autoClose: true,
    autoReconnect: autoReconnect || false
  })

  const startStreamingAudio = () => {
    if (!recorder) {
      return
    }

    try {
      if (recorder?.getState() === 'paused') {
        recorder.resumeRecording()
        return
      }

      recorder.startRecording()
    } catch (error) {
      console.log(error)
    }
  }

  const pauseRecording = () => {
    recorder && recorder.pauseRecording()
  }

  const resumeRecording = () => {
    recorder && recorder.resumeRecording()
  }

  const stopStreamingAudio = () => {
    if (recorder) {
      recorder.stopRecording()
      recorder.eventDataAvailable.off(onBlobDataAvailableHandler)
    }
  }

  const stopAudioTracks = () => {
    recorder && recorder.stopAudioTracks()
  }

  const sendConfigMessage = (config) => {
    send(JSON.stringify(config))
  }

  const sendPauseMessage = () => {
    send(SPEECH_PAUSE_MESSAGE)
    pauseRecording()
  }

  const sendEndOfFileMessage = () => {
    if (!isOnline.value) {
      return
    }

    try {
      send(stringToUint8Array(SPEECH_END_OF_FILE_MESSAGE))
      stopStreamingAudio()
    } catch (error) {
      console.log(error)
    }
  }

  const sendBlobAudio = (blob) => {
    if (status.value === 'OPEN') {
      send(blob)
    }
  }

  const closeStream = () => {
    try {
      stopStreamingAudio()
      close()
    } catch (error) {
      console.log(error)
    }
  }

  return {
    status,
    data,
    open,
    send,
    closeStream,
    sendPauseMessage,
    sendConfigMessage,
    stopStreamingAudio,
    startStreamingAudio,
    sendEndOfFileMessage,
    pauseRecording,
    resumeRecording,
    stopAudioTracks
  }
}
