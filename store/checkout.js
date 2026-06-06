import { SET_DISCOUNT_CODE, SET_PACKAGE } from './constants'

const state = () => ({
  discountCode: undefined,
  membership: undefined
})

const mutations = {
  [SET_DISCOUNT_CODE](state, code) {
    state.discountCode = code
  },
  [SET_PACKAGE](state, membership) {
    state.membership = membership
  }
}

const actions = {
  setDiscountCode({ commit }, code) {
    commit(SET_DISCOUNT_CODE, code)
  },
  setPackage({ commit }, membership) {
    commit(SET_PACKAGE, membership)
  },
}

export default {
  state,
  mutations,
  actions
}
