<template>
    <b-row class="pt-5 pb-4 text-light" id="labContainer">
        <b-col lg="4" >
            <b-card bg-variant="dark" class="mb-1" :style="{ 'position':'relative','overflow-y':'auto', 'height':'85vh' }">    
                <b-list-group>
                    <b-list-group-item  class="flex-column align-items-start" style="background:#282c34 !important;">
                        <div class="d-flex w-100 justify-content-between mb-1">
                            <h4 class="mb-1 mr-auto" >{{lObject.labName}}</h4>
                        </div>
                        <p class="mb-4">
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
                                <iframe class="w-100" style="height:300px" :src="'https://www.youtube.com/embed/'+l.description+'?rel=0'" allowfullscreen></iframe>
                            </div>
                            
                            <CodeEditor
                            v-if="l.compType==5"
                            :display_language="false" 
                            :read_only="true" width="100%" :value="l.description"  z_index="99900000000"></CodeEditor>
                        </div>

                    
                    </b-list-group-item>
                </b-list-group>
            </b-card>
        </b-col>
        
        <b-col lg="8" id="terminal">
            <b-overlay :show="creatingServers"
             style="min-height:100px;" 
             spinner-variant="primary"
             spinner-type="grow"
             spinner-small
             rounded="sm">
                <b-card bg-variant="dark" class="mb-1"> 
                    <b-tabs content-class="mt-3" justified align="center" @input="tabClick" 
                            
                            active-tab-class="border-dark"
                            nav-item-class="text-light"
                            active-nav-item-class="bg-dark border-dark text-uppercase text-light">
                        <b-tab  v-for="(m,mi) in filteredMachines" :key="mi" :title="m.name">
                            <center>
                                <div ref="machines" class="w-100" style="position:relative;z-index:9999999999999999999;"></div> 
                            </center>
                        </b-tab>
                    </b-tabs>   
                </b-card>
            </b-overlay>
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

import CodeEditor from 'simple-code-editor';
import Guacamole from 'guacamole-common-js';
import Terminal from '@/components/lmslanding/Terminal';
import axios from 'axios';
import vue from 'vue';
import {EventBus} from '@/EventBus.js';
import {apiDomain,backendDomain,loginUrl,webSocket,getHeader} from "@/config/config";
import {mapState} from 'vuex';
export default {
   
   components: {
    CodeEditor, 
    Terminal
      
   },
   name:"Lab",
   data(){
       return {
           showBottom:false,
           code:`sudo docker cp /cal/dt/.  main:/opt/t`,

           //BANDITguacdClass:null,
           BANDITguacdInstance:null,
           guacTunnel : null,
           guacClient : null,
           guacKeyboard:null,
           machine:null,

           stompClient:null,

           machines:{},
           connection:null,
           guacdIp :null,
           guacInstance:null,
           filteredMachines:[],
           moduleId:0,
           dbLabs:[],
           lObject:{},
           wH:"",
           creatingServers:false
       }
   },
   computed:{
        ...mapState([
            'loginedUser'
        ]),
   },
   methods:{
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
            axios.post(apiDomain+'/landing/module/labs',{moduleId:Number(moduleId)},{headers:getHeader()})
            .then(response=>{
                this.dbLabs=response.data;
                //alert(JSON.stringify(this.dbLabs));
                if(this.hasRole("STUDENT")){
                    this.lObject=this.dbLabs[0];
                    this.createCurrentLabServer(this.lObject.labId);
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
       },
       createCurrentLabServer(labId){
           this.creatingServers=true;
            axios.post(apiDomain+'/server/createlabserver',{labId:Number(labId)},{headers:getHeader()})
            .then(response=>{
                
            
                let d = response.data;
                let so = {vpc:"",machines:[]};
                so.vpc=d.vpc;
                d.machines.forEach(m=>{
                    so.machines.push({
                        name:m.serverName,
                        ami:m.ami,
                        privateIp:m.ipAddress+"/"+m.ipMask,
                        localIp:m.ipAddress,
                        hasPublicIp:Number(m.hasPublicIp)==1 ? true : false,
                        instanceType:m.instanceType,
                        machine:null,
                        protocol:m.protocol,
                        userName:m.userName,
                        password:m.password,
                        guacKeyboard:null,
                        
                    })
                });
                
                so.tag={
                   "key":"polygon",
                   "value":this.loginedUser.email+"-"+labId,
                }
                this.machines=so;
                this.turnOnMachines(so.tag);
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
        tabClick(index){
            
            if(this.$refs.machines[index].innerHTML.length==0){
                this.setupBanditMachine(this.filteredMachines[index]);
                if(this.guacInstance!=null){

                    this.connectGuacd(this.guacInstance,this.filteredMachines[index]);
                    
                    this.$refs.machines[index].innerHTML="";

                    this.$refs.machines[index].append(this.filteredMachines[index].machine);

                    this.setKeyboard(this.filteredMachines[index].guacKeyboard, this.guacClient);
                }
            }
           
            

        },
        setKeyboard(guacKeyboard,guacInstance){
        
            guacKeyboard.onkeydown = function (keysym) {
                guacInstance.sendKeyEvent(1, keysym);
            };
            
            guacKeyboard.onkeyup = function (keysym) {
                guacInstance.sendKeyEvent(0, keysym);
            };
                
        },

        connect(tag) {
            this.creatingServers=true;
            let fun ;
            this.connection =new WebSocket(webSocket+'/vm/state');
            let cont = this;
            this.connection.onmessage = function(data) {
                console.log(data.data)
                let result = JSON.parse(data.data);
                if(result.machinesUp){
                    cont.guacdIp = result.guacdIp;
                    clearInterval(fun);
                    cont.filteredMachines=cont.machines.machines.filter((f)=>!f.hasPublicIp);
                    cont.creatingServers=false;
                }
            }
            let t = this;
            this.connection.onopen = function(event) {
                fun = setInterval(()=>{
                    let d = tag;// random key and stop
                    t.connection.send(JSON.stringify(d));
                },2000);
            }
        },
        
        turnOnMachines(tag){
            axios.post(backendDomain+'/v1/vms/create',this.machines,{headers:getHeader()})
            .then(response=>{
                
                let r = response.data;
                if(r.success){//eger barlikh machinalar koterilgen jagdaida
                    this.connect(tag);
                }  
            })
            .catch((error) => {
                let errorMsg = vue.i18n.translate("lms.machineTurnOnError");
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'алдаа',
                    autoHideDelay: 5000
                })
            })     
        },
     


        // testRef(){
        //     // this.$refs.machines[0].append("<h1>zaya</h1>")
        //     this.machines.machines.filter((f)=>!f.hasPublicIp).forEach((m,i)=>{
        //         // alert(i);
        //         // alert(m.machine)
        //         //m.machine
                
        //         this.$refs.machines[i].append(m.machine);
        //     });
        // },
        createInstance(){
            // server ip : 13.51.158.185:8080
            var guac_tunnel = new Guacamole.WebSocketTunnel(webSocket+"/vm/stream");
            var guac = new Guacamole.Client(guac_tunnel);
            this.guacTunnel = guac_tunnel;
            this.guacClient = guac;
            
            return guac;
        },
		
		connectGuacd(guac,m){
            
            guac.onerror = function(error) {
                //alert(error);
            };
            //subnet alu kerek //mashinani kotergen kezdegi zatti mindetti turde engizu
            let el = document.querySelector("#terminal");
            let w = el.clientWidth-70;  
            let h = document.body.clientHeight-220;
           
           
            guac.connect("PUBLIC_IP="+this.guacdIp+""+"&LOCAL_IP="+m.localIp+"&HEIGHT="+h+"&WIDTH="+w+"&PROTOCOL="+m.protocol+"&USERNAME="+m.userName+"&PASSWORD="+m.password+"");

            window.onunload = function() {
                guac.disconnect();
            }
            var mouse = new Guacamole.Mouse(guac.getDisplay().getElement());
            mouse.onmousedown = 
            mouse.onmouseup   =
            mouse.onmousemove = function(mouseState) {
                guac.sendMouseState(mouseState);
            };
            
            // Keyboard
            let keyboard = new Guacamole.Keyboard(document);
            //keyboard.listenTo(document);
            m.guacKeyboard = keyboard;
        },
        

       
        displayMachine(guac,m){  
            m.machine=guac.getDisplay().getElement();
        },
        setupBanditMachine(m){
            let BANDITguacdInstance = this.createInstance();
            this.guacInstance = BANDITguacdInstance;
            //alert(BANDITguacdInstance);
            if(BANDITguacdInstance && this.guacdIp !=null){
                
                this.displayMachine(BANDITguacdInstance,m);
                //this.connectGuacd(BANDITguacdInstance,m);
            
            }   
        }
   },
   created(){
        this.moduleId = this.$route.params.moduleId;
        this.listLabs(this.moduleId);
        let h = document.body.clientHeight;
        this.wH=h+"px";
        console.log("all the refs",this.$refs.terminal);

        //this.turnOnMachines();
   },
   watch: {
        $route(to, from) {
            //console.log(to);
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
