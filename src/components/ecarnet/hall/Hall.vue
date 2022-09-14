<template>
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('carnet.hallList.mainTitle')}}
          </span>
        </h3>
      </b-col>
      <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2" @click="newHall">{{$t("system.add")}}</b-button>
          <!-- <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">{{$t("system.update")}}</b-button> -->
          <b-button variant="danger" v-if="selectedRows.length==1" size="sm" class="mr-2" @click="deleteRecord">{{$t("system.delete")}}</b-button>
      </b-col>
      
      <b-col lg="12" class="pt-3 text-right">
        <strong>
          {{$i18n.locale()=='kz' ? 'Жалпы саны:' : 'Общее число'}}
        </strong> {{totalRows}}  
      </b-col>
      <b-col lg="12">
          <b-row>
              <b-col lg="6">
                  <input type="search" v-model="filter" class="form-control" :placeholder="$i18n.locale()=='kz' ? 'Іздеу' : 'Поиск'">
              </b-col>
              <b-col lg="6">
                  <select class="form-control text-center" v-model="rootId" @change="sysChange">
                    <option value=0>
                        === {{$t("comboChooseText")}} ===
                    </option>
                    <option v-for="(r,ri) in rootHalls" :key="ri" :value=r.hallRootId>
                        {{r.fromPointName}} ---> {{r.endPointName}} 
                    </option>
                  </select>
              </b-col>
          </b-row>
      </b-col>
      
      <b-table 
        ref="hallTable"
        striped hover selectable
        :items="hallProvider" 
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
        <template #head(fromPointName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(endPointName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(fromAddress)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
         <template #head(toAddress)="data">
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
    </b-row>

</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import Vue from 'vue';
export default {
  name: 'Hall',
  data(){
    return {
      fields: [
          {
            key: 'fromPointName',
            label: 'carnet.hallList.fromPointName',
          },
          {
            key: 'endPointName',
            label: 'carnet.hallList.endPointName',
          },
          {
            key: 'fromAddress',
            label: 'carnet.hallList.fromAddress',
          },
          {
            key: 'toAddress',
            label: 'carnet.hallList.toAddress',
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
      rootHalls:[],
      rootId :0  
    }
  },
  methods:{
     
    newHall(){
        window.location.href = "/#/hall";         
    },
    sysChange(){
      this.$refs.hallTable.refresh();  
    },
    deleteRecord(){
      let warn = confirm(Vue.i18n.translate("system.confirmMsg"));
      if(warn){
        if(this.selectedRows.length>0){
          
          axios.delete(apiDomain+'/admin/carnet/hall/'+this.selectedRows[0].rootId,{headers:getHeader()})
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
    
    
    onUserSelected(items){
      this.selectedRows=items;
    },
    
    hallProvider(ctx){
        this.isBusy = false
        ctx.rootId = this.rootId
        let promise = axios.post(apiDomain+'/admin/carnet/hall/list',ctx,{headers:getHeader()});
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
    axios.get(apiDomain+'/admin/carnet/hall/roothalls',{headers:getHeader()})
    .then(response=>{
        this.rootHalls = response.data;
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