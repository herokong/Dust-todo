<template>
<div>
  <div class="row">

    <div class="col">
      <q-item clickable class="text-white" :to="'/tab/' + id" active-class="bg-grey-8"><q-item-section>{{ name }}</q-item-section></q-item>
    </div>

    <div class="col-auto self-center">
      <q-btn text-color="white" icon="add" :aria-label="'New page in ' + name" unelevated @click="addPage = true" :dense="true" />
      <q-btn text-color="white" icon="delete" :aria-label="'Delete tab ' + name" unelevated @click.stop="prompToDeleteTab(id)" :dense="true" />
    </div>

    <div class="col-12" v-for="(page,key) in Pages" :key="key">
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
        message: 'Delete “' + this.name + '” and its pages?',
        ok: 'Delete',
        cancel: true,
        persistent: true,
      }).onOk(() => {
        const page = this.Pages[this.$route.params.id]
        this.deleteTab(id)
        if (this.$route.path === '/tab/' + id || (page && page.parentId === id)) {
          this.$router.replace('/')
        }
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