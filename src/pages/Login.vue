<template>
  <div class="dust-login">
    <img src="~assets/pics/logo.png" alt="">
    <h1>Welcome to DUST-ToDo</h1>
    <q-list>
      <q-item clickable to="/signin/email&password" v-ripple class="bg-black text-white">
        <q-item-section avatar><q-icon name="far fa-envelope" /></q-item-section>
        <q-item-section>Continue with email</q-item-section>
      </q-item>
      <q-item clickable v-ripple class="bg-grey-3 q-mt-sm" @click="signInAnonymous">
        <q-item-section avatar><q-icon name="mdi-incognito" /></q-item-section>
        <q-item-section>Try as a guest</q-item-section>
      </q-item>
    </q-list>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  methods: {
    ...mapActions('Users', [
      'loginAsAnonymous'
    ]),
    signInAnonymous() {
      this.loginAsAnonymous()
    }
  }
}
</script>
