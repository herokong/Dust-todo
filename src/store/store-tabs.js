import { uid } from 'quasar'
import Vue from 'vue'
import { firebaseAuth, db } from 'boot/firebase'
import Vuex from 'vuex'

const state = {
  tabs: {
    // 'ID1': {
    //   name: 'name',
    //   userId: 'userId'
    // }
  }
}

const mutations = {

  /**
   * Add tab to tab-module state (store-tabs.js).
   * @param {Object} payload - Data to pass in which has two important properties (tab's id and tab's detail).
   */
  addTab(state,payload) {
    Vue.set(state.tabs, payload.id, payload.details)
  },

  /**
   * Delete tab from tab-module state (store-tabs.js).
   * @param {String} id - The target id. 
   */
  deleteTab(state, id){
    Vue.delete(state.tabs, id)
  },

  /**
   * After user is logout, reset state of tab module to empty 
   */
  resetState(state) {
    state.tabs = {}
  }
}

const actions = {

  /**
   * Get all user's tab from database and store it in state for client.
   * @param {String} userId - current User's Id which we can get from store-users module.
   */
  retrieveTabs({ commit, dispatch }, userId) {

    // Retrieve all tabs which their userId property is the same as current user id.
    // Save each document in a variable and then trigger addTab mutation.
    // This function also trigger retrievePage action in store-pages module.
    db.collection('tabs').where('userId', '==', userId).get().then(snapshot => {
      snapshot.forEach(doc => {
        let payload = {
          id: doc.id,
          details: doc.data()
        }
        dispatch('Pages/retrievePages', doc.id, {root: true})
        commit('addTab', payload)
      })
    })
  },

  /**
   * Add new tab to firestore and state.
   * @param {String} name - tab's name. 
   */
  addTab({ commit }, name) {

    // Generate unique id for tab
    let tabId = uid()
    let userid = firebaseAuth.currentUser.uid
    
    // Details for firestore
    let details = {
      name: name,
      userId: userid
    }

    // Details for state
    let payload = {
      id: tabId,
      details: details
    }

    db.collection('tabs').doc(tabId).set(details)
    commit('addTab', payload)
  },

  /**
   * Delete tab from firestore and state.
   * @param {String} id - tab's id.
   * This function also trigger delete page function. 
   */
  deleteTab({ commit, dispatch }, id) {
    db.collection('tabs').doc(id).delete().then(() => {
      
      // After delete tab, their child also deleted.
      dispatch('Pages/parentDeleted', id, {root: true})
    }).catch(err => {
      console.log(err.message);
    })
    commit('deleteTab', id)
  },

  /**
   * Reset state to empty.
   * Also trigger resetState for page.
   */
  resetState({commit, dispatch}) {
    commit('resetState')
    dispatch('Pages/resetState', null, {root:true})
  }
}

const getters = {
  allTabs(state) {
    return state.tabs
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
}