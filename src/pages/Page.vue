<template>
<div>

  <Page
    :allPages='pageGetter(this.$route.params.id)'
  />
  
</div>
</template>

<script>
import { mapActions,mapGetters } from "vuex";
export default {
  components: {
    Page: require('../components/Menu/Page.vue').default,
  },
  computed: {
    ...mapGetters('Pages', [
      'pageGetter'
    ]),
  }
}
</script>

<style>

</style>