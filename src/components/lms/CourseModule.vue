<template>
  
   
    <b-row class="pt-2">
      <b-col lg="12">
        <h3>
          <span class="bd-content-title">
            {{$t('lms.courseList.mainTitle')}}
          </span>
        </h3>
      </b-col>
      <b-col lg="12" class="mt-3">
          <b-button variant="success" size="sm" class="mr-2" v-b-modal.moduleModal>Жана</b-button>
          <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">Өңдеу</b-button>
          <b-button variant="danger" v-if="selectedRows.length>0" size="sm" class="mr-2" @click="deleteRecord">Жою</b-button>

          <b-button variant="primary" size="sm" class="float-right" v-b-modal.courseModal>
              {{$t("lms.courseList.newCourse")}}
          </b-button>
          <b-button variant="info" size="sm" class="float-right mr-2" v-b-modal.catModal>
            {{$t("lms.courseCategory")}}
          </b-button>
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
      <b-col lg="4" class="pt-3">
        <select  class="form-control text-center" v-model="courseId" @change="sysChange">
          <option :value=0>--CHOOSE COURSE--</option>
          <option v-for="(c,ci) in courses" :key="ci" :value="c.courseId">{{c.courseName.toUpperCase().trim()}}</option>
          
        </select>
      </b-col>
      <b-col lg="3" class="pt-3 text-right">
        <strong>
          {{$i18n.locale()=='kz' ? 'Жалпы саны:' : 'Общее число'}}
        </strong> {{totalRows}}  
      </b-col>
      <b-table 
        ref="moduleTable"
        striped hover selectable
        :items="moduleProvider" 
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
        <template v-slot:cell(moduleId)="{ rowSelected }">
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
        <template #head(courseName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(moduleName)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(moduleFiles)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template v-slot:cell(moduleFiles)="row">
            <b-button size="sm"
            @click="moduleBuilder(row.item.moduleId)" 
            variant="primary">{{$t("lms.moduleList.create")}}</b-button>
        </template>
        <template #head(lectureCount)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        <template #head(labCount)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
       
         <template #head(isActive)="data">
            <div class="text-left text-info my-2">{{$t(data.label)}}</div>
        </template>
        
         <!-- <template v-slot:cell(isActive)="row">
          <b-button variant="outline-danger" size="sm" @click="changeBlock(row.item.id)">
            {{row.item.isActive==1 ? $t("lms.userList.blocking") : $t("lms.userList.unblocking")}}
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
      <b-modal id="courseModal" :title="$t('lms.courseList.courseList')" hide-footer size="xl">
          <Course :parentCourse="courseList"></Course>
      </b-modal>

      <b-modal id="moduleModal" :title="$t('lms.moduleForm.modalTitle')" hide-footer size="lg" @shown="courseList()" @hidden="sysChange1()"> 
        <b-form v-on:submit.prevent="submitModule">
            <b-form-row class="mb-3">
                <b-col sm="auto" md="12">
                    <b-form-group :label="$t('lms.moduleForm.chooseCourses')" v-slot="{ ariaDescribedby }">
                        <b-form-checkbox-group
                            id="checkbox-group-2"
                            v-model="moduleForm.selectedCourses"
                            :aria-describedby="ariaDescribedby"
                            name="flavour-2"
                            stacked
                            switches
                        >
                            <b-form-checkbox 
                              @change="checkCourse(c.courseId)"
                              v-for="(c,ci) in courses" :key="ci"   
                              :value="c.courseId">
                              {{c.courseName}}
                            </b-form-checkbox>
                            
                        </b-form-checkbox-group>
                    </b-form-group>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="moduleName">{{$t('lms.courseList.moduleName')}}</label>
                    <b-form-input
                        id="moduleName"
                        v-model="moduleForm.moduleName"
                        required
                    ></b-form-input>
                </b-col>
                <b-col lg="12">
                    <label for="isActive">{{$t('lms.courseList.status')}}</label>
                    <select class="form-control text-center"
                        id="isActive"
                        v-model="moduleForm.isActive"  
                    >
                        <option :value=1>{{$t("lms.courseList.active")}}</option>
                        <option :value=0>{{$t("lms.courseList.inActive")}}</option>
                    </select>
                </b-col>
                   
                
            </b-form-row>
            <b-button type="submit" variant="primary" class="mr-2">{{$t('lms.add')}}</b-button>
            <b-button type="reset" variant="danger">{{$t('lms.clear')}}</b-button>
        </b-form>    
      </b-modal>

      <b-modal id="moduleBuilderModal" :title="$t('lms.moduleList.createModule')" hide-footer size="xl" @hidden="sysChange">
          <ModuleBuilder :moduleId="moduleId"></ModuleBuilder>
      </b-modal>

      <b-modal id="catModal" :title="$t('lms.catList.createCat')" hide-footer size="lg" @hidden="sysChange">
          <Cat ></Cat>
      </b-modal>
    </b-row>

</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import Course from '@/components/lms/Course.vue'
import ModuleBuilder from '@/components/lms/ModuleBuilder.vue'
import Cat from '@/components/lms/Cat.vue'
import vue from 'vue';
export default {
  components:{
      Course,
      ModuleBuilder,
      Cat
  },  
  name: 'CourseModule',
  data(){
    return {
      fields: [
          {
            key: 'moduleId',
            label: 'ID',
          },
          // {
          //   key: 'courseName',
          //   label: 'lms.courseList.courseName',
          // },
          {
            key: 'moduleName',
            label: 'lms.courseList.moduleName',
          },
          {
            key:'moduleFiles',
            label:"lms.moduleList.moduleFiles"
          },
          {
            key: 'lectureCount',
            label: 'lms.courseList.lectureCount',
          },
          {
            key: 'labCount',
            label: 'lms.courseList.labCount',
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
      selectMode:'multi',
      selectedRows:[],

      //begining of the form submission
      moduleForm:{
        moduleId:0,
        moduleName:"",
        selectedCourses:[],
        isActive:1
      },

     
      courses:[],
      courseId:0,
      moduleId :0
    }
  },
  methods:{
    checkCourse(d){
      if(Number(this.moduleForm.moduleId>0)){//add or remove course to module
        
        axios.post(apiDomain+'/course/addcourse2module',{moduleId:this.moduleForm.moduleId,courseId:d},{headers:getHeader()})
        .then((res)=>{
          //alert(res.data)
        })
        .catch(error => {
            //console.log(error.message)
            this.$bvToast.toast(error.message, {
                title: 'Кате',
                autoHideDelay: 5000
            })
        })
      }
    },
    moduleBuilder(moduleId){
      this.moduleId = moduleId;
      this.$bvModal.show("moduleBuilderModal");
    },
    sysChange1(){
      this.moduleForm={
        moduleId:0,
        moduleName:"",
        selectedCourses:[],
        isActive:1
      },
      this.$refs.moduleTable.refresh();  
    },
    sysChange(){
      this.$refs.moduleTable.refresh();  
    },
    deleteRecord(){
      let warn = confirm("Сіз сенімдісіз бе ?");
      if(warn){
        if(this.selectedRows.length>0){
          axios.post(apiDomain+'/course/deletemodule',this.selectedRows,{headers:getHeader()})
          .then(()=>{
            this.sysChange()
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
        let Id = this.selectedRows[0].moduleId;
        if(Id>0){
          axios.post(apiDomain+'/course/currentmodule',{moduleId:Id},{headers:getHeader()})
          .then(response=>{
            this.moduleForm=response.data;
            this.moduleForm.selectedCourses=[];
            response.data.courses.forEach(c=>{
              this.moduleForm.selectedCourses.push(c.courseId);
            });
            
            this.$bvModal.show('moduleModal')    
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
    submitModule(evt){
          evt.preventDefault();
          var dbCourses = [];
          this.moduleForm.selectedCourses.forEach(s=>{
              dbCourses.push({"courseId":s})
          });
          if(dbCourses.length > 0){
            this.moduleForm.courses=dbCourses;
            axios.post(apiDomain+'/course/createmodule',this.moduleForm,{headers:getHeader()})
            .then(response=>{
                let alertMsg = vue.i18n.translate("system.successMsg");
                this.$bvModal.hide('moduleModal')
                this.moduleForm={
                    moduleId:0,
                    moduleName:"",
                    selectedCourses:[],
                    isActive:1
                }
                this.$bvToast.toast(alertMsg, {
                    title: vue.i18n.translate("system.successTitle"),
                    autoHideDelay: 5000
                })
                this.sysChange();
            })
            .catch(error => {
                //console.log(error.message)
                //alert(JSON.stringify(error))
                this.$bvToast.toast("the email has already registered !!!", {
                    title: 'ERROR',
                    variant:"danger",
                    autoHideDelay: 5000
                })
            })     
          }
    },

    onUserSelected(items){
      this.selectedRows=items;
    },
    changeBlock(id){
      axios.post(apiDomain+'/user/changestatus',{userId:id},{headers:getHeader()}).then(()=>{
        this.$refs.userTable.refresh();
      });
    },
    moduleProvider(ctx){
        //alert("yes");
        this.isBusy = false
        ctx.courseId=this.courseId;
        let promise = axios.post(apiDomain+'/course/modulelist',ctx,{headers:getHeader()});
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
    courseList(){
        axios.post(apiDomain+'/course/courselist',{},{headers:getHeader()})
        .then(response=>{
            this.courses = response.data;
        })
        .catch(error => {
            alert(error.message);
        })        
    }
  },
  created(){
    this.courseList()
  }
}
</script>