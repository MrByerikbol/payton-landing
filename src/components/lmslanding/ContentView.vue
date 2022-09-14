<template>
    <!-- <div v-if="vObject!=null">
        {{vObject}}
    </div> -->
     <div class="w-100">
        <b-card bg-variant="dark" class="mb-1" v-if="vObject!=null">    
            <b-list-group>
                <div class="d-flex w-100 justify-content-between" >
                    <h4 class="mb-1 mr-auto">{{vObject.name}}</h4>
                </div>
                <p class="mb-1">
                    {{vObject.description}}
                </p>
                <div class="w-100" >
                    <iframe class="w-100" style="height:600px;border:1px solid #262a2e;" :src="'https://www.youtube.com/embed/'+vObject.videoPath+'?rel=0'" allowfullscreen></iframe>
                </div>

                <div class="w-100" v-html="vObject.bottomText"></div>
                <!-- <b-list-group-item style="background-color:#000 !important;"   class="flex-column align-items-start">
                    
                </b-list-group-item> -->
            </b-list-group>
        </b-card>
        <b-card bg-variant="dark" class="mb-1" v-if="lObject!=null">    
            <b-list-group>
               
                    <div class="d-flex w-100 justify-content-between">
                        <h4 class="mb-1 mr-auto">{{lObject.labName}}</h4>
                    </div>
                    <p class="mb-1">
                        {{lObject.labText}}
                    </p>
                    <div class="w-100 mb-1" v-for="(l,li) in lObject.details" :key="li">
                        <!-- {{lObject.details}} -->

                        <div v-html="l.description" v-if="l.compType==2"></div>
                        <b-img-lazy 
                            center
                            v-if="l.compType==1"
                            fluid
                            height=200
                            rounded
                            :src="'http://localhost:9090/server/image?imagePath='+l.compPath"
                        ></b-img-lazy>   
                        <div class="w-100" v-if="l.compType==3">
                            <iframe class="w-100" style="height:600px" :src="'https://www.youtube.com/embed/'+l.description+'?rel=0'" allowfullscreen></iframe>
                        </div>
                        
                        <CodeEditor
                        v-if="l.compType==5"
                        :display_language="false" 
                        :read_only="true" width="100%" :value="l.description"  z_index="99900000000"></CodeEditor>
                    </div>

                
                
            </b-list-group>
        </b-card>
     </div>
</template>
<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import CodeEditor from 'simple-code-editor';
export default {
    name:"ContentView",
    data(){
        return {
            contentType:0,
            contentId:0,
            vObject :null,
            lObject:null
        } 
    },
    components:{
        CodeEditor
    },
    methods:{
        loadObject(){
            if(this.contentType==1){ //video
                this.lObject=null;
                axios.post(apiDomain+'/landing/videoview',{videoId:Number(this.contentId)},{headers:getHeader()})
                .then(response=>{
                    this.vObject=response.data;
                })
                .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        title: 'error',
                        autoHideDelay: 5000
                    })
                }) 
            }
            if(this.contentType==2){ //lecture
                this.vObject=null;
                axios.post(apiDomain+'/landing/lectureview',{labId:Number(this.contentId)},{headers:getHeader()})
                .then(response=>{
                    this.lObject=response.data;
                })
                .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        title: 'error',
                        autoHideDelay: 5000
                    })
                }) 
            }
        }
    },
    created(){
        this.contentType = this.$route.params.contenttype;
        this.contentId = this.$route.params.contentid;
        this.loadObject();
    },
    watch: {
        $route(to, from) {
            //console.log(to);
            this.contentType = this.$route.params.contenttype;
            this.contentId = this.$route.params.contentid;  
            this.loadObject();     
        }
    }     
}
</script>
