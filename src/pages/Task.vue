<template>
<div>

  <Task
    :allTasks='taskGetter(this.$route.params.id)'
    :taskCompleted='taskCompleted(this.$route.params.id)' 
  />
  
</div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  components: {
    Task: require('../components/Task/Task.vue').default
  },
  computed: {
    ...mapGetters('Tasks', [
      'taskGetter',
      'taskCompleted'
    ]),
  },
}
</script>

<style>

</style>