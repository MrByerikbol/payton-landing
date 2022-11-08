<template>
    <b-row class="pt-5 pb-4 text-light" id="labContainer">
        <b-col lg="8" :style="{ 'position':'relative','overflow-y':'auto', 'height':'90vh' }">    
            <b-card bg-variant="dark" class="mb-1">    
                <b-list-group>
                    <b-list-group-item  
                        id="labTextContainer"
                        class="flex-column align-items-start" style="background:#282c34 !important;">
                        <div class="d-flex w-100 justify-content-between mb-1">
                            <h4 class="mb-1 mr-auto" >{{lObject.labName}}</h4>
                        </div>
                        <p class="mb-4">
                            {{lObject.labText}}
                        </p>
                    </b-list-group-item>
                </b-list-group>
            </b-card>
        </b-col>
        
        <b-col lg="4" :style="{ 'position':'relative','overflow-y':'auto', 'height':'90vh' }">    
            <b-card bg-variant="dark" class="mb-1">    
                <b-list-group>
                    <b-alert show dismissible variant="danger" v-if="shuttingDown" class="mb-1">
                        Please wait , last activated lab is being shut down . <br>
                        Wait few seconds and try again .
                    </b-alert>
                    <b-list-group-item  
                        v-if="labRes.active"
                        id="labTextContainer2"
                        class="flex-column align-items-start" style="background:#282c34 !important;">       
                        <b-button variant="outline-primary" block @click="resumeLab(moduleId)"
                            v-if="Number(labRes.labTag.split('-')[1])==Number(moduleId)">
                            RESUME LAB
                        </b-button>
                        
                        <b-button 
                            size="sm" variant="outline-primary mr-1 mb-1" @click="resumeLab(labRes.labTag.split('-')[1]) && !shuttingDown"
                            v-if="Number(labRes.labTag.split('-')[1])!=Number(moduleId)">
                            RESUME ACTIVE LAB
                        </b-button>
                        <b-button size="sm" variant="outline-danger mb-1" 
                            @click="stopAndStart()"
                            v-if="Number(labRes.labTag.split('-')[1])!=Number(moduleId)">
                            STOP ACTIVE LAB AND START THIS LAB
                        </b-button>
                    </b-list-group-item>
                    <b-list-group-item 
                        v-if="!labRes.machineState || (labRes.machineState=='NOT_DEPLOYED' && !labRes.active)" 
                        id="labTextContainer"
                        class="flex-column align-items-start" style="background:#282c34 !important;">
                         <b-button variant="outline-success"
                         @click="startLab"
                         block>START LAB</b-button>       
                    </b-list-group-item>
                </b-list-group>
            </b-card>
            
        </b-col>
        
        <b-alert
            v-model="showBottom"
            class="position-fixed fixed-bottom m-0 rounded-0"
            dismissible
            variant="secondary"
            style="z-index: 20000;"
        >
            {{$t("lms.mustLoginError")}}
        </b-alert>
       
    </b-row>
</template>
<script crossorigin="*.*">


import axios from 'axios';
import vue from 'vue';
import {EventBus} from '@/EventBus.js';
import {apiDomain,backendDomain,webSocket,getHeader} from "@/config/config";
import {mapState} from 'vuex';
export default {
   name:"LabIntro",
   data(){
       return {
            showBottom:false,
            lObject:{},
            bgVariant:"dark",
            moduleId:0,
            labRes:{},
            shuttingDown:false
       }
   },
   computed:{
        ...mapState([
            'loginedUser'
        ]),
   },
   methods:{
       stopAndStart(){
           this.shuttingDown=true;
           //let warn = confirm("Are you sure ")
            axios.post(backendDomain+'/v1/vms/delete',{
                "key": "polygon",
                "value": this.loginedUser.email+"-*",
            },
            {headers:getHeader()})
            .then(()=>{
                //this.startLab();
                window.location.href = "/#/lab/"+Number(this.moduleId)
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'error',
                    autoHideDelay: 5000
                })
                //EventBus.$emit("noLogin",2)
            }) 
       },
       resumeLab(mId){
            if(this.shuttingDown)
                this.shuttingDown=false;
            axios.post(backendDomain+'/v1/resources/active',{
                "key": "polygon",
                "value": this.loginedUser.email+"-*",
            },
            {headers:getHeader()})
            .then(response=>{
                this.labRes=response.data;
                if(this.labRes.active && Number(this.moduleId)>0 && this.labRes.machineState=='RUNNING') window.location.href = "/#/lab/"+Number(mId);
                if(this.labRes.active && Number(this.moduleId)>0 && this.labRes.machineState=='SHUTTING_DOWN') this.shuttingDown=true;
                if(this.labRes.active && Number(this.moduleId)>0 && this.labRes.machineState=='UNKNOWN_TO_SDK_VERSION'){
                    this.shuttingDown=true;
                    axios.post(backendDomain+'/v1/vms/delete',{
                        "key": "polygon",
                        "value": this.loginedUser.email+"-*",
                    },
                    {headers:getHeader()})
                    .then(()=>{})
                    .catch(error => {
                        this.$bvToast.toast(error.message, {
                            title: 'error',
                            autoHideDelay: 5000
                        })
                    }) 
                } 
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'error',
                    autoHideDelay: 5000
                })
                EventBus.$emit("noLogin",2)
            }) 
           
       },
       startLab(){
            this.shuttingDown=false;
            axios.post(backendDomain+'/v1/resources/active',{
                "key": "polygon",
                "value": this.loginedUser.email+"-*",
            },
            {headers:getHeader()})
            .then(response=>{
                this.labRes=response.data;
                
                if(!this.labRes.active && Number(this.moduleId)>0 && this.labRes.machineState=='NOT_DEPLOYED') window.location.href = "/#/lab/"+Number(this.moduleId);
                if(this.labRes.active && Number(this.moduleId)>0 && this.labRes.machineState=='SHUTTING_DOWN') {
                    let t=this.labRes.labTag.split("-")
                    if(this.labRes.labTag && t.length==2){
                        if(Number(this.moduleId)==Number(t[1])){
                            this.shuttingDown=true;
                            return ;
                        }
                    }
                    window.location.href = "/#/lab/"+Number(this.moduleId);
                }
                if(this.labRes.active && Number(this.moduleId)>0 && this.labRes.machineState=='UNKNOWN_TO_SDK_VERSION'){
                    this.shuttingDown=true;
                    axios.post(backendDomain+'/v1/vms/delete',{
                        "key": "polygon",
                        "value": this.loginedUser.email+"-*",
                    },
                    {headers:getHeader()})
                    .then(()=>{})
                    .catch(error => {
                        this.$bvToast.toast(error.message, {
                            title: 'error',
                            autoHideDelay: 5000
                        })
                    }) 
                } 
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'error',
                    autoHideDelay: 5000
                })
                EventBus.$emit("noLogin",2)
            }) 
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
       },
       fileServer(){
           return apiDomain
       },
       listLabs(moduleId){
            // moduleId endi bul labId keledi 
            axios.post(apiDomain+'/landing/lab/currentlab',{labId:Number(moduleId)},{headers:getHeader()})
            .then(response=>{
                //this.dbLabs=response.data;
                if(this.hasRole("STUDENT")){
                    this.lObject=response.data;
                }
                else{
                    EventBus.$emit("noLogin",2)    
                }
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'error',
                    autoHideDelay: 5000
                })
                EventBus.$emit("noLogin",2)
            }) 
       }
   },
   mounted(){
        this.moduleId = this.$route.params.moduleId;
        this.listLabs(this.moduleId);
   },
   watch: {
        $route(to, from) {
            this.moduleId = this.$route.params.moduleId;
            this.listLabs(this.moduleId);
        }
    } 
}
</script>
<style scoped>
/* width */
::-webkit-scrollbar {
  width: 10px;
}

/* Track */
::-webkit-scrollbar-track {
  background: #f1f1f1; 
}
 
/* Handle */
::-webkit-scrollbar-thumb {
  background: #888; 
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #555; 

}
.test{background:red;}
</style>
