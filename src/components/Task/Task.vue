<template>
<div>

  <div class="q-ma-md" style="full-width">
    <q-list bordered v-if="Object.keys(allTasks).length">
      <TaskList 
        v-for="(task, key) in allTasks"
        :key="key"
        :id="key"
        :name="task.name"
        :descrip="task.descrip"
        :date="task.date"
        :complete="task.completed"
        :class="task.completed ? 'bg-green-1' : '' "
      />
    </q-list>

    <hr v-if="Object.keys(taskCompleted).length && Object.keys(allTasks).length">

    <q-list bordered  v-if="Object.keys(taskCompleted).length">
      <TaskList 
        v-for="(task, key) in taskCompleted"
        :key="key"
        :id="key"
        :name="task.name"
        :descrip="task.descrip"
        :date="task.date"
        :complete="task.completed"
        :class="task.completed ? 'bg-green-1' : '' "
      />
    </q-list>
  </div>

  <div class="absolute-bottom text-center q-ma-md">
      <q-btn round color="black" icon="add" size="15px" @click="addTask = !addTask"/>
  </div>

  <q-dialog v-model="addTask" persistent>
    <CreateTask @closePopUp="addTask = false" />
  </q-dialog>

</div>
</template>

<script>
import { mapGetters,mapActions } from 'vuex'

export default {
  components: {
    TaskList: require('./TaskItem/TaskList.vue').default,
    CreateTask: require('./Form/CreateTask.vue').default
  },
  props: {
    allTasks: Object,
    taskCompleted: Object
  },
  data() {
    return {
        addTask: false,
      }
    },
    computed: {
      // ...mapGetters('Tasks', [
      //   'allTasks'
      // ]),
    },
    methods: {

    },
  }
</script>

<style>

</style>