<template>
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
                <div class="w-100 ql-container ql-editor ql-bubble" style="color:white !important;"  v-html="vObject.bottomText"></div>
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
                        <div v-html="l.description" class="ql-container ql-editor ql-bubble" style="color:white !important;" v-if="l.compType==2"></div>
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
import {EventBus} from '@/EventBus.js';
import {mapState} from 'vuex';
import vue from 'vue';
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
        fileServer(){
            return apiDomain;
        },
        loadObject(){
            if(this.contentType==1){ //video
                //alert("VIDEO");
                this.vObject=null;
                this.lObject=null;
                axios.post(apiDomain+'/landing/videoview',{videoId:Number(this.contentId)},{headers:getHeader()})
                .then(response=>{
                    if(this.hasRole("STUDENT")){
                        this.vObject=response.data;
                    }else{
                        EventBus.$emit("noLogin",2)    
                    }
                    
                })
                .catch(error => {
                    //console.log(error.message)
                    // this.$bvToast.toast(vue.i18n.translate("lms.mustLoginError"), {
                    //     title:vue.i18n.translate("system.errorTitle"),
                    //     variant:'danger',
                    //     autoHideDelay: 5000
                    // })
                    EventBus.$emit("noLogin",2)
                }) 
            }
            if(this.contentType==2){ //lecture
                //alert("LECTUE");
                this.lObject=null;
                this.vObject=null;
                axios.post(apiDomain+'/landing/lectureview',{labId:Number(this.contentId)},{headers:getHeader()})
                .then(response=>{
                    if(this.hasRole("STUDENT")){
                        this.lObject=response.data;
                    }else{
                        EventBus.$emit("noLogin",2)    
                    }

                })
                .catch(error => {
                    //console.log(error.message)
                    // this.$bvToast.toast(vue.i18n.translate("lms.mustLoginError"), {
                    //     title:vue.i18n.translate("system.errorTitle"),
                    //     variant:'danger',
                    //     autoHideDelay: 5000
                    // })
                    EventBus.$emit("noLogin",2)
                }) 
            }
        },
        hasRole(roleName){
            if(this.loginedUser.userRoles){
                let roleNames = this.loginedUser.userRoles;
                if(roleNames.length>0){
                //alert(JSON.stringify(roleNames));
                for(let r=0;r<roleNames.length;r++){
                    if(roleNames[r].name===roleName){
                        return true;
                    }
                }
                }
                else{
                    return false;
                }
            }
            return false;
        }
    },
    computed:{
        ...mapState([
            'loginedUser'
        ]),
    },
    created(){
        this.contentType = this.$route.params.contenttype;
        this.contentId = this.$route.params.contentid;
        this.loadObject();
        EventBus.$emit("contentView",2)
    },
    watch: {
        $route(to, from) {
            //console.log(to);
            this.contentType = this.$route.params.contenttype;
            this.contentId = this.$route.params.contentid;  
            this.loadObject();     
            EventBus.$emit("contentView",2)
        }
    }     
}
</script>
