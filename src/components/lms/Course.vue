<template>
    <b-row class="pt-2">
        <b-col lg="12">
            <b-row>
                <b-col lg="12">
                    <b-form v-on:submit.prevent="createCourse">
                        <b-form-row class="mb-3">
                            <b-col sm="auto" md="12">
                                <b-form-group :label="$t('lms.chooseCats')" v-slot="{ ariaDescribedby }">
                                    <b-form-checkbox-group
                                        id="checkbox-group-2"
                                        v-model="courseForm.cats"
                                        :aria-describedby="ariaDescribedby"
                                        name="flavour-2"
                                        stacked
                                        switches
                                    >
                                        <b-form-checkbox 
                                        
                                        v-for="(c,ci) in cats" :key="ci"   
                                        :value="c">{{c.catName}}</b-form-checkbox>
                                    </b-form-checkbox-group>
                                </b-form-group>
                            </b-col>
                            <b-col sm="auto" md="12">
                                <label for="courseName">{{$t('lms.courseList.courseName')}}</label>
                                <b-form-input
                                    id="courseName"
                                    v-model="courseForm.courseName"
                                    required
                                ></b-form-input>
                            </b-col>

                            <b-col sm="auto" md="12">
                                <label for="description">{{$t('lms.courseList.description')}}</label>
                                <b-form-input
                                    id="description"
                                    v-model="courseForm.description"
                                    required
                                ></b-form-input>
                            </b-col>
                            <b-col sm="auto" md="12">
                                <label for="introduction">{{$t('lms.courseList.introduction')}}</label>
                                <b-form-textarea
                                    id="introduction"
                                    v-model="courseForm.introduction"
                                    required
                                ></b-form-textarea>
                            </b-col>

                            <b-col sm="auto" md="12">
                                <label for="isActive">{{$t('lms.courseList.status')}}</label>
                                <select class="form-control text-center"
                                    id="isActive"
                                    v-model="courseForm.isActive"  
                                >
                                    <option :value=1>{{$t("lms.courseList.active")}}</option>
                                    <option :value=0>{{$t("lms.courseList.inActive")}}</option>
                                </select>
                            </b-col>
                            <b-col sm="auto" md="12">
                                <label for="isFree">{{$t('lms.courseList.isFree')}}</label>
                                <select class="form-control text-center"
                                    id="isFree"
                                    v-model="courseForm.isFree"  
                                >
                                    <option :value=0>{{$t("lms.courseList.no")}}</option>
                                    <option :value=1>{{$t("lms.courseList.yes")}}</option>
                                    
                                </select>
                            </b-col>
                            <b-col lg="12">
                                <b-row class="pt-3">
                                    <b-col sm="auto" md="4">
                                        <b-form-file
                                            multiple
                                            v-model="courseForm.image"
                                            :state="Boolean(courseForm.image)"
                                            :placeholder="$t('lms.courseForm.chooseFile')"
                                            drop-placeholder="$t('lms.courseForm.dropFile')"
                                            @input="selectFile"
                                            ref="courseImage"
                                        ></b-form-file>


                                    </b-col>
                                    <b-col sm="auto" md="8">
                                        <b-img :src="filePreview" fluid  v-if="filePreview!=null"></b-img>
                                    </b-col>
                                </b-row>
                            </b-col>

                            
                            <b-row class="pt-2 text-right">
                                <b-col lg="12" class="text-right">
                                    <b-button size="sm" variant="primary" class="mr-2" type="submit">{{$t("lms.add")}}</b-button>
                                    <b-button size="sm" variant="danger" @click="clearForm">{{$t("lms.clear")}}</b-button>
                                </b-col>
                            </b-row>
                        </b-form-row>
                    </b-form>

                     <b-modal id="builderModal" :title="$t('lms.courseList.buildIntro')" hide-footer size="xl">
                        <LabBuilder :labId="labId" :courseId="courseId"></LabBuilder>
                    </b-modal>
                </b-col>
            </b-row>
      </b-col>
      <b-col lg="12">
          <b-row class="pb-3">
              <b-col lg="12" class="text-right text-uppercase ">{{$t('lms.courseList.courseCount') + ': '}}{{courses.length}}</b-col>
          </b-row>
          <b-row>
              <b-col lg="3" class="text-uppercase font-weight-bold">{{$t('lms.courseList.courseName')}}</b-col>
              
              <b-col lg="2" class="text-uppercase text-center font-weight-bold">COMP</b-col>
              <b-col lg="2" class="text-uppercase font-weight-bold">LOGO</b-col>
              <b-col lg="2" class="text-uppercase text-center font-weight-bold">{{$t('lms.courseList.moduleCount')}}</b-col>

              <b-col lg="2" class="text-uppercase text-center font-weight-bold">{{$t('lms.courseList.studentCount')}}</b-col>
              <b-col lg="1" class="text-uppercase text-center font-weight-bold">{{$t('lms.courseList.delete')}}</b-col>
            
          </b-row>
          <hr/>
          <b-row v-for="(c,ci) in courses" class="text-uppercase text-primary pb-1" :key="ci" style="cursor:pointer"
             @dblclick="currentCourse(c.courseId)">
              <b-col lg="3">{{c.courseName}}</b-col>
              <b-col lg="2" class="text-danger text-center font-italic">
                  <!-- {{c.isActive==1 ? $t("lms.courseList.active") : $t("lms.courseList.inActive")}} -->
                  <a href="javascript:void(0)"><b-icon-briefcase @click="addComp(c.courseId)" variant="danger"></b-icon-briefcase></a>    
              </b-col>
              <b-col lg="2" class="text-danger  font-italic">
                <b-img-lazy 
                    width=200
                    rounded
                    :src="''+fileServer()+'/server/image?imagePath='+c.imagePath"
                ></b-img-lazy>    
              </b-col>  
              <b-col lg="2" class="text-center">{{c.moduleCount}}</b-col>
              <b-col lg="2" class="text-center">{{c.studentCount}}</b-col>
              <b-col lg="1" class="text-center"> <b-icon-trash @click="delCourse(c)" variant="danger"></b-icon-trash> </b-col>
          </b-row>
      </b-col>
    </b-row>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader,getMultipartHeader} from "@/config/config";
import LabBuilder from '@/components/lms/LabBuilder.vue'
import vue from 'vue';
export default {
    name:"Course",
    props:["parentCourse"],
    components:{
        LabBuilder
    },
    data(){
        return {
            courses:[],
            cats:[],
            courseForm:{
                courseId :0,
                courseName:"",
                isActive:1,
                isFree:0,
                image:null, 
                cats:[],
                description:"",
                introduction:""
            },
            filePreview:null,
            labId :0,
            courseId:0
        }

    },
    methods:{
        addComp(courseId){
            this.courseId = courseId;
            this.$bvModal.show("builderModal");
        },
        fileServer(){
            return apiDomain;
        },
        delCourse(c){
            let warn = confirm(vue.i18n.translate("system.confirmMsg"));
            if (warn){
                axios.post(apiDomain+'/course/delete',c,{headers:getHeader()})
                .then(()=>{
                    this.courseList();
                })
                .catch(error => {
                    alert(error.message);
                })        
            }
        },
        chooseFile(){
            console.info(this.$refs.fileInput)
            this.$refs.fileInput.change()
        },
        selectFile(){
            let imgFile = this.courseForm.image;
            
            if (imgFile && imgFile[0]) {
              let reader = new FileReader
              reader.onload = e => {
                this.filePreview = e.target.result
              }

              reader.readAsDataURL(imgFile[0])
              this.$emit('fileInput', imgFile[0])

            }
        },
        currentCourse(courseId){
             axios.post(apiDomain+'/course/currentcourse',{"courseId":courseId},{headers:getHeader()})
            .then(response=>{
                this.courseForm = response.data;

                if(this.courseForm.cats==null){
                    this.courseForm.cats=[];
                }
                if(this.courseForm.cats){    
                    if(this.courseForm.cats.length==0){
                        this.courseForm.cats=[];
                    }
                }else{
                    this.courseForm.cats=[];
                }
                this.filePreview = response.data.imagePath.length> 0 ?  ""+this.fileServer()+"/server/image?imagePath="+response.data.imagePath+"" : null;
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        createCourse(){
            if(this.courseForm.cats.length==0){
                this.$bvToast.toast(vue.i18n.translate("lms.chooseCats"), {
                    title: vue.i18n.translate("system.errorTitle"),
                    autoHideDelay: 5000,
                    variant:"danger"
                })
                return ;
            }
            if(this.filePreview!=null ){ // now it will post

                
                let courseImage = this.$refs.courseImage.files[0];
                let formData = new FormData();
                formData.append("courseJSON",JSON.stringify(this.courseForm));
                formData.append("courseImage",courseImage);

                axios.post(apiDomain+'/course/createcourse',formData,{headers:getMultipartHeader()})
                .then(response=>{
                    if(response.data=='success'){
                        this.clearForm();
                        this.courseList();
                    }
                })
                .catch(error => {
                    alert(error.message);
                })
            }else{
                this.$bvToast.toast(vue.i18n.translate("lms.chooseImage"), {
                    title: vue.i18n.translate("system.errorTitle"),
                    autoHideDelay: 5000,
                    variant:"danger"
                })
            }
            // axios.post(apiDomain+'/course/createcourse',this.courseForm,{headers:getHeader()})
            // .then(response=>{
            //     if(response.data=='success'){
            //         this.courseList();
            //         this.parentCourse();//ote teris solution
            //         this.clearForm();
            //     }
            // })
            // .catch(error => {
            //     alert(error.message);
            // })        

        },
        clearForm(){
            this.courseForm = {
                courseId :0,
                courseName:"",
                isActive:1,
                isFree:0,    
                image:null,
                description:"",
                cats:[],
                introduction:""
                
            },
            this.filePreview=null 
        },
        courseList(){
            axios.post(apiDomain+'/course/courselist',{},{headers:getHeader()})
            .then(response=>{
                
                this.courses = response.data==null ? [] : response.data;
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        catList(){
            axios.post(apiDomain+'/cat/listall',{},{headers:getHeader()})
            .then(response=>{
                
                this.cats = response.data==null ? [] : response.data;
            })
            .catch(error => {
                alert(error.message);
            })        
        }
    },
    created: function(){
        this.courseList();
        this.catList();
    }
}
</script>


