/* eslint-disable camelcase */
import { LOGOUT, SET_LOGGED_IN, SET_USER_INFO } from './constants'

const state = () => ({
  isLoggedIn: false,
  user: {
    session_token: '',
    user_email: '',
    user_id: '',
    type: '',
    profile: {}
  }
})

const getters = {
  sessionToken: ({ user }) => {
    const userFromStorage = localStorage && localStorage.getItem('elsa-user')
    if (!user && !userFromStorage) {
      return ''
    }
    return user.session_token || JSON.parse(userFromStorage)?.session_token
  },
  userId: ({ user }) => {
    return user.user_id || ''
  },
  userEmail: ({ user }) => {
    return user.user_email || ''
  },
  is_b2b: ({ user }) => {
    return user.profile?.is_b2b_user || false;
  },
  nova_mode: ({ user }) => {
    return user.profile?.nova_mode || false;
  },
}

const mutations = {
  [SET_LOGGED_IN](state) {
    state.isLoggedIn = true
  },
  [LOGOUT](state) {
    state.isLoggedIn = false
    state.user = {}
  },
  [SET_USER_INFO](state, user) {
    state.user = user
  },
  clearLoginState(state) {
    state.isLoggedIn = false
    state.user = {
      session_token: '',
      phone: '',
      username: '',
      email: '',
      external_id: '',
      native_language: '',
      type: '',
      profile: {}
    }
  }
}

const actions = {
  loginWithUserInfo({ commit }, info) {
    commit(SET_LOGGED_IN)
    commit(SET_USER_INFO, info)

    if (!info) {
      return
    }

    const { phone, username, email, external_id, native_language, session_token, type } = info
    const profile = {
      external_id,
      is_b2b_user: info.profile?.is_b2b_user || false,
      nova_mode: info.profile?.nova_mode || false
    }
    const getQueryString = () => {
      const uRLSearchParams = new URLSearchParams(window.location.search)
      const entries = uRLSearchParams.entries()
      const queryObject = {}
      for (const entry of entries) {
        queryObject[entry[0]] = entry[1]
      }
      return queryObject
    }

    if (session_token) {
      const userInfo = JSON.stringify(info)
      localStorage && localStorage.setItem('elsa-user', userInfo)

      const customUserInfo = JSON.stringify({
        value: session_token,
        profile: {
          email,
          userId: external_id,
          phone,
          username,
          native_language,
          type,
          ...profile
        },
        timestamp: new Date().getTime(),
        // lead_source: LEAD_SOURCE,
        query_string: getQueryString()
      })
      localStorage && localStorage.setItem('session_token', customUserInfo)
    }
  },
  clearLoginState({ commit }) {
    commit('clearLoginState')
    localStorage && localStorage.removeItem('elsa-user')
    localStorage && localStorage.removeItem('session_token')
  },
  initUserInfoFromLocal({ commit }) {
    if (localStorage) {
      const userInfo = localStorage.getItem('elsa-user')
      if (!userInfo) {
        return
      }
      commit(SET_LOGGED_IN)
      commit(SET_USER_INFO, JSON.parse(userInfo))
    }
  }
}

export default {
  state,
  getters,
  mutations,
  actions,
  namespaced: true,
}
