<template>
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('carnet.transitList.mainTitle')}}
          </span>
        </h3>
      </b-col>
      <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2" v-b-modal.transitModal>{{$t("system.add")}}</b-button>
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
      <b-col lg="12">
            <b-row>
                <b-col lg="4">
                    <select class="form-control text-center" v-model="titleId" @change="sysChange" >
                        <option value=0>
                            === {{$t("carnet.transitList.transitType")}} ===
                        </option>
                        <option v-for="(t,ti) in transitRefs.titles" :key="ti" :value=t.titleId>
                            {{$i18n.locale()=='kz' ? t.titleNameKz : t.titleNameRu}}
                        </option>
                    </select>
                </b-col>
                <b-col lg="4">
                    <select class="form-control text-center" v-model="yearId" @change="sysChange">
                        <option value=0>
                            === {{$t("carnet.transitList.yearValue")}} ===
                        </option>
                        <option v-for="(y,yi) in transitRefs.years" :key="yi" :value=y.yearId>
                            {{y.yearValue}}
                        </option>
                    </select>
                </b-col>
                <b-col lg="4">
                    <select class="form-control text-center" v-model="measureId" @change="sysChange" >
                        <option value=0>
                            === {{$t("carnet.transitList.measureName")}} ===
                        </option>
                        <option v-for="(m,mi) in transitRefs.measures" :key="mi" :value=m.measureId>
                            {{m.measureName}}
                        </option>
                    </select>
                </b-col>
            </b-row>
      </b-col>
     

      <b-table 
        ref="transitTable"
        striped hover selectable
        :items="transitProvider" 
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
        <template #head(transitName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(yearValue)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(transitValue)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
         <template #head(measureName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(transitName)="row">
            {{$i18n.locale()=='kz' ? row.item.transitNameKz :row.item.transitNameRu}}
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

      <b-modal id="transitModal" size="lg"
        @hidden="hideNewsModal"
       :title="$t('carnet.transitForm.modalTitle')" hide-footer>
          <b-form v-on:submit.prevent="submitTransit">
                <b-form-row class="mb-3">
                    <b-col sm="auto" md="12">
                        <label for="titleId">{{$t("carnet.transitList.transitType")}}</label>
                        <select id="titleId" 
                            class="form-control text-center" v-model="transitForm.titleId">
                            <option value=0>
                                === {{$t("carnet.transitList.transitType")}} ===
                            </option>
                            <option v-for="(t,ti) in transitRefs.titles" :key="ti" :value=t.titleId>
                                {{$i18n.locale()=='kz' ? t.titleNameKz : t.titleNameRu}}
                            </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="transitNameKz">{{$t("carnet.transitForm.transitNameKz")}}</label>
                        <b-form-input
                            id="transitNameKz"
                            v-model="transitForm.transitNameKz"
                           
                            required
                            :placeholder="$t('carnet.transitForm.transitNameKz')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="transitNameRu">{{$t("carnet.transitForm.transitNameRu")}}</label>
                        <b-form-input
                            id="transitNameRu"
                            v-model="transitForm.transitNameRu"
                           
                            required
                            :placeholder="$t('carnet.transitForm.transitNameRu')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="transitNameEn">{{$t("carnet.transitForm.transitNameEn")}}</label>
                        <b-form-input
                            id="transitNameEn"
                            v-model="transitForm.transitNameEn"
                           
                            required
                            :placeholder="$t('carnet.transitForm.transitNameEn')"
                        ></b-form-input>
                    </b-col>                         
                    <b-col sm="auto" md="12">
                        <label for="transitValue">{{$t("carnet.transitList.transitValue")}}</label>
                        <input
                            id="transitValue"
                            v-model="transitForm.transitValue"
                            class="form-control"
                            type="number" 
                            required
                            :placeholder="$t('carnet.transitList.transitValue')"
                        />
                    </b-col>                         
                    <b-col sm="auto" md="12">
                        <label for="yearId">{{$t("carnet.transitList.yearValue")}}</label>
                        <select id="yearId" class="form-control text-center" v-model="transitForm.yearId">
                            <option value=0>
                                === {{$t("carnet.transitList.yearValue")}} ===
                            </option>
                            <option v-for="(y,yi) in transitRefs.years" :key="yi" :value=y.yearId>
                                {{y.yearValue}}
                            </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="measureId">{{$t("carnet.transitList.measureName")}}</label>
                        <select class="form-control text-center" v-model="transitForm.measureId">
                            <option value=0>
                                === {{$t("carnet.transitList.measureName")}} ===
                            </option>
                            <option v-for="(m,mi) in transitRefs.measures" :key="mi" :value=m.measureId>
                                {{m.measureName}}
                            </option>
                        </select>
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
import {apiDomain,getHeader} from "@/config/config";
import Vue from 'vue';
export default {
  name: 'Forum',
  data(){
    return {
      fields: [
          {
            key: 'transitName',
            label: 'carnet.transitList.transitName',
          },
          {
            key: 'yearValue',
            label: 'carnet.transitList.yearValue',
          },
          {
            key: 'transitValue',
            label: 'carnet.transitList.transitValue',
          },
          {
            key: 'measureName',
            label: 'carnet.transitList.measureName',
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
      transitForm:{
        transitId:0,
        transitNameKz:"",
        transitNameRu:"",
        transitNameEn:"",
        transitValue :0,
        titleId :0,
        yearId :0,
        measureId :0,
      },
      transitRefs:{},
      titleId:0, 
      yearId:0, 
      measureId:0, 
      
    }
  },
  methods:{
     
    hideNewsModal(){
        this.transitForm={
            transitId:0,
            transitNameKz:"",
            transitNameRu:"",
            transitNameEn:"",
            transitValue :0,
            titleId :0,
            yearId :0,
            measureId :0,
        }
    },
    sysChange(){
      this.$refs.transitTable.refresh();  
    },
    deleteRecord(){
      let warn = confirm(Vue.i18n.translate("system.confirmMsg"));
      if(warn){
        if(this.selectedRows.length>0){
          
          axios.delete(apiDomain+'/admin/carnet/transit/'+this.selectedRows[0].transitId,{headers:getHeader()})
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
        let transitId = this.selectedRows[0].transitId;
        if(transitId>0){
          axios.get(apiDomain+'/admin/carnet/transit/'+transitId,{headers:getHeader()})
          .then(response=>{
            this.transitForm=response.data;
            this.$bvModal.show('transitModal')    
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
    submitTransit(evt){
        
        if(this.transitForm.transitId==0){
            axios.post(apiDomain+'/admin/carnet/transit',this.transitForm,{headers:getHeader()})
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
            axios.put(apiDomain+'/admin/carnet/transit',this.transitForm,{headers:getHeader()})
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
    
    transitProvider(ctx){
        ctx.titleId = this.titleId;
        ctx.yearId = this.yearId;
        ctx.measureId = this.measureId;
        this.isBusy = false
        let promise = axios.post(apiDomain+'/admin/carnet/transit/list',ctx,{headers:getHeader()});
        return promise.then((response) => {

          const result = response.data;
          this.isBusy = false
          this.totalRows=result.recordCount;
          //00.alert(JSON.stringify(result));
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
  created(){
      axios.get(apiDomain+'/admin/carnet/transit/transitref',{headers:getHeader()})
        .then(response=>{
            this.transitRefs = response.data;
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
</script>