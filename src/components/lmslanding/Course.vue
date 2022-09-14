<template>
    <b-row class="pt-5 pb-4 text-light">
       <b-col lg="12">
           <div class="mt-4">
                <b-card bg-variant="dark" img-width="65%" :img-src="'http://localhost:9090/server/image?imagePath='+course.imagePath"  img-right>
                    <b-card-text>
                        <h4>{{course.courseName}}</h4>
                        {{course.introduction}}
                    </b-card-text>
                </b-card>
            </div>
       </b-col>
       <b-col lg="12">
           <hr style=" border-top: 1px solid #22262f;"/>
       </b-col>
       <b-col lg="4">
            <b-row>
                <b-col lg="12"> 
                    <b-card bg-variant="dark" class="mb-1" v-for="(cm , cmi) in course.modules" :key="cmi">
                        <h5 class="text-uppercase mb-3" style="font-family:cubano,sans-serif !">{{cm.moduleName}}</h5>
                        <b-row class="pb-1" v-for="(l,li) in cm.videos" :key="li+8">
                            <b-col lg="2" class="align-self-center text-right">
                                <div style="font-size: 3rem;" class="pl-3">
                                    <b-icon icon="camera-video" variant="light"  class=" p-2  mt-1"></b-icon>
                                </div>
                            </b-col>
                            <b-col lg="10">
                                <b-list-group>
                                    <b-list-group-item style="background:#2b2b30 !important;"  :href="'/#/course/'+courseId+'/contentview/1/'+l.videoId"  class="flex-column align-items-start shadow-lg">
                                        <div class="d-flex w-100 justify-content-between">
                                            <h5 class="mb-1 mr-auto" style="color:#f8f9fa !important;">{{l.name}}</h5>
                                        </div>
                                        <small class="mb-1" style="color:#f8f9fa !important;">
                                            {{l.description}}
                                        </small>
                                    </b-list-group-item>
                                </b-list-group>
                            </b-col>
                        </b-row>

                        <b-row class="pb-1" v-for="(l,li) in cm.lectures" :key="li">
                            <b-col lg="2" class="align-self-center text-right">
                                <div style="font-size: 3rem;" class="pl-3">
                                    <b-icon icon="book" variant="light"  class=" p-2  mt-1"></b-icon>
                                </div>
                            </b-col>
                            <b-col lg="10">
                                <b-list-group>
                                    <b-list-group-item variant="dark" :href="'/#/course/'+courseId+'/contentview/2/'+l.labId"  
                                        class="flex-column align-items-start">
                                        
                                        <div class="d-flex w-100 justify-content-between">
                                            <h5 class="mb-1 mr-auto">{{l.labName}}</h5>
                                        </div>
                                        <small class="mb-1">
                                            {{l.labText}}
                                        </small>
                                    </b-list-group-item>
                                </b-list-group>
                            </b-col>
                        </b-row>
                
                        <b-row class="pb-1" v-if="cm.labs!=null">
                             

                            <b-col lg="2" class="align-self-center text-right">
                                <div style="font-size: 3rem;" class="pl-3">
                                    <b-icon icon="diagram-3" variant="light"  class=" p-2  mt-1"></b-icon>
                                </div>
                            </b-col>
                            <b-col lg="10">
                                <b-list-group>
                                    <b-list-group-item  style="background:#2b2b30 !important;"  :href="'/#/lab/'+cm.moduleId"  class="flex-column align-items-start shadow-lg">
                                        <div class="d-flex w-100 justify-content-between">
                                            <h5 class="mb-1 mr-auto text-center" style="color:#f8f9fa !important;">LAB</h5>
                                        </div>
                                        <small class="mb-1" style="color:#f8f9fa !important;">
                                            click here to start lab
                                        </small>
                                    </b-list-group-item>
                                </b-list-group>
                            </b-col>
                        </b-row>
                        
                    </b-card>

                   
                </b-col>
            </b-row>
       </b-col>
       <b-col lg="8">
           <router-view></router-view>
       </b-col>
    </b-row>
</template>
<script>


import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
export default {
    name:"Course",
    data(){
       return {
           courseId : 0,


           course:{
               courseId:0
           }
       }
    },
    methods: {
        startLab(moduleId){
            window.location.href = "/#/lab/"+moduleId;
        },
        currentCourse(courseId){
            axios.post(apiDomain+'/landing/currentcourse',{courseId:Number(courseId)},{headers:getHeader()})
            .then(response=>{
                this.course=response.data;
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'error',
                    autoHideDelay: 5000
                })
            }) 
        }
    },
    created(){
        this.courseId = this.$route.params.courseId;
        this.currentCourse(this.courseId);        
    },
    watch: {
        $route(to, from) {
            //console.log(to);
            this.courseId = this.$route.params.courseId;
            this.currentCourse(this.courseId);        
        }
    } 
}
</script>
