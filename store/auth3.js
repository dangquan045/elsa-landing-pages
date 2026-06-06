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
  async getUserBasicProfile(access_token) {
    try{
      const resp = await axios.get(`${process.env.beURL}/user/api/v1/account`, { headers: {
        'x-session-token': access_token
      }});

      return resp.data;
    }
    catch (e) {
      if (e.response?.status === 401) {
        console.log('Unauthorized: 401 error');
      } else {
        console.error('Error fetching user profile:', e);
      }
      return null
    }
  },
  async getUserAuthMethods(access_token) {
    try {
      const resp = await axios.get(`${process.env.beURL}/identity/account/auth-methods`, { headers: {
        'x-session-token': access_token,
        'application': 'universal_signin'
      }});

      return resp.data;
    }
    catch (e) {
      if (e.response?.status === 401) {
        console.log('Unauthorized: 401 error');
      } else {
        console.error('Error fetching user auth methods:', e);
      }
      return null
    }
  },
  async getCountry() {
    try {
      const {res} = await axios.get('https://elsaspeak.com/api/get-ip')
      return res.country
    } catch (error) {
      return null;
    }
  },
  clearLoginState({ commit }) {
    commit('clearLoginState')
    localStorage && localStorage.removeItem('session_token')
  },
  async initUserInfoFromLocal({ commit, getters }) {
    console.clear()
    console.log('initUserInfoFromLocal called')

    let object = localStorage?JSON.parse(localStorage.getItem("session_token")): {};
    console.log('object 1', object)
    if (!object || !object.value) {
      console.log('initUserInfoFromLocal initUserInfoFromCookie')
      await actions.initUserInfoFromCookie(commit);
    }

    // object = getters.localStorageData;
    object = localStorage?JSON.parse(localStorage.getItem("session_token")): {}
    console.log('object 2', object)
    if (object && object.value) {
      if (object.profile && object.profile.types && object.profile.types.includes('guest')) {
        console.log('initUserInfoFromLocal return as guest')
        return null;
      }
      const dateString = object.timestamp;
      const now = new Date().getTime();
      if (now - dateString < 150 * 60000) {
        console.log('initUserInfoFromLocal commit logged in')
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
  },
  getCookieValue(key) {
    const cookies = document.cookie.split(';');
  
    for (const cookie of cookies) {
      const [k, v] = cookie.trim().split('=');
      if (k === key) {
        return decodeURIComponent(v);
      }
    }
  
    return null;
  },
  async initUserInfoFromCookie(commit) {
    const encodedAuthData = actions.getCookieValue('auth_data');
    if (!encodedAuthData) {
      commit('clearLoginState')
      localStorage && localStorage.removeItem('session_token')
      return null;
    }

    const authData = JSON.parse(Buffer.from(encodedAuthData.replaceAll('"', ''), 'base64').toString());

    if (!authData || !authData?.user_id || !authData?.access_token) {
      commit('clearLoginState')
      localStorage && localStorage.removeItem('session_token')
      return null;
    }

    const basicProfile = await actions.getUserBasicProfile(authData.access_token);
    const authMethods = await actions.getUserAuthMethods(authData.access_token);

    if (!basicProfile || !authMethods) {
      commit('clearLoginState')
      localStorage && localStorage.removeItem('session_token')
      return null;
    }

    const customUserInfo = {
      value: authData.access_token,
      timestamp: new Date().getTime(),
      profile: {
        phone: null,
        username: basicProfile?.username,
        email: basicProfile?.email,
        external_id: basicProfile?.external_id,
        native_language: basicProfile?.native_language,
        is_b2b_user: basicProfile?.is_b2b_user || false,
        nova_mode: basicProfile?.nova_mode || false,
        type: authMethods?.auth_methods?.map(authMethod => authMethod.method)[0],
        types: authMethods?.auth_methods?.map(authMethod => authMethod.method)
      }
    }

    const supported_langs = ['en', 'ja', 'es']
    let language = document.documentElement?.lang || localStorage.getItem("language") || 'en'
    if (!supported_langs.includes(language)) {
      language = 'en'
    }

    const COUNTRY_CURRENCY_MAP = {
      JP: 'jpy',
      US: 'usd',
      VN: 'vnd'
    }
    const country = localStorage.getItem("country") || await actions.getCountry() || 'US'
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

    localStorage.setItem('session_token', JSON.stringify(customUserInfo));
  }
}

export default {
  state,
  getters,
  mutations,
  actions,
  namespaced: true,
}
