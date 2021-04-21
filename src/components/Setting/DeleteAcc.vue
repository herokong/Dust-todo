<template>
<q-card style="min-width: 300px" >

  <q-card-section>
    <div class="text-h6 text-center">Delete account confimation</div>
  </q-card-section>
  
  <form @submit.prevent="submitForm">
    <q-card-section>
      <q-input outlined v-model="detail.pass" label="Current Password" class="q-mx-md"
        :rules="[val => !!val || 'Field is required']"
        ref="edit"
        type="password"
      />
    </q-card-section>

    <q-card-actions align="right">
      <q-btn color="black" flat label="Cancel" v-close-popup />
      <q-btn color="black" flat label="Confirm" type="submit" />
    </q-card-actions>
  </form>

</q-card>
</template>

<script>
import { mapActions } from "vuex";
export default {
  data() {
    return {
      detail: {
        pass: '',
      }
    }
  },
  methods: {
    ...mapActions('Users', [
      'deleteUser'
    ]),
    submitForm() {
      this.$refs.edit.validate()
      if(!this.$refs.edit.hasError){
        this.$emit('closePopUp')
        this.deleteUser(this.detail)
      }else{
        console.log('Error')
      }
    }
  }
}
</script>

<style>

</style>