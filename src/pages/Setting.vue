<template>
<div>

  <div class="text-center q-mt-md">
    <img
      alt="Dust ToDo"
      src="~assets/pics/logo.png"
      class="icon"
      id="setting-logo"
      draggable="false"
    >
  </div>

  <div class="text-center" id="setting-header">
    Settings
  </div>
  
  <div class="q-ma-md">
    <q-list bordered  style="max-width: 850px; margin: auto" >
      <SettingItem 
        :user="User"
      />
    </q-list>
  </div>
  
</div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  components: {
    SettingItem: require('../components/Setting/SettingItem.vue').default
  },
  computed: {
    ...mapGetters('Users', [
      'User'
    ]),
  },
}
</script>

<style>
#setting-header {
  margin: 0px;
  padding: 0px;
  font-size: 35px;
  font-family: "Lucida Console", Monaco, monospace;
}
#setting-logo {
  width: 140px;
}
</style>