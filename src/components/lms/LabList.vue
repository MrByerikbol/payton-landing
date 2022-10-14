<template>
    <b-row>
        <b-col lg="12" class="mt-3" v-if="purpose==1 || purpose==2">
            <b-button variant="success" size="sm" class="mr-2" v-b-modal.labModal>Жана</b-button>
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
        <b-col lg="12">
              <b-table 
                ref="labTable"
                striped hover selectable
                :items="labProvider" 
                :fields="fields"
                :busy.sync="isBusy"
                :current-page="currentPage"
                :per-page="perPage"
                table-variant='light'
                :filter="filter"
                :select-mode="selectMode"
                selected-variant="danger"
            
                @row-selected="onLabSelected"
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
                <template #head(moduleName)="data">
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                </template>
                <template #head(labName)="data">
                    <div class="text-left text-info ">
                        {{purpose==1 || purpose==4 ? $t("lms.labList.labName") : $t("lms.labList.lectureName")}}
                    </div>
                </template>
                <template #head(dbServers)="data">
                    <div class="text-left text-info" >{{$t(data.label)}}</div>
                </template>
                <template #head(isActive)="data">
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                </template>

                <template #head(labFiles)="data" >
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                   
                </template>
                <template v-slot:cell(labFiles)="row" >
                    <b-button variant="outline-primary" @click="createLabComp(row.item.labId)" size="sm">{{$t("lms.detailComps")}}</b-button>
                </template>

                <template #head(addToModule)="data">
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                </template>
                <template #head(isDefault)="data">
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                </template>
                <template v-slot:cell(addToModule)="row">
                    <b-button variant="outline-success" 
                         v-if="row.item.moduleIds.split(',').filter(m=>Number(m)==Number(moduleId)).length==0"
                         size="sm" @click="addToModule(row.item.labId)">
                        {{purpose==3 ? 'Add lecture ':'Add lab'}}
                    </b-button>

                    <b-button variant="outline-danger" 
                         v-if="row.item.moduleIds.split(',').filter(m=>Number(m)==Number(moduleId)).length>0"
                         size="sm" @click="addToModule(row.item.labId)">
                        {{purpose==3 ? 'Remove lecture ':'Remove lab'}} 
                    </b-button>
                </template>
                <template v-slot:cell(isActive)="row">
                    <span class="text-primary">
                        {{row.item.isActive==1 ? $t("lms.courseList.active") : $t("lms.courseList.inActive")}}    
                    </span>
                </template>
                <template v-slot:cell(isDefault)="row">
                    <span class="text-primary">
                        {{row.item.isActive==1 ? $t("lms.courseList.yes") : $t("lms.courseList.no")}}    
                    </span>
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
        </b-col>
    </b-row>
</template>
<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import {EventBus} from '@/EventBus.js';
import vue from 'vue';
export default {
    name:"LabList",
    props:["buildLab","purpose","addToModulep","moduleId"],  // purpose: 1 - lab , 2-lecture , 3-lecture from module builder,4-lab from module builder 
    data(){
        return {
            fields: [
                
            ],
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20,
            tableVariant:'light',
            filter:"",
            selectMode:'multi',
            selectedRows:[],
            labId:0
        }
    },
    methods:{
        removeFromModule(labId){
            this.removeFromModulep(labId)
        },
        addToModule(labId){  
            this.addToModulep(labId);
        },
        createLabComp(labId){
            this.buildLab(labId);
        },
        sysChange(){
            this.$refs.labTable.refresh();  
        },
        deleteRecord(){
            let warn = confirm("Сіз сенімдісіз бе ?");
            if(warn){
            
                if(this.selectedRows.length>0){
                axios.post(apiDomain+'/lab/dellab',this.selectedRows,{headers:getHeader()})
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
            let Id = this.selectedRows[0].labId;
            if(Id>0){
                if(this.purpose==1){
                    EventBus.$emit("updateLab",{'labId':Id});
                }
                if(this.purpose==2){
                    EventBus.$emit("updateLecture",{'labId':Id});
                }
            }
          }
        
        },
    

        onLabSelected(items){
            this.selectedRows=items;
        },
        
        labProvider(ctx){
            //alert("yes");
            this.isBusy = false
            ctx.roleId=this.roleId;
            let url = null;
            if(this.purpose==1 || this.purpose==4){
                url="list";
            }
            if(this.purpose==2 || this.purpose==3){
                url="lecturelist";
            }
            let promise = axios.post(apiDomain+'/lab/'+url,ctx,{headers:getHeader()});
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
    },
    created(){
        if(this.purpose==1){
            this.fields.push(
                {
                        key: 'labId',
                        label: 'ID',
                },
                {
                    key: 'labName',
                    label: 'lms.labList.labName',
                },
                // {
                //     key: 'moduleName',
                //     label: 'lms.courseList.moduleName',
                // },
                {
                    key: 'dbServers',
                    label: 'lms.labList.servers',
                },
                {
                    key: 'labFiles',
                    label: 'lms.labList.labFiles',
                },
                {
                    key: 'isActive',
                    label: 'lms.courseList.status',
                }
            );
        }
        if(this.purpose==2){
            this.fields.push(
                {
                    key: 'labId',
                    label: 'ID',
                },
                {
                    key: 'labName',
                    label: 'lms.labList.lectureName',
                },
                // {
                //     key: 'moduleName',
                //     label: 'lms.courseList.moduleName',
                // },
                {
                    key: 'labFiles',
                    label: 'lms.labList.labFiles',
                },
                {
                    key: 'isDefault',
                    label: 'lms.courseList.isDefault',
                },
                {
                    key: 'isActive',
                    label: 'lms.courseList.status',
                }
            );
        }
        if(this.purpose==3){
            this.fields.push(
                {
                        key: 'labId',
                        label: 'ID',
                },
                {
                    key: 'labName',
                    label: 'lms.labList.lectureName',
                },
                // {
                //     key: 'moduleName',
                //     label: 'lms.courseList.moduleName',
                // },
                {
                    key: 'labFiles',
                    label: 'lms.labList.labFiles',
                },
                {
                    key: 'addToModule',
                    label: 'lms.labList.addToModule',
                },

                {
                    key: 'isActive',
                    label: 'lms.courseList.status',
                }
            );
        }
        if(this.purpose==4){
            this.fields.push(
                {
                        key: 'labId',
                        label: 'ID',
                },
                // {
                //     key: 'moduleName',
                //     label: 'lms.courseList.moduleName',
                // },
                {
                    key: 'labName',
                    label: 'lms.labList.labName',
                },
            
                {
                    key: 'labFiles',
                    label: 'lms.labList.labFiles',
                },
                {
                    key: 'addToModule',
                    label: 'lms.labList.addToModule',
                },

                {
                    key: 'isActive',
                    label: 'lms.courseList.status',
                }
            );
        }
        
    }   
}
</script>
