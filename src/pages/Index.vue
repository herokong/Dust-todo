<template>
  <q-page class="dust-workspace">
    <div class="dust-heading">
      <h1>My tabs</h1>
      <q-btn unelevated no-caps color="black" icon="add" label="New tab" @click="creating = true" />
    </div>
    <div v-if="Object.keys(allTabs).length" class="dust-grid">
      <MenuCard v-for="(tab, id) in allTabs" :key="id" :id="id"
        :title="tab.name" :count="pageCounts[id] || 0" />
    </div>
    <div v-else class="dust-empty">
      <button class="dust-mascot" aria-label="Open the guide" @click="tut = true">
        <img alt="" src="~assets/pics/logo.png" draggable="false">
      </button>
      <h2>Start with a tab</h2>
      <p>Try “School” for your first tab, then add a page for each course.</p>
    </div>
    <q-btn flat no-caps icon="help_outline" label="Quick guide" @click="tut = true" />
    <q-dialog v-model="tut"><Guide /></q-dialog>
    <q-dialog v-model="creating"><CreateTab @closePopUp="creating = false" /></q-dialog>
  </q-page>
</template>

<script>
import { mapGetters } from 'vuex'
import MenuCard from '../components/Menu/MenuCard.vue'
import Guide from '../components/Guide/Guide.vue'
import CreateTab from '../components/Tabs/CreateTab.vue'

export default {
  components: { MenuCard, Guide, CreateTab },
  data () {
    return { tut: false, creating: false }
  },
  computed: {
    ...mapGetters('Tabs', ['allTabs']),
    ...mapGetters('Pages', ['Pages']),
    pageCounts () {
      const counts = {}
      Object.values(this.Pages).forEach(({ parentId }) => {
        counts[parentId] = (counts[parentId] || 0) + 1
      })
      return counts
    }
  }
}
</script>
