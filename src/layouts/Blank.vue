<template>
<q-layout view="hHh LpR lff">

  <!-------------------------------------------------- Layout header ---------------------------------------------------->
  <q-header elevated class="bg-black text-white">
    <q-toolbar>

      <q-toolbar-title>
        <q-avatar >
          <img src="../assets/pics/whitelogo.png" id="project-logo">
        </q-avatar>
        <span id="project-logo" class="q-pl-md">DUST-ToDo</span>
      </q-toolbar-title>

    </q-toolbar>
  </q-header>
  
  <q-page-container>
    <router-view />
  </q-page-container>

</q-layout>
</template>

<script>
export default {

}
</script>

<style>
#project-logo {
  user-select: none;
  -moz-user-select: none;
  -webkit-user-drag: none;
  -webkit-user-select: none;
  -ms-user-select: none;
}
</style>