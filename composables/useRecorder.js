import { createEventHook, useScriptTag } from '@vueuse/core'
import { RECORDER_CONFIG, RECORDER_CONSTRAINT } from '../constants/Recorder'
import { MICROPHONE_PERMISSION_DENIED } from '../constants/Error'

const { load } = useScriptTag('https://student-stg.elsanow.co/js/RecordRTC.min.js', undefined, {
  manual: true
})

export const useRecorder = async (disableLogs = true) => {
  const eventDataAvailable = createEventHook()

  const onDataAvailable = (blob) => {
    eventDataAvailable.trigger(blob)
  }

  const getMicrophonePermission = () => {
    return (
      navigator.mediaDevices &&
      navigator.mediaDevices.getUserMedia(RECORDER_CONSTRAINT)
    )
  }

  await load()

  const stream = await getMicrophonePermission()

  if (!stream) {
    throw new Error(MICROPHONE_PERMISSION_DENIED)
  }

  const stopAudioTracks = () => {
    stream && stream.getAudioTracks().forEach((t) => t.stop())
  }

  const recorder = window.RecordRTC(stream, {
    ...RECORDER_CONFIG,
    disableLogs,
    recorderType: window.RecordRTC.StereoAudioRecorder,
    ondataavailable: onDataAvailable
  })

  return { ...recorder, eventDataAvailable, stopAudioTracks }
}
