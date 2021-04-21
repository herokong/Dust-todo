<template>
<div>
  
  <!-- middle page logo -->
  <q-page class="flex flex-center row" v-if="Object.keys(allTabs).length == 0">
    <img
      alt="BHD Logo"
      src="~assets/pics/logo.png"
      style="opacity: 0.3"
      class="icon cursor-pointer"
      id="index-logo"
      draggable="false"
      @click="tut = true"
    >
  </q-page>

  <q-dialog v-model="tut">
  <Guide 
    :toggle='tut'
  />
  </q-dialog>

  <div class="row">
    <MenuCard
      v-for="(tab,key) in allTabs"
      :key="key"
      :title='tab.name'
      :id="key" 
    />
  </div>

</div>
</template>

<script>
import { mapGetters} from 'vuex'

export default {
  components: {
    MenuCard: require('../components/Menu/MenuCard.vue').default,
    Guide: require('../components/Guide/Guide.vue').default
  },
  data () {
    return {
      tut: false
    }
  },
  computed: {
    ...mapGetters('Tabs',[
      'allTabs',
    ]),
  },
}
</script>

<style>
#index-logo {
  width: 320px;
  user-select: none;
  -moz-user-select: none;
  -webkit-user-drag: none;
  -webkit-user-select: none;
  -ms-user-select: none;
}
</style>
