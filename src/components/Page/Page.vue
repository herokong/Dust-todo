<template>
<div class="row">

  <q-item tag="label" v-ripple class="col-9 col-md-9" >

    <q-item-section @click="$router.push('/task/' + id).catch(err => {})">
          <q-item-label class="text-white"><q-icon class="far fa-copy q-pr-md" color="grey-6" /> {{ name }}</q-item-label>
    </q-item-section>
    
  </q-item>

  <q-btn class="col-2 col-md-2" text-color="white" icon="delete" unelevated @click.stop="prompDeleteTab(pId)" :dense="true" />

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
        message: 'Do you want to delete this tab?',
        cancel: true,
        persistent: true,
      }).onOk(() => {
        this.deletePage(id)
      })
    },
    
  }
}
</script>

<style>

</style>