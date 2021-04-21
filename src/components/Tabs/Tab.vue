<template>
<div>
  <div class="row">

    <div class="col-9 col-md-9">
      <q-item-label class="text-white" header>{{ name }}</q-item-label>
    </div>

    <div class="col-3 col-md-3">
      <q-btn text-color="white" icon="add" unelevated @click="addPage = true" :dense="true" />
      <q-btn text-color="white" icon="delete" unelevated @click.stop="prompToDeleteTab(id)" :dense="true" />
    </div>

    <div class="col-12 q-ml-sm" v-for="(page,key) in Pages" :key="key">
      <Page 
        v-if="page.parentId === id"
        :name="page.name"
        :id='key'
        :taskCollection='page.task'
        :parentId='id'
      />
    </div>
    
    <q-dialog v-model="addPage" persistent>
      <pageForm
        :parentId='id'
        @closePopUp="addPage = false"
      />
    </q-dialog>

  </div>
  <q-separator />
</div>
</template>

<script>
import { mapActions,mapGetters } from 'vuex'

export default {
  components: {
    pageForm: require('./TabForm/pageForm.vue').default,
    Page: require('../Page/Page.vue').default,
  },
  props: {
    name: String,
    id: String,
    pageCollection: Object
  },
  data() {
    return {
      addPage: false,
    }
  },
  methods: {
    ...mapActions('Tabs',[
      'deleteTab'
    ]),
    prompToDeleteTab(id) {
      this.$q.dialog({
        title: 'Confirm',
        message: 'Do you want to delete this tab?',
        cancel: true,
        persistent: true,
      }).onOk(() => {
        this.deleteTab(id)
      })   
    }
  },
  computed: {
    ...mapGetters('Pages',[
      'Pages'
    ]),
  },
}
</script>

<style>

</style>