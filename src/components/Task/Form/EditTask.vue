<template>
<q-card style="min-width: 300px" class="q-ma-md">

  <q-card-section>
    <div class="text-h6 text-center">Edit Task</div>
  </q-card-section>

  <form @submit.prevent="submitForm">
    <q-card-section class="col q-pa-md">
      <q-input outlined v-model="editTask.name" label="Name" class="q-pa-md"
        :rules="[val => !!val || 'Field is required']"
        ref="name"
      />
      <q-input outlined v-model="editTask.descrip" label="Description" class="q-pa-md" />

      <q-input outlined v-model="editTask.date" label="Date" class="q-pa-md" 
        :rules="[val => !!val || 'Field is required']" 
        ref="date"
        readonly
        >
        <template v-slot:append>
          <q-icon name="event" class="cursor-pointer">
            <q-popup-proxy ref="qDateProxy" transition-show="scale" transition-hide="scale">
              <q-date color="black" v-model="editTask.date" mask="DD/MM/YYYY" @input="() => closeDatePicker()" />
            </q-popup-proxy>
          </q-icon>
        </template>
      </q-input>
    </q-card-section>

    <q-card-actions align="right">
      <q-btn color="black" label="Cancel" v-close-popup />
      <q-btn color="black" label="Complete Change" type="submit" />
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
      editTask: {
        name: this.name,
        descrip: this.descrip,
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
    submitChange() {
      let payload = {
        id: this.id,
        details: this.editTask
      }
      this.taskChange(payload)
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