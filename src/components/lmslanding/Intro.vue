<template>
    <b-row class="pt-5 pb-4 text-light">
        <b-col lg="6">
            <h2 class="pb-4 text-uppercase font-weight-bolder">Тәжірибемен үйреніңіз</h2>
            <h4>
                LMS жүйесі сізге
                <small class="text-muted"><span class="text-danger">оңай жолмен бағдарламалауды</span> 
                үйренуді және тірі кодтау арқылы</small> өз дағдыларыңызды дәлелдеуді ұсынады
            </h4>
        </b-col> 
        <b-col lg="6">
            <div class="embed-responsive embed-responsive-16by9">
                <!-- https://www.youtube.com/watch?v=o8NPllzkFhE -->
                <iframe class="embed-responsive-item" src="https://www.youtube.com/embed/o8NPllzkFhE?rel=0" allowfullscreen></iframe>
            </div>    
        </b-col>
        <b-col lg="12" >
            <b-col lg="6">
                <b-button  variant="outline-warning" class="text-lowercase">{{$t('lMenu.courses')}}</b-button>    
                <b-button variant="outline-success" class="ml-2 text-lowercase">{{$t('lMenu.freeCourses')}}</b-button>    
            </b-col>

            
        </b-col>

        
        <b-col lg="12" v-for="(c,ci) in courses" :key="ci">
            <b-row class="w-100  border-top-dark my-5 mx-1" style="border-top:1px solid #343a40">
                <b-col lg="12" class="pt-4">
                    <h3 class="text-center text-uppercase font-weight-bolder" style="font-family:sofia-pro,sans-serif !important;">{{c.catName}}</h3>        
                    <p class="text-center py-4"><span class="text-muted text-uppercase">{{c.description}}</span></p>        
                </b-col>    
            </b-row>
            <b-row>
                <b-col lg="6" v-for="(k,ki) in c.courses" :key="ki">
                    
                    <b-card
                        :title="k.courseName"
                         :img-src="'http://localhost:9090/server/image?imagePath='+k.imagePath"
                        img-alt="Image"
                        img-top
                        img-width="100%"
                        img-height=450
                        tag="article"
                        bg-variant="dark"
                        class="mb-2 text-center text-uppercase"
                    >
                        <b-card-text>
                            {{k.description}}
                        </b-card-text>

                        <b-button block href="#"
                            @click="startCourse(k.courseId)" 
                            variant="success" class="text-uppercase">
                            {{$t("lMenu.start")}}
                        </b-button>
                    </b-card>    
                </b-col>
                
            </b-row>    
        </b-col>





        
         <b-col lg="12">
            <b-row class="w-100  border-top-dark my-5 pt-5 mx-2" style="border-top:1px solid #343a40">
                <b-col lg="4" class="pt-5 mx-auto text-center">
                    Copyright © 2022 Polygon LLC
                    Created with  by Sofware team
                </b-col>    
            </b-row>
         </b-col>    
    </b-row>
</template>
<script>

import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
export default {
   name:"Intro",
   data(){
       return {
           courses:[]
       }
   },
   methods: {
       startCourse(courseId){
           window.location.href = "/#/course/"+courseId;
       }
   },

   created(){
        axios.post(apiDomain+'/landing/cats',{},{headers:getHeader()})
        .then(response=>{
            this.courses = response.data;
        })
        .catch(error => {
            alert(error.message);
        })        
   }
}
</script>
