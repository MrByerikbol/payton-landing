<template>
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('carnet.newsList.mainTitle')}}
          </span>
        </h3>
      </b-col>
      <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2" v-b-modal.newsModal>{{$t("system.add")}}</b-button>
          <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">{{$t("system.update")}}</b-button>
          <b-button variant="danger" v-if="selectedRows.length==1" size="sm" class="mr-2" @click="deleteRecord">{{$t("system.delete")}}</b-button>
      </b-col>
      <b-col lg="8">
        <b-form-group
          :label="$i18n.locale()=='kz' ? 'Іздеу' : 'Поиск'"
          label-cols-sm="1"
          label-align-sm="left"
          label-size="sm"
          label-for="filterInput"
          class="mb-2 mt-3"
        >
          <b-input-group size="sm">
            <b-form-input
              v-model="filter"
              type="search"
              id="filterInput"
              :placeholder="$i18n.locale()=='kz' ? 'Іздеу' : 'Поиск'"
            ></b-form-input>
            
          </b-input-group>
        </b-form-group>
      </b-col>
      
      <b-col lg="4" class="pt-3 text-right">
        <strong>
          {{$i18n.locale()=='kz' ? 'Жалпы саны:' : 'Общее число'}}
        </strong> {{totalRows}}  
      </b-col>

      <b-table 
        ref="newsTable"
        striped hover selectable
        :items="newsProvider" 
        :fields="fields"
        :busy.sync="isBusy"
        :current-page="currentPage"
        :per-page="perPage"
        :table-variant="tableVariant"
        :filter="filter"
        :select-mode="selectMode"
        selected-variant="danger"
      
        @row-selected="onUserSelected"
        >
        <template v-slot:cell(userId)="{ rowSelected }">
          <template v-if="rowSelected">
            <span aria-hidden="true">&check;</span>
            <span class="sr-only">Selected</span>
          </template>
          <template v-else>
            <span aria-hidden="true">&nbsp;</span>
            <span class="sr-only">Not selected</span>
          </template>
        </template>
        <template v-slot:table-busy>
          <div class="text-center text-info my-2">
            <b-spinner class="align-middle"></b-spinner>
            <strong>Жүктелуде...</strong>
          </div>
        </template>
        <template #head(newsName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(newsDesc)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(imagePath)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
         
        <template v-slot:cell(imagePath)="row">
            <b-img width="200" v-if="row.item.imagePath.length>0" :src="getRootPath+'/newsimage/'+row.item.newsId" rounded></b-img>
        </template>
        <template v-slot:cell(newsName)="row">
            {{$i18n.locale()=='kz' ? row.item.newsNameKz :row.item.newsNameRu}}
        </template>
        <template v-slot:cell(newsDesc)="row">
            {{$i18n.locale()=='kz' ? row.item.newsDescKz :row.item.newsDescRu}}
        </template>
      </b-table>
      <b-pagination
          v-model="currentPage"
          :total-rows="totalRows"
          :per-page="perPage"
          align="fill"
          size="sm"
          class="my-0"
      ></b-pagination>

      <b-modal id="newsModal" size="lg"
        @hidden="hideNewsModal"
       :title="$t('carnet.newsForm.modalTitle')" hide-footer>
          <b-form v-on:submit.prevent="submitNews">
                <b-form-row class="mb-3">
                    
                    <b-col sm="auto" md="12">
                        <label for="newsNameKz">{{$t("carnet.newsForm.newsNameKz")}}</label>
                        <b-form-input
                            id="newsNameKz"
                            v-model="newsForm.newsNameKz"
                           
                            required
                            :placeholder="$t('carnet.newsForm.newsNameKz')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="newsNameRu">{{$t("carnet.newsForm.newsNameRu")}}</label>
                        <b-form-input
                            id="newsNameRu"
                            v-model="newsForm.newsNameRu"
                           
                            required
                            :placeholder="$t('carnet.newsForm.newsNameRu')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="newsNameEn">{{$t("carnet.newsForm.newsNameEn")}}</label>
                        <b-form-input
                            id="newsNameEn"
                            v-model="newsForm.newsNameEn"
                           
                            required
                            :placeholder="$t('carnet.newsForm.newsNameEn')"
                        ></b-form-input>
                    </b-col>
                    <b-col lg="12">
                      <b-row  v-if="newsForm.newsId>0 && newsForm.imagePath.length > 0" >
                        <b-col class="mt-2"> 
                          <img width="200" 
                            :src="getRootPath+'/newsimage/'+newsForm.newsId"
                            class="float-left"
                          >
                          <span class="float-left ml-1" 
                            @click="delImage(newsForm.newsId)" 
                            style="cursor:pointer;">
                             <b-icon icon="x-circle" scale="1" variant="danger"></b-icon>
                          </span>
                        </b-col>
                      </b-row>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <uploader
                            limit="1"
                            :title="$t('carnet.newsForm.newsImage')" 
                            v-model="newsForm.fileList"
                            :autoUpload="false">
                        </uploader>   
                    </b-col>

                    <b-col sm="auto" md="12">
                        <label for="newsDescKz">{{$t("carnet.newsForm.newsDescKz")}}</label>
                        <b-form-input
                            id="newsDescKz"
                            v-model="newsForm.newsDescKz"
                           
                            required
                            :placeholder="$t('carnet.newsForm.newsDescKz')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="newsDescRu">{{$t("carnet.newsForm.newsDescRu")}}</label>
                        <b-form-input
                            id="newsDescRu"
                            v-model="newsForm.newsDescRu"
                           
                            required
                            :placeholder="$t('carnet.newsForm.newsDescRu')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="newsDescEn">{{$t("carnet.newsForm.newsDescEn")}}</label>
                        <b-form-input
                            id="newsDescEn"
                            v-model="newsForm.newsDescEn"
                           
                            required
                            :placeholder="$t('carnet.newsForm.newsDescEn')"
                        ></b-form-input>
                    </b-col>

                    <b-col sm="auto" md="12">
                        <label for="newsMoreKz">{{$t("carnet.newsForm.newsMoreKz")}}</label>
                        <b-form-textarea
                            id="newsMoreKz"
                            v-model="newsForm.newsMoreKz"
                            style="min-height:200px;"
                            required
                            :placeholder="$t('carnet.newsForm.newsMoreKz')"
                        ></b-form-textarea>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="newsMoreRu">{{$t("carnet.newsForm.newsMoreRu")}}</label>
                        <b-form-textarea
                            id="newsMoreRu"
                            v-model="newsForm.newsMoreRu"
                            style="min-height:200px;"
                            required
                            :placeholder="$t('carnet.newsForm.newsMoreRu')"
                        ></b-form-textarea>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="newsMoreEn">{{$t("carnet.newsForm.newsMoreEn")}}</label>
                        <b-form-textarea
                            id="newsMoreEn"
                            style="min-height:200px;"
                            v-model="newsForm.newsMoreEn"
                           
                            required
                            :placeholder="$t('carnet.newsForm.newsMoreEn')"
                        ></b-form-textarea>
                    </b-col>
                </b-form-row>
                <b-button type="submit" variant="primary" class="mr-2">{{$t("save")}}</b-button>
                <b-button type="reset" variant="danger">{{$t("reset")}}</b-button>
            </b-form>    
      </b-modal>
    </b-row>

</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader,getMultipartHeader} from "@/config/config";
import Vue from 'vue';
import Uploader from "vux-uploader-component";
export default {

  name: 'News',
  components:{
    Uploader
  },
  data(){
    return {
      fields: [
          {
            key: 'newsName',
            label: 'carnet.newsList.newsName',
          },
          {
            key: 'newsDesc',
            label: 'carnet.newsList.newsDesc',
          },
          {
            key: 'imagePath',
            label: 'carnet.newsList.imagePath',
          }
      ],
      isBusy:false,
      totalRows:0,
      currentPage: 1,
      perPage: 20,
      tableVariant:'light',
      filter:"",
      selectMode:'single',
      selectedRows:[],

      //begining of the form submission
      newsForm:{
        newsId:0,
        newsNameKz:"",
        newsNameRu:"",
        newsNameEn:"",

        newsDescEn:"",
        newsDescKz:"",
        newsDescRu:"",

        newsMoreEn:"",
        newsMoreKz:"",
        newsMoreRu:"",
        imagePath :"",
        fileList:[]
        
      },

      userRoles:[{value:null,text:'Кіру рөлі'}],
      sysUserType:0,
      
    }
  },
  methods:{
    delImage(newsId){
        let warn = confirm(Vue.i18n.translate("carnet.newsForm.confirmMsg"));
        if(warn){
            axios.delete(apiDomain+'/admin/carnet/news/delimage/'+newsId,{headers:getHeader()})
            .then(response=>{
                if(response.data=='success'){
                    this.newsForm.imagePath="";
                }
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
    hideNewsModal(){
        this.newsForm={
            newsId:0,
            newsNameKz:"",
            newsNameRu:"",
            newsNameEn:"",

            newsDescEn:"",
            newsDescKz:"",
            newsDescRu:"",

            newsMoreEn:"",
            newsMoreKz:"",
            newsMoreRu:"",
            imagePath :"",
            fileList:[]
            
        }
    },
    sysChange(){
      this.$refs.newsTable.refresh();  
    },
    deleteRecord(){
      let warn = confirm(Vue.i18n.translate("system.confirmMsg"));
      if(warn){
        if(this.selectedRows.length>0){
          
          axios.delete(apiDomain+'/admin/carnet/news/'+this.selectedRows[0].newsId,{headers:getHeader()})
            .then(()=>{
                this.sysChange();
            })
            .catch(error => {
                this.$bvToast.toast(error.message, {
                    variant:"danger",
                    title: Vue.i18n.translate("system.errorTitle"),
                    autoHideDelay: 5000
                })
            }) 
        }
      }
      
    },
    updateRecord(){
      if(this.selectedRows.length==1){
        let newsId = this.selectedRows[0].newsId;
        if(newsId>0){
          axios.get(apiDomain+'/admin/carnet/news/'+newsId,{headers:getHeader()})
          .then(response=>{
            this.newsForm=response.data;
            this.$bvModal.show('newsModal')    
          })
          .catch(error => {
              //console.log(error.message)
              this.$bvToast.toast(error.message, {
                variant:"danger",
                title: Vue.i18n.translate("system.errorTitle"),
                autoHideDelay: 5000
            })
          }) 
        }
      }
      
    },
    submitNews(evt){
        evt.preventDefault();
        let formData = new FormData();
        formData.append("newsInfo",JSON.stringify(this.newsForm));
        if(this.newsForm.fileList){
            this.newsForm.fileList.forEach(f=>{
                formData.append("newsImage",f.blob);
            });
        }
        
        if(Number(this.newsForm.newsId)>0 && (!this.newsForm.fileList 
            || this.newsForm.fileList.length==0)){
            formData.set('newsImage', new Blob, '');
            //formData.append("newsImage",null);
        }
        if(this.newsForm.newsId==0){
            axios.post(apiDomain+'/admin/carnet/news',formData,{headers:getMultipartHeader()})
            .then(response=>{

                if(response.data=="success"){
                    let alertMsg = Vue.i18n.translate("system.successMsg");
                    this.$bvToast.toast(alertMsg, {
                        variant: 'info',
                        title: Vue.i18n.translate("system.successTitle"),
                        autoHideDelay: 5000
                    })
                }
                this.hideNewsModal();
                this.sysChange();
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    variant:"danger",
                    title: Vue.i18n.translate("system.errorTitle"),
                    autoHideDelay: 5000
                })
            }) 
        }else{
            axios.post(apiDomain+'/admin/carnet/news/update',formData,{headers:getMultipartHeader()})
            .then(response=>{

                if(response.data=="success"){
                    let alertMsg = Vue.i18n.translate("system.successMsg");
                    this.$bvToast.toast(alertMsg, {
                        variant: 'info',
                        title: Vue.i18n.translate("system.successTitle"),
                        autoHideDelay: 5000
                    })
                }
                this.hideNewsModal();
                this.sysChange();
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    variant:"danger",
                    title: Vue.i18n.translate("system.errorTitle"),
                    autoHideDelay: 5000
                })
            }) 
        }
        
    },

    onUserSelected(items){
      this.selectedRows=items;
    },
    
    newsProvider(ctx){
        //alert("yes");
        this.isBusy = false
        let promise = axios.post(apiDomain+'/admin/carnet/news/list',ctx,{headers:getHeader()});
        return promise.then((response) => {

          const result = response.data;
          this.isBusy = false
          this.totalRows=result.recordCount;
          return(result.items)
        }).catch(error => {
          alert(error.message);
          this.isBusy = false
          return []
        })
    }
  },
  computed:{
    getRootPath:function(){
      return apiDomain;
    }  
  },
}
</script>