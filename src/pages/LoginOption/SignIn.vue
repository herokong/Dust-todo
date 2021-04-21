<template>
  <div class="q-pa-md text-center absolute-center login-box">
    <div class="q-gutter-y-md" style="max-width: 600px">
      <q-card>
        <q-tabs
          v-model="tab"
          class="text-grey"
          active-color="black"
          indicator-color="black"
          align="justify"
        >
          <q-tab name="signin" label="Sign In" />
          <q-tab name="signup" label="Sign Up" />
        </q-tabs>

        <q-separator />

        <!-- Sigin -->
        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="signin">
            <div class="text-h6 q-ma-sm">Sign In</div>

            <!-- Login form -->
            <q-form @submit="login">
             <q-input class="q-pa-sm" outlined v-model="loginForm.email" type="email" label="Email" />
             <q-input class="q-pa-sm" outlined v-model="loginForm.pass" type="password" label="Password" />
             <q-btn color="black" class="q-ma-sm full-width" label="Login" type="submit"/>
             <q-btn color="black" class="q-ma-sm full-width" label="SignUp" @click="changeTab" />
            </q-form>

          </q-tab-panel>

          <!-- Signup -->
          <q-tab-panel name="signup">
            <div class="text-h6">Sign Up</div>

            <!-- Register Form -->
            <q-form @submit="createUser">
              <q-input class="q-pa-sm" outlined type="text" v-model="registerForm.name" label="Username" />
              <q-input class="q-pa-sm full-width" outlined type="email" v-model="registerForm.email" label="Email" />
              <q-input class="q-pa-sm" outlined type="password" v-model="registerForm.pass" label="Password" />
              <q-btn color="black" type="submit" class="q-ma-md full-width" label="Sign Up" />
            </q-form>

          </q-tab-panel>

        </q-tab-panels>
      </q-card>
      <q-list class="">
      <q-item clickable to="/signin" v-ripple class="bg-white" active-class="text-black">
          <q-item-section avatar>
            <q-icon name="keyboard_backspace" />
          </q-item-section>
            <q-item-section><u>Choose other options</u></q-item-section>
        </q-item>
      </q-list>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  data() {
    return {
      tab: 'signin',
      text: '',
      loginForm: {
        email: '',
        pass: '',
      },
      registerForm: {
        name: '',
        email: '',
        pass: '',
      }
    }
  },
  methods: {
    ...mapActions('Users', [
      'registerUser',
      'loginUser'
    ]),
    changeTab() {
      this.tab = 'signup'
    },
    createUser() {
      this.registerUser(this.registerForm)
    },
    login(){
      this.loginUser(this.loginForm)
    }
  }
}
</script>

<style>

</style>