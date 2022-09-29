<template>
<b-modal id="serverModal" :title="$t('lms.serverList.createServer')" hide-footer size="xl" @hidden="sysChange">
    <b-row class="pt-2">
        <b-col lg="12">
            <!-- <h3>
                <span class="bd-content-title">
                    {{$t('lms.courseList.courseList')}}
                </span>
            </h3> -->
            <b-row>
                <b-col lg="12">
                    <b-form v-on:submit.prevent="createServer" >
                        <b-form-row class="mb-3">
                            <b-col sm="auto" md="4">
                                <label for="serverName">{{$t('lms.serverList.serverName')}}</label>
                                <b-form-input
                                    id="serverName"
                                    v-model="serverForm.serverName"
                                    required
                                ></b-form-input>
                            </b-col>
                            <b-col sm="auto" md="4">
                                <label for="ipAddress">{{$t('lms.serverList.ipAddress')}}</label>
                                <b-form-input
                                    id="ipAddress"
                                    v-model="serverForm.ipAddress"
                                    required
                                ></b-form-input>
                            </b-col>
                            <b-col sm="auto" md="4">
                                <label for="isActive">{{$t('lms.courseList.status')}}</label>
                                <select class="form-control text-center"
                                    id="isActive"
                                    v-model="serverForm.isActive"  
                                >
                                    <option :value=1>{{$t("lms.courseList.active")}}</option>
                                    <option :value=0>{{$t("lms.courseList.inActive")}}</option>
                                </select>
                            </b-col>




                           

                            <b-col sm="auto" md="3">
                                <label for="userName">{{$t('lms.serverList.userName')}}</label>
                                <b-form-input
                                    id="userName"
                                    v-model="serverForm.userName"
                                    required
                                ></b-form-input>
                            </b-col>

                            <b-col sm="auto" md="3">
                                <label for="password">{{$t('lms.serverList.password')}}</label>
                                <b-form-input
                                    id="password"
                                    v-model="serverForm.password"
                                    required
                                ></b-form-input>
                            </b-col>

                            <b-col sm="auto" md="3">
                                <label for="protocol">{{$t('lms.serverList.protocol')}}</label>
                                <select class="form-control" id="protocol" v-model="serverForm.protocol">
                                    <option value="SSH">SSH</option>
                                    <option value="RDP">RDP</option>
                                </select>
                            </b-col>


                             <b-col sm="auto" md="3">
                                <label for="hasPublicIp">{{$t('lms.serverList.hasPublicIp')}}</label>
                                <select class="form-control"
                                    id="hasPublicIp"
                                    v-model="serverForm.hasPublicIp"
                                    required
                                >
                                    <option :value=0>{{$t("lms.courseList.no")}}</option>
                                    <option :value=1>{{$t("lms.courseList.yes")}}</option>
                                </select>
                            </b-col>

                            <b-col sm="auto" md="3">
                                <label for="ami">VPS</label>
                                <b-form-input
                                    id="vps"
                                    v-model="serverForm.vps"
                                    required
                                ></b-form-input>
                            </b-col>

                            <b-col sm="auto" md="3">
                                <label for="ami">{{$t('lms.serverList.ami')}}</label>
                                <b-form-input
                                    id="ami"
                                    v-model="serverForm.ami"
                                    required
                                ></b-form-input>
                            </b-col>
                            <b-col sm="auto" md="3">
                                <label for="ipMask">{{$t('lms.serverList.ipMask')}}</label>
                                <b-form-input
                                    id="ipMask"
                                    v-model="serverForm.ipMask"
                                    required
                                ></b-form-input>
                            </b-col>

                            <b-col sm="auto" md="3">
                                <label for="instanceType">{{$t('lms.serverList.instanceType')}}</label>
                                <b-form-input
                                    id="instanceType"
                                    v-model="serverForm.instanceType"
                                    required
                                ></b-form-input>
                            </b-col>
                            
                            <b-col sm="auto" md="12">
                                <label for="description">{{$t('lms.serverList.description')}}</label>
                                <b-form-textarea
                                    id="description"
                                    v-model="serverForm.description"
                                    required
                                ></b-form-textarea>
                            </b-col>
                            <b-col sm="auto" md="12">
                                <label for="serverImage">{{$t('lms.serverList.imagePath')}}</label>

                                 <!-- <b-form-file
                                    id="file" ref="file"
                                    placeholder="Choose a image"
                                    browse-text="Select file"
                                    drop-placeholder="Drag file here..."
                                    class="mb-1"
                                    @change="handleFileUpload()"
                                ></b-form-file> -->
                                <input type="file" id="file" ref="file" v-on:change="handleFileUpload()"/>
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

export default {
    name:"Server",
    props:["reload"],
    data(){
        return {
            serverForm:{
                serverId :0,
                serverName:"",
                description:"",
                isActive:1,
                serverImage:"",
                ipAddress:"",
                ipMask:"",
                ami:"",
                hasPublicIp:0,
                instanceType:"",
                userName:"",
                password:"",
                protocol:"",
                vps:""
            }
        }
    },
    methods:{
        sysChange(){
            this.reload();
            this.clearForm();
        },
        currentServer(Id){
            if(Id>0){
                axios.post(apiDomain+'/server/current',{serverId:Id},{headers:getHeader()})
                .then(response=>{
                    this.serverForm=response.data;
                    this.$bvModal.show('serverModal')    
                })
                .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        title: 'алдаа',
                        autoHideDelay: 5000
                    })
                }) 
            }
        },
        createServer(){
            let formData = new FormData();
            formData.append("serverJSON",JSON.stringify(this.serverForm));
            formData.append("serverImage",this.serverForm.serverImage);
            axios.post(apiDomain+'/server/create',formData,{headers:getMultipartHeader()})
            .then(response=>{
                if(response.data=='success'){
                    this.clearForm();
                    this.sysChange();
                }
            })
            .catch(error => {
                alert(error.message);
            })
        },
        clearForm(){
            this.serverForm={
                serverId :0,
                serverName:"",
                description:"",
                isActive:1,
                serverImage:"",
                ipAddress:"",
                ipMask:"",
                ami:"",
                hasPublicIp:0,
                insanceType:"",
                userName:"",
                password:"",
                protocol:"",
                vps:""
            }
        },
        handleFileUpload(){
            this.serverForm.serverImage = this.$refs.file.files[0];
        }
    }
}
</script>
