<template>
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('carnet.portList.mainTitle')}}
          </span>
        </h3>
      </b-col>
      <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2" v-b-modal.portModal>{{$t("system.add")}}</b-button>
          <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">{{$t("system.update")}}</b-button>
          <b-button variant="danger" v-if="selectedRows.length==1" size="sm" class="mr-2" @click="deleteRecord">{{$t("system.delete")}}</b-button>
      </b-col>
      <b-col lg="8">
        <!-- <b-form-group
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
        </b-form-group> -->
      </b-col>
      
      <b-col lg="4" class="pt-3 text-right">
        <strong>
          {{$i18n.locale()=='kz' ? 'Жалпы саны:' : 'Общее число'}}
        </strong> {{totalRows}}  
      </b-col>
      <b-col lg="12">
            <!-- <b-row>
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
            </b-row> -->
      </b-col>
     

      <b-table 
        ref="portTable"
        striped hover selectable
        :items="portProvider" 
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
        <template #head(titleName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(titleName)="row">
            {{$i18n.locale()=='kz' ? row.item.titleNameKz :row.item.titleNameRu}}
        </template>
        <template #head(yearValue)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(monthValue)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        
         <template #head(measureName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>

        <template #head(inoutName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(inoutName)="row">
            {{row.item.inoutName == null ? '--' : row.item.inoutName}}
        </template>

        <template #head(productValue)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        
        <template #head(catName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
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

      <b-modal id="portModal" size="lg"
        @hidden="hideNewsModal"
       :title="$t('carnet.portForm.modalTitle')" hide-footer>
          <b-form v-on:submit.prevent="submitPort">
                <b-form-row class="mb-3">
                    <b-col sm="auto" md="12">
                        <label for="titleId">{{$t("carnet.transitList.titleName")}}</label>
                        <select id="titleId" 
                            class="form-control text-center" v-model="portForm.titleId">
                            <option value=0>
                                === {{$t("carnet.transitList.titleName")}} ===
                            </option>
                            <option v-for="(t,ti) in portRefs.titles" :key="ti" :value=t.titleId>
                                {{$i18n.locale()=='kz' ? t.titleNameKz : t.titleNameRu}}
                            </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="catId">{{$t("carnet.portList.catName")}}</label>
                        <select id="catId" class="form-control text-center" v-model="portForm.catId">
                            <option value=0>
                                === {{$t("carnet.portList.catName")}} ===
                            </option>
                            <option v-for="(y,yi) in portRefs.productcats" :key="yi" :value=y.catId>
                                {{$i18n.locale()=='kz' ? y.catNameKz : y.catNameRu}}
                            </option>
                        </select>
                    </b-col>
                                  
                    <b-col sm="auto" md="12">
                        <label for="yearId">{{$t("carnet.portList.yearValue")}}</label>
                        <select id="yearId" class="form-control text-center" v-model="portForm.yearId">
                            <option value=0>
                                === {{$t("carnet.transitList.yearValue")}} ===
                            </option>
                            <option v-for="(y,yi) in portRefs.years" :key="yi" :value=y.yearId>
                                {{y.yearValue}}
                            </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="monthId">{{$t("carnet.portList.monthValue")}}</label>
                        <select id="monthId" class="form-control text-center" v-model="portForm.monthId">
                            <option value=0>
                                === {{$t("carnet.portList.monthValue")}} ===
                            </option>
                            <option v-for="(y,yi) in portRefs.months" :key="yi" :value=y.monthId>
                                {{y.monthValue}}
                            </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="measureId">{{$t("carnet.portList.measureName")}}</label>
                        <select id="measureId" class="form-control text-center" v-model="portForm.measureId">
                            <option value=0>
                                === {{$t("carnet.portList.measureName")}} ===
                            </option>
                            <option v-for="(m,mi) in portRefs.measures" :key="mi" :value=m.measureId>
                                {{m.measureName}}
                            </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="productValue">{{$t("carnet.portList.productValue")}}</label>
                        <input
                            id="productValue"
                            v-model="portForm.productValue"
                            class="form-control"
                            type="number" 
                            step="0.001"
                            required
                            :placeholder="$t('carnet.portList.productValue')"
                        />
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="inoutId">{{$t("carnet.portList.inoutName")}}</label>
                        <select id="inoutId" class="form-control text-center" v-model="portForm.inoutId">
                            <option value=0>
                                === {{$t("carnet.portList.inoutName")}} ===
                            </option>
                            <option v-for="(m,mi) in portRefs.inouts" :key="mi" :value=m.id>
                                {{$i18n.locale()=='kz' ? m.nameKz : m.nameRu}}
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
  name: 'Port',
  data(){
    return {
      fields: [
          {
            key: 'titleName',
            label: 'carnet.portList.titleName',
          },
          {
            key: 'yearValue',
            label: 'carnet.portList.yearValue',
          },
          {
            key: 'monthValue',
            label: 'carnet.portList.monthValue',
          },
          {
            key: 'catName',
            label: 'carnet.portList.catName',
          },
          {
            key: 'productValue',
            label: 'carnet.portList.productValue',
          },
          {
            key: 'measureName',
            label: 'carnet.portList.measureName',
          },
          {
            key: 'inoutName',
            label: 'carnet.portList.inoutName',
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
      portForm:{
        portId:0,
        productValue:0,
        yearId:0,
        monthId:0,
        titleId :0,
        measureId :0,
        inoutId:0,
        catId:0,

      },
      portRefs:{},
      titleId:0, 
      yearId:0, 
      measureId:0, 
      
    }
  },
  methods:{
     
    hideNewsModal(){
        this.portForm={
              portId:0,
              productValue:0,
              yearId:0,
              monthId:0,
              titleId :0,
              measureId :0,
              inoutId:0,
              catId:0,

        }
    },
    sysChange(){
      this.$refs.portTable.refresh();  
    },
    deleteRecord(){
      let warn = confirm(Vue.i18n.translate("system.confirmMsg"));
      if(warn){
        if(this.selectedRows.length>0){
          
          axios.delete(apiDomain+'/admin/carnet/port/'+this.selectedRows[0].portId,{headers:getHeader()})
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
        let portId = this.selectedRows[0].portId;
        if(portId>0){
          axios.get(apiDomain+'/admin/carnet/port/'+portId,{headers:getHeader()})
          .then(response=>{
            this.portForm=response.data;
            this.$bvModal.show('portModal')    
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
    submitPort(evt){
        
        if(this.portForm.portId==0){
            axios.post(apiDomain+'/admin/carnet/port',this.portForm,{headers:getHeader()})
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
            axios.put(apiDomain+'/admin/carnet/port',this.portForm,{headers:getHeader()})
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
    
    portProvider(ctx){
        ctx.titleId = this.titleId;
        ctx.yearId = this.yearId;
        ctx.measureId = this.measureId;
        this.isBusy = false
        let promise = axios.post(apiDomain+'/admin/carnet/port/list',ctx,{headers:getHeader()});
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
      axios.get(apiDomain+'/admin/carnet/port/portref',{headers:getHeader()})
        .then(response=>{
            this.portRefs = response.data;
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