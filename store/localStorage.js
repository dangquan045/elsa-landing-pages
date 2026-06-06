// store/localStorage.js

const setItemWithExpiry = (key, value, expirySeconds) => {
    const now = new Date();
    const item = {
      value,
      expiry: now.getTime() + expirySeconds * 1000, // Convert seconds to milliseconds
    };
    localStorage.setItem(key, JSON.stringify(item));
  };

  const getItemWithExpiry = (key) => {
    const itemString = localStorage.getItem(key);
    if (!itemString) {
      return null;
    }
    const item = JSON.parse(itemString);
    const now = new Date();
    if (now.getTime() > item.expiry) {
      localStorage.removeItem(key);
      return null; // Item has expired
    }
    return item.value;
  };

  export const state = () => ({});

  export const mutations = {
    SET_ITEM_WITH_EXPIRY(state, { key, value, expirySeconds }) {
      setItemWithExpiry(key, value, expirySeconds);
    },
  };

  export const actions = {
    setItemWithExpiry({ commit }, { key, value, expirySeconds }) {
      commit('SET_ITEM_WITH_EXPIRY', { key, value, expirySeconds });
    },

    getItemWithExpiry(context, key) {
      return getItemWithExpiry(key);
    },
  };
