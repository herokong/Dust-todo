<template>
  <div id="q-app">
    <router-view />
  </div>
</template>

<script>
import { mapActions,mapGetters } from 'vuex'
import { firebaseAuth } from 'boot/firebase'

export default {
  methods: {
    ...mapActions('Users', [
      'handleAuthStateChange',
    ]),
  },
  mounted() {
    this.handleAuthStateChange()
    firebaseAuth.onAuthStateChanged(user => {
      if (user && (this.$route.path == '/signin' || this.$route.path == '/signin/email&password')) {
        this.$router.push('/')
      }
    })

  },
}
</script>
