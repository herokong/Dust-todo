<template>
<div class="row">

  <q-item 
  v-ripple
  @click="changeStatus"
  clickable
  class="col-11 col-md-11"
  >

    <q-item-section side top>
      <q-checkbox :value="complete" class="check-box-task"/>
    </q-item-section>

    <q-item-section>
      <q-item-label :class="{ 'line-through' : complete }">{{ name }}</q-item-label>
      <q-item-label :class="{ 'line-through' : complete }" caption>
        <!-- TODO: change this description format too elipses when it is too long -->
        {{ descrip }}
      </q-item-label>
    </q-item-section>

    <q-item-section side>
      <div class="row q-mr-lg">
          <q-icon name="event" size="20px" />
      </div>
      <div class="row q-mt-xs">
          <q-item-label caption>
            {{ date }}
          </q-item-label>
      </div>
    </q-item-section>

  </q-item>

  <q-btn icon="more_horiz" unelevated 
    class="col-1 col-sm-1"
    size="12px"
    dense
  >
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
      :name="getTask(id).name"
      :descrip="getTask(id).descrip"
      :date="getTask(id).date"
    />
  </q-dialog>

</div>
</template>

<script>
import { mapGetters,mapActions } from 'vuex'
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
          title: 'Confirm',
          message: 'Do you want to delete this Task?',
          cancel: true,
          persistent: true,
        }).onOk(() => {
          this.deleteTask(id)
        })   
      },
    },
  computed: {
    ...mapGetters('Tasks',[
      'getTask'
    ]),
    }
}
</script>

<style>
.line-through {
  text-decoration: line-through;
}
.check-box-task{
  pointer-events: none;
}
</style>