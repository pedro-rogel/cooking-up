<script lang="ts">
import MainComponent from '@/components/MainComponent.vue';
import Banner from './components/Banner.vue';
import Footer from './components/Footer.vue';
export default {
  components: { Banner, MainComponent, Footer }
}
</script>

<template>
  <Banner />
  <MainComponent/>
  <Footer />

</template>