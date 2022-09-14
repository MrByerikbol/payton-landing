<template>
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('lms.videoList.mainTitle')}}
          </span>
        </h3>
      </b-col>
      <b-col lg="12">
        <!-- begining of the lab grid -->
        <video-list :purpose="purpose" ref="videoList"></video-list>
        <!-- end of the lab grid -->
      </b-col>
      
    </b-row>

</template>

<script>

import VideoList from '@/components/lms/VideoList.vue'
export default {
  components:{
    VideoList
  },  
  name: 'Video',
  data(){
    return {
      purpose:1  
    }
  },
  methods:{
    sysChange(){
      this.$refs.videoList.sysChange();
    }
  }
}
</script>

