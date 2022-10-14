<template>
    <b-row class="pt-2">
      <b-col lg="12">    
        <h3>
          <span class="bd-content-title">
            {{$t('lms.labList.lectureList')}}
          </span>
        </h3>
      </b-col>
      <!-- begining of the lab grid -->
      <lab-list :buildLab="buildLab" :purpose="purpose" ref="labList"></lab-list>
      <!-- end of the lab grid -->
     
      <LectureForm ref="lecForm" :reload="sysChange"></LectureForm>
      <b-modal id="builderModal" :title="$t('lms.labList.createLab')" hide-footer 
      class="my-modal" 
      size="huge" @hidden="sysChange">
          <LabBuilder :labId="labId" :courseId="0"></LabBuilder>
      </b-modal>

    </b-row>

</template>

<script>
// import axios from 'axios';
// import {apiDomain,getHeader} from "@/config/config";
import LectureForm from '@/components/lms/LectureForm.vue'
import LabBuilder from '@/components/lms/LabBuilder.vue'
import LabList from '@/components/lms/LabList.vue'
import {EventBus} from '@/EventBus.js';
import vue from 'vue';
export default {
  components:{
    LectureForm,
    LabBuilder,
    LabList
  },  
  name: 'Lecture',
  data(){
    return {
      
      labId:0,
      courseId:0,
      purpose:2  
    }
  },
  methods:{
    sysChange(){
      this.$refs.labList.sysChange();
    },
    buildLab(labId){
      this.labId = labId;
      this.$bvModal.show("builderModal");
    },
    updateLecture(labId){
      this.$refs.lecForm.updateLecture(labId)
    }
  },
  mounted(){
      let c = this;
      EventBus.$on("updateLecture", (data)=>{
          c.updateLecture(data.labId);
      });
  }   
}
</script>
<style scoped>
.modal .modal-huge {
    max-width: 100%;
  }
</style>

