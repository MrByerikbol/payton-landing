<template>
    <div class="row">
         <b-modal 
            size="lg" 
            id="workPriceRefModal" 
            title="Жұмыс бағаcы"
            ref="workPriceRefModal"
            hide-footer>

            <b-row>
                <b-col lg="12">
                   
                    <b-col lg="12" class="my-3">
                    
                        <b-button variant="success" size="sm" class="mr-2" v-b-modal.workPriceModal>Жана</b-button>
                        <b-button variant="info" v-if="selectedWorkPriceRows.length==1" size="sm" @click="updateWorkPriceRecord" class="mr-2">Өңдеу</b-button>
                        <b-button variant="danger" v-if="selectedWorkPriceRows.length>0" size="sm" class="mr-2" @click="deleteWorkPriceRecord">Жою</b-button>
                    </b-col>
                    <b-row>
                        <b-col lg="8">
                            <b-form-input
                                v-model="workPriceFilter"
                                type="search"
                                id="colorInput"
                                size="sm"
                                placeholder="Іздеу "
                            ></b-form-input>
                        </b-col>
                        <b-col lg="4" class="pt-3 text-right">
                            <strong>саны:</strong> {{totalWorkPriceRows}}  
                        </b-col>
                    </b-row>
                    <b-row>
                        <b-col lg="12">
                            <b-table 
                                ref="workPriceTable"
                                striped hover selectable
                                :items="workPriceProvider" 
                                :fields="workPriceFields"
                                :busy.sync="isWorkPriceBusy"
                                :current-page="workPriceCurrentPage"
                                :per-page="workPricePerPage"
                                :filter="workPriceFilter"
                                :select-mode="'multi'"
                                responsive="sm"
                                :small="isSmall"
                                @row-selected="onWorkPriceSelected">
                                
                                <template v-slot:table-busy>
                                    <div class="text-center text-info my-2">
                                    <b-spinner class="align-middle"></b-spinner>
                                    <strong>Жүктелуде...</strong>
                                    </div>
                                </template>
                                <template v-slot:cell(workTypeId)="row">
                                    {{row.item.workTypeId==1 ? 'Прямая' : 'Овальная'}}
                            
                                </template>
                        
                            </b-table>
                        </b-col>
                        <b-col lg="12">
                            <b-pagination
                                v-model="workPriceCurrentPage"
                                :total-rows="totalWorkPriceRows"
                                :per-page="workPricePerPage"
                                align="fill"
                                size="sm"
                                class="my-0"
                                
                            ></b-pagination>
                        </b-col>
                    </b-row>

                    <b-modal id="workPriceModal" title="Жана Жұмыс бағаcын қосу" hide-footer>
                        <b-form v-on:submit.prevent="submitWorkPrice">
                            <b-form-row class="mb-3">
                                
                                <b-col sm="auto" lg="12" md="12">
                                    <label for="workTypeId">Жұмыс түрі.</label>
                                    <select class="form-control"
                                        id="workTypeId"
                                        v-model="workPriceForm.workTypeId"
                                    >
                                        <option value=-1>--таңдау--</option>

                                        <option value=1>Тура</option>
                                        <option value=0>Догал</option>
                                    </select>
                                </b-col>
                                <b-col sm="auto" lg="12" md="12">
                                    <label for="workName">Жұмыс атауы</label>
                                    <input type="text" required class="form-control"
                                        id="workName"
                                        v-model="workPriceForm.workName"
                                    /> 
                                </b-col>
                                <b-col sm="auto" lg="12" md="12">
                                    <label for="workPrice">Жұмыс бағаcы</label>
                                    <input type="number" required class="form-control"
                                        id="workPrice"
                                        v-model="workPriceForm.workPrice"
                                    /> 
                                </b-col>
                                <b-col sm="auto" lg="12" md="12">
                                    <label for="workerPrice">Жұмысшы бағаcы</label>
                                    <input type="number" required class="form-control"
                                        id="workerPrice"
                                        v-model="workPriceForm.workerPrice"
                                    /> 
                                </b-col>
                            </b-form-row>
                            <b-button type="submit" variant="primary" class="mr-2">Енгізу</b-button>
                            <b-button type="reset" variant="danger">Жою</b-button>
                        </b-form>    
                    </b-modal>
                </b-col> 

               
            </b-row>
         </b-modal>
    </div>
</template>

<script>
import {apiDomain,getHeader} from "../config/config";
import axios from 'axios';
export default {
    name : "workPriceRef",
    data(){
        return{
            workPriceForm:{
                id: 0,
                workTypeId : -1,
                workName : "",
                workPrice : 0,
                workerPrice : 0
            },

            workPriceFields: [
                {
                    key: 'workName',
                    label: 'Жұмыс атауы',
                },
                {
                    key: 'workTypeId',
                    label: 'Жұмыс Түрі',
                },
                {
                    key: 'workPrice',
                    label: 'Жұмыс бағаcы',
                },
                {
                    key: 'workerPrice',
                    label: 'Жұмысшы бағаcы',
                }

            ],
            isSmall:true,
            isWorkPriceBusy:false,
            totalWorkPriceRows:0,
            workPriceCurrentPage: 1,
            workPricePerPage: 20, 
            workPriceFilter:"",
            selectedWorkPriceRows:[],

        
        }
    },
    methods:{
        deleteWorkPriceRecord(){
            let warn = confirm("Сіз сенімдісіз бе ?");
            if(warn){
                if(this.selectedWorkPriceRows.length>0){
                let o = new Object();
                o.selectedRows=this.selectedWorkPriceRows;
                o.type='bay_work_price';

                axios.post(apiDomain+'/admin/delivery/deleteref',o,{headers:getHeader()})
                    .then(()=>{
                        this.$refs.workPriceTable.refresh(); 
                    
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
        updateWorkPriceRecord(){
            if(this.selectedWorkPriceRows.length==1){
                let id = this.selectedWorkPriceRows[0].id;
                if(id>0){
                axios.post(apiDomain+'/admin/delivery/getref',{type:'workPrice',id:id},{headers:getHeader()})
                .then(response=>{
                    this.workPriceForm=response.data;
                    this.$bvModal.show('workPriceModal');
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
        submitWorkPrice(evt){
            evt.preventDefault();
            if(this.workPriceForm.workTypeId==-1){
                    this.$bvToast.toast("Жұмыс түрін таңдаңыз", {
                    title: 'Қате туралы ақпарат',
                    autoHideDelay: 5000,
                    variant:'danger'
                })
                return ;
            }
            axios.post(apiDomain+'/admin/delivery/addworkprice/',this.workPriceForm,{headers:getHeader()})
            .then(()=>{
                
                let alertMsg = "Сәтті аяқталды.";
                this.$bvToast.toast(alertMsg, {
                    title: 'Жетістік',
                    autoHideDelay: 5000,
                    variant:"success"
                })  
                this.$bvModal.hide('workPriceModal')
                this.workPriceForm={
                    id:0,
                    workTypeId:-1,
                    workName:"",
                    workPrice:0,
                    workerPrice:0
                }
                this.$refs.workPriceTable.refresh();
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        title: 'Қате туралы ақпарат',
                        autoHideDelay: 5000,
                        variant:'danger'
                    })
                }
            ) 
        },
        onWorkPriceSelected(items){
            this.selectedWorkPriceRows=items;
        },
        workPriceProvider(ctx){
            //alert("yes");
            this.isWorkPriceBusy = true;
            let promise = axios.post(apiDomain+'/admin/pcat/worpricelist',ctx,{headers:getHeader()});

            return promise.then((response) => {
                const result = response.data;
                this.isWorkPriceBusy = false;
                this.totalWorkPriceRows=result.recordCount;
                //alert(JSON.stringify(result));
                return(result.items)
            }).catch(error => {
                this.isWorkPriceBusy = false
                alert(error.message);
                return [];
            });
        }

      
    }
}
</script>
<style scoped>

</style>