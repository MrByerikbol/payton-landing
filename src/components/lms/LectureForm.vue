
<template>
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
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";

export default {
    
    name:"LectureForm",
   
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
                vps:""
            }
        }
    },
    methods:{
        createLab(){
            axios.post(apiDomain+'/lab/create',this.labForm,{headers:getHeader()})
            .then(response=>{
                if(response.data=='success'){
                    this.clearForm();
                }
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        clearForm(){
            this.LabForm = {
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
    }
}
</script>
<style>

</style>
