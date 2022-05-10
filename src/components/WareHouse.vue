<template>
  
   
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('carnet.userList.systemUsers')}}
          </span>
        </h3>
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
        <template v-slot:cell(workTime)="row">
            {{$i18n.locale()=='kz' ? row.item.workTimeKz :row.item.workTimeRu}}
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

      <!-- <b-modal id="userModal" title="Жана Тұтынушы қосу" hide-footer>
          <b-form v-on:submit.prevent="submitUser">
                <b-form-row class="mb-3">
                    <b-col sm="auto" md="12">
                        <label for="userType">Тұтынушы түрі</label>
                        <select class="form-control"
                            id="userType"
                            v-model="userForm.userType"  
                        >
                          <option value=0>Систем</option>
                          <option value=1> Тұтынушы </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12" v-if="userForm.userType==1">
                        <label for="loanLimit">Несие сомасы</label>
                        <input type="number" class="form-control"
                            id="loanLimit"
                            v-model="userForm.loanLimit"  
                        />
                         
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="lastName">Тек</label>
                        <b-form-input
                            id="lastName"
                            v-model="userForm.lastName"
                           
                            required
                            placeholder="Тек"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label  for="firstName">Аты</label>
                        <b-form-input
                            id="firstName"
                            v-model="userForm.firstName"
                          
                            required
                            placeholder="Аты"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label  for="userEmail">И-мэйл</label>
                        <input
                            class="form-control"
                            id="userEmail"
                            v-model="userForm.userEmail"
                            type="email"
                            required
                            placeholder="И-мэйл"
                        />
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label  for="userEmail">Телефон</label>
                        <b-form-input
                            id="userPhone"
                            v-model="userForm.userPhone"
                            type="Text"
                            required
                            placeholder="Телефон"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label  for="userPassword">Пароль</label>
                        <b-form-input
                            id="userPassword"
                            v-model="userForm.userPassword"
                            type="password"
                            required
                            placeholder="Пароль"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label  for="userRoleId">Тұтынушылардың құқықтары</label>
                        <b-form-select
                            id="userRoleId"
                            v-model="userForm.userRoleId"
                            :options="userRoles"
                            required
                            placeholder="Тұтынушылардың құқықтары"
                        ></b-form-select>
                    </b-col>
                    
                </b-form-row>
                <b-button type="submit" variant="primary" class="mr-2">Жана тұтынушы енгізу</b-button>
                <b-button type="reset" variant="danger">Жою</b-button>
            </b-form>    
      </b-modal> -->
    </b-row>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "../config/config";

export default {

  name: 'WareHouse',
  data(){
    return {
      fields: [
          {
            key: 'wareHouseName',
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
    }
  },
  methods:{
    sysChange(){
      this.$refs.userTable.refresh();  
    },
    deleteRecord(){
      let warn = confirm("Сіз сенімдісіз бе ?");
      if(warn){
        if(this.selectedRows.length>0){
          axios.post(apiDomain+'/admin/deleterecord/',this.selectedRows,{headers:getHeader()})
            .then(response=>{
              this.$refs.userTable.refresh();  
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
        let userId = this.selectedRows[0].userId;
        if(userId>0){
          axios.get(apiDomain+'/admin/getuser/'+userId,{headers:getHeader()})
          .then(response=>{
            this.userForm=response.data;
            this.$bvModal.show('userModal')    
          })
          .catch(error => {
              //console.log(error.message)
              this.$bvToast.toast(error.message, {
                  title: 'алдаа',
                  autoHideDelay: 5000
              })
          }) 
        }
      }
    },
    submitUser(evt){
          evt.preventDefault();
          axios.post(apiDomain+'/admin/core/postuser/',this.userForm,{headers:getHeader()})
            .then(response=>{
                let alertMsg = "Сәтті аяқталды";
                if(response.data==='dublicated'){
                  alertMsg='Пайдаланушының электрондық поштасы бұрын тіркелген.'
                }
                else{
                  this.$bvModal.hide('userModal')
                  this.userForm={
                        userId:0,
                        lastName:"",
                        firstName:"",
                        userEmail:"",
                        userPhone:"",
                        userPassword:"",
                        userRoleId:null,
                        userType:0,
                        loanLimit:0
                  }
                  this.$refs.userTable.refresh()
                }
                
                this.$bvToast.toast(alertMsg, {
                    title: 'Жетістік',
                    autoHideDelay: 5000
                })
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'Жетістік',
                    autoHideDelay: 5000
                })
            }
        ) 
    },

    onWareHouseSelected(items){
      this.selectedRows=items;
    },
    wareHouseProvider(ctx){
        //alert("yes");
        this.isBusy = false
        let rfilter ={filter:ctx.filter,beginIndex:ctx.currentPage,itemsPerPage:ctx.perPage};
        let promise = axios.get(apiDomain+`/admin/carnet/warehouse/${rfilter}`,{headers:getHeader()});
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
    getRefs(refType){
       axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
          .then(response=>{
              if(refType==3){
                this.userRoles=this.userRoles.concat(response.data);
              }
          })
          .catch(error => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }
      ) 
    }
  }
}
</script>