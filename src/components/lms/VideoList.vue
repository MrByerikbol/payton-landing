<template>
    <b-row>
        <b-col lg="12" class="mt-3" v-if="purpose==1">
            <b-button variant="success" size="sm" class="mr-2" v-b-modal.videoModal>Жана</b-button>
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
                ref="videoTable"
                striped hover selectable
                :items="videoProvider" 
                :fields="fields"
                :busy.sync="isBusy"
                :current-page="currentPage"
                :per-page="perPage"
                table-variant='light'
                :filter="filter"
                :select-mode="selectMode"
                selected-variant="danger"
            
                @row-selected="onVideoSelected"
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

                <template #head(name)="data">
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                </template>
                <template #head(description)="data">
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                </template>
                 <template #head(showVideo)="data">
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                </template>
                <template v-slot:cell(showVideo)="row">
                    <div class="text-left text-danger ">
                        <b-icon-eye @click="viewVideo(row.item.videoPath)"></b-icon-eye>
                    </div>
                </template>

                <template #head(addToModule)="data">
                    <div class="text-left text-info ">{{$t(data.label)}}</div>
                </template>
                
                <template v-slot:cell(addToModule)="row">
                    <b-button variant="outline-success" 
                         v-if="row.item.moduleIds.split(',').filter(m=>Number(m)==Number(moduleId)).length==0"
                         size="sm" @click="addToModule(row.item.videoId)">
                        Add video 
                    </b-button>

                    <b-button variant="outline-danger" 
                         v-if="row.item.moduleIds.split(',').filter(m=>Number(m)==Number(moduleId)).length>0"
                         size="sm" @click="addToModule(row.item.videoId)">
                        Remove video
                    </b-button>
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

            <b-modal id="videoModal" :title="$t('lms.videoList.createVideo')" hide-footer size="lg" @hidden="sysChange">
                <VideoForm :sysChange="sysChange"></VideoForm>
            </b-modal>
            <b-modal id="videoViewModal" :title="$t('lms.videoList.createVideo')" hide-footer size="xl">
                <iframe class="w-100" style="height:600px" :src="'https://www.youtube.com/embed/'+videoPath+'?rel=0'" allowfullscreen></iframe>
            </b-modal>
        </b-col>
    </b-row>
</template>
<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import VideoForm from "@/components/lms/VideoForm"
import vue from 'vue';
export default {
    name:"VideoList",
    components:{VideoForm},
    props:["purpose","addVideoToModulep","moduleId","removeFromModulep"],  // purpose: 1 - video , 2-vide from module builder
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
            labId:0,
            videoPath :""
        }
    },
    methods:{
        addToModule(videoId){  
            this.addVideoToModulep(videoId);
        },
        viewVideo(videoPath){  
            this.videoPath = videoPath;
            this.$bvModal.show("videoViewModal")
        },
        removeFromModule(labId){
            this.removeFromModulep(labId)
        },
       

        sysChange(){
            this.$refs.videoTable.refresh();  
        },

        deleteRecord(){
            let warn = confirm("Сіз сенімдісіз бе ?");
            if(warn){
            
                if(this.selectedRows.length>0){
                axios.post(apiDomain+'/video/delete',this.selectedRows,{headers:getHeader()})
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
        // updateRecord(){
        //   if(this.selectedRows.length==1){
        //     let Id = this.selectedRows[0].Id;
        //     if(Id>0){
        //       axios.get(apiDomain+'/admin/getuser/'+Id,{headers:getHeader()})
        //       .then(response=>{
        //         this.userForm=response.data;
        //         this.$bvModal.show('userModal')    
        //       })
        //       .catch(error => {
        //           //console.log(error.message)
        //           this.$bvToast.toast(error.message, {
        //               title: 'алдаа',
        //               autoHideDelay: 5000
        //           })
        //       }) 
        //     }
        //   }
        
        // },
    

        onVideoSelected(items){
            this.selectedRows=items;
        },
        
        videoProvider(ctx){
            //alert("yes");
            this.isBusy = false
            let promise = axios.post(apiDomain+'/video/list',ctx,{headers:getHeader()});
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
                    key: 'videoId',
                    label: 'ID',
                },
                {
                    key: 'name',
                    label: 'lms.videoList.name',
                },
                {
                    key: 'description',
                    label: 'lms.videoList.description',
                },
                {
                    key:"showVideo",
                    label:'lms.videoList.showVideo'
                }
            );
        }
        if(this.purpose==2){
            this.fields.push(
                {
                    key: 'videoId',
                    label: 'ID',
                },
                {
                    key: 'name',
                    label: 'lms.videoList.name',
                },
                {
                    key: 'description',
                    label: 'lms.videoList.description',
                },
                {
                    key:"showVideo",
                    label:'lms.videoList.showVideo'
                },
                {
                    key:"addToModule",
                    label:'lms.videoList.addToModule'
                }
            );
        }
       
        
    }   
}
</script>
