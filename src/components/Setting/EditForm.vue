<template>
<q-card style="min-width: 300px" >

  <q-card-section>
    <div class="text-h6 text-center">New {{ info }}</div>
  </q-card-section>
  
  <form @submit.prevent="submitForm">
    <q-card-section>
      <q-input outlined v-model="change.newInfo" :label="info" class="q-mx-md"
        :rules="[val => !!val || 'Field is required']"
        ref="edit"
        v-if="info === 'Username'"
      />
      <q-input outlined v-model="change.newInfo" :label="info" class="q-mx-md"
        :rules="[val => !!val || 'Field is required']"
        ref="edit"
        type="email"
        v-if="info === 'Email'"
      />

      <q-input outlined v-model="change.currentPass" label="Current Password" class="q-mx-md"
        :rules="[val => !!val || 'Field is required']"
        ref="edit"
        type="password"
      />

      <q-input outlined v-model="change.newInfo" label="New Password" class="q-mx-md"
        :rules="[val => !!val || 'Field is required']"
        ref="edit"
        type="password"
        v-if="info === 'Password'"
      />

    </q-card-section>

    <q-card-actions align="right">
      <q-btn color="black" flat label="Cancel" v-close-popup />
      <q-btn color="black" flat label="Change" type="submit" />
    </q-card-actions>
  </form>

</q-card>
</template>

<script>
import { mapActions } from "vuex";

export default {
  props: {
    info: String,
    prop: String,
  },
  data() {
    return {
      change: {
        info: this.info,
        prop: this.prop,
        newInfo: '',
        currentPass: '',
      }
    }
  },
  methods: {
    ...mapActions('Users', [
      'editInfo'
    ]),

    submitForm() {
      this.$refs.edit.validate()
      if(!this.$refs.edit.hasError){
        this.$emit('closePopUp')
        this.editInfo(this.change)
      }else{
        console.log('Error')
      }
    }
  }
}
</script>

<style>

</style>