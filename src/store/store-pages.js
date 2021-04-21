import { uid } from 'quasar'
import Vue from 'vue'
import { firebaseAuth, db } from 'boot/firebase'
import Vuex from 'vuex'
import Tabs from './store-tabs'


const state = {
  Pages: {
    // 'id1': {
    //   name: 'ToDo',
    //   parent: 'id1',
    //   task: {}
    // },
  }
}

const mutations = {
  addPage(state, payload) {
    Vue.set(state.Pages, payload.id, payload.page)
  },

  deletePage(state, pId){
    Vue.delete(state.Pages, pId)
  },

  reset(state){
    state.Pages = {}
  }
}

const actions = {

  /**
   * Add page to both state and firestore.
   * @param {Object} page - page's information from pageForm.vue.
   */
  addPage({ commit }, page) {
    let pageId = uid()
    
    // Details for firestore
    let details = {
      name: page.name,
      parentId: page.parent
    }

    // Details for state
    let payload = {
      id: pageId,
      page: details
    }
    commit('addPage', payload)
    db.collection('pages').doc(pageId).set(details)
  },

  /**
   * Delete page from state and firestore.
   * @param {String} id - page's id 
   */
  deletePage({ commit }, id){
    db.collection('pages').doc(id).delete()
    commit('deletePage', id)
  },

  /**
   * When tab is deleted, page with deleted tab's id should be deleted.
   * @param {String} parentId - parent id (tab). 
   */
  parentDeleted({dispatch}, parentId) {
    db.collection('pages').where('parentId', '==', parentId).get().then(snapshot => {
      snapshot.forEach(doc => {
        dispatch('deletePage', doc.id)
      })
    })
  },

  /**
   * Retrieve all pages when user is login and add them to state.
   * @param {String} pId - parent id 
   */
  retrievePages({ commit, dispatch }, pId) {
    db.collection('pages').where('parentId', '==', pId).get().then(snapshot => {
      snapshot.forEach(doc => {
        let payload = {
          id: doc.id,
          page: doc.data()
        }
        dispatch('Tasks/retrieveTask', doc.id, {root: true})
        commit('addPage', payload)
      })
    })
  },

  /**
   * Set state to empty.
   */
  resetState({commit}) {
    commit('reset')
  }

    
}

const getters = {

  /**
   * Get all user's pages.
   */
  Pages(state){
    return state.Pages
  },

  pageGetter: (state) => (id) => {
    let page = {}
    Object.entries(state.Pages).forEach(([key, val]) => {
      if (val.parentId === id){
        Vue.set(page, key, val)
      }
    })
    return page
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
}