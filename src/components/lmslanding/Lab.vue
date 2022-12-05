<template>
    <b-row class="pt-5 pb-4 text-light" id="labContainer">
        <b-col lg="4">
            <b-card bg-variant="dark" class="mb-1" :style="{ 'position':'relative','overflow-y':'auto', 'height':'85vh' }">    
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
                        <div class="w-100 mb-1"  v-for="(l,li) in lObject.details" :key="li">
                           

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
             style="min-height:150px;" 
             spinner-variant="primary"
             spinner-type="grow"
             spinner-small
             rounded="sm">
                <b-card bg-variant="dark" class="mb-1"> 
                    <b-dropdown
                        no-key-nav
                        v-if="filteredMachines[currentTab]"
                        variant="danger"
                        size="sm"
                        
                        style="z-index:999999999999999 "
                        :text="filteredMachines[currentTab].name">
                        <b-dropdown-item 
                         v-for="(m,mi) in filteredMachines" @click="currentTab = mi" :key="mi" >
                            {{ m.name }}
                        </b-dropdown-item>
                    </b-dropdown>
                    <b-button size="sm" variant="outline-success"
                        class="float-right px-5" 
                        @click="stopLab()">
                        STOP  LAB
                    </b-button>
                        
                    <b-tabs content-class="mt-3"
                        v-model="currentTab"
                        no-key-nav
                        nav-class="d-none"
                        @input="tabClick" 
                            
                    >
                        <b-tab  v-for="(m,mi) in filteredMachines" :key="mi" >
                            <center>
                                <div ref="machines" class="w-100" style="position:relative;z-index:1039;"></div> 
                            </center>
                        </b-tab>
                    </b-tabs>   
                </b-card>
                 <template #overlay>
                    <div class="text-center">
                        <b-icon icon="stopwatch" variant="primary" font-scale="3" animation="cylon"></b-icon>
                        <p id="cancel-label" class="text-primary">Please, wait. Your Interactive Range is loading...</p>
                        <b-progress :max="progMaxVal" height="2rem" variant="primary" animated>
                            <b-progress-bar :value="progVal">
                                <span><strong>{{progVal}}%</strong></span>
                            </b-progress-bar>
                        </b-progress>
                    </div>
                </template>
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
        <b-modal id="imgModal" title="Photo Viewer" 
             :header-bg-variant="bgVariant"
             header-text-variant="light"
             :body-bg-variant="bgVariant"
             :body-text-variant="bgVariant"
             :footer-bg-variant="bgVariant"
             :footer-text-variant="bgVariant"
             hide-footer size="xl">
            <center>
                <img :src="selectedImg" style="width:100%;"/>
            </center>
        </b-modal>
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
import {mapState,mapActions} from 'vuex';
export default {
   
   components: {
    CodeEditor, 
    Terminal
      
   },
   name:"Lab",
   data(){
       return {
           currentTab:0,
           showBottom:false,
           code:`sudo docker cp /cal/dt/.  main:/opt/t`,
           //BANDITguacdClass:null,
           BANDITguacdInstance:null,
           machine:null,

           stompClient:null,

           machines:{},
           connection:null,
           guacdIp :null,
           filteredMachines:[],
           moduleId:0,
           dbLabs:[],
           lObject:{},
           wH:"",
           creatingServers:false,
           selectedImg:null,
           bgVariant:"dark",
           currentIndex:-1,
           progVal:0,
           progMaxVal:100,
           progWaitVal:99,
           progInterval:null
       }
   },
   computed:{
        ...mapState([
            'loginedUser'
        ]),
   },
   methods:{
       ...mapActions([
        'logoutSystem'
       ]),
       stopLab(){
            let warn = confirm("Are you sure ?")
            if(warn){
                axios.post(backendDomain+'/v1/vms/delete',{
                    "key": "polygon",
                    "value": this.loginedUser.email+"-*",
                },
                {headers:getHeader()})
                .then(()=>{
                    this.$bvToast.toast("The shutting down requeset is successfully sent .", {
                        title: 'Info',
                        variant:"success",
                        autoHideDelay: 5000
                    })
                })
                .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        title: 'error',
                        autoHideDelay: 5000
                    })
                    //EventBus.$emit("noLogin",2)
                }) 
            }
        },
        stopLabNoConf(){
           
            axios.post(backendDomain+'/v1/vms/delete',{
                "key": "polygon",
                "value": this.loginedUser.email+"-*",
            },
            {headers:getHeader()})
            .then(()=>{
                
                window.localStorage.removeItem("authUser");
                window.localStorage.removeItem("loginedUser");
                window.localStorage.clear();
                this.logoutSystem();
                EventBus.$emit("needReload") ;
                location.reload();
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
                    this.createCurrentLabServer(this.lObject.labId);
                    
                }
                else{
                    EventBus.$emit("noLogin",2)    
                }
            })
            .catch((error) => {
                // //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'error3',
                    autoHideDelay: 5000
                })
                // EventBus.$emit("noLogin",2)
                window.localStorage.removeItem("authUser");
                window.localStorage.removeItem("loginedUser");
                window.localStorage.clear();
                this.logoutSystem();
                EventBus.$emit("needReload")
                this.$router.push({name:'Intro'});
            }) 
       },
       createCurrentLabServer(labId){
            
           this.creatingServers=true;
            axios.post(apiDomain+'/server/createlabserver',{labId:Number(labId)},{headers:getHeader()})
            .then(response=>{
                let cl = this;
                let imgs = document.querySelectorAll('#labTextContainer img');
                imgs.forEach(img => {
                    img.style.cursor="pointer";
                    img.addEventListener('click', (e) => {
                        cl.selectedImg=e.target.src;
                        cl.$bvModal.show("imgModal")
                    });
                });    
            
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
                        guacKeyboard:{},
                        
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
       
        
       
        
		
        
        turnOnMachines(tag){
            axios.post(backendDomain+'/v1/vms/create',this.machines,{headers:getHeader()})
            .then(response=>{
                let r = response.data;
                if(r.success){//eger barlikh machinalar koterilgen jagdaida
                    this.connect(tag);
                    this.progressBar();
                }else{
                    this.$bvToast.toast(r.message, {
                        title: 'error',
                        variant:"danger",
                        autoHideDelay: 5000
                    })
                }  
            })
            .catch((error) => {
                let errorMsg = vue.i18n.translate("lms.machineTurnOnError");
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'error',
                    variant:"danger",
                    autoHideDelay: 10000
                })
            })     
        },
       
        progressBar(){
            let cont = this;
            this.progInterval = 
            window.setInterval(function(){
                // call your function here
                if(cont.progVal<99)
                    cont.progVal++
            }, (240/99)*1000)
        },
        connect(tag) {
            this.creatingServers=true;
            let cont = this;
            let fun ;
            this.connection =new WebSocket(webSocket+'/vm/state');
            this.connection.onmessage = function(data) {
                console.log(data.data)
                let result = JSON.parse(data.data);
                if(result.machinesUp){
                    cont.guacdIp = result.guacdIp;
                    clearInterval(fun);
                    cont.filteredMachines=cont.machines.machines.filter((f)=>!f.hasPublicIp);
                    cont.creatingServers=false;
                    cont.progVal=100;
                    clearInterval(cont.progInterval);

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
		
        connectGuacd(m){
           


            m.guacInstance.onerror = function(error) {
                //alert(error);
            };
            //subnet alu kerek //mashinani kotergen kezdegi zatti mindetti turde engizu
            let el = document.querySelector("#terminal");
            let w = el.clientWidth-70;  
            let h = document.body.clientHeight-220;
            m.guacInstance.connect("PUBLIC_IP="+this.guacdIp+""+"&LOCAL_IP="+m.localIp+"&HEIGHT="+h+"&WIDTH="+w+"&PROTOCOL="+m.protocol+"&USERNAME="+m.userName+"&PASSWORD="+m.password+"");


            window.onunload = function() {
                m.guacInstance.disconnect();
            }
            var mouse = new Guacamole.Mouse(m.guacInstance.getDisplay().getElement());
            mouse.onmousedown = 
            mouse.onmouseup   =
            mouse.onmousemove = function(mouseState) {
                m.guacInstance.sendMouseState(mouseState);
            };

            
        },
        tabClick(index){
            if(this.$refs.machines[index].innerHTML.length==0){
                let dm = this.setupBanditMachine(this.filteredMachines[index]);
                if(dm.guacInstance!=null){
                    this.connectGuacd(dm);
                    this.$refs.machines[index].innerHTML="";
                    this.$refs.machines[index].append(dm.machine);
                }
            }
            this.currentIndex = index;
            let ddd = this;

            ddd.filteredMachines.forEach((d,di)=>{
                if(di!=index){
                    d.hasKeyBoard=false;
                    d.guacKeyboard.onkeydown = function (keysym) {
                        //console.log("already setted ")
                        return true;
                    };    
                    d.guacKeyboard.onkeyup = function (keysym) {
                        //console.log("already setted ")
                        return true;
                    };
                }
                
            })
            if(!ddd.filteredMachines[index].hasKeyBoard){
                ddd.filteredMachines[index].hasKeyBoard=true;
                ddd.filteredMachines[index].guacKeyboard = new Guacamole.Keyboard(document);
                ddd.filteredMachines[index].guacKeyboard.onkeydown = function (keysym) {
                    ddd.filteredMachines[index].guacInstance.sendKeyEvent(1, keysym);
                };
                ddd.filteredMachines[index].guacKeyboard.onkeyup = function (keysym) {
                    ddd.filteredMachines[index].guacInstance.sendKeyEvent(0, keysym);
                };
                ddd.filteredMachines[index].guacInstance.setClipboard = function(data) {
                    // Open stream
                    var stream = ddd.filteredMachines[index].guacInstance.createClipboardStream("text/plain");
                    var writer = new Guacamole.StringWriter(stream);
                    // Send text chunks
                    for (var i=0; i<data.length; i += 4096)
                        writer.sendText(data.substring(i, i+4096));
                    // Close stream
                    writer.sendEnd();

                };
            }
        },
    
      
        setupBanditMachine(m){
            let guac_tunnel = new Guacamole.WebSocketTunnel(webSocket+"/vm/stream");
            m.guacInstance = new Guacamole.Client(guac_tunnel);
            //alert(BANDITguacdInstance);
            if(m.guacInstance && this.guacdIp !=null){
                m.machine=m.guacInstance.getDisplay().getElement();
                return m;
            }
            return null;
               
        },
        outSideMachineClick(){
            let ddd = this;
            ddd.filteredMachines.forEach((d,di)=>{
                if(di!=index){
                    d.hasKeyBoard=false;
                    d.guacKeyboard.onkeydown = function (keysym) {
                        //console.log("on key down ")
                    };    
                    d.guacKeyboard.onkeyup = function (keysym) {
                        //console.log("on key up ")
                    };
                }
                
            })
        },
        pasteGuac(data){
            var stream = this.filteredMachines[this.currentIndex].guacInstance.createClipboardStream("text/plain");
            var writer = new Guacamole.StringWriter(stream);

            // Send text chunks
            for (var i = 0; i < data.length; i += 4096)
            writer.sendText(data.substring(i, i + 4096));

            // Close stream
            writer.sendEnd();
        }
        
        
   },
   mounted(){
        let d = this;
        window.document.addEventListener("keydown", async function(event) {
            if (event.ctrlKey && event.key === "v") {
                const data = await navigator.clipboard.readText();
                await d.pasteGuac(data);
                //alert(data);
                // const stream = d.filteredMachines[d.currentIndex].guacInstance.createClipboardStream("str", "stream");
                // stream.sendBlob(d.utf8_to_b64(data)); // copied text shoulbe encoded to vase64
                // stream.sendEnd();

                
                
            }
            
        });
        window.document.addEventListener('paste', async function(e) {
            const data = await navigator.clipboard.readText();
            await d.pasteGuac(data);
        });
        document.addEventListener("keydown", async function(e) {
            if (e.ctrlKey && e.key === "c") {
                if (window.getSelection){ // all modern browsers and IE9+
                    let selectedText = window.getSelection().toString();
                    d.pasteGuac(selectedText);
                    e.preventDefault();
                }
            }
            e.preventDefault();
        });
        document.addEventListener('copy', function(e) {
            if (window.getSelection){ // all modern browsers and IE9+
                let selectedText = window.getSelection().toString();
                d.pasteGuac(selectedText);
                e.preventDefault();
            }
            
            e.preventDefault();
        });

       

        this.moduleId = this.$route.params.moduleId;
        this.listLabs(this.moduleId);
        let h = document.body.clientHeight;
        this.wH=h+"px";
        console.log("all the refs",this.$refs.terminal);


        let t = this;
        EventBus.$on("logout",()=>{
            t.stopLabNoConf();
           
        })
        
       
   },
   destroyed(){
       this.filteredMachines.forEach(d=>{
           d.guacKeyboard=null;
           if(d.guacInstance){
               d.guacInstance.disconnect();    
           }
       })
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
