<template>
<b-modal id="selectCourseModal" :title="$t('lms.selectCourses')"
    hide-footer size="lg" @hidden="sysChange()" @shown="listUserCourse();listCourse();">
    <b-row class="pt-2">
        <b-col lg="12">
            <b-row>
                <b-col lg="12">
                    <b-form v-on:submit.prevent="selectCourse">
                       <b-col sm="auto" md="12">
                            <b-form-group :label="$t('lms.moduleForm.chooseCourses')" v-slot="{ ariaDescribedby }">
                                <b-form-checkbox-group
                                    id="checkbox-group-2"
                                    v-model="userCourses"
                                    :aria-describedby="ariaDescribedby"
                                    name="flavour-2"
                                    stacked
                                    switches
                                >
                                    <b-form-checkbox 
                                        @change="mapCourseToUser(c.courseId)"
                                        v-for="(c,ci) in courses" :key="ci"   
                                        :value="c.courseId">
                                        {{c.courseName}}
                                    </b-form-checkbox>
                                    
                                </b-form-checkbox-group>
                            </b-form-group>
                        </b-col>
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
    name:"SelectCourse",
    props:["reload","selectedUserId"],
    data(){
        return {
            courses:[],
            userCourses:[]
        }
    },
    methods:{
        sysChange(){
            this.reload();
        },
        
        mapCourseToUser(courseId){
            if(Number(courseId)>0 && Number(this.selectedUserId)){
                axios.post(apiDomain+'/course/mapcoursetouser',{courseId:courseId,userId:this.selectedUserId},{headers:getHeader()})
                .then(response=>{
                    if(response.data=="success"){
                        this.$bvToast.toast(vue.i18n.translate("system.successTitle"),{
                            title:vue.i18n.translate("system.successMsg"),
                            autoHideDelay: 5000,
                            variant:"success"
                        })
                        return 
                    }
                    this.$bvToast.toast(vue.i18n.translate("system.errorTitle"),{
                        title:vue.i18n.translate("system.failMsg"),
                        autoHideDelay: 5000,
                        variant:"danger"
                    })
                    return 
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
        listUserCourse(){
            this.userCourses=[];
            axios.post(apiDomain+'/course/usercourselist',{userId:this.selectedUserId},{headers:getHeader()})
            .then(response=>{
                if(response.data!=null){
                    response.data.forEach(d=>{
                        this.userCourses.push(d.courseId);
                    })
                }
                
            })
            .catch(error => {
                alert(error.message);
            })     
        },
        listCourse(){
            axios.post(apiDomain+'/course/courselist',{},{headers:getHeader()})
            .then(response=>{
                this.courses = response.data;
            })
            .catch(error => {
                alert(error.message);
            })     
        }
    }
}
</script>
