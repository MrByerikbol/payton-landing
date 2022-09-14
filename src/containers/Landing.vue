<template>
    <!-- -->
    <div class="app" style="background:#12181b !important;"  >
        <AppHeader/>
        <b-container class="pt-5 mt-2" fluid> 
            <router-view></router-view>
        </b-container>
        <!-- <b-navbar toggleable="lg" type="dark" class="mt-5" variant="primary">
          <b-navbar-brand href="javascript:void(0)">
            <i><u>LMS ADMIN SYSTEM : 1.0</u></i> 
          </b-navbar-brand>
        </b-navbar> -->
   </div>
</template>

<script>
import AppHeader from '../components/lmslanding/LandingHeader';
export default {
    
  name: 'Full',
  components: {
    AppHeader
  },
  computed: {
    name () {
      return this.$route.name
    },
    list () {
      return this.$route.matched
    }
  }
  
}
</script>
