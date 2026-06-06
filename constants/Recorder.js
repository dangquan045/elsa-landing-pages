export const RECORDER_CONFIG = {
  type: 'audio',
  mimeType: 'audio/wav',
  desiredSampRate: 16000,
  timeSlice: 500,
  numberOfAudioChannels: 1
}
export const RECORDER_CONSTRAINT = {
  audio: {
    autoGainControl: false,
    echoCancellation: false,
    noiseSuppression: false
  },
  video: false
}
