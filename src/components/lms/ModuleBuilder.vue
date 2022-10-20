<template>
    <b-row class="pt-2">
        <b-col lg="12">
            <b-row>
                <b-col lg="12">
                <b-button size="sm" variant="outline-primary" class="mr-1" @click="addModuleComp(3)">ADD LECTURE</b-button>
                <b-button size="sm" variant="outline-success" class="mr-1" @click="addModuleComp(4)">ADD LAB</b-button>
                <b-button size="sm" variant="outline-danger" class="mr-1" @click="addModuleComp(5)">ADD VIDEO</b-button>

                <b-button size="sm" variant="outline-secondary" class="mr-1" @click="addModuleComp(6)">SORTING MODULE COMPONENTS</b-button>


                    <b-col lg="12" class="py-2" v-if="cType==3">
                        <!-- begining of the lab grid -->
                        <lab-list :buildLab="buildLab" 
                        :addToModulep="addToModulep" 
                        :purpose="purpose"
                        :moduleId="moduleId" ref="labList"></lab-list>
                        <!-- end of the lab grid -->    
                    </b-col>
                   <b-col lg="12" class="py-2" v-if="cType==4">
                        <!-- begining of the lab grid -->
                        <lab-list :buildLab="buildLab" 
                        :addToModulep="addToModulep" 
                        :purpose="purpose"
                        :moduleId="moduleId" ref="labList"></lab-list>
                        <!-- end of the lab grid -->    
                    </b-col>
                    <b-col lg="12" class="py-2" v-if="cType==5">
                        <video-list
                            :purpose="videoPurpose"
                            :addVideoToModulep="addVideoToModulep"
                            :moduleId="moduleId"
                            ref="videoList"
                        ></video-list>
                    </b-col>
                    <b-col lg="12" class="py-2" v-if="cType==6">
                        <ModuleMixedComps :moduleId="moduleId"></ModuleMixedComps>
                    </b-col>
                </b-col>
            </b-row>
            <b-modal id="builderModal" :title="$t('lms.labList.createLab')" hide-footer size="lg" @hidden="sysChange">
                <LabBuilder :labId="labId" :addVideoToModulep="addVideoToModulep"></LabBuilder>
            </b-modal>
      </b-col>
      
    </b-row>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader,getMultipartHeader} from "@/config/config";
import LabList from "@/components/lms/LabList";
import VideoList from "@/components/lms/VideoList";
import LabBuilder from "@/components/lms/LabBuilder";
import ModuleMixedComps from "@/components/lms/ModuleMixedComps";
import { VueEditor } from 'vue2-quill-editor'
import vue from "vue"
export default {
    name:"ModuleBuilder",
    props:["moduleId"],
    components:{
        VueEditor,
        LabList,
        LabBuilder,
        ModuleMixedComps,
        VideoList
    },
    data(){
        return {
            cType: 1,
            purpose:0,
            labId:0,
            videoPurpose:2
        }
    },
    methods:{
        addVideoToModulep(videoId){
            axios.post(apiDomain+'/course/addvideotomodule',{moduleId:this.moduleId,videoId:videoId},{headers:getHeader()})
            .then(response=>{
                let r = response.data;
                if(r=="success"){
                    this.$refs.videoList.sysChange();
                }
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        addModuleComp(p){
            this.purpose=p;
            this.cType =p;
            this.sysChange();
        },
        addToModulep(labId){//add to module or remove from module 
            axios.post(apiDomain+'/course/addlabtomodule',{moduleId:this.moduleId,labId:labId},{headers:getHeader()})
            .then(response=>{
                let r = response.data;
                if(r=="success"){
                    this.sysChange();
                }
            })
            .catch(error => {
                alert(error.message);
            })        
        },
       
        sysChange(){
            if(this.$refs.labList)
                this.$refs.labList.sysChange();
        },
        buildLab(labId){
            this.labId = labId;
            this.$bvModal.show("builderModal");
        },
    }
}
</script>





