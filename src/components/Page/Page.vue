<template>
<div class="row">

  <q-item clickable :to="'/task/' + id" active-class="bg-grey-8" class="col">

    <q-item-section>
          <q-item-label class="text-white"><q-icon name="far fa-copy" class="q-pr-md" color="grey-6" /> {{ name }}</q-item-label>
    </q-item-section>
    
  </q-item>

  <q-btn class="col-2 col-md-2" text-color="white" icon="delete" :aria-label="'Delete page ' + name" unelevated @click.stop="prompDeleteTab(pId)" :dense="true" />

</div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  props: {
    parentId: String,
    name: String,
    id: String,
  },
  data() {
    return {
      pId: this.id
    }
  },
  methods: {
    ...mapActions('Pages', [
      'deletePage'
    ]),
    prompDeleteTab(id) {
      this.$q.dialog({
        title: 'Confirm',
        message: 'Delete the page “' + this.name + '”?',
        ok: 'Delete',
        cancel: true,
        persistent: true,
      }).onOk(() => {
        this.deletePage(id)
        if (this.$route.path === '/task/' + id) this.$router.replace('/tab/' + this.parentId)
      })
    },
    
  }
}
</script>

<style>

</style>