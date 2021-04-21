<template>
<div class="row">

  <PageCard 
    v-for="(page,key) in allPages"
    :key="key"
    :title='page.name'
    :id="key" 
  />
  
</div>
</template>

<script>
export default {
  props: {
    allPages: Object
  },
  components: {
    PageCard: require('./PageCard').default,
  }
}
</script>

<style>

</style>