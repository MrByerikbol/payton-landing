<template>
    <b-modal id="videoModal" :title="$t('lms.videoList.createVideo')" hide-footer size="lg" @hidden="sysChange">
        <b-form v-on:submit.prevent="createVideo">
            <b-form-row class="mb-3">
                <b-col sm="auto" lg="12">
                    <label for="name">{{$t('lms.videoList.name')}}</label>
                    <b-form-input id="name" class="form-control" v-model="videoForm.name"/>
                </b-col>
                <b-col sm="auto" class="pt-3" lg="12">
                    <label for="description">{{$t('lms.videoList.description')}}</label>
                    <b-form-textarea class="form-control" style="height:100px;"
                    id="description" v-model="videoForm.description" ></b-form-textarea>
                </b-col>
                <b-col sm="auto" lg="12">
                    <label for="videoPath">{{$t('lms.videoList.videoPath')}}</label>
                    <b-form-input id="videoPath" class="form-control" v-model="videoForm.videoPath"/>
                </b-col>

                <b-col sm="auto" class="pt-3" lg="12">
                    <label for="bottomText">{{$t('lms.videoList.bottomText')}}</label>
                    <VueEditor 
                        toolbar="toolbar" class="mb-1" v-model="videoForm.bottomText"></VueEditor>
                </b-col>
                <b-row class="pt-2 text-right">
                    <b-col lg="12" class="text-right">
                        <b-button size="sm" variant="primary" class="mr-2" type="submit">{{$t("lms.add")}}</b-button>
                        <b-button size="sm" variant="danger" @click="clearForm">{{$t("lms.clear")}}</b-button>
                    </b-col>
                </b-row>
            </b-form-row>
        </b-form>
    </b-modal>
</template>
<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import { VueEditor } from 'vue2-quill-editor'
import vue from 'vue';
export default{
    name:"VideoForm",
    components:{VueEditor},
    props:["sysChange"],
    data(){
        return {
            videoForm:{
                name :"",
                description :"",
                video:"",
                bottomText:""
            },
            content: "",
            toolbar: [
                [{ header: [1, 2, 3, 4, 5, 6,  false] }],
                ['bold', 'italic', 'underline','strike'],
                ['image', 'code-block'],
                ['link'],
                [{ 'script': 'sub'}, { 'script': 'super' }],
                [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                ['clean']
            ],
            
        }
    },
    methods: {
        updateVideo(id){
            axios.post(apiDomain+'/video/current',{videoId:id},{headers:getHeader()})
            .then(response=>{
                this.videoForm=response.data;
                this.$bvModal.show('videoModal')    
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'алдаа',
                    autoHideDelay: 5000
                })
            }) 
        },
        createVideo(){
            axios.post(apiDomain+'/video/create',this.videoForm,{headers:getHeader()})
            .then(response=>{
                if(response.data=='success'){
                    this.clearForm();
                    this.sysChange();
                    this.$bvToast.toast(vue.i18n.translate("system.successMsg"), {
                        variant:"success",
                        title: vue.i18n.translate("system.successTitle"),
                        autoHideDelay: 5000
                    })
                }
            })
            .catch(error => {
                alert(error.message);
            })        
            
        },
        clearForm(){
            this.videoForm={
                name :"",
                description :"",
                video:"",
                bottomText:""
            }
        }
    }    
}
</script>
