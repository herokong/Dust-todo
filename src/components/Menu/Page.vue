<template>
  <q-page class="dust-workspace">
    <router-link class="dust-back" to="/">← My tabs</router-link>
    <div class="dust-heading">
      <h1>{{ tab ? tab.name : 'Pages' }}</h1>
      <q-btn v-if="tab" unelevated no-caps color="black" icon="add" label="New page" @click="creating = true" />
    </div>
    <div v-if="Object.keys(allPages).length" class="dust-grid">
      <PageCard v-for="(page, id) in allPages" :key="id" :id="id"
        :title="page.name" :count="openCounts[id] || 0" />
    </div>
    <div v-else-if="tab" class="dust-empty">
      <q-icon name="far fa-file" size="48px" />
      <h2>No pages yet</h2>
      <p>Add a page to keep related tasks together.</p>
    </div>
    <q-dialog v-model="creating">
      <PageForm :parent-id="$route.params.id" @closePopUp="creating = false" />
    </q-dialog>
  </q-page>
</template>

<script>
import { mapGetters } from 'vuex'
import PageCard from './PageCard.vue'
import PageForm from '../Tabs/TabForm/pageForm.vue'

export default {
  props: { allPages: Object },
  components: { PageCard, PageForm },
  data () {
    return { creating: false }
  },
  computed: {
    ...mapGetters('Tabs', ['allTabs']),
    ...mapGetters('Tasks', ['allTasks']),
    tab () { return this.allTabs[this.$route.params.id] },
    openCounts () {
      const counts = {}
      Object.values(this.allTasks).forEach(({ parentId, completed }) => {
        if (!completed) counts[parentId] = (counts[parentId] || 0) + 1
      })
      return counts
    }
  }
}
</script>
