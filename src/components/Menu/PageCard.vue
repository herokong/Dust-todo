<template>
<div class="q-ma-sm items-start q-gutter-md">

    <q-card flat class="card">

      <div v-ripple @click="$router.push('/task/' + id).catch(err => {})" class="cursor-pointer relative-position">
        <q-card-section class="text-center text-grey-6 card-item q-ma-sm">
          <q-icon name="far fa-file" color="black" size="5rem"></q-icon>
        </q-card-section>
      

      <q-card-section class="card-item" align="center">
        <div class="text-h6 text-wrap">{{ title }}</div>
        <!-- <q-btn flat>Action 2</q-btn> -->
      </q-card-section>
      </div>
      
    </q-card>

</div>
</template>

<script>
export default {
  props: {
    title: String,
    id: String
  }
}
</script>

<style>
.card {
  width: 125px;
}


.card:hover {
  background: rgb(184, 184, 184);
}

.card-item {
  padding: 0px;
}

.text-wrap {
  word-wrap: break-word;
  width: 112px;
}
</style>