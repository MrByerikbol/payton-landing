<template>
  
   
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('carnet.wareHouseList.mainTitle')}}
          </span>
        </h3>
      </b-col>
       <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2" @click="addWare">{{$t("system.add")}}</b-button>
          <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">{{$t("system.update")}}</b-button>
          <b-button variant="danger" v-if="selectedRows.length==1" size="sm" class="mr-2" @click="deleteRecord">{{$t("system.delete")}}</b-button>
      </b-col>
      <b-col lg="5">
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
      <b-col lg="3" class="pt-3">
          <select class="form-control" v-model="catId" @change="sysChange">
              <option value=0>{{$t("comboChooseText")}}</option>
              <option v-for="(c,ci) in cats" :key="ci" :value=c.catId>
                  {{$i18n.locale()=='kz' ? c.catNameKz : c.catNameRu}}
              </option>
          </select>
      </b-col>
      <b-col lg="2" class="pt-3">
          <select class="form-control" v-model="classId" @change="sysChange">
              <option value=0>{{$t("comboChooseText")}}</option>
              <option v-for="(c,ci) in classes" :key="ci" :value=c.classId>
                  {{c.className}}
              </option>
          </select>
      </b-col>

      <b-col lg="2" class="pt-3 text-right">
        <strong>
          {{$i18n.locale()=='kz' ? 'Жалпы саны:' : 'Общее число'}}
        </strong> {{totalRows}}  
      </b-col>
      <b-table 
        ref="wareHouseTable"
        striped hover selectable
        :items="wareHouseProvider" 
        :fields="fields"
        :busy.sync="isBusy"
        :current-page="currentPage"
        :per-page="perPage"
        :table-variant="tableVariant"
        :filter="filter"
        :select-mode="selectMode"
        selected-variant="danger"
        @row-selected="onWareHouseSelected"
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
        <template #head(objectName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(objectName)="row">
            {{$i18n.locale()=='kz' ? row.item.wareHouseNameKz :row.item.wareHouseNameRu}}
        </template>
        <template #head(className)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(className)="row">
            {{$i18n.locale()=='kz' ? row.item.classNameKz :row.item.classNameRu}}
        </template>
        <template #head(catName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(catName)="row">
            {{$i18n.locale()=='kz' ? row.item.catNameKz :row.item.catNameRu}}
        </template>
        <template #head(address)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(address)="row">
            {{$i18n.locale()=='kz' ? row.item.addressKz :row.item.addressRu}}
        </template>
        <template #head(workTime)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        
         <template #head(wareHouseSize)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(phoneNumber)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(countryName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(countryName)="row">
            {{$i18n.locale()=='kz' ? row.item.countryNameKz :row.item.countryNameRu}}
        </template>
        <template #head(cityName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(cityName)="row">
            {{$i18n.locale()=='kz' ? row.item.cityNameKz :row.item.cityNameRu}}
        </template>
        
        <!-- <template v-slot:cell(isBlocked)="row">
          <b-button variant="outline-danger" size="sm" @click="changeBlock(row.item.userId)">
            {{row.item.isBlocked==0 ? $t("carnet.userList.blocking") : $t("carnet.userList.unblocking")}}
          </b-button>
        </template> -->

      </b-table>
      <b-pagination
          v-model="currentPage"
          :total-rows="totalRows"
          :per-page="perPage"
          align="fill"
          size="sm"
          class="my-0"
      ></b-pagination>

      <b-col lg="12">
        <!-- <ObjectModal :refreshGrid="sysChange" :cats="cats" :classes="classes"></ObjectModal> -->
      </b-col>
    </b-row>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import ObjectModal from '@/components/ecarnet/ObjectModal.vue';
import Vue from 'vue';

export default {

  name: 'Objects',
  components: {
    ObjectModal
  },
  data(){
    return {
      fields: [
          {
            key: 'objectName',
            label: 'Id',
          },
          {
            key: 'className',
            label: 'carnet.wareHouseList.className',
          },
          {
            key: 'catName',
            label: 'carnet.wareHouseList.catName',
          },
          {
            key: 'address',
            label: 'carnet.wareHouseList.address',
          },
          {
            key: 'workTime',
            label: 'carnet.wareHouseList.workTime',
          },
          {
            key: 'wareHouseSize',
            label: 'carnet.wareHouseList.wareHouseSize',
          },
          {
            key: 'phoneNumber',
            label: 'carnet.wareHouseList.phoneNumber',
          },
          {
            key: 'countryName',
            label: 'carnet.wareHouseList.countryName',
          },
          {
            key: 'cityName',
            label: 'carnet.wareHouseList.cityName',
          },
      ],
      isBusy:false,
      totalRows:0,
      currentPage: 1,
      perPage: 20,
      tableVariant:'light',
      filter:"",
      selectMode:'multi',
      selectedRows:[],

      //begining of the form submission
      userForm:{
        userId:0,
        lastName:"",
        firstName:"",
        userEmail:"",
        userPhone:"",
        userPassword:"",
        userRoleId:null,
        userType:0,
        loanLimit:0
      },
      cats:[],
      classes:[],
      catId:0,
      classId:0
    }
  },
  methods:{
    addWare(){
      
      window.location.href = "/#/map/0"; 
    },
    sysChange(){
      this.$refs.wareHouseTable.refresh();  
    },
    deleteRecord(){
      let warn = confirm(Vue.i18n.translate("system.confirmMsg"));
      if(warn){
        if(this.selectedRows.length>0){
          let wareHouseId = this.selectedRows[0].wareHouseId;
          axios.delete(apiDomain+`/admin/carnet/warehouse/${wareHouseId}`,{headers:getHeader()}).then(
            res=>{if(res.data=='success'){
              this.sysChange();
            }}
          )
        }
      }
    },
    updateRecord(){
      if(this.selectedRows.length==1){
        let wareHouseId = this.selectedRows[0].wareHouseId;
        if(wareHouseId>0){
          this.$router.push({ name: 'Map', params: { id: wareHouseId }}) 
        }
      }
    },
    

    onWareHouseSelected(items){
      this.selectedRows=items;
    },
    wareHouseProvider(ctx){
        //alert("yes");
        this.isBusy = false
        let rfilter ={filter:ctx.filter,beginIndex:ctx.currentPage,itemsPerPage:ctx.perPage,catId:this.catId,classId:this.classId};
        let promise = axios.post(apiDomain+`/admin/carnet/warehouse/list/`,rfilter,{headers:getHeader()});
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
    wareHouseRefs(){
        //alert("yes");
        axios.get(apiDomain+`/admin/carnet/warehouse/cats`,{headers:getHeader()}).
        then((response) => {
          const result = response.data;
          this.cats = result.cats;
          this.classes = result.classes;
        }).catch(error => {
          alert(error.message);
        })
    }
  },
  created(){
    //this.addWareHouse();
    this.wareHouseRefs();
  }
}
</script>