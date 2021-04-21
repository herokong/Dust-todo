<template>
<div class="q-pa-md text-center absolute-center login-box">
  <div class="q-gutter-y-md" bordered style="max-width: 600px">
    <q-list >

      <!-- Button for different UI for login.-->
      <q-item clickable to="/signin/email&password" v-ripple class="bg-grey-4" >
        <q-item-section avatar>
          <q-icon name="far fa-envelope" />
        </q-item-section>
        <q-item-section>Login with email and password</q-item-section>
      </q-item>

      
      <q-item clickable v-ripple class="bg-grey-4 q-mt-sm" @click="signInAnonymous">
        <q-item-section avatar>
          <q-icon name="mdi-incognito" />
        </q-item-section>
        <q-item-section>Let's give a try</q-item-section>
      </q-item>

    </q-list>
  </div>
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

<style>
.login-box{
  min-width: 300px;
}
</style>