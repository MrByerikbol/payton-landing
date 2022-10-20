<template>
    <b-row class="pt-4">
        <b-col lg="12">
            <b-row class="font-weight-bold pb-3 ">
                <b-col lg="1" class="text-center">
                    ORDER
                </b-col>
                <b-col lg="3" >
                COMPONENT
                </b-col>
                <b-col lg="6">
                    DESCRIPTION
                </b-col>

                <b-col lg="2">
                    SORT
                </b-col>
                <b-col lg="12"><hr></b-col>
            </b-row>
            <b-row v-for="(m,mi) in mixedComps" :key="mi">
                <b-col lg="1" class="text-center">
                    {{mi+1}}
                </b-col>
                <b-col lg="3" >
                    <b-icon icon="diagram-3"
                        scale="1.4"
                        v-if="m.compType==0"
                        variant="info"  class="mr-2">
                     </b-icon>
                     <b-icon icon="book"
                        scale="1.4"
                        v-if="m.compType==1"
                        variant="info"  class="mr-2">
                     </b-icon>
                     <b-icon icon="camera-video"
                        scale="1.4"
                        v-if="m.compType==3"
                        variant="info"  class="mr-2">
                     </b-icon>
                     
                    {{m.compName}}
                </b-col>
                <b-col lg="6">
                    {{m.description}}
                </b-col>

                 <b-col lg="2">
                    <b-icon-arrow-bar-up variant="primary" class="mr-1" @click="upOrDownComp(m.orderIndex,1)" style="cursor:pointer"></b-icon-arrow-bar-up >
                    <b-icon-arrow-bar-down variant="danger" style="cursor:pointer"  @click="upOrDownComp(m.orderIndex,0)"></b-icon-arrow-bar-down> 
                </b-col>
               
                
                <b-col lg="12"><hr></b-col>
            </b-row>
        </b-col>
    </b-row>
</template>
<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
export default {
    name:"ModuleMixedComps",
    props:["moduleId"],
    data(){
        return {
            mixedComps:[]
        }
    },
    methods:{
        upOrDownComp(orderIndex,isInc){
            alert(isInc);
            axios.post(apiDomain+'/ordermanagement/sortcomps',{moduleId:this.moduleId,orderIndex:orderIndex,isInc:isInc},{headers:getHeader()})
            .then(()=>{
                this.moduleMixedComps(this.moduleId);
            })
            .catch(error => {
                alert(error.message);
            })        
        },
        moduleMixedComps(moduleId){
            axios.post(apiDomain+'/ordermanagement/mixedcomps',{moduleId:moduleId},{headers:getHeader()})
            .then(response=>{
                let r = response.data;
                this.mixedComps=r;
            })
            .catch(error => {
                alert(error.message);
            })        
        }
    },
    created(){
        axios.post(apiDomain+'/ordermanagement/buildobjects',{moduleId:this.moduleId},{headers:getHeader()})
        .then(response=>{
            let r = response.data;
            if(r=="success"){
                this.moduleMixedComps(this.moduleId)
            }
        })
        .catch(error => {
            alert(error.message);
        })        
    }
}
</script>
