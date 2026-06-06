/* eslint-disable camelcase */
import axios from 'axios'
import { LOGOUT, SET_LOGGED_IN, SET_USER_INFO } from './constants'
const SET_REFERER = 'SET_REFERER'
const state = () => ({
  isLoggedIn: false,
  user: {
    session_token: '',
    phone: '',
    username: '',
    email: '',
    external_id: '',
    native_language: '',
    type: '',
    password: '',
    facebook_token: '',
    google_token: '',
    apple_token: '',
    profile: {},
  },
  referer: {
    page: {},
  }
})

const getters = {
  sessionToken: ({ user }) => {
    // const userFromStorage = localStorage && localStorage.getItem('session_token')
    // if (!user && !userFromStorage) {
    //   return ''
    // }
    // return user.session_token || JSON.parse(userFromStorage)?.value
    return user.session_token
  },
  userId: ({ user }) => {
    return user.external_id || ''
  },
  userEmail: ({ user }) => {
    return user.email || ''
  },
  email: ({ user }) => {
    return user.email || ''
  },
  is_b2b: ({ user }) => {
    return user.profile?.is_b2b_user || false;
  },
  nova_mode: ({ user }) => {
    return user.profile?.nova_mode || false;
  },
  localStorageData() {
    const object = localStorage?JSON.parse(localStorage.getItem("session_token")):null;
    return object || {}
  },
  page: ({ referer }) => {
    return referer.page || {};
  },
  mediaSourceApp: ({ referer }) => {
    return referer.page?.media_source_app || '';
  },
  country: ({ referer }) =>  {
    return referer.page?.country || 'us';
  }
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
  [SET_REFERER](state, referer) {
    state.referer = referer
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
      password: '',
      facebook_token: '',
      google_token: '',
      apple_token: '',
      profile: {},
    }
  }
}

const actions = {
  updateUserInfo({commit, state}, data) {
    const info = state.user;
    const { phone, username, email, external_id, native_language } = data
    commit(SET_USER_INFO, {...info, phone, username, email, external_id, native_language})
  },
  setEmail({commit, state}, email) {
    const info = state.user;
    commit(SET_USER_INFO, {...info, email})
  },
  async loginWithUserInfo({ commit }, info) {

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

    if (session_token) {
      const customUserInfo = {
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
        timestamp: new Date().getTime()
      }
      const object = localStorage?JSON.parse(localStorage.getItem("session_token")):null;
      if (object) {
        for (const property in customUserInfo) {
          object[property] = customUserInfo[property]
        }
        localStorage && localStorage.setItem('session_token', JSON.stringify(object))
      } else {
        const supported_langs = ['en', 'ja', 'es']
        let language = document.documentElement?.lang || localStorage.getItem("language") || 'en'
        if (!supported_langs.includes(language)) {
          language = 'en'
        }
        const getCountry = async function() {
          try {
            const {res} = await axios.get('https://elsaspeak.com/api/get-ip')
            return res.country
          } catch (error) {
            return null;
          }
        }
        const COUNTRY_CURRENCY_MAP = {
          JP: 'jpy',
          US: 'usd',
          VN: 'vnd'
        }
        const country = localStorage.getItem("country") || await getCountry() || 'US'
        const currency = COUNTRY_CURRENCY_MAP[country] || localStorage.getItem("currency") || 'usd'
        const prices = {}
        const media_source_app = 'main-website-product'
        const pageId = 'main-website-product'
        const page = { // product page
          pathname: `${language}/product`,
          pageId,
          language,
          country,
          currency,
          prices,
          media_source_app,
          source_url: `${window.location.origin}/${language}/product`
        }
        customUserInfo.page = page
        customUserInfo.lead_source = 'PROFILE';
        const COUNTRY_DISCOUNT_CODE = {
          JP: 'PROSUBJA',
          US: 'PROSUBEN',
        }
        customUserInfo.discount_code = COUNTRY_DISCOUNT_CODE[country.toUpperCase()] || 'PROSUBEN'
        localStorage && localStorage.setItem('session_token', JSON.stringify(customUserInfo))
        commit(SET_REFERER, {page})
        // TODO: call product-api to get currency from prices
      }
    }
  },
  clearLoginState({ commit }) {
    commit('clearLoginState')
    localStorage && localStorage.removeItem('session_token')
  },
  initUserInfoFromLocal({ commit, getters }) {
    const object = getters.localStorageData;
    if (object && object.value) {
      if (object.profile && object.profile.type && object.profile.type === 'guest') {
        return null;
      }
      const dateString = object.timestamp;
      const now = new Date().getTime();
      if (now - dateString < 150 * 60000) {
        const userInfo = {
          session_token: object.value,
          phone: object.profile.phone,
          username: object.profile.username,
          email: object.profile.email,
          external_id: object.profile.userId,
          native_language: object.profile.native_language,
          type: object.profile.type,
          profile: object.profile
        }
        // TODO: save facebook token for delete account?
        const page = object.page || {};
        commit(SET_LOGGED_IN)
        commit(SET_USER_INFO, userInfo)
        commit(SET_REFERER, {page})
      }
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
