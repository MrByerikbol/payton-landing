
<template>
     <b-modal id="labModal" :title="$t('lms.labList.createLecture')" hide-footer size="xl" @hidden="sysChange">
        <b-row class="pt-2">
            <b-col lg="12">
                <b-row>
                    <b-col lg="12">
                        <b-form v-on:submit.prevent="createLab">
                            <b-form-row class="mb-3">
                            
                                <b-col sm="auto" md="12">
                                    <label for="labName">{{$t('lms.labList.lectureName')}}</label>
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
                                    <label for="isActive">{{$t('lms.isDefault')}}</label>
                                    <select class="form-control text-center"
                                        id="isActive"
                                        v-model="labForm.isDefault"  
                                    >
                                        <option :value=0>{{$t("lms.courseList.no")}}</option>
                                        <option :value=1>{{$t("lms.courseList.yes")}}</option>
                                    </select>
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
import {apiDomain,getHeader} from "@/config/config";
import vue from 'vue';
export default {
    
    name:"LectureForm",
    props:["reload"],
    data(){
        return {
            labForm:{
                labId :0,
                moduleId:0,
                servers:[] ,
                labName:"",
                labText:"",
                labEmbbeded:"",
                isActive:1 ,
                scormFile:'',
                isLecture:1,
                vps:"",
                isDefault:0
            }
        }
    },
    methods:{
        sysChange(){
            this.reload();
            this.clearForm();
        },
        updateLecture(labId){
            axios.post(apiDomain+'/lab/current',{labId:labId},{headers:getHeader()})
            .then(response=>{
                let l = response.data;
                this.labForm.labId = l.labId;
                this.labForm.labName = l.labName;
                this.labForm.labText=l.labText;
                this.labForm.isDefault=l.isDefault;
                this.$bvModal.show("labModal");
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        createLab(){
            
            axios.post(apiDomain+'/lab/create',this.labForm,{headers:getHeader()})
            .then(response=>{
                if(response.data=='success'){
                    this.$bvToast.toast(vue.i18n.translate("system.successMsg"), {
                        variant:"success",
                        title: vue.i18n.translate("system.successTitle"),
                        autoHideDelay: 5000
                    })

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
                isLecture:1,
                vps:"",
                isDefault :0
            }
        },
    }   
}
</script>
<style>

</style>
