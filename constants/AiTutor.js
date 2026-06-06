const DEFAULT_FIRST_LANGUAGE = 'en'
const DEFAULT_FEEDBACK_LANGUAGE = 'vi'

export const AIWebSocketStatus = {
  THINKING: 'thinking',
  LISTENING: 'listening',
  ONLINE: 'online',
  OFFLINE: 'offline',
  ROLE_PLAYING: 'role-playing',
  RECONNECTING: 'reconnecting'
}

export const AIWebSocketClientEvent = {
  START: 'start',
  RECONNECT: 'reconnect',
  USER_TEXT: 'user_text',
  USER_CLICK: 'user_click',
  USER_TURN_FINISHED: 'user_turn_finished',
  GENERATE_SUGGESTIONS: 'generate_suggestions',
  GENERATE_TRANSLATION: 'generate_translation',
  GENERATE_BOT_AUDIO: 'generate_bot_audio',
  PAUSE: 'pause',
  END: 'end'
}

export const AIWebSocketServerEvent = {
  STARTED: 'started',
  BOT_TEXT: 'bot_text',
  BOT_AUDIO: 'bot_audio',
  ENGINE_EVENT: 'engine_event',
  USER_TRANSCRIPT: 'user_transcript',
  AWAITING_USER_TURN: 'awaiting_user_turn',
  SUGGESTIONS: 'suggestions',
  TRANSLATION: 'translation',
  ERROR: 'error',
  PAUSED: 'paused',
  ENDED: 'ended',
  SOCKET_FAILED: 'failed',
  SOCKET_PAUSED: 'paused',
  RECONNECTED: 'reconnected',
  ROLE_PLAY_START: 'role_play_start',
  ROLE_PLAY_END: 'role_play_end',
  FEEDBACK_METRICS: 'feedback_metrics',
  FEEDBACK_SESSION_START: 'feedback_session_start'
}

export const AI_TUTOR_CONFIG_MESSAGE = {
  event: 'start',
  event_id: 0,
  config: {
    data_logging: false,
    role_play_menu: true,
    auto_tts_roles: ['tutor', 'actor']
  },
  user_info: {
    first_language: DEFAULT_FIRST_LANGUAGE,
    feedback_language: DEFAULT_FEEDBACK_LANGUAGE,
    target_language: DEFAULT_FEEDBACK_LANGUAGE
  }
}

export const AI_FEEDBACK_LEVEL = {
  BEGINER: 'beginer',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced'
}
