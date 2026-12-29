<template>
<div class="dust-task">
  <button type="button" role="checkbox" :aria-checked="String(complete)"
    class="dust-toggle" @click="changeStatus">
    <q-icon :name="complete ? 'check_box' : 'check_box_outline_blank'" size="24px" />
    <span class="dust-task-body">
      <strong>{{ name }}</strong>
      <small v-if="descrip">{{ descrip }}</small>
    </span>
    <span class="dust-date"><q-icon name="event" size="16px" /> {{ date }}</span>
  </button>
  <q-btn flat round icon="more_horiz" :aria-label="'Actions for ' + name">
    <q-menu anchor="bottom middle" self="top middle">
      <q-list dense style="min-width: 100px">

        <q-item clickable v-close-popup @click="editTask = true">
          <q-item-section>Edit</q-item-section>
        </q-item>

        <q-item clickable v-close-popup @click="prompToDeleteTask(id)">
          <q-item-section>Delete</q-item-section>
        </q-item>

      </q-list>
    </q-menu>
  </q-btn>

  <q-dialog v-model="editTask" persistent>
    <EditTask @closePopUp="editTask = false"
      :id="id"
      :name="name"
      :descrip="descrip"
      :date="date"
    />
  </q-dialog>

</div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  components: {
    EditTask: require('../Form/EditTask.vue').default,
  },
  props: {
    id: String,
    name: String,
    descrip: String,
    date: String,
    complete: Boolean,
  },
  data() {
    return {
      editTask: false,
    }
  },
  methods: {
      ...mapActions('Tasks', [
        'markAsCompleted',
        'deleteTask',
      ]),

      changeStatus() {
        this.markAsCompleted(this.id)
      },

      prompToDeleteTask(id) {
        this.$q.dialog({
          title: 'Delete task?',
          message: this.name,
          ok: 'Delete',
          cancel: true,
          persistent: true,
        }).onOk(() => {
          this.deleteTask(id)
        })   
      },
    },
 }
</script>
