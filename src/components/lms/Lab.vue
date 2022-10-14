<template>
    <b-row class="pt-2">
      <b-col lg="12">
    
       
        <h3>
          <span class="bd-content-title">
            {{$t('lms.labList.mainTitle')}}
          </span>
        </h3>
      </b-col>

      
      <!-- begining of the lab grid -->
      <lab-list :buildLab="buildLab" :purpose="purpose" ref="labList"></lab-list>
      <!-- end of the lab grid -->
      <LabForm :reload="sysChange" ref="labForm"></LabForm>
      <b-modal id="builderModal" :title="$t('lms.labList.createLab')" class="my-modal" hide-footer size="huge" @hidden="sysChange">
          <LabBuilder :labId="labId" :courseId="courseId"></LabBuilder>
      </b-modal>

    </b-row>

</template>

<script>
// import axios from 'axios';
// import {apiDomain,getHeader} from "@/config/config";
import LabForm from '@/components/lms/LabForm.vue'
import LabBuilder from '@/components/lms/LabBuilder.vue'
import LabList from '@/components/lms/LabList.vue'
import {EventBus} from '@/EventBus.js'
export default {
  components:{
    LabForm,
    LabBuilder,
    LabList
   
  },  
  name: 'Lab',
  data(){
    return {
      labId:0,
      purpose:1,
      courseId:0  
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
    updateLab(labId){
      this.$refs.labForm.updateLab(labId)
    }
  },
  mounted(){
    let t = this;
    EventBus.$on("updateLab",(p)=>{
      t.updateLab(p.labId)
    })
  }
}
</script>
<style >
  .modal .modal-huge {
    max-width: 100%;
  }

</style>

