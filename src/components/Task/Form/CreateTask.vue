<template>
<q-card class="dust-dialog">

  <q-card-section>
    <div class="text-h6 text-center">New Task</div>
  </q-card-section>

  <form @submit.prevent="submitForm">
    <q-card-section class="col q-pa-md">
      <q-input outlined v-model="newTask.name" label="Task name" autofocus color="black"
        :rules="[val => !!(val || '').trim() || 'Field is required']"
        ref="name"
      />
      <q-input outlined v-model="newTask.descrip" label="Description (optional)" type="textarea" autogrow class="q-mb-md" color="black" />

      <q-input outlined v-model="newTask.date" label="Due date" color="black" 
        :rules="[val => !!(val || '').trim() || 'Field is required']" 
        ref="date"
        readonly
        >
        <template v-slot:append>
          <q-btn type="button" flat round icon="event" color="black" aria-label="Pick a due date">
            <q-popup-proxy ref="qDateProxy" transition-show="scale" transition-hide="scale">
              <q-date color="black" v-model="newTask.date" mask="DD/MM/YYYY" @input="() => closeDatePicker()" />
            </q-popup-proxy>
          </q-btn>
        </template>
    </q-input>
    </q-card-section>

    <q-card-actions align="right">
      <q-btn flat color="black" label="Cancel" v-close-popup />
      <q-btn color="black" label="Create" type="submit" />
    </q-card-actions>
  </form>

</q-card>
</template>

<script>
import { mapActions } from "vuex";

export default {
  props: {

  },
  data() {
    return {
      newTask: {
        name: '',
        descrip: '',
        date: '',
        parentId: this.$route.params.id,
        completed: false,
      },
      address: '',
    }
  },
  methods: {
    ...mapActions('Tasks', [
      'addTask'
    ]),
    submitForm() {
      this.$refs.name.validate()
      this.$refs.date.validate()
      
      if (!this.$refs.name.hasError && !this.$refs.date.hasError) {
        this.submitTask()
      }
    },
    submitTask() {
      this.addTask(this.newTask)
      this.$emit('closePopUp')
    },
    closeDatePicker() {
      this.$refs.qDateProxy.hide()
    }
  },
}
</script>

<style>

</style>