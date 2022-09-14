<template>
    <b-row class="pt-2">
      <b-col lg="12">
          <b-form v-on:submit.prevent="createCat">
              <b-form-row class="mb-3">
                  <b-col sm="auto" md="12">
                      <label for="catName">{{$t('lms.catList.catName')}}</label>
                      <b-form-input
                          id="catName"
                          v-model="catForm.catName"
                          required
                      ></b-form-input>
                  </b-col>

                  <b-col sm="auto" md="12">
                      <label for="description">{{$t('lms.courseList.description')}}</label>
                      <b-form-textarea
                          id="description"
                          v-model="catForm.description"
                          required
                      ></b-form-textarea>

                  </b-col>  
                  <b-row class="pt-2 text-right">
                      <b-col lg="12" class="text-right">
                          <b-button size="sm" variant="primary" class="mr-2" type="submit">{{$t("lms.add")}}</b-button>
                          <b-button size="sm" variant="danger" @click="clearForm">{{$t("lms.clear")}}</b-button>
                      </b-col>
                  </b-row>
              </b-form-row>
          </b-form>
      </b-col>
      <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2">Жана</b-button>
          <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">Өңдеу</b-button>
          <b-button variant="danger" v-if="selectedRows.length>0" size="sm" class="mr-2" @click="deleteRecord">Жою</b-button>
      </b-col>
      <b-col lg="9">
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
    
      <b-col lg="3" class="pt-3 text-right">
        <strong>
          {{$i18n.locale()=='kz' ? 'Жалпы саны:' : 'Общее число'}}
        </strong> {{totalRows}}  
      </b-col>
      <b-table 
        ref="catTable"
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
        <template #head(catName)="data">
            <div class="text-left text-info ">{{$t(data.label)}}</div>
        </template>
        <template #head(description)="data">
            <div class="text-left text-info ">{{$t(data.label)}}</div>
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
      <!-- <b-modal id="catModal" :title="$t('lms.catList.createCat')" hide-footer size="xl" @hidden="sysChange">
          <ServerForm :sysChange="sysChange"></ServerForm>
      </b-modal> -->
     
    </b-row>

</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import ServerForm from '@/components/lms/ServerForm.vue'
import vue from 'vue';
export default {
  components:{
    ServerForm
  },  
  name: 'Cat',
  data(){
    return {
      catForm:{
        catId:0,
        catName:"",
        description:""
      },
      fields: [
          {
            key: 'catId',
            label: 'ID',
          },
          {
            key: 'catName',
            label: 'lms.catList.catName',
          },
          {
            key: 'description',
            label: 'lms.courseList.description',
          }
      ],
      isBusy:false,
      totalRows:0,
      currentPage: 1,
      perPage: 20,
      tableVariant:'light',
      filter:"",
      selectMode:'multi',
      selectedRows:[],
    }
  },
  methods:{
    sysChange(){
      this.$refs.catTable.refresh();  
    },
    createCat(){
        axios.post(apiDomain+'/cat/create',this.catForm,{headers:getHeader()})
        .then(response=>{
            if(response.data=='success'){
                this.clearForm();
                this.sysChange();
            }
        })
        .catch(error => {
            alert(error.message);
        })        
    },
    clearForm(){
      this.catForm={
        catId:0,
        catName:"",
        description:""
      }  
    },
    deleteRecord(){
      let warn = confirm("Сіз сенімдісіз бе ?");
      if(warn){
        if(this.selectedRows.length>0){
          axios.post(apiDomain+'/cat/delcats',this.selectedRows,{headers:getHeader()})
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
        let Id = this.selectedRows[0].catId;
        if(Id>0){
          axios.post(apiDomain+'/cat/current',{catId:Id},{headers:getHeader()})
          .then(response=>{
            this.catForm=response.data;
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
   

    onUserSelected(items){
      this.selectedRows=items;
    },
    
    serverProvider(ctx){
        this.isBusy = false
        ctx.roleId=this.roleId;
        let promise = axios.post(apiDomain+'/cat/list',ctx,{headers:getHeader()});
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
    }
  }
  
}
</script>