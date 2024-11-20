<template>
    <b-container fluid>
        <b-row class="p-0 m-0 px-5">
            <b-col lg="12" class="m-0 p-0 py-5">
                <b-row class="m-0 p-0">
                    <b-col lg="4">
                        <h5 class="crypto-main-title">Моя брокерская книга</h5>
                    </b-col>
                    <b-col lg="8" class="text-right pt-5">
                        <span class="payton-desc">Как продать криптовалюту на Payton</span>
                        <a class="no-style payton-link" href="javascript:void(0)">
                            Узнайте сейчаc
                        </a>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M8.16074 6.49408C7.83531 6.81951 7.83531 7.34715 8.16074 7.67259L10.4882 10L8.16074 12.3274C7.83531 12.6528 7.83531 13.1805 8.16074 13.5059C8.48618 13.8314 9.01382 13.8314 9.33926 13.5059L12.2559 10.5893C12.5814 10.2638 12.5814 9.73618 12.2559 9.41074L9.33926 6.49408C9.01382 6.16864 8.48618 6.16864 8.16074 6.49408Z" fill="#E6E8EC"/>
                        </svg>

                    </b-col>
                </b-row>
            </b-col>
          
            <b-col lg="12" class="m-0 p-4 right-out" >
                <b-row class="p-0 m-0">
                    <b-col lg="12" class="m-0 p-0 pt-1 text-left">
                        <svg width="24" style="cursor: pointer;"height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.90906 7.76521C9.50324 7.3906 8.87058 7.4159 8.49597 7.82172L5.2652 11.3217C4.9116 11.7047 4.9116 12.2952 5.26519 12.6782L8.49597 16.1783C8.87057 16.5841 9.50323 16.6094 9.90905 16.2348C10.3149 15.8602 10.3402 15.2276 9.96558 14.8217L8.28397 13L18 13C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11L8.284 11L9.96557 9.17829C10.3402 8.77247 10.3149 8.13981 9.90906 7.76521Z" fill="#777E91"/>
                        </svg>
                       
                    </b-col>
                </b-row>
                
                <b-row class="m-0 p-0"> 
                    <b-col lg="1"><span class="list-header-text">Ордер №</span></b-col>
                    <b-col lg="2"><span class="list-header-text">Ресурс</span></b-col>
                    <b-col lg="2"><span class="list-header-text">Cтатусы</span></b-col>
                    <b-col lg="2"><span class="list-header-text">Количество</span></b-col>
                    <b-col lg="2"><span class="list-header-text">Comment</span></b-col>
                    <b-col lg="2"><span class="list-header-text">Action</span></b-col>
                    <b-col lg="1" class="text-right"><span class="list-header-text">Время</span></b-col>
                </b-row>
                <b-row class="m-0 p-0">
                    <b-col lg="12" class="m-0 p-0">
                        <div class="list-sep my-2"></div>
                    </b-col>
                </b-row>

                <b-row class="m-0 p-0 mb-4 crypto-row pt-3 pb-2" v-for="(c,ci) in coins" :key="ci">
                    <b-col lg="1"><span class="list-header-text">{{ c.exchangeId }}</span></b-col>
                    <b-col lg="2">
                        <img :src="c.coinImage" width="32">
                        <span class="list-header-text ml-2">{{ c.coinId }} {{c.coinSymbol}}</span>
                    </b-col>
                    <b-col lg="2">
                        <span class="list-header-text">
                            <b-badge variant="warning" v-if="c.exchangeStatus == 'PENDING'">PENDING</b-badge>
                            <b-badge variant="danger" v-if="c.exchangeStatus == 'DECLINED'">DECLINED</b-badge>
                            <b-badge variant="primary" v-if="c.exchangeStatus == 'INPROGRESS'">INPROGRESS</b-badge>
                            <b-badge variant="success" v-if="c.exchangeStatus == 'CONFIRMED'">CONFIRMED</b-badge>

                        </span>
                    </b-col>
                    <b-col lg="2"><span class="list-header-text">{{ c.buyCount }}</span></b-col>
                    <b-col lg="2"><span class="list-header-text">
                        <b-badge variant="warning" v-if="c.exchangeStatus == 'PENDING'">{{c.sysComment}}</b-badge>
                            <b-badge variant="danger" v-if="c.exchangeStatus == 'DECLINED'">{{c.sysComment}}</b-badge>
                            <b-badge variant="primary" v-if="c.exchangeStatus == 'INPROGRESS'">{{c.sysComment}}</b-badge>
                            <b-badge variant="success" v-if="c.exchangeStatus == 'CONFIRMED'">{{c.sysComment}}</b-badge>
                        </span>
                    </b-col>

                    <b-col lg="2" class="text-right">
                        <b-btn size="sm" @click="showStModal(c.exchangeId)">change status</b-btn>
                    </b-col>

                    <b-col lg="1" class="text-right"><span class="list-header-text">{{ c.createdDate }}</span></b-col>
                </b-row>
                
               
                
            </b-col>
        </b-row>
        <b-modal id="stModal"  title="Exchange" hide-footer>
            <b-row>
            <b-col lg="12">
                <label for="docName">Comment</label>
                <b-form-textarea v-model="stForm.sysComment" id="sysComment" rows="3" max-rows="6"></b-form-textarea>
            </b-col>
            <b-col lg="12">
                <label for="file">ChooseDoc</label>
                <input id="file" type="file" class="form-control">
            </b-col>
            <b-col lg="12" class="pt-2">
                <b-row>
                    <b-col lg="6">
                        <b-button block size="sm" variant="primary" @click="changeStatus()">Save</b-button>
                    </b-col>
                    <b-col lg="6">
                        <b-button block size="sm" variant="danger" @click="hideModal()">Cancel</b-button>
                    </b-col>
                </b-row>
            </b-col>
            </b-row>
        </b-modal>
      </b-container> 
</template>
<script>
    import axios from 'axios';
    import vue from 'vue';
    
    import { apiDomain,getHeader } from '@/config/config';

    export default {
        name: 'BuyCrypto',
        data(){
            return {
                coins:[],
                stForm:{
                    exchangeId:0,
                    sysComment:'',
                    exchangeStatus:'PENDING',
                    file:null
                }
            }  
        },
        methods:{
            changeStatus(){
                if (this.stForm.exchangeId == 0){
                    alert('something went wrong!');
                    return;
                }
                    
                axios.post(apiDomain+'/exchange/client/changestatus',this.stForm,{headers:getHeader()})
                .then((response)=>{
                    this.hideModal();
                    this.listMyOrders();
                })
                .catch((error)=>{
                    console.log(error);
                });

            },

            showStModal(exchangeId){
                alert(exchangeId);
                this.stForm.exchangeId = exchangeId;
                this.$bvModal.show('stModal');
            },
            hideModal(){
                this.$bvModal.hide('stModal');
                this.stForm={
                    exchangeId:0,
                    sysComment:'',
                    exchangeStatus:'PENDING',
                    file:null
                }
            },
            listMyOrders(){
                axios.post(apiDomain+'/exchange/currentlist',{},{headers:getHeader()})
                .then((response)=>{
                   this.coins = response.data;
                })
                .catch((error)=>{
                    console.log(error);
                })    
            }
        },
        mounted(){
            this.listMyOrders()
        }
    }
</script>
<style scoped>
    .cancel-btn{
        border-radius: 8px;
        border: 2px solid var(--Neutrals-4, #777E90);
    }
    .cancel-btn-text{
        color: var(--Neutrals-8, #FCFCFD);
        text-align: center;
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px; /* 114.286% */
    }
    .info-left{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px;
    }
    .coin-sum{
        color: var(--Neutrals-8, #FCFCFD);
        text-align: right;

        /* Body 2 (Bold) */
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px; /* 150% */
        line-height: 24px;
    }
     .reg-label{
        color: var(--Neutrals-5, #B1B5C3);
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 700;
        line-height: 12px; /* 100% */
        text-transform: uppercase;
    }
    .reg-input{
        color: var(--Neutrals-4, #777E90);

        /* Caption (Bold) */
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px; /* 171.429% */
        appearance: none; 
        -webkit-appearance: none;
        -moz-appearance: none;
        background-color: transparent;
        border: none;
        outline: none;
        font-family: inherit;
        font-size: inherit;
        
        line-height: inherit;
        padding: 0;
        margin: 0;
        border-radius: 12px;
        border: 2px solid var(--Neutrals-3, #353945);
        
    }
    .convert-price{
        color: var(--Neutrals-8, #FCFCFD);
        text-align: center;
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px; /* 150% */
    }
    .buy-convert{
        color: var(--Neutrals-4, #777E90);
        text-align: center;
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px; /* 150% */
    }
    .crypto-code{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 32px;
        font-style: normal;
        font-weight: 700;
        line-height: 40px; 
        letter-spacing: -0.96px;
    }
    .input-border{
        border-radius: 2px;
        border-right: 2px solid var(--Primary-1, #EFB914);
        height: 100px;
        margin-top: 30px;
    }
    .buy-input{ 
        width: 300px;
        color: var(--Neutrals-8, #FCFCFD);
        text-align: center;
        font-family: Inter;
        font-size: 96px;
        font-style: normal;
        font-weight: 700;
        line-height: 96px;
        letter-spacing: -1.92px;

      
            
    }
    .buy-input:focus {
        /* Set the color of the caret (vertical line) */
        caret-color: var(--Neutrals-4, #18191D);
        
    }
    .buy-title1{
        color: var(--Neutrals-8, #FCFCFD);
        text-align: right;
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px;
    }
    .payton-desc{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: 20px;
    }
    .payton-link{
        color: var(--Neutrals-6, #E6E8EC);
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: 20px;
    }
    .crypto-main-title{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 48px;
        font-style: normal;
        font-weight: 700;
        line-height: 56px;
        letter-spacing: -0.96px;
    }
    .crypto-action-title{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 24px;
        font-style: normal;
        font-weight: 700;
        line-height: 32px;
    }
    .right-out{
        border-radius: 16px;
        background: var(--Shade-2-30, #18191D);

        /* depth/4 */
        box-shadow: 0px 64px 64px -48px rgba(15, 15, 15, 0.10);
    }
    .crypto-row:hover{ 
        cursor: pointer;
        border-radius: 16px;
        background: var(--Neutrals-2, #23262F);
    }
    .step-item-step{
        width: 1px;
        height: 24px;
        border-right: 1px dashed #777E90;
    }
    .step-number{
        width: 33px;
        height: 33px;
        padding:7px 10px;
        color: var(--Neutrals-4, #777E90);
        text-align: center;
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px;

        border-radius: 36px;
        border: 2px solid var(--Neutrals-3, #353945);
    }
    .step-name{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px;
    }
    
</style>