<template>
  <q-card class="dust-dialog">

    <q-card-section>
      <div class="text-h6">Create New Page</div>
    </q-card-section>
    
    <form @submit.prevent="submitForm">
      <q-card-section class="row items-center">
        <div class="full-width">
          <q-input outlined autofocus color="black" v-model="newPage.name" label="Page Name" stack-label :dense="false"
          :rules="[val => !!(val || '').trim() || 'Field is required']"
            ref="name"
          ></q-input>
        </div>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Cancel" color="black" v-close-popup></q-btn>
        <q-btn unelevated label="Create page" color="black" type="submit"></q-btn>
      </q-card-actions>
    </form>

  </q-card>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  props: {
    parentId: String,
  },
  data() {
    return {
      newPage: {
        name: '',
        parent: this.parentId,
      }
    }
  },
  methods: {
    ...mapActions('Pages', [
      'addPage'
    ]),
    submitForm() {
      this.$refs.name.validate()
      if (!this.$refs.name.hasError){
        this.submitPage()
      }
    },
    submitPage() {
      this.addPage(this.newPage)
      this.$emit('closePopUp')
    },
  }
}
</script>

<style>

</style>