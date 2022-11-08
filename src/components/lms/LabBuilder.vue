<template>
    <b-row class="pt-2">
        <b-col lg="12">
            <b-row>
                <b-col class="text-right" lg="12">
                     <p class="h5 mb-2">
                         <b-icon-eye size="lg" variant="primary" @click="preview"></b-icon-eye>
                     </p>
                 
                </b-col>
                <b-col lg="12">
                    
                    <b-row v-for="(l,li) in dbComps" :key="li">
                        <b-col lg="1">
                            {{li+1}}.
                        </b-col>
                        <b-col class="text-uppercase text-primary">
                            {{
                                l.compType==1 ? $t("lms.image") :
                                l.compType==2 ? $t("lms.text") : 
                                l.compType==3 ? $t("lms.video") :
                                l.compType==4 ? $t("lms.scorm") 
                                : $t("lms.command")
                            }}
                        </b-col>
                        
                        <b-col lg="1">
                            <b-icon-arrow-bar-up variant="primary" @click="upOrDownComp(l.orderId,1)" style="cursor:pointer"></b-icon-arrow-bar-up >
                        </b-col>
                        <b-col lg="1">
                           <b-icon-arrow-bar-down variant="danger" style="cursor:pointer"  @click="upOrDownComp(l.orderId,0)"></b-icon-arrow-bar-down> 
                        </b-col>
                        <b-col lg="1" class="text-right">
                            <b-icon-pencil variant="primary" class="mr-1" style="cursor:pointer" @click="updateComp(li)" ></b-icon-pencil>
                            <b-icon-trash variant="danger" style="cursor:pointer" @click="delDbComp(l.compId)" ></b-icon-trash> 
                            
                        </b-col>
                    </b-row>
                    <b-form v-on:submit.prevent="createLab">
                        <b-form-row class="mb-3">
                            
                            <b-col lg="12" class="py-2">

                                <b-button size="sm" variant="outline-primary" class="mr-1" @click="addLabComps(1)">ADD IMAGE</b-button>
                                <b-button size="sm" variant="success" class="mr-1" @click="addLabComps(2)">ADD TEXT</b-button>
                                <b-button size="sm" variant="outline-danger" class="mr-1" @click="addLabComps(3)">ADD VIDEO</b-button>
                                <b-button size="sm" variant="warning" class="mr-1" @click="addLabComps(4)">ADD SCORM</b-button>
                                <b-button size="sm" variant="outline-info" class="mr-1" @click="addLabComps(5)">ADD COMMAND</b-button>

                            </b-col>

                            <b-col sm="auto" lg="12" v-for="(c,ci) in labComps" :key="ci">
                                <b-form-file
                                    v-if="c.compType==4"
                                    v-model="c.scorm"
                                    :state="Boolean(c.scorm)"
                                    ref="scorm"
                                    placeholder="Choose a scorm file"
                                    browse-text="Select file"
                                    drop-placeholder="Drag file here..."
                                    class="mb-1"
                                ></b-form-file>
                                <b-form-file
                                    v-if="c.compType==1"
                                    v-model="c.image"
                                    ref="image"
                                    :state="Boolean(c.image)"
                                    placeholder="Choose a image"
                                    browse-text="Select file"
                                    drop-placeholder="Drag file here..."
                                    class="mb-1"
                                ></b-form-file>
                                <b-row v-if="c.compType==2" > 
                                    <b-col lg="12" style="z-index:99999999999999999999999999999999999;" >
                                        <!-- <VueEditor toolbar="toolbar" class="mb-1"   v-model="c.description"></VueEditor> -->
                                        
                                         <quill-editor
                                            v-model="c.description"
                                            :options="editorOption"
                                            
                                        />
                                    </b-col>
                                    <!-- <b-col lg="7" :style="{ 'position':'relative','overflow-y':'auto', 'height':'500px' }"> 
                                        <div class="ql-container ql-editor ql-bubble bg-dark" style="color:white !important;" >
                                            <LabPreview :labId="labId" :courseId="courseId"></LabPreview>
                                            <div class="w-100 custom-pre" v-html="c.description"></div>    
                                        </div>
                                    </b-col> -->
                                </b-row>
                                <textarea class="mb-1 form-control" v-if="c.compType==5"  v-model="c.description"></textarea>
                                <input class="mb-1 form-control" 
                                    v-if="c.compType==3" v-model="c.description" placeholder="Please enter embedded code"/>

                                <div class="w-100 text-right">
                                    <b-icon-trash variant="danger" v-model="c.trash" @click="delComp(ci)"></b-icon-trash>
                                </div>
                            </b-col>
                            <b-row class="pt-2 text-right">
                                <b-col lg="12" class="text-right" v-if="labComps.length>0">
                                    <b-button size="sm" variant="primary" class="mr-2" type="submit">{{$t("lms.add")}}</b-button>
                                    <b-button size="sm" variant="danger" @click="clearForm">{{$t("lms.clear")}}</b-button>
                                </b-col>
                            </b-row>
                        </b-form-row>
                    </b-form>
                </b-col>
            </b-row>
      </b-col>
      <b-modal id="labPreview" :title="$t('lms.labPreview')" hide-footer size="lg" class="ql-editor">
          <LabPreview :labId="labId" :courseId="courseId" :index="dbIndex" :description="desc"></LabPreview>
      </b-modal>
    </b-row>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader,getMultipartHeader} from "@/config/config";

import { quillEditor, Quill } from "vue-quill-editor";
import ImageEdit from "quill-image-edit-module";

import "quill/dist/quill.core.css";
// import "quill/dist/quill.snow.css";
import "quill/dist/quill.bubble.css";

Quill.register("modules/imageEdit", ImageEdit);

import  LabPreview  from '@/components/lms/LabPreview'

import vue from "vue"
export default {
    name:"LabBuilder",
    props:["labId","courseId"],

    components:{
        // VueEditor,
        quillEditor,
        LabPreview
    },
    data(){
        return {
           
            dbComps:[],
            labComps:[],

            content: "",
            dbIndex:-1,
            desc:"",
            editorOption: {
                syntax: true,
                theme:"bubble",
                scrollingContainer: "#scrolling-container",
                modules: {
                    clipboard: {
                        matchVisual: false
                    },
                    toolbar:[
                        ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
                        ['blockquote', 'code-block','image',,"video"],

                        [{ 'header': 1 }, { 'header': 2 }],               // custom button values
                        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                        [{ 'script': 'sub'}, { 'script': 'super' }],      // superscript/subscript
                        [{ 'indent': '-1'}, { 'indent': '+1' }],          // outdent/indent
                        [{ 'direction': 'rtl' }],                         // text direction

                        [{ 'size': ['small', false, 'large', 'huge'] }],  // custom dropdown
                        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],

                        [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme
                        [{ 'font': [] }],
                        [{ 'align': [] }],

                        ['clean']                                         // remove formatting button
                    ],
                    imageEdit: {
                        modules: ["Resize", "DisplaySize","Toolbar", "Delete"],
                    },
                },
            },
           
        }
    },
    methods:{
        updateComp(index){
            this.labComps=[];
            this.labComps.push(this.dbComps[index]);
            //alert("me");
            const selection = window.getSelection();
            //alert()


    //         document.querySelectorAll(".ql-picker-item").forEach(tool => {
    //   tool.addEventListener("click", function(event) {
    //       alert("hj");
    //     event.preventDefault();
    //     event.stopPropagation();
    //   });
    // });
        },
        clearForm(){
            this.labComps = [];
        },
        preview(){
            this.$bvModal.show("labPreview");
        },
        delComp(i){
            this.labComps.splice(i,1)
        },
        addLabComps(p){
            this.labComps=[];
            this.labComps.push({compType:p});

        },
        createLab(){
           
            if(this.labComps.length>0){
                let comp = this.labComps[0];
                let formData = new FormData();
                formData.append("labId",this.labId);
                formData.append("courseId",this.courseId);
                formData.append("compType",comp.compType);
                if(comp.type == 1){//image
                    formData.append("image",comp.image);    
                }
                if(comp.type == 4){//scorm
                    formData.append("scorm",this.$refs.scorm.files[0])
                }
                formData.append("description",comp.description);
                if(comp.compId){
                    formData.append("compId",comp.compId);
                }else{
                    formData.append("compId",0);
                }
                
                axios.post(apiDomain+'/lab/createdetailfile',formData,{headers:getMultipartHeader()})
                .then(response=>{
                    if(response.data=='success'){
                        this.labComps=[];
                        this.$bvToast.toast(vue.i18n.translate("lms.detailSuccess"), {
                            title: vue.i18n.translate("system.successTitle"),
                            autoHideDelay: 5000,
                            variant:"success"
                        });
                        this.listComps(this.labId,this.courseId);
                    }
                })
                .catch(error => {
                    alert(error.message);
                })
            }
            
            
                    

        },
        delDbComp(compId){
            let warn = confirm(vue.i18n.translate("system.confirmMsg"));
            if(warn){
                axios.post(apiDomain+'/lab/delcomp',{compId:compId},{headers:getHeader()})
                .then(()=>{
                    this.listComps(this.labId,this.courseId);
                })
                .catch(error => {
                    alert(error.message);
                })   
            }
            
        },
        upOrDownComp(orderId,isUp){
            axios.post(apiDomain+'/lab/upordown',{labId:this.labId,courseId:this.courseId,orderId:orderId,isUp:isUp},{headers:getHeader()})
            .then(()=>{
                this.listComps(this.labId,this.courseId);
            })
            .catch(() => {
                //alert(JSON.stringify(error));
            })   
        },
        listComps(labId,courseId){
             axios.post(apiDomain+'/lab/complist',{labId:labId,courseId:courseId},{headers:getHeader()})
            .then(response=>{
                this.dbComps = response.data;
            })
            .catch(error => {
                //alert(error.message);
            })        
        }
    },

    created: function(){
       this.listComps(this.labId,this.courseId);
       document.querySelectorAll(".ql-picker-item").forEach(tool => {
            tool.addEventListener("click", function(event) {
                event.preventDefault();
                event.stopPropagation();
            });
        });
    }
}
</script>
<style >
    custom-pre pre{
         color: #abb2bf;
  background: #282c34 !important;
  overflow: visible;
  font-size: 1rem;
    }
    .editor-div p{
        margin-bottom:0.5rem !important;
    }
    /* width */
    ::-webkit-scrollbar {
    width: 10px;
    }

    /* Track */
    ::-webkit-scrollbar-track {
    background: #f1f1f1; 
    }
    
    /* Handle */
    ::-webkit-scrollbar-thumb {
    background: #888; 
    }

    /* Handle on hover */
    ::-webkit-scrollbar-thumb:hover {
    background: #555; 

    }
    .test{background:red;}
</style>




