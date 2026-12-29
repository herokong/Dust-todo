<template>
  <router-link :to="'/tab/' + id" class="dust-tile">
    <q-icon name="folder" size="68px" />
    <strong>{{ title }}</strong>
    <small>{{ count }} {{ count === 1 ? 'page' : 'pages' }}</small>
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
