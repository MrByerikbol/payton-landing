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
      <b-modal id="labModal" :title="$t('lms.labList.createLecture')" hide-footer size="xl" @hidden="sysChange">
          <LectureForm ></LectureForm>
      </b-modal>
      <b-modal id="builderModal" :title="$t('lms.labList.createLab')" hide-footer size="lg" @hidden="sysChange">
          <LabBuilder :labId="labId"></LabBuilder>
      </b-modal>

    </b-row>

</template>

<script>
// import axios from 'axios';
// import {apiDomain,getHeader} from "@/config/config";
import LectureForm from '@/components/lms/LectureForm.vue'
import LabBuilder from '@/components/lms/LabBuilder.vue'
import LabList from '@/components/lms/LabList.vue'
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
    
  }
}
</script>

