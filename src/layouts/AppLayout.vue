<template>
  <q-layout view="hHh LpR lff">

<!-------------------------------------------------- Layout header ---------------------------------------------------->
    <q-header elevated class="bg-black text-white">
      <q-toolbar>
        <q-btn dense flat round icon="menu" aria-label="Toggle tabs" @click="left = !left" />

        <q-toolbar-title>
          <router-link class="dust-brand" to="/">DUST-ToDo</router-link>
        </q-toolbar-title>
        <span class="dust-user ellipsis">{{ User.name }}</span>
        <q-btn dense flat round aria-label="Account menu">
            <q-avatar>
              <img src="../assets/pics/whitelogo.png" alt="">
            </q-avatar>
              <q-menu>
                <q-list style="min-width: 200px">
                
                  <q-item clickable v-close-popup to="/settings" active-class="text-black bg-grey-4">
                    <q-item-section avatar>
                      <q-icon color="black" name="settings" />
                    </q-item-section>

                    <q-item-section>Settings</q-item-section>
                  </q-item>

                <q-separator />

                  <q-item clickable v-close-popup @click="signOut">
                    <q-item-section avatar>
                      <q-icon color="black" name="exit_to_app" />
                    </q-item-section>
                    <q-item-section>Logout</q-item-section>
                  </q-item>

                </q-list>
              </q-menu>
          </q-btn>

      </q-toolbar>
    </q-header>
    
    <!--------------------------------------------Left handside menu bar----------------------------------------------->
    <q-drawer v-model="left" side="left" swipe-close content-class="bg-grey-9">


      <q-btn text-color="white" icon="add" label="New tab" no-caps unelevated class="full-width q-pa-sm" @click="addTab = true"/>
      
      <div class="q-pa-sm">
        <q-list  bordered padding class="rounded-borders" style="max-width: 350px" 
          v-if="Object.keys(allTabs).length"
        >
          <Tab 
            v-for="(tab,key) in allTabs"
            :key='key'
            :name='tab.name'
            :id='key'
            :pageCollection='tab.pageCollection'
          />
          <q-item-label class="text-grey-4" header>{{ tabMessage }}</q-item-label>
        </q-list>
      </div>
      
    </q-drawer>

    <!-- create tab in the leftside drawer -->
    <q-dialog v-model="addTab">
      <CreateTab 
        @closePopUp="addTab = false"
      />
    </q-dialog>


    <q-page-container>
      <router-view :key="$route.path" />
    </q-page-container>

  </q-layout>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'


export default {
  components: {
    Tab: require('components/Tabs/Tab.vue').default,
    CreateTab: require('components/Tabs/CreateTab.vue').default,
  },
  data () {
    return {
      left: false,
      addTab: false,
      tabMessage: 'You are awesome',
    }
  },
  methods: {
    ...mapActions('Users', [
      'signOut',
    ]),
  },
  computed: {
    ...mapGetters('Tabs',[
      'allTabs',
    ]),
    ...mapGetters('Users',[
      'User'
    ]),
  },
}
</script>

<style>

</style>