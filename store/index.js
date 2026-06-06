const state = () => ({
  isGlobalLoading: false,
  country: 'us'
})

const mutations = {
  setGlobalLoading(state, isLoading) {
    state.isGlobalLoading = isLoading
  },
  setCountry(state, country) {
    state.country = country
  },
}

const actions = {
  setGlobalLoading({ commit }, isLoading) {
    commit('setGlobalLoading', isLoading)
  },
  setCountry({ commit }, country) {
    commit('setCountry', country)
  },
}

export default {
  state,
  mutations,
  actions,
}