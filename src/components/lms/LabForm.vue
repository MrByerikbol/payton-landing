<template>
    <b-modal id="labModal" :title="$t('lms.labList.createLab')" hide-footer size="xl" @hidden="sysChange">
        <b-row class="pt-2">
            <b-col lg="12">
                <b-row>
                    <b-col lg="12">
                        <b-form v-on:submit.prevent="createLab">
                            <!-- <b-form-row class="mb-3">
                                <b-col sm="auto" md="12">
                                    <label for="vps">VPS</label>
                                    <b-form-input
                                        id="vps"
                                        v-model="labForm.vps"
                                        required
                                    ></b-form-input>
                            </b-col> -->
                            <b-col sm="auto" md="12">
                                    <label for="labName">{{$t('lms.labList.labName')}}</label>
                                    <b-form-input
                                        id="labName"
                                        v-model="labForm.labName"
                                        required
                                    ></b-form-input>
                                </b-col>

                                <b-col sm="auto" md="12">
                                    <label for="labText">{{$t('lms.courseList.description')}}</label>
                                    <b-form-textarea
                                        id="vps"
                                        v-model="labForm.labText"
                                        required
                                    ></b-form-textarea>

                                </b-col>
                                <b-col sm="auto" md="12">
                                    <b-form-group :label="$t('lms.labList.chooseServers')" v-slot="{ ariaDescribedby }">
                                        <b-form-checkbox-group
                                            id="checkbox-group-2"
                                            v-model="labForm.servers"
                                            :aria-describedby="ariaDescribedby"
                                            name="flavour-2"
                                            stacked
                                            switches
                                        >
                                            <b-form-checkbox 
                                                @change="addOrRemoveServer(c.serverId)"
                                                v-for="(c,ci) in servers" :key="ci"   
                                                :value="c.serverId">{{c.serverName + '('+c.ipAddress+')'}}
                                            </b-form-checkbox>
                                        </b-form-checkbox-group>
                                    </b-form-group>
                                </b-col>
                                
                                
                                <b-row class="pt-2 text-right">
                                    <b-col lg="12" class="text-right">
                                        <b-button size="sm" variant="primary" class="mr-2" type="submit">{{$t("lms.add")}}</b-button>
                                        <b-button size="sm" variant="danger" @click="clearForm">{{$t("lms.clear")}}</b-button>
                                    </b-col>
                                </b-row>
                            </b-form-row>
                        </b-form>
                    </b-col>
                </b-row>
        </b-col>
        
        </b-row>
    </b-modal>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader,getMultipartHeader} from "@/config/config";
import vue from 'vue';
export default {
    
    name:"LabForm",
    props:["reload"],
    data(){
        return {
            servers:[],
            modules:[],

            labForm:{
                labId :0,
                moduleId:0,
                servers:[] ,
                labName:"",
                labText:"",
                labEmbbeded:"",
                isActive:1 ,
                scormFile:'',
                isLecture:0,
                vps:""
            },
            labComps:[],

            content: "<h1>Some initial content</h1>",
            customToolbar: [
                "bold",
                "italic",
                "blockquote",
                "clean",
                "code-block",
                { list: "ordered" },
                { list: "bullet" },
                { align: "" },
                { 'font': [] },
                { align: "center" },
                { align: "right" },
                { 'color': [] }, { 'background': [] },
                
                { 'indent': '-1'}, { 'indent': '+1' },
                { 'size': ['small', false, 'large', 'huge'] },
                { 'header': [1, 2, 3, 4, 5, 6, false] }
            ],
        }
    },
    methods:{
        sysChange(){
            this.reload();
            this.clearForm();
        },
        delComp(i){
            this.labComps.splice(i,1)
        },
        addLabComps(p){
            this.labComps.push({type:p});
        },
        addOrRemoveServer(serverId){
            if(this.labForm.labId>0 && serverId>0){
                axios.post(apiDomain+'/lab/addlabs_server',{labId:this.labForm.labId,serverId:serverId},{headers:getHeader()})
                .then(()=>{})
                .catch(error => {
                    alert(error.message);
                })        
            }
        },
        updateLab(labId){
            axios.post(apiDomain+'/lab/current',{labId:labId},{headers:getHeader()})
            .then(response=>{
                let dbServers = response.data.servers!=null ? response.data.servers : [];
                this.labForm = response.data;
                this.labForm.servers = [];
                dbServers.forEach(s=>{
                    this.labForm.servers.push(s.serverId)
                });
                this.$bvModal.show("labModal");
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        createLab(){
            let pServers = [];
            this.labForm.servers.forEach(s=>{
                pServers.push({"serverId":s})
            });
            this.labForm.servers=pServers;
          
            axios.post(apiDomain+'/lab/create',this.labForm,{headers:getHeader()})
            .then(res=>{
                if(res.data=='success'){
                    this.$bvModal.hide("labModal");
                    this.$bvToast.toast(vue.i18n.translate("system.successMsg"), {
                        variant:"success",
                        title: vue.i18n.translate("system.successTitle"),
                        autoHideDelay: 5000
                    });
                    this.$bvModal.hide("labModal");
                }
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        clearForm(){
            this.labForm = {
                labId :0,
                moduleId:0,
                servers:[] ,
                labName:"",
                labText:"",
                labEmbbeded:"",
                isActive:1 ,
                scormFile:'',
                vps:""
            }
        },
        serverList(){
            axios.post(apiDomain+'/server/listall',{},{headers:getHeader()})
            .then(response=>{
                this.servers = response.data;
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        moduleList(){
            axios.post(apiDomain+'/course/listallmodule',{},{headers:getHeader()})
            .then(response=>{
                this.modules = response.data;
            })
            .catch(error => {
                alert(error.message);
            })        
        },
         handleFileUpload(){
            this.labForm.scormFile = this.$refs.scormFile.files[0];
        }
    },
    created: function(){
        this.serverList();
        this.moduleList();
    }
}
</script>
<style>

</style>
