<template>
<q-card style="min-width: 300px" class="q-ma-md">

  <q-card-section>
    <div class="text-h6 text-center">Create New Account</div>
  </q-card-section>

  <form @submit.prevent='createAcc'>
    <q-card-section class="col q-pa-md">
      
      <q-input outlined v-model="registerForm.name" label="Name" class="q-pa-md"
        :rules="[val => !!val || 'Field is required']"
        ref="name"
      />

      <q-input outlined v-model="registerForm.email" type="email" label="Email" class="q-pa-md"
        :rules="[val => !!val || 'Field is required']"
        ref="email"
      />

      <q-input outlined v-model="registerForm.pass" label="Password" class="q-pa-md" type="password"
        :rules="[val => !!val || 'Field is required']"
        ref="pass"
      />

    </q-card-section>

    <q-card-actions align="right">
      <q-btn color="black" label="Cancel" v-close-popup />
      <q-btn color="black" label="Create" type="submit" />
    </q-card-actions>
  </form>

</q-card>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  data() {
    return {
      registerForm: {
        name: '',
        email: '',
        pass: '',
      }
    }
  },
  methods: {
    ...mapActions('Users', [
      'connectAcc'
    ]),
    createAcc() {
      this.$refs.name.validate()
      this.$refs.email.validate()
      this.$refs.pass.validate()
      if (!this.$refs.name.hasError && !this.$refs.email.hasError && !this.$refs.pass.hasError) {
        this.connectAcc(this.registerForm)
        this.$emit('closePopUp')
      }
    }
  }
}
</script>

<style>

</style>