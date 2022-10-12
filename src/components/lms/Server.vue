<template>
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('lms.serverList.mainTitle')}}
          </span>
        </h3>
      </b-col>
      <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2" v-b-modal.serverModal>Жана</b-button>
          <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">Өңдеу</b-button>
          <b-button variant="danger" v-if="selectedRows.length>0" size="sm" class="mr-2" @click="deleteRecord">Жою</b-button>

          <b-button variant="info" size="sm" style="float:right;" v-b-modal.vpsModal>VPS</b-button>
      </b-col>
      <b-col lg="6">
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

        <select v-model="vpsId" class="w-100 form-control-sm text-center" @change="sysChange()">
          <option :value=0>{{$t("comboChooseText")}}</option>
          <option v-for="(d,di) in vpses" :key="di" :value=d.vpsId>
            {{d.vpsName}}
          </option>
        </select>

      </b-col>
      <b-col lg="2" class="pt-3 text-right">
        <strong>
          {{$i18n.locale()=='kz' ? 'Жалпы саны:' : 'Общее число'}}
        </strong> {{totalRows}}  
      </b-col>
      <b-table 
        ref="serverTable"
        striped hover selectable
        :items="serverProvider" 
        :fields="fields"
        :busy.sync="isBusy"
        :current-page="currentPage"
        :per-page="perPage"
        table-variant='light'
        :filter="filter"
        :select-mode="selectMode"
        selected-variant="danger"
      
        @row-selected="onUserSelected"
        >
        <template v-slot:cell(ID)="{ rowSelected }">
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
        <template #head(serverName)="data">
            <div class="text-left text-info ">{{$t(data.label)}}</div>
        </template>
        <template #head(ipAddress)="data">
            <div class="text-left text-info">{{$t(data.label)}}</div>
        </template>
        <template #head(description)="data">
            <div class="text-left text-info ">{{$t(data.label)}}</div>
        </template>
        <template #head(imagePath)="data">
            <div class="text-left text-info ">{{$t(data.label)}}</div>
        </template>
         <template #head(isActive)="data">
            <div class="text-left text-info ">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(isActive)="row">
            <span class="text-danger">
                {{row.item.isActive==1 ? $t("lms.courseList.active") : $t("lms.courseList.inActive")}}    
            </span>
        </template> 
        <template v-slot:cell(imagePath)="row">
          
          <b-img-lazy v-bind="mainProps" 
            width=200
            rounded
            :src="''+fileServer()+'/server/image?imagePath='+row.item.imagePath"
           :alt="row.item.serverName"></b-img-lazy>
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
      <ServerForm :reload="sysChange" ref="sForm"></ServerForm>
      <Vps ref="vps" :reload="sysChange"></Vps>
    </b-row>

</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import ServerForm from '@/components/lms/ServerForm.vue'
import Vps from '@/components/lms/Vps.vue'
export default {
  components:{
    ServerForm,
    Vps
  },  
  name: 'Server',
  data(){
    return {
      fields: [
          {
            key: 'serverId',
            label: 'ID',
          },
          {
            key: 'serverName',
            label: 'lms.serverList.serverName',
          },
          {
            key: 'ipAddress',
            label: 'lms.serverList.ipAddress',
          },
          
          {
            key: 'description',
            label: 'lms.serverList.description',
          },
          {
            key: 'imagePath',
            label: 'lms.serverList.imagePath',
          },
          {
            key: 'vps',
            label: 'VPS',
          },
          {
            key: 'isActive',
            label: 'lms.courseList.status',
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
      vpses:[],
      vpsId:0
    }
  },
  methods:{
    fileServer(){
        return apiDomain;
    },
    sysChange(){
      this.$refs.serverTable.refresh();  
      this.listVps()
    },
    deleteRecord(){
      let warn = confirm("Сіз сенімдісіз бе ?");
      if(warn){
        if(this.selectedRows.length>0){ 
          axios.post(apiDomain+'/server/delserver',this.selectedRows,{headers:getHeader()})
          .then(()=>{
            this.sysChange();
          })
          .catch(error => {
            //console.log(error.message)
              this.$bvToast.toast(error.message, {
              title: 'Кате',
              autoHideDelay: 5000
            })
          }) 
        }
      }
    },

    updateRecord(){
      if(this.selectedRows.length==1){
        let Id = this.selectedRows[0].serverId;
        this.$refs.sForm.currentServer(Id); 
      }
      
    },
   

    onUserSelected(items){
      this.selectedRows=items;
    },
    
    serverProvider(ctx){
        //alert("yes");
        this.isBusy = false
        ctx.vpsId=this.vpsId;

        let promise = axios.post(apiDomain+'/server/list',ctx,{headers:getHeader()});
        return promise.then((response) => {
          const result = response.data;
          this.isBusy = false
          this.totalRows=result.recordCount;
          //alert(JSON.stringify(result));
          return(result.items)
        }).catch(error => {
          this.isBusy = false
          return []
        })
    },
    listVps(){
        axios.post(apiDomain+'/server/listvps',{},{headers:getHeader()})
        .then(response=>{
            this.vpses=response.data;
        })
        .catch(error => {
            this.$bvToast.toast(error.message, {
                title: 'алдаа',
                autoHideDelay: 5000
            })
        })
    },
  },
  created(){
    this.listVps();
  }
  
}
</script>