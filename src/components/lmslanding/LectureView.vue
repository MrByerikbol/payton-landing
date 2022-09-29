<template>
    <b-row class="pt-5 pb-4 bg-color">
        
       <b-col lg="12" class="mb-1" v-for="(l,li) in lab.details" :key="li">
                    <b-jumbotron :bg-variant="light">
                        
                        <template #lead>
                            <div v-html="l.description" v-if="l.compType==2"></div>
                    <b-img-lazy 
                        center
                        v-if="l.compType==1"
                        fluid
                        height=200
                        rounded
                        :src="'http://'+fileServer()+'/server/image?imagePath='+l.compPath"
                    ></b-img-lazy>   
                    <div class="w-100" v-if="l.compType==3">
                        <iframe class="w-100" style="height:600px" :src="'https://www.youtube.com/embed/'+l.description+'?rel=0'" allowfullscreen></iframe>
                    </div>
                    
                     <CodeEditor
                     v-if="l.compType==5"
                    :display_language="false" 
                    :read_only="true" width="100%" :value="l.description"  z_index="600000"></CodeEditor>
                        </template>
                        
                    </b-jumbotron>
                    
                    
                </b-col>
            </b-row>
    
</template>
<script>


import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
export default {
    name:"LectureView",
    data(){
       return {
           lectureId : 0,
           lab:{}
       }
    },
    methods: {
        fileServer(){
            return apiDomain;
        },
    },
    created(){
        
        // this.lectureId = this.$route.params.lectureId;
        
        // alert(this.lectureId);
       axios.post(apiDomain+'/lab/labpreview',{labId:14},{headers:getHeader()})
        .then(response=>{
            this.lab = response.data;
        })
        .catch(error => {
            alert(error.message);
        })        
            
    },
    watch: {
        $route(to, from) {
            //console.log(to);
            // this.lectureId = this.$route.params.lectureId;
            // axios.post(apiDomain+'/lab/labpreview',{labId:this.lectureId},{headers:getHeader()})
            // .then(response=>{
            //     this.lab = response.data;
            // })
            // .catch(error => {
            //     alert(error.message);
            // })
        }
    } 
}
</script>
