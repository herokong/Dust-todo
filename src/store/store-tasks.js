import { uid } from 'quasar'
import Vue from 'vue'
import { firebaseAuth, db } from 'boot/firebase'
import Vuex from 'vuex'

const state = {
  tasks: {
    // 'id1': {
    //   name: 'Hello',
    //   descrip: 'Description',
    //   parentId: 'ParentId',
    //   date: '23/04/2020',
    //   completed: false,
    // },
  }
}

const mutations = {
  changeStatus(state, id) {
    state.tasks[id].completed = !state.tasks[id].completed
    db.collection('tasks').doc(id).set(state.tasks[id])
    // state.tasks[id]
  },

  addTask(state, task) {
    Vue.set(state.tasks, task.id, task.details)
  },

  taskChange(state, task) {
    Object.assign(state.tasks[task.id], task.details)
  },

  deleteTask(state, id){
    Vue.delete(state.tasks, id)
  }
}

const actions = {
  markAsCompleted({ commit },id) {
    commit('changeStatus',id)
  },

  addTask({commit}, payload) {
    let taskId = uid()
    let task = {
      id: taskId,
      details: payload
    }
    commit('addTask', task)
    db.collection('tasks').doc(taskId).set(payload)
  },

  async taskChange({ commit }, payload) {
    await db.collection('tasks').doc(payload.id).update(payload.details)
    commit('taskChange', payload)
  },

  deleteTask({ commit }, taskId) {
    db.collection('tasks').doc(taskId).delete()
    commit('deleteTask', taskId)
  },

  getTask({ getters }, id){
    let task = getters.getTask(id)
    return task
  },

  retrieveTask({ commit }, pId) {
    db.collection('tasks').where('parentId', '==', pId).get().then(snapshot => {
      snapshot.forEach(doc => {
        let payload = {
          id: doc.id,
          details: doc.data()
        }
        commit('addTask', payload)
      })
    })
  }
}

const getters = {
  allTasks(state) {
    return state.tasks
  },
  
  getTask: (state) => (id) => {
    return state.tasks[id]
  },

  taskGetter: (state) => (id) => {
    let task = {}
    Object.entries(state.tasks).forEach(([key, val]) => {
      if (val.parentId === id && val.completed === false){
        Vue.set(task, key, val)
      }
    })
    return task
  },

  taskCompleted: (state) => (id) => {
    let task = {}
    Object.entries(state.tasks).forEach(([key, val]) => {
      if (val.parentId === id && val.completed === true){
        Vue.set(task, key, val)
      }
    })
    return task
  },

}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
}