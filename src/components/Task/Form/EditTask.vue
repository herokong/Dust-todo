<template>
<q-card class="dust-dialog">

  <q-card-section>
    <div class="text-h6 text-center">Edit Task</div>
  </q-card-section>

  <form @submit.prevent="submitForm">
    <q-card-section class="col q-pa-md">
      <q-input outlined :disable="saving" v-model="editTask.name" label="Task name" autofocus color="black"
        :rules="[val => !!(val || '').trim() || 'Field is required']"
        ref="name"
      />
      <q-input outlined :disable="saving" v-model="editTask.descrip" label="Description (optional)" type="textarea" autogrow class="q-mb-md" color="black" />

      <q-input outlined :disable="saving" v-model="editTask.date" label="Due date" color="black" 
        :rules="[val => !!(val || '').trim() || 'Field is required']" 
        ref="date"
        readonly
        >
        <template v-slot:append>
          <q-btn type="button" flat round icon="event" color="black" aria-label="Pick a due date">
            <q-popup-proxy ref="qDateProxy" transition-show="scale" transition-hide="scale">
              <q-date color="black" v-model="editTask.date" mask="DD/MM/YYYY" @input="() => closeDatePicker()" />
            </q-popup-proxy>
          </q-btn>
        </template>
      </q-input>
    </q-card-section>

    <p v-if="error" class="text-negative q-px-md" role="alert">{{ error }}</p>
    <q-card-actions align="right">
      <q-btn flat color="black" label="Cancel" :disable="saving" v-close-popup />
      <q-btn color="black" label="Save" :loading="saving" type="submit" />
    </q-card-actions>
  </form>

</q-card>
</template>

<script>
import { mapActions } from "vuex";

export default {
  props: {
    id: String,
    name: String,
    descrip: String,
    date: String
  },
  data() {
    return {
      saving: false,
      error: '',
      editTask: {
        name: this.name,
        descrip: this.descrip || '',
        date: this.date,
      },
    }
  },
  methods: {
    ...mapActions('Tasks', [
      'taskChange'
    ]),
    submitForm() {
      this.$refs.name.validate()
      this.$refs.date.validate()
      
      if (!this.$refs.name.hasError && !this.$refs.date.hasError) {
        this.submitChange()
      }
    },
    async submitChange() {
      if (this.saving) return
      this.saving = true
      this.error = ''
      let payload = {
        id: this.id,
        details: { ...this.editTask }
      }
      try {
        await this.taskChange(payload)
        this.$emit('closePopUp')
      } catch (error) {
        this.error = 'Could not save your changes. Please try again.'
      } finally {
        this.saving = false
      }
    },
    closeDatePicker() {
      this.$refs.qDateProxy.hide()
    }
  },
}
</script>

<style>

</style>