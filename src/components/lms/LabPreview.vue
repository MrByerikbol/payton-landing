<template>
    <b-row class="pt-2 " >
        <b-col lg="12" class="ql-container ql-editor ql-bubble bg-dark">
            <b-row>
                <b-col lg="12"  v-for="(l,li) in lab.details" :key="li" class="mb-1">
                    
                    <div style="color:white !important;" v-html="l.description" v-if="l.compType==2"></div>
                    <b-img-lazy 
                        center
                        v-if="l.compType==1"
                        fluid
                        height=200
                        rounded
                        :src="''+fileServer()+'/server/image?imagePath='+l.compPath"
                    ></b-img-lazy>   
                    <div class="w-100" v-if="l.compType==3">
                        <iframe class="w-100" style="height:600px" :src="'https://www.youtube.com/embed/'+l.description+'?rel=0'" allowfullscreen></iframe>
                    </div>
                    
                     <CodeEditor
                     v-if="l.compType==5"
                    :display_language="false" 
                    :read_only="true" width="100%" :value="l.description"  z_index="600000"></CodeEditor>
                </b-col>
            </b-row>
      </b-col>
      
    </b-row>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader,getMultipartHeader} from "@/config/config";
import CodeEditor from 'simple-code-editor';
import vue from "vue"
export default {
    name:"Lab",
    props:["labId","courseId","index","description"],
    components:{
        CodeEditor
    },
    
    data(){
        return {
           lab:{} 
        }
    },
    methods:{
        fileServer(){
            return apiDomain;
        },
    },
    // watch: { 
    //     desc: function(newVal, oldVal) { // watch it
            
    //         alert(newVal)
            
            
    //     }
    // },
    created: function(){
        axios.post(apiDomain+'/lab/labpreview',{labId:this.labId,courseId:this.courseId},{headers:getHeader()})
        .then(response=>{
            if(Number(this.labId)>0){
                this.lab = response.data;
            }
            if(Number(this.courseId)>0){
                this.lab={};
                this.lab.details=response.data;
            }
            
        })
        .catch(error => {
            alert(error.message);
        })        
    }
}
</script>





