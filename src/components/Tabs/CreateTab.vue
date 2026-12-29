<template>
  <q-card class="dust-dialog">

    <q-card-section>
      <div class="text-h6">Create New Tab</div>
    </q-card-section>

    <form @submit.prevent="submitForm">
      <q-card-section>
        <q-input outlined autofocus color="black" v-model="tabName" label="Tab Name"
            :rules="[val => !!(val || '').trim() || 'Field is required']"
            ref="name"
        ></q-input>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Cancel" color="black" v-close-popup></q-btn>
        <q-btn unelevated label="Create tab" color="black" type="submit" ></q-btn>
      </q-card-actions>
    </form>
    
  </q-card>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  data() {
    return {
      tabName: ''
    }
  },
  methods: {
    ...mapActions('Tabs',[
      'addTab'
    ]),
    submitForm() {
      this.$refs.name.validate()
      if (!this.$refs.name.hasError){
        this.submitTab()
      }
    },
    submitTab() {
      this.addTab(this.tabName)
      this.$emit('closePopUp')
    }
  }
}
</script>

<style>

</style>