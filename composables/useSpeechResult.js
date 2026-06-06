/* eslint-disable camelcase */
import {
  SPEECH_WS_MESSAGE_STATUS_PROCESSING,
  SPEECH_WS_MESSAGE_STATUS_WARNING,
  SPEECH_WS_MESSAGE_STATUS_SUCCESS,
  SPEECH_WS_MESSAGE_STATUS_FAILED,
  SPEECH_WS_MESSAGE_STATUS_PAUSED
} from '../constants/SpeechConfig'

export const useSpeechResult = (event) => {
  const { data } = event

  let result = {
    status: SPEECH_WS_MESSAGE_STATUS_FAILED,
    data: {}
  }

  if (data) {
    const {
      status,
      audio_link,
      result_link,
      transcript,
      partial_error,
      stream_id,
      reason,
      start_time,
      end_time
    } = JSON.parse(data)

    switch (status) {
      case SPEECH_WS_MESSAGE_STATUS_PROCESSING: {
        if (stream_id) {
          result.data.streamId = stream_id
        }
        if (transcript) {
          result.data.transcript = {
            start_time,
            end_time,
            transcript
          }
        }
        break
      }
      case SPEECH_WS_MESSAGE_STATUS_SUCCESS: {
        result.data.audioLink = audio_link || ''
        result.data.resultLink = result_link || ''
        result.data.partialError = partial_error || ''
        break
      }
      case SPEECH_WS_MESSAGE_STATUS_WARNING: {
        result.data.reason = reason || ''
        break
      }
      case SPEECH_WS_MESSAGE_STATUS_FAILED:
      case SPEECH_WS_MESSAGE_STATUS_PAUSED:
        result.data = {}
        break
      default:
        result = {
          data: {}
        }
        break
    }

    result = {
      ...result,
      status
    }
  }

  return { result }
}
