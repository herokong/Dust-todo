import { uid } from 'quasar'
import Vue from 'vue'
import { firebaseAuth, db, firebase } from 'boot/firebase'
import Vuex from 'vuex'

const state = {
  Users: {
    // 'id': {
    //   name: '',
    //   email: '',
    // }
  }
}

const mutations = {

  // Add user to the state
  addUserToState(state, payload) {
    state.Users = payload
    // Object.assign(state.Users, payload)
  },

  editInfo(state, payload) {
    state.Users[payload.prop] = payload.info
  }

}

const actions = {

  /**
   * Register user to firebase authentication and add user to firestore.
   * @param {Object} payload - User's infromation. 
   */
  registerUser({}, payload) {

    // Add user to authentication page.
    firebaseAuth.createUserWithEmailAndPassword(payload.email, payload.pass).then(response => {
      let userId = firebaseAuth.currentUser.uid

      // Add user to our users collection.
      db.collection('users').doc(userId).set({
        name: payload.name,
        email: payload.email
      })
    })

    // if there any error with registration message will show up.
    .catch(err => {
      console.log(err.message);
    })

    // Redirect user to index page.
    this.$router.push('/')
  },

  /**
   * User login will change their status to sign in.
   * @param {Object} user - information from form that user entered in SignIn.vue.
   */
  loginUser({}, user) {
    firebaseAuth.signInWithEmailAndPassword(user.email, user.pass).then(response => {
      this.$router.push('/')
    })
  },

  /**
   * User login as an anonymous just to try our app.
   */
  loginAsAnonymous() {
    firebaseAuth.signInAnonymously().then(() => {
      this.$router.push('/')
    })
  },

  /**
   * Change user information when user change them in settings page.
   * @param {Object} info - new information.
   */
  editInfo({ commit }, info) {
    var user = firebaseAuth.currentUser
    let userId = firebaseAuth.currentUser.uid
    var credential = firebase.auth.EmailAuthProvider.credential(user.email, info.currentPass)

    user.reauthenticateWithCredential(credential).then(() => {
      // Update username...
      if( info.info === 'Username') {
        let newInfo = {
          prop: 'name',
          info: info.newInfo
        }
        db.collection('users').doc(userId).set({
          name: newInfo.info
        }, {merge: true})
        commit('editInfo', newInfo)      
      }

      // Update email...
      else if( info.info === 'Email') {
        let newInfo = {
          prop: 'email',
          info: info.newInfo
        }
        commit('editInfo', newInfo)    
        user.updateEmail(info.newInfo).then(() => {
          db.collection('users').doc(userId).set({
            email: info.newInfo
          }, {merge: true})
        }).catch(err=>{
          console.log(err.message)
        })
      }

      else if( info.info === 'Password') {
        user.updatePassword(info.newInfo).then(() => {}).catch(err => {
          console.log(err.message);
        })
      }  
    }).catch(err => {
      console.log(err.message)
    })
  },

  /**
   * Delete User's account.
   * @param {*} payload - user's information for reauthentication.
   */
  deleteUser({}, payload) {
    var user = firebaseAuth.currentUser
    let userId = firebaseAuth.currentUser.uid
    var credential = firebase.auth.EmailAuthProvider.credential(user.email, payload.pass)
    user.reauthenticateWithCredential(credential).then(() => {
      db.collection('users').doc(userId).delete().then(() => {
        user.delete()
        this.$router.push('/signin').catch(err => {})
      })
    }).catch(err => {
      console.log(err.message);
    })
  },

  /**
   * Log user out.
   */
  signOut(){
    firebaseAuth.signOut()
  },

  /**
   * Check if user is login or logout.
   */
  handleAuthStateChange({ commit, dispatch }) {
    firebaseAuth.onAuthStateChanged(user => {
      if(user){
        // if user is login
        // get user from the cloud database and store in the local store from vuex.
        let userId = firebaseAuth.currentUser.uid

        // Go to users collection and get document with userId will return a promise of that document.
        db.collection('users').doc(userId).get().then(snapshot => {
          if(snapshot.exists){

            // To get document data we use .data() 
            let userDetails = snapshot.data()

            // Setup payload for passing to mutation for update state
            let payload = {
              id: userId,
              name: userDetails.name,
              email: userDetails.email
            }
            commit('addUserToState', payload)
            
          }
        })

        // If user login retrieve user's tab from firestore.
        dispatch('Tabs/retrieveTabs', userId, {root:true})
      }
      else{

        // User is not login.
        // Reset everything to empty.
        this.$router.push('/signin').catch(err => {})
        dispatch('Tabs/resetState', null, {root:true})
        commit('addUserToState', {})
      }
    })
  },
  
  /**
   * Upgrade anonymous account to a permanent account.
   * @param {Object} payload - user information for create an account.
   */
  connectAcc({ commit }, payload) {
    var user = firebaseAuth.currentUser
    var cred = firebase.auth.EmailAuthProvider.credential(payload.email, payload.pass)
    user.linkWithCredential(cred).then((usercred) => {
      var newUser = usercred.user
      commit('addUserToState', {
        id: newUser.uid,
        name: payload.name,
        email: newUser.email
      })

      // // Add user to our users collection.
      db.collection('users').doc(newUser.uid).set({
        name: payload.name,
        email: newUser.email
      })
      
    }).catch(err => {
      alert(err.message)
    })
  },
}

const getters = {
  /**
   * Get user from state.
   */
  User(state) {
    return state.Users
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
}