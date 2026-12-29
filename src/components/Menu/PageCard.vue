<template>
  <router-link :to="'/task/' + id" class="dust-tile">
    <q-icon name="far fa-file" size="48px" />
    <strong>{{ title }}</strong>
    <small>{{ count ? count + ' open' : 'No open tasks' }}</small>
  </router-link>
</template>

<script>
export default {
  props: {
    title: String,
    id: String,
    count: Number
  }
}
</script>
