const DEFAULT_GAME_TYPE = 'reading_listener'
const DEFAULT_FIRST_LANGUAGE = 'en'
const DEFAULT_FEEDBACK_LANGUAGE = 'en'

export const SPEECH_CONFIG_MESSAGE = {
  debug: false,
  game_type: DEFAULT_GAME_TYPE,
  user_info: {
    first_language: DEFAULT_FIRST_LANGUAGE,
    feedback_language: DEFAULT_FEEDBACK_LANGUAGE
  }
}

export const SPEECH_MAX_RETRIES = 3
export const SPEECH_DELAY_RETRY = 5000
export const SPEECH_PAUSE_MESSAGE = 'ELSA:pause_stream'
export const SPEECH_END_OF_FILE_MESSAGE = 'END-OF-FILE'
export const SPEECH_WS_MESSAGE_STATUS_ACCEPTED = 'accepted'
export const SPEECH_WS_MESSAGE_STATUS_PROCESSING = 'processing'
export const SPEECH_WS_MESSAGE_STATUS_WARNING = 'warning'
export const SPEECH_WS_MESSAGE_STATUS_SUCCESS = 'success'
export const SPEECH_WS_MESSAGE_STATUS_ERROR = 'error'
export const SPEECH_WS_MESSAGE_STATUS_FAILED = 'failed'
export const SPEECH_WS_MESSAGE_STATUS_PAUSED = 'paused'
export const SPEECH_WS_MESSAGE_REASON_WARNING_BEFORE_1_MIN = 'Stop in 1 min'
export const SPEECH_WS_MESSAGE_REASON_WARNING_EXCEED_LIMIT =
  'Exceed max minutes per recording'
export const SPEECH_START_STREAM_CONFIG = {
  type: 'ELSA:start_stream',
  data: {
    stream_type: 'pronunciation_exercise',
    game_type: 'PRONUNCIATION',
    sampling_rate: 16000,
    stream_info: {
      transcript: [
        {
          transcriptIpa: '',
          flags: [''],
          text: '',
          trans: ['']
        }
      ],
      sentence: '',
      try_count: 1,
      user_info: {
        id: '0',
        module_id: '',
        exercise: '0',
        feedback_language: 'en',
        build_version_code: '',
        average_native_speaker_percentage: '50',
        difficulty: 'easy',
        lesson: '',
        external_id: `${process.env.DEMO_ACCOUNT_EXTERNAL_ID}`,
        target_language: 'English',
        first_language: 'Japanese',
        module: '',
        lesson_id: ''
      },
      transcription: ''
    },
    test_params: {
      adaptation_version: 3
    }
  }
}
