<template>
  <div class=" guide">
    <q-carousel
      animated
      v-model="slide"
      navigation
      infinite
      arrows
      transition-prev="slide-right"
      transition-next="slide-left"
      control-color="black"
    >
      <q-carousel-slide :name="1" class="absolute-full uncropped-image"  img-src="~assets/pics/1.png" />
      <q-carousel-slide :name="2" class="absolute-full uncropped-image"  img-src="~assets/pics/2.png" />
      <q-carousel-slide :name="3" class="absolute-full uncropped-image"  img-src="~assets/pics/3.png" />
    </q-carousel>
</div>
</template>

<script>
export default {
  props: {
    toggle: Boolean
  },
  data () {
    return {
      slide: 1
    }
  },
}
</script>

<style>
.guide{
  min-width: 830px;
}
.uncropped-image {
  background-size: contain;  /* don't crop the image  */
  background-repeat: no-repeat;  /* only show the image one time  */
  background-color: grey;  /* color to fill empty space with  */
}
</style>