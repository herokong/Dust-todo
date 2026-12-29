<template>
  <q-page class="dust-workspace">
    <router-link v-if="page" class="dust-back" :to="'/tab/' + page.parentId">
      ← {{ parent ? parent.name : 'Pages' }}
    </router-link>
    <div class="dust-heading">
      <h1>{{ page ? page.name : 'Tasks' }}</h1>
      <q-btn v-if="page" unelevated no-caps color="black" icon="add" label="New task" @click="addTask = true" />
    </div>
    <template v-if="total">
      <div class="dust-summary" aria-live="polite">{{ done }} of {{ total }} done</div>
      <q-linear-progress :value="done / total" color="black" track-color="grey-4" rounded />
      <q-input v-model="query" outlined dense clearable color="black" label="Find a task" class="q-mt-lg">
        <template v-slot:prepend><q-icon name="search" /></template>
      </q-input>
      <section v-for="group in groups" :key="group.title">
        <h2>{{ group.title }} ({{ group.items.length }})</h2>
        <q-list bordered separator class="rounded-borders">
          <TaskList v-for="item in group.items" :key="item.id" :id="item.id"
            :name="item.name" :descrip="item.descrip" :date="item.date"
            :complete="item.completed" :class="{ 'bg-green-1': item.completed }" />
        </q-list>
      </section>
      <div v-if="!groups.length" class="dust-empty">
        <p>No tasks match your search.</p>
        <q-btn no-caps flat label="Clear search" @click="query = ''" />
      </div>
    </template>
    <div v-else-if="page" class="dust-empty">
      <q-icon name="check_box_outline_blank" size="44px" />
      <h2>What needs doing?</h2>
      <p>Add your first task and pick a due date.</p>
    </div>
    <q-dialog v-model="addTask" persistent>
      <CreateTask @closePopUp="addTask = false" />
    </q-dialog>
  </q-page>
</template>

<script>
import { mapGetters } from 'vuex'
import TaskList from './TaskItem/TaskList.vue'
import CreateTask from './Form/CreateTask.vue'

export default {
  components: { TaskList, CreateTask },
  props: { allTasks: Object, taskCompleted: Object },
  data () {
    return { addTask: false, query: '' }
  },
  computed: {
    ...mapGetters('Pages', ['Pages']),
    ...mapGetters('Tabs', ['allTabs']),
    page () { return this.Pages[this.$route.params.id] },
    parent () { return this.page && this.allTabs[this.page.parentId] },
    done () { return Object.keys(this.taskCompleted).length },
    total () { return Object.keys(this.allTasks).length + this.done },
    groups () {
      const query = (this.query || '').trim().toLowerCase()
      const matching = tasks => Object.keys(tasks)
        .map(id => ({ ...tasks[id], id }))
        .filter(task => [task.name, task.descrip, task.date]
          .some(value => (value || '').toLowerCase().includes(query)))
      return [
        { title: 'To do', items: matching(this.allTasks) },
        { title: 'Completed', items: matching(this.taskCompleted) }
      ].filter(group => group.items.length)
    }
  }
}
</script>
