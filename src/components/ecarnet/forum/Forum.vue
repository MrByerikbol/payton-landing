<template>
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('carnet.forumCatList.mainTitle')}}
          </span>
        </h3>
      </b-col>
      <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2" v-b-modal.catModal>{{$t("system.add")}}</b-button>
          <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">{{$t("system.update")}}</b-button>
          <!-- <b-button variant="danger" v-if="selectedRows.length==1" size="sm" class="mr-2" @click="deleteRecord">{{$t("system.delete")}}</b-button> -->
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
        ref="categoryTable"
        striped hover selectable
        :items="categoryProvider" 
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
        <template #head(catName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(titleCount)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(catName)="row">
            {{$i18n.locale()=='kz' ? row.item.catNameKz :row.item.catNameRu}}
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

      <b-modal id="catModal" size="lg"
        @hidden="hideNewsModal"
       :title="$t('carnet.forumCatForm.modalTitle')" hide-footer>
          <b-form v-on:submit.prevent="submitCategory">
                <b-form-row class="mb-3">
                    
                    <b-col sm="auto" md="12">
                        <label for="catNameKz">{{$t("carnet.forumCatForm.catNameKz")}}</label>
                        <b-form-input
                            id="catNameKz"
                            v-model="forumCatForm.catNameKz"
                           
                            required
                            :placeholder="$t('carnet.forumCatForm.catNameKz')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="catNameRu">{{$t("carnet.forumCatForm.catNameRu")}}</label>
                        <b-form-input
                            id="catNameKz"
                            v-model="forumCatForm.catNameRu"
                           
                            required
                            :placeholder="$t('carnet.forumCatForm.catNameRu')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="catNameEn">{{$t("carnet.forumCatForm.catNameEn")}}</label>
                        <b-form-input
                            id="catNameEn"
                            v-model="forumCatForm.catNameEn"
                            required
                            :placeholder="$t('carnet.forumCatForm.catNameEn')"
                        ></b-form-input>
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

  name: 'Forum',
  components:{
    Uploader
  },
  data(){
    return {
      fields: [
          {
            key: 'catName',
            label: 'carnet.forumCatList.catName',
          },
          {
            key: 'titleCount',
            label: 'carnet.forumCatList.titleCount',
          },
          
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
      forumCatForm:{
        catId:0,
        catNameKz:"",
        catNameRu:"",
        catNameEn:"",
      }
      
    }
  },
  methods:{
     
    hideNewsModal(){
        this.forumCatForm={
            catId:0,
            catNameKz:"",
            catNameRu:"",
            catNameEn:"",
        }
    },
    sysChange(){
      this.$refs.categoryTable.refresh();  
    },
    
    updateRecord(){
      if(this.selectedRows.length==1){
        let catId = this.selectedRows[0].catId;
        if(catId>0){
          axios.get(apiDomain+'/admin/carnet/forum/'+catId,{headers:getHeader()})
          .then(response=>{
            this.forumCatForm=response.data;
            this.$bvModal.show('catModal')    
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
    submitCategory(evt){
        
        if(this.forumCatForm.catId==0){
            axios.post(apiDomain+'/admin/carnet/forum',this.forumCatForm,{headers:getHeader()})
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
            axios.post(apiDomain+'/admin/carnet/forum/update',this.forumCatForm,{headers:getHeader()})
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
    
    categoryProvider(ctx){
        //alert("yes");
        this.isBusy = false
        let promise = axios.post(apiDomain+'/admin/carnet/forum/list',ctx,{headers:getHeader()});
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