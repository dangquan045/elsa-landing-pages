
import {
  SET_NATIVE_LANGUAGE,
  SET_SELF_PROFICIENCY,
  SET_LEARNING_PURPOSE,
  SET_LEARNING_COMMITMENT,
  SET_FIRST_EMAIL } from './constants'

const state = () => ({
  userSelections: {
    nativeLanguage: '',
    selfProficiency: '',
    learningPurpose: '',
    learningCommitment: '',
    firstEmail: '',
  }
})
const mutations = {
  [SET_NATIVE_LANGUAGE](state, payload) {
    state.userSelections.nativeLanguage = payload
  },
  [SET_SELF_PROFICIENCY](state, payload) {
    state.userSelections.selfProficiency = payload
  },
  [SET_LEARNING_PURPOSE](state, payload) {
    state.userSelections.learningPurpose = payload
  },
  [SET_LEARNING_COMMITMENT](state, payload) {
    state.userSelections.learningCommitment = payload
  },
  [SET_FIRST_EMAIL](state, payload) {
    state.userSelections.firstEmail = payload
  }
}
const actions = {
  setNativeLanguage({commit}, data) {
    commit(SET_NATIVE_LANGUAGE, data)
  },
  setSelfProficiency({commit}, data) {
    commit(SET_SELF_PROFICIENCY, data)
  },
  setLearningPurpose({commit}, data) {
    commit(SET_LEARNING_PURPOSE, data)
  },
  setLearningCommitment({commit}, data) {
    commit(SET_LEARNING_COMMITMENT, data)
  },
  setFirstEmail({commit}, data) {
    commit(SET_FIRST_EMAIL, data)
  }
}
export default {
  state,
  mutations,
  actions,
  namespaced: true,
}
