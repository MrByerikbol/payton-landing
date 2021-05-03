<template>
    <b-row>
      <b-col lg="5">  
        <b-col lg="12">
            <h3>
            <span class="bd-content-title">Қоймалар тізімі.</span>
            </h3>
        </b-col>
        <b-col lg="12" class="mt-3">
        
            <!-- <b-button variant="success" size="sm" class="mr-2" v-b-modal.wareHouseModal>Жана</b-button>
            <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord" class="mr-2">Өңдеу</b-button>
            <b-button variant="danger" v-if="selectedRows.length>0" size="sm" class="mr-2" @click="deleteRecord">Жою</b-button> -->

        </b-col>
        <b-form-row>
            <b-col lg="6">
                <b-form-group
            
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
                    placeholder="Іздеу "
                    ></b-form-input>
                    
                </b-input-group>
                </b-form-group>
            </b-col>
            <b-col lg="6" class="pt-3 text-right">
                <strong>саны:</strong> {{totalRows}}  
            </b-col>
        </b-form-row>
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
            @row-dblclicked="rowDoubleClick"
            @row-selected="onWareHouseSelected"
            >
            <template v-slot:table-busy>
            <div class="text-center text-info my-2">
                <b-spinner class="align-middle"></b-spinner>
                <strong>Жүктелуде...</strong>
            </div>
            </template>
           <template v-slot:cell(getDetail)="row">
                <!-- {{row.item}} -->
                <b-button @click="chargeWareHouse(row.item.id,row.item.wareHouseName)" class="text-left mr-1 mt-1" variant="success" size="sm">
                    Тауар енгізу    
                </b-button>
            </template>    

           <template v-slot:cell(chargeOff)="row">
                <!-- {{row.item}} -->
                <b-button v-if="hasRole('ADMIN')"
                   @click="chargeOffWareHouse(row.item.id,row.item.wareHouseName)" class="text-left mr-1 mt-1" variant="info" size="sm">
                   Қоймадан шығару    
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

        <b-modal id="wareHouseModal" title="Жаңа қойма енгізу" hide-footer>
            <b-form v-on:submit.prevent="submitWareHouse">
                <b-form-row class="mb-3">

                    <b-col sm="auto" md="12">
                        <label for="wareHouseName">Қойманың атауы</label>
                        <b-form-input
                            id="name"
                            v-model="wareHouseForm.wareHouseName"
                            type="text"
                            required
                            placeholder="Қойманың атауы"
                        ></b-form-input>
                    </b-col>
                </b-form-row>
                <b-button type="submit" variant="primary" class="mr-2">Енгізу</b-button>
                <b-button type="reset" variant="danger">Жою</b-button>
            </b-form>    
        </b-modal>


        <b-modal 
            size="lg" 
            id="productListModal" 
            :title="'Өнімді қоймаға енгізу { '+ chargingWareHouse +' }'"
            ref="detailModal"
            @hide="onDetailModalClose"
            @shown="getCurrentDate"
            hide-footer>
            <b-form v-on:submit.prevent="addProductToWareHouse1" v-if="hasRole('ADMIN') || hasRole('OPERATOR')">
                    <b-form-row class="mb-3">
                        <b-col lg="4" sm="auto" md="3">
                            <label for="productCat">Түрі</label>
                            <select v-model="catId" @change="catChange" class="form-control">
                                <option value=0>--таңдау--</option>
                                <option v-for="(c ,i) in productCats" :value=c.catId :key="i">
                                    {{c.catName}}
                                </option>
                            </select>
                        </b-col>
                        <b-col lg="4" sm="auto" md="4">
                            <label class="mr-sm-2" >Түсі таңдау</label>
                            <model-list-select
                                :list="productColors"
                                option-value="id"
                                option-text="name"
                                v-model="selectedColor"
                                placeholder="Түсі таңдау"
                                @searchchange="searchColor"
                                :isDisabled="catId==0 ? true : false"
                            >
                            </model-list-select>
                        </b-col>
                        <b-col lg="4" sm="auto" md="3">
                            <label for="productCat">Өлшемі</label>
                            <select @change="findProduct" :disabled=" !selectedColor.id ? true : false " v-model="measureId" class="form-control">
                                <option value=0>--таңдау--</option>
                                <option v-for="(c ,i) in productFilteredMeasures" :value=c.id :key="i">
                                    {{c.measureName}}
                                </option>
                            </select>
                        </b-col>
                        
                    </b-form-row>
                    <b-form-row class="mb-3" >
                        <b-col sm="auto" md="4">
                            <label class="mr-sm-2" for="productChargePrice">Тауар Бағасы</label>
                            <b-form-input
                                id="productChargePrice"
                                v-model="selectedProduct.productPrice"
                                type="number"
                                
                            ></b-form-input>
                        </b-col>
                        <b-col sm="auto" md="4">
                            <label class="mr-sm-2" for="productCount">Тауар саны</label>
                            <b-form-input
                                id="productCount"
                                v-model="productCount"
                                type="number"
                               
                            ></b-form-input>
                        </b-col>
                        <b-col sm="auto" md="4">
                            <label class="mr-sm-2" for="chargeTotalPrice1">барлық сомасы</label>
                            <input type="number"
                                id="chargeTotalPrice1"
                                v-model="chargeTotalPrice"
                                class="form-control"
                                disabled 
                            />
                        </b-col>
                        
                    </b-form-row>
                    <b-form-row>
                        <!-- <b-col lg="6" class="pt-2">
                            <datepicker format="yyyy-MM-dd" 
                                :clear-button="true" 
                                @cleared="chargeDate=''" 
                                input-class="form-control w-75 d-inline"
                                v-model="chargeDate"
                                id="datePickerInput"
                                :language="kk"
                                placeholder="Өнімнің енгізілген күнін енгізіңіз"></datepicker>
                        </b-col> -->
                        
                        <b-col lg="6" md="3" class="pt-2">
                            <b-button  v-if="selectedProduct.id && selectedProduct.id>0"
                                @click="addProduct" class="btn-block" variant="info">
                                Қоймаға енгізу
                            </b-button>
                        </b-col>
                    </b-form-row>

                   
                    <b-form-row class="mb-3">
                        <b-col lg="6">
                            <b-form-group
                            label-cols-sm="1"
                            label-align-sm="left"
                            label-size="sm"
                            label-for="filterInputDetail"
                            class="mb-2 mt-3"
                            >
                            <b-input-group size="sm">
                                <b-form-input
                                v-model="filterDetail"
                                type="search"
                                id="filterInputDetail"
                                placeholder="Іздеу "
                                ></b-form-input>
                                
                            </b-input-group>
                            </b-form-group>
                        </b-col>
                        <b-col lg="2" class="pt-3 text-right">
                            <strong>Тауар саны:</strong>  {{recentSumOfProductCount}}  
                        </b-col>
                        <b-col lg="2" class="pt-3 text-right">
                            <strong>барлық Бағасы:</strong> {{recentSumOfProductPrice}}  
                        </b-col>

                        <b-col lg="2" class="pt-3 text-right">
                            <strong>Жазба:</strong> {{totalRowsDetail}}  
                        </b-col>

                        <b-table 
                            ref="detailTableRef"
                            striped hover selectable
                            :items="detailProvider" 
                            responsive
                            :fields="fieldsDetail"
                            :busy.sync="isBusyDetail"
                            :current-page="currentPageDetail"
                            :per-page="perPageDetail"
                            :table-variant="'info'"
                            :filter="filterDetail"
                            :select-mode="selectMode"
                            selected-variant="danger"
                        
                            @row-selected="onDetailSelected"
                            >
                            <template v-slot:cell(id)="{ rowSelected }">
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
                           
                        </b-table>
                        <b-pagination
                            v-model="currentPageDetail"
                            :total-rows="totalRowsDetail"
                            :per-page="perPageDetail"
                            align="fill"
                            size="sm"
                            class="my-0"
                            
                        ></b-pagination>    
                    </b-form-row>
                </b-form>    
            </b-modal>
            <WareHouseChargeOffModal v-if="hasRole('ADMIN') || hasRole('OPERATOR')" v-on:refreshTrigger="listRefresher"
                :choosenWareHouseId="chargeOffWareHouseId" 
                :choosenWareHouseName="chargeOffWareHouseName"
                :productCats = "productCats"
                :productMeasures = "productMeasures"    
                ></WareHouseChargeOffModal>

        </b-col>
        <b-col lg="7">
            <b-col lg="12">
                <h3>
                    <span class="bd-content-title">Қоймадағы тауар ақпараты</span>
                </h3>
            </b-col>
            <b-form-row>
                <b-col lg="12" class="mt-1">
                    <b-button  size="sm" variant="secondary" @click="getGeneralInOut">Кірістер мен шығыстар туралы ақпарат</b-button>
                </b-col>
            </b-form-row>
            <b-form-row>
                <b-col lg="6">
                    <select class="form-control-sm mt-3" v-model="wId" @change="getWareHouseProduct">
                        <option value=0>---Қойма таңдау---</option>
                        <option v-for="(w,index) in wareHouses" :value="w.wareHouseId" :key="index">
                            {{w.wareHouseName}}
                        </option>
                    </select>    
                </b-col>
                <b-col lg="6">
                    <b-form-group
                        label-cols-sm="1"
                        label-align-sm="left"
                        label-size="sm"
                        label-for="filterInput"
                        class="mb-2 mt-3"
                        >
                        <b-input-group size="sm">
                            <b-form-input
                            v-model="filterWareHouseProduct"
                            type="search"
                            id="filterInput"
                            placeholder="Іздеу "
                            ></b-form-input>
                            
                        </b-input-group>
                    </b-form-group>
                </b-col>
                <b-col lg="12">
                    <b-form-row v-if="wId>0">
                        <b-col lg="6" md="6" sm="12">
                            <span class="w-100 mb-2">Баланс басталуы</span>
                            <input placeholder="Баланс басталуы" 
                                v-model="balanceBegin"
                                @change="balanceKeyChange"
                                class="form-sm-control w-100" type="number"/>
                        </b-col>    
                        <b-col lg="6" md="6" sm="12">
                            <span class="w-100 mb-2">Баланс аякталуы</span>
                            <input placeholder="Баланс аякталуы"
                                @change="balanceKeyChange"
                                v-model="balanceEnd" class="form-sm-control float-right w-100" type="number"/>
                        </b-col>    
                    </b-form-row>    
                </b-col> 
                <b-col lg="12" class="text-info pt-2" v-if="wId>0">
                   <b-row>
                       <b-col lg="5">
                           <span class="text-info">
                               Бір параққа элементтің саны :
                           </span>
                       </b-col>
                        <b-col lg="3">
                           <span class="text-info">
                               <select v-model="perPageWareHouseProduct" @change="getWareHouseProduct" class="form-control-sm">
                                   <option  v-for="(n,i) in perPageOptions" :key="i"
                                     :value="n">
                                       {{n}}
                                   </option>
                               </select>
                           </span>
                       </b-col>
                       <b-col lg="4">
                           <b-button block variant="info" md @click="printWareHouseProduct">Басып шығару</b-button>
                       </b-col>
                   </b-row>

                </b-col>
                <b-col lg="12" class="py-3 text-right text-info">
                    Тауар барлық саны:<strong>{{sumOfProductCount}}</strong>
                    Cомасы:<strong>{{sumOfProductPrice}}</strong>
                    Жазба саны:<strong> {{totalRowsWareHouseProduct}}</strong>
                    
                </b-col>
                <b-col lg="12" id="tableContainer">
                    <b-table 
                        ref="wareHouseProductTable"
                        striped hover selectable
                        responsive
                        small
                        :items="wareHouseProductProvider" 
                        :fields="wareHouseProductFields"
                        :busy.sync="isBusyWareHouseProduct"
                        :current-page="currentPageWareHouseProduct"
                        :per-page="perPageWareHouseProduct"
                        :table-variant="'warning'"
                        :filter="filterWareHouseProduct"
                        :select-mode="selectMode"
                        selected-variant="danger"
                        @row-dblclicked="inOutDblClick"
                        @row-selected="onWareHouseProductSelected"
                        >
                        <template v-slot:cell(id)="{ selectedRowWareHouseProduct }">
                            <template v-if="rowSelected">
                                <span aria-hidden="true">&check;</span>
                                <span class="sr-only">Selected</span>
                            </template>
                            <template v-else>
                                <span aria-hidden="true">&nbsp;</span>
                                <span class="sr-only">Not selected</span>
                            </template>
                        </template>
                        <template v-slot:cell(future)="row">
                        <span class="text-danger text-center d-block">
                            {{row.item.future=='future' ? 'Тапсырыссыз' : row.item.future}} 
                            </span>
                        </template>   
                        <template v-slot:table-busy>
                            <div class="text-center text-info my-2">
                                <b-spinner class="align-middle"></b-spinner>
                                <strong>Жүктелуде...</strong>
                            </div>
                        </template>
                    
                    </b-table>
                </b-col>
                <b-pagination
                    v-model="currentPageWareHouseProduct"
                    :total-rows="totalRowsWareHouseProduct"
                    :per-page="perPageWareHouseProduct"

                    align="fill"
                    size="sm"
                    class="my-0"
                    
                ></b-pagination>
                
                <ProductInOut 
                    :pChoosenWareHouseId="wId"
                    :pChoosenOffWareHouseId="wId" 
                    :pWareHouses="wareHouses" 
                    :pProductName="choosenProductName"

                    v-if="hasRole('ADMIN') || hasRole('OPERATOR')"></ProductInOut>
            </b-form-row>    
        </b-col>
    </b-row>
</template>

<script>
import axios from 'axios';
import {mapActions,mapState} from 'vuex';
import {apiDomain,getHeader} from "../config/config";
//import { ModelListSelect } from 'vue-search-select'
//import Datepicker from 'vuejs-datepicker';
import {kk} from 'vuejs-datepicker/dist/locale'
import WareHouseChargeOffModal from './WareHouseChargeOffModal';
import ProductInOut from './ProductInOut';
//const moment = require('moment')
//require('moment/locale/es')

export default {

  name: 'WareHouse',
  
  data(){
    return {
      kk: kk,
      fields: [
          {
            key: 'id',
            label: 'Id',
          },
          {
            key: 'wareHouseName',
            label: 'Қойма атауы',
          },
          {
            key: 'getDetail',
            label: 'Қоймаға енгізу',
          },
          {
            key: 'chargeOff',
            label: 'Қоймадан шығару',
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
      // for warehouseproduct

      wareHouseProductFields: [
         
          {
              key:'catName',
              label:'Түрі'
          },
          {
            key: 'productName',
            label: 'атауы',
          },
          {
            key: 'measureName',
            label: 'Өлшемі',
          },
          {
              key:'productCount',
              label:'саны'
          },
          {
              key:'future',
              label:'Табсырыстан кейiн'
          },
          
          {
              key:'lastChargeDate',
              label:'Cонгы өзгерис'
          }
         
      ],
      isBusyWareHouseProduct:false,
      totalRowsWareHouseProduct:0,
      currentPageWareHouseProduct: 1,
      perPageWareHouseProduct: 20,
      //tableVariant:'light',
      filterWareHouseProduct:"",
      //selectMode:'multi',
      selectedRowsWareHouseProduct:[],

      //for detail
      fieldsDetail: [
          {
            key: 'catName',
            label: 'Түрі',
          },
          {
            key: 'productName',
            label: 'Тауар атауы',
          },
          {
            key: 'measureName',
            label: 'Өлшемі',
          },
          {
            key: 'productPrice',
            label: 'Бағасы',
          },
          {
            key: 'productCount',
            label: 'Тауар саны',
          },
          {
            key: 'totalPrice',
            label: 'барлық Бағасы',
          },
          {
            key: 'chargeDate',
            label: 'кірген Уақыты',
          },
          {
            key: 'createdDate',
            label: 'Енгізiлген уақыты',
          }
      ],
      isBusyDetail:false,
      totalRowsDetail:0,
      currentPageDetail: 1,
      perPageDetail: 20,
      tableVariantDetail:'light',
      filterDetail:"",
      selectedRowsDetail:[],   

      


      //begining of the form submission
      wareHouseForm:{
        id:0,
        wareHouseName:""
      },

      catId : 0,
      colorId : 0,
      measureId:0,
    
      isColorDisabled : true,
      productColors : [],
      selectedColor:{},

      selectedProduct:{},
      productCount:0,
      wareHouseId:0,
      chargeDate:"",
      recentSumOfProductPrice:0,
      recentSumOfProductCount:0,
      chargingWareHouse:"",
      wareHouses:[],
      selectedChargeProduct:{},
      searchProducts : [],
      wId : 0 ,
      chargeOffWareHouseId:0,
      chargeOffWareHouseName:"",

      choosenProductName : "",

      sumOfProductPrice : 0,
      sumOfProductCount : 0,

      //the additional development
      productMeasures: [],
      productFilteredMeasures:[],
      productCats : [],
      balanceBegin:0,
      balanceEnd:0,
      perPageOptions : []
    }
  },
  methods:{
    printWareHouseProduct(){
       
        this.$htmlToPaper('tableContainer');
    },
    balanceKeyChange(){
        this.$refs.wareHouseProductTable.refresh();
    },
    catChange(){
        if(this.catId>0){
            this.productFilteredMeasures=this.productMeasures.filter(m=>m.catId===this.catId);
        }
        this.findProduct();
    },
    findProduct(){
        //alert("came here");
        if(this.catId > 0 && this.selectedColor.id>0 && this.measureId>0){
            let findJSON  = {
                catId : this.catId,
                colorId : this.selectedColor.id,
                measureId : this.measureId
               

            };
            axios.post(apiDomain+'/admin/bay_warehouse/findproduct',findJSON,{headers:getHeader()})
            .then(response=>{
                
                if(!response.data){
                    this.selectedProduct={};
                    this.productCount=0;
                }   
                else{
                    //alert(JSON.stringify(response.data));
                    this.selectedProduct=response.data;
                } 
                
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'алдаа',
                    autoHideDelay: 5000,
                    variant:'danger'
                })
            });     
        }
        else{
            this.selectedProduct= {};
            this.productCount=0;
        }
    },
    listRefresher(){
        this.$refs.wareHouseProductTable.refresh();
    },
    //hamgiin ahnii row double click event barj avlaa Baybesik {2019-12-14}
    rowDoubleClick(row){
        if(this.wId !=row.id){
            this.wId=row.id;
            this.$refs.wareHouseProductTable.refresh();
        }else{
            this.wId=0;
            this.$refs.wareHouseProductTable.refresh();
            this.totalRowsWareHouseProduct=0;
            this.sumOfProductPrice=0;
            this.sumOfProductCount=0;
        } 
    },
    inOutDblClick(row){
        this.choosenProductName=row.productName;
        this.$bvModal.show("inOutModal");
    },
    getGeneralInOut(){
        this.choosenProductName='';
        this.choosenWareHouseId=0;
        this.$bvModal.show("inOutModal");
    },
    getWareHouseProduct(){
        //alert("first attempt " +this.wId);
        this.$refs.wareHouseProductTable.refresh();
    },
    onDetailModalClose(){
        //alert("this can be shown before do something "+this.wareHouseId);
        axios.post(apiDomain+'/admin/bay_warehouse/to_old/',
        {'wareHouseId':this.wareHouseId , 'type':'in'},{headers:getHeader()});
        this.$refs.wareHouseTable.refresh();
        this.$refs.wareHouseProductTable.refresh();
    },
    ...mapActions([
       'setLoginedUser'
    ]),
    getLoginedUser(){
     
      this.setLoginedUser();  
    },
    hasRole(roleName){
        
      let roleNames = this.loginedUser.roles;
     
      if(roleNames.length>0){
        //alert(JSON.stringify(roleNames));
        for(let r=0;r<roleNames.length;r++){
          
          if(roleNames[r].roleName===roleName){
            this.roleResult=true;
            return true;
            
          }
        }
      }
      else{
        this.roleResult=false;
        return false;
      }
      
    },
    uChange(){
        this.searchProducts=[];
    },
    addProductToWareHouse1(){

    },
    searchChargeProduct(searchText){
        if(this.userProductChargeType>0){
            let searchJSON =  null;
            if(this.userProductChargeType==1){
                if(this.userProductForm.wareHouseId>0 && searchText.trim().length>0){
                    searchJSON = {'chargeType':this.userProductChargeType,'wareHouseId':this.userProductForm.wareHouseId,'searchText':searchText};
                }
            }
            if(this.userProductChargeType==2){
                if(this.userProductForm.fromDeliveryUserId>0 
                    && searchText.trim().length>0){

                    searchJSON = {'chargeType':this.userProductChargeType,
                        'fromDeliveryUserId':this.userProductForm.fromDeliveryUserId,'searchText':searchText};
                }
            }
            if(this.userProductChargeType==3){
                if(searchText.trim().length>0){
                    searchJSON = {'chargeType':this.userProductChargeType,
                        'fromDeliveryUserId':this.userProductForm.fromDeliveryUserId,'searchText':searchText};
                }
            }
            if(searchJSON!=null){
                axios.post(apiDomain+'/admin/delivery/searchchargeproduct/',searchJSON,{headers:getHeader()})
                .then(response=>{
                    //this.$refs.wareHouseTable.refresh();  
                    this.searchProducts=response.data;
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
    showChargeModal(){
        this.selectedChargeProduct={};
        this.$bvModal.show("userProductChargeModal");
        this.searchProducts=[];
    },
    chargeOffWareHouse(wHouseId,chargingWareHouse){
        //alert(wHouseId);
        this.chargeOffWareHouseId=wHouseId;
        this.chargeOffWareHouseName=chargingWareHouse;
        this.$bvModal.show("chargeOffModal");
        
    },
    chargeWareHouse(wHouseId,chargingWareHouse){
        //alert(wHouseId);
        this.wareHouseId=wHouseId;
        this.chargingWareHouse=chargingWareHouse;
        this.$bvModal.show("productListModal");
        //this.$refs.detailTableRef.refresh();
    },
    addProduct(){
        if(confirm("Сіз сенімдісіз бе ?")){
            if(this.selectedProduct.id 
                    && this.selectedProduct.id>0){
                //let dbChargeDate = null;
                // if(this.chargeDate!=""){

                //     dbChargeDate=moment(new Date()).format('YYYY-MM-DD');
                // }
                //dbChargeDate=moment(new Date()).format('YYYY-MM-DD');
                if(this.wareHouseId>0 && this.chargeTotalPrice && this.chargeTotalPrice>0){
                    let newProduct=
                    {
                        productId:this.selectedProduct.id,
                        productCount:this.productCount,
                        wareHouseId:this.wareHouseId,
                        //chargeDate :dbChargeDate,
                        productPrice:this.selectedProduct.productPrice

                    };
                    axios.post(apiDomain+'/admin/delivery/addproducttowarehouse',newProduct,{headers:getHeader()})
                    .then(response=>{
                        this.products=[];
                        //this.$refs.wareHouseTable.refresh();  
                        let result = response.data;
                        let responseText=null;

                        if("success"==result){
                            responseText="Операция сәтті аяқталды."
                            this.selectedProduct={};
                            this.productCount=0;
                            this.chargeDate="";
                            this.selectedColor={};
                            this.productColors=[];
                            this.catId=0;
                            this.colorId=0;
                            this.measureId=0;
                         

                        
                            this.$refs.detailTableRef.refresh();
                        }
                        else{
                            responseText="Қате пайда болды, қайталап көріңіз."
                        }
                        if(responseText!=null){
                            this.$bvToast.toast(responseText, {
                                title: 'ақпарат',
                                autoHideDelay: 5000
                            })
                        }
                        this.selectedProduct={};
                        this.productCount=0;
                    })
                    .catch(error => {
                        //console.log(error.message)
                        this.$bvToast.toast(error.message, {
                            title: 'алдаа',
                            autoHideDelay: 5000
                        })
                    })     
                }
                else{
                    this.$bvToast.toast('Барлық өрістерді толтырыңыз', {
                        title: 'алдаа',
                        autoHideDelay: 5000
                    })
                }

            }
            else{
                this.$bvToast.toast('Сіз таңдаған өнім дерекқорда жоқ. .', {
                    title: 'тауар табу !!!',
                    autoHideDelay: 5000,
                    variant:'danger'
                })    
            }
        }
    },
    searchColor(searchText){
        if(this.wareHouseId>0 && searchText.trim().length>0){
            this.measureId=0;
           
            this.selectedColor={};
            axios.get(apiDomain+'/admin/delivery/searchcolor/'+this.wareHouseId+'/'+searchText,{headers:getHeader()})
            .then(response=>{
                //this.$refs.wareHouseTable.refresh();  
                this.productColors=response.data;
                
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'алдаа',
                    autoHideDelay: 5000
                })
            })     
        }
        
    },
    getCurrentDate(){
         //alert("i called");
         axios.get(apiDomain+'/admin/bay_warehouse/getcurrentdate',{headers:getHeader()})
        .then(response=>{
            this.chargeDate=response.data;
            
        })
        .catch(error => {
            //console.log(error.message)
            this.$bvToast.toast(error.message, {
                title: 'алдаа',
                autoHideDelay: 5000
            })
        })         
    },
    deleteRecord(){
      let warn = confirm("Сіз сенімдісіз бе ?");
      if(warn){
        if(this.selectedRows.length>0){
          let o = new Object();
          o.selectedRows=this.selectedRows;
          o.type='del_warehouse';
          
          axios.post(apiDomain+'/admin/delivery/deleteref',o,{headers:getHeader()})
            .then(()=>{
              this.$refs.wareHouseTable.refresh();  
              this.getRef(6);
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
    updateRecord(){
      if(this.selectedRows.length==1){
        let id = this.selectedRows[0].id;
        if(id>0){
          axios.post(apiDomain+'/admin/delivery/getref',{type:'warehouse',id:id},{headers:getHeader()})
          .then(response=>{
            this.wareHouseForm=response.data;
            this.$bvModal.show('wareHouseModal')  
            this.getRef(6);  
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
    submitWareHouse(evt){
          evt.preventDefault();
          axios.post(apiDomain+'/admin/delivery/addwarehouse/',this.wareHouseForm,{headers:getHeader()})
            .then(()=>{
                let alertMsg = "Қойма сәтті құрылды.";
                this.$bvToast.toast(alertMsg, {
                    title: 'Жетістік',
                    autoHideDelay: 5000
                })  
                this.$bvModal.hide('wareHouseModal')
                this.wareHouseForm={
                    id:0,
                    wareHouseName:""
                }
                this.$refs.wareHouseTable.refresh();
                this.getRef(6);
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
    onDetailSelected(items){
      this.selectedRowsDetail=items;
    },
    onWareHouseProductSelected(items){
        this.selectedRowsWareHouseProduct=items;
    },
    wareHouseProvider(ctx){
        //alert("yes");
        this.isBusy = false
        let promise = axios.post(apiDomain+'/admin/delivery/warehouselist',ctx,{headers:getHeader()});
        return promise.then((response) => {
          const result = response.data;
          this.isBusy = false
          this.totalRows=result.recordCount;
          //alert(JSON.stringify(result));
          return(result.items)
        }).catch(error => {

          this.isBusy = false
          alert(error.message);
          return []
        })
    },
    wareHouseProductProvider(ctx){
        
        if(this.wId>0){
            ctx.balanceBegin=this.balanceBegin;
            ctx.balanceEnd=this.balanceEnd;
            ctx.wareHouseId = this.wId;
            this.isBusyWareHouseProduct = false;
            let promise = axios.post(apiDomain+'/admin/bay_warehouse/getwarehouseproducts',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusyWareHouseProduct = false;
                this.totalRowsWareHouseProduct=result.dataList.recordCount;
                this.sumOfProductCount=result.sumOfProductCount;
                
                this.sumOfProductPrice=result.sumOfPrice;
              
                return(result.dataList.items);
            }).catch(error => {
                alert(error.message);
                this.isBusyWareHouseProduct = false;
                return []
            })
        }
        return [];

    },
    detailProvider(ctx){
        //alert("yes");
        if(this.wareHouseId>0){
            //alert("yes");
            ctx.wareHouseId=this.wareHouseId;
            this.isBusyDetail = false;
            let promise = axios.post(apiDomain+'/admin/bay_warehouse/getrecentproducts',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusyDetail = false
                this.totalRowsDetail=result.dataList.recordCount;

                this.recentSumOfProductCount = result.sumOfProductCount;
                this.recentSumOfProductPrice = result.sumOfPrice;

                return(result.dataList.items);
            }).catch(error => {
            this.isBusyDetail = false
            alert(error.message);
            return []
            })
        }
    },
    getRef(type){
        axios.get(apiDomain+'/admin/delivery/refs/'+type,{headers:getHeader()})
        .then(response=>{
            if(type===5){
                this.deliveryUsers=response.data;
            }
            if(type===6){
                this.wareHouses=response.data;
            }
            if(type===12){
                this.productMeasures=response.data;
            }
            if(type===7){
                this.productCats=response.data;
            }
        });  
    }
  },
  created(){
      this.getRef(6);
      this.getRef(7);
      this.getRef(12);
      this.getLoginedUser();
      for (let p=20;p<=1000; p=p+20){
          this.perPageOptions.push(p);
      }
  },
  components: {
    //ModelListSelect,
    //Datepicker,
    WareHouseChargeOffModal,
    ProductInOut
  },
  computed:{
    ...mapState([
        'loginedUser'
    ]),
    chargeTotalPrice:{
        //turshik uzev
        get(){return this.selectedProduct.productPrice * this.productCount;}
    }
  }
 
}
</script>
<style lang="css" scoped>
    .extraInputClass{width:90% !important;}
</style>