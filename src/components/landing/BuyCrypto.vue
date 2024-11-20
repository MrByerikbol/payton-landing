<template>
    <b-container fluid>
        <b-row class="p-0 m-0 px-5">
            <b-col lg="12" class="m-0 p-0 py-5">
                <b-row class="m-0 p-0">
                    <b-col lg="4">
                        <h5 class="crypto-main-title">Продать криптовалюту</h5>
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
            <b-col lg="4">
                <div class="step-out">
                    <div class="step-item step-item-active">
                        <div v-if="step==0" class="d-inline-block step-number  text-center">
                            <span class="d-inline-block">
                                1
                            </span>
                        </div>
                        <div class="d-inline-block" v-if="step>0">
                            <svg  width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="32" height="32" rx="16" fill="#58BD7D"/>
                                <path d="M12 16L14.6667 18.6666L20 13.3333" stroke="#FCFCFD" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>

                        <div class="d-inline-block ml-4 step-name">Выбирать</div>
                    </div>
                    <div style="margin-left: 18px;">
                        <div class="d-inline-block step-item-step"></div>
                    </div>
                    <div class="step-item" >
                        <div v-if="step<2" class="d-inline-block step-number text-center">
                            <span class="d-inline-block">
                                2
                            </span>
                        </div>
                        <div class="d-inline-block" v-else>
                            <svg  width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="32" height="32" rx="16" fill="#58BD7D"/>
                                <path d="M12 16L14.6667 18.6666L20 13.3333" stroke="#FCFCFD" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="d-inline-block ml-4 step-name">Заполнить форму</div>
                    </div>
                    
                    <div style="margin-left: 18px;">
                        <div class="d-inline-block step-item-step"></div>
                    </div>
                    <div class="step-item">
                        <div class="d-inline-block step-number text-center">
                            <span class="d-inline-block">
                                3
                            </span>
                        </div>
                        <div class="d-inline-block ml-4 step-name">Подтверждать</div>
                    </div>
                </div>
            </b-col>
           
            <b-col lg="8" class="m-0 p-4 right-out" v-if="step==0">
                <b-row class="m-0 p-0">
                    <b-col lg="12" class="pb-4">
                        <h5 class="crypto-action-title">Выберите криптовалюту</h5>
                    </b-col>
                </b-row>
                <b-row class="m-0 p-0">
                    <b-col lg="1"><span class="list-header-text">#</span></b-col>
                    <b-col lg="5"><span class="list-header-text">Имя</span></b-col>
                    <b-col lg="3"><span class="list-header-text">Цена</span></b-col>
                    <b-col lg="3"><span class="list-header-text">24ч смена</span></b-col>
                </b-row>
                <b-row class="m-0 p-0">
                    <b-col lg="12" class="m-0 p-0">
                        <div class="list-sep my-4"></div>
                    </b-col>
                </b-row>
                <b-row class="m-0 p-0 mb-4 crypto-row pt-3 pb-2" v-for="c,ci in coins" :key="ci" @click="buyCrypto(1,c)">
                    <b-col lg="1"><span class="list-text-number">{{ ci+1 }}</span></b-col>
                    <b-col lg="5">
                       
                        <div class="d-inline-block mr-4">
                           <img :src="c.image" width="32" height="32">
                        </div>
                        <div class="d-inline-block">
                            <span class="list-text-crypto mr-2">{{ c.id }}</span>
                            <span class="list-text-code">{{ c.symbol }}</span>
                        </div>
                    </b-col>
                    <b-col lg="3"><span class="list-text-price">${{ c.current_price }}</span></b-col>
                    <b-col lg="3"><span class="list-text-percentage">{{c.price_change_percentage_24h}}%</span></b-col>
                    
                </b-row> 
            </b-col>
            <b-col lg="8" class="m-0 p-4 right-out" v-if="step>=1">
                <b-row class="p-0 m-0">
                    <b-col lg="12" class="m-0 p-0 pt-1 text-left" @click="buyCrypto(0)">
                        <svg width="24" style="cursor: pointer;"height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.90906 7.76521C9.50324 7.3906 8.87058 7.4159 8.49597 7.82172L5.2652 11.3217C4.9116 11.7047 4.9116 12.2952 5.26519 12.6782L8.49597 16.1783C8.87057 16.5841 9.50323 16.6094 9.90905 16.2348C10.3149 15.8602 10.3402 15.2276 9.96558 14.8217L8.28397 13L18 13C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11L8.284 11L9.96557 9.17829C10.3402 8.77247 10.3149 8.13981 9.90906 7.76521Z" fill="#777E91"/>
                        </svg>
                    </b-col>
                </b-row>
                <b-row class="m-0 p-0">
                    <b-col lg="12" >
                        <h5 class="crypto-action-title d-inline-block w-100 text-center mb-4">Заполнить форму</h5>
                    </b-col>
                </b-row>
                <b-row class="m-0 p-0"> 
                    <b-col lg="1"><span class="list-header-text">#</span></b-col>
                    <b-col lg="5"><span class="list-header-text">Имя</span></b-col>
                    <b-col lg="3"><span class="list-header-text">Цена</span></b-col>
                    <b-col lg="3" class="text-right"><span class="list-header-text">24ч смена</span></b-col>
                </b-row>
                <b-row class="m-0 p-0">
                    <b-col lg="12" class="m-0 p-0">
                        <div class="list-sep my-2"></div>
                    </b-col>
                </b-row>
                <b-row class="m-0 p-0 mb-4 crypto-row pt-3 pb-2">
                    <b-col lg="1"><span class="list-text-number">1</span></b-col>
                    <b-col lg="5">
                       
                        <div class="d-inline-block mr-4">
                           <img :src="selectedCoin.image" width="32" height="32">
                        </div>
                        <div class="d-inline-block">
                            <span class="list-text-crypto mr-2">{{ selectedCoin.id }}</span>
                            <span class="list-text-code">{{ selectedCoin.symbol }}</span>
                        </div>
                    </b-col>
                    <b-col lg="3"><span class="list-text-price">${{ selectedCoin.current_price }}</span></b-col>
                    <b-col lg="3" class="text-right"><span class="list-text-percentage">{{selectedCoin.price_change_percentage_24h}}%</span></b-col>
                </b-row>
                <b-row class="m-0 p-0">
                    <b-col lg="6" class="m-0 p-0">
                        <label for="buySum" class="reg-label">Введите сумму</label>
                        <input type="number"  id="buySum" 
                            class="reg-input w-100 p-2"
                            step="any" 
                            required
                            v-model.number="buyForm.buyAmount">
                    </b-col>
                    <b-col lg="6" class="m-0 p-0 pt-5 text-right">
                        <!-- <span class="coin-sum">
                            {{new Intl.NumberFormat('en-US', {
                                style: 'currency',
                                currency: 'USD',
                                }).format(buyForm.price / selectedCoin.current_price) }}  {{ selectedCoin.symbol }}
                        </span> -->
                    </b-col>
                </b-row> 
                <b-row class="m-0 p-0 mt-3">
                    <b-col lg="6" class="m-0 p-0">
                        <label for="buySum" class="reg-label">Выберите тип платежа</label>
                        <select class="reg-input w-100 p-2">
                            <option>offline</option>
                            <option>online</option>
                        </select>
                    </b-col>

                    <b-col lg="6" class="m-0 p-0 pt-1 pl-2 text-right">
                        <label for="buySum" class="reg-label">Документ сделки</label>
                        <b-form-file
                            class="text-left"
                            
                            v-model="buyForm.transactionDoc"
                            :state="Boolean(buyForm.transactionDoc)"
                            placeholder="Прикрепление документа.."
                            drop-placeholder=""
                        ></b-form-file>
                    </b-col>
                </b-row> 
                <b-row class="m-0 p-0 mt-5">
                    <b-col lg="6" class="m-0 p-0">
                        <span class="coin-sum">
                            {{new Intl.NumberFormat('en-US').format(buyForm.buyAmount / selectedCoin.current_price) }}  
                        </span>
                    </b-col>
                    <b-col class="coin-sum text-right m-0 p-0 text-uppercase" lg="6" >{{ selectedCoin.symbol }}</b-col>
                </b-row>
                
                <b-row class="m-0 p-0 mt-2">
                    <b-col lg="6" class="m-0 p-0">
                        <span class="info-left">
                            Ты получишь
                        </span>
                    </b-col>
                    <b-col class="coin-sum text-right m-0 p-0" lg="6" >{{ buyForm.buyAmount }} USD</b-col>
                </b-row>

                <b-row class="m-0 p-0 mt-2">
                    <b-col lg="6" class="m-0 p-0">
                        <span class="info-left">
                            Плата за обслуживание
                        </span>
                    </b-col>
                    <b-col class="coin-sum text-right m-0 p-0" lg="6" >0.000 USD</b-col>
                </b-row>
                <b-row class="m-0 p-0 mt-4">
                    <b-col lg="4" class="m-0 p-0">
                        <div class="py-2 px-3 cancel-btn text-center" style="width: 100px;">
                            <span class="cancel-btn-text">
                                <a href="/#/buy" class="no-style">Отмена</a>
                            </span>
                        </div>    
                    </b-col>
                    <b-col lg="4" class="m-0 p-0">
                        
                    </b-col>
                    <b-col class="coin-sum text-right m-0 p-0" lg="4">
                        <div class="py-2 px-3 reg-btn text-center" @click="createOrder()">
                            <span class="login-btn-text">
                                <a href="/#/buy" class="no-style">Я понял, продолжай</a>
                            </span>
                        </div>
                    </b-col>
                </b-row>
            </b-col>
        </b-row>
      </b-container> 
</template>
<script>
    import axios from 'axios';
    import vue from 'vue';
    
    import { apiDomain,getMultipartHeader } from '@/config/config';
    export default {
        name: 'BuyCrypto',
        data(){
            return {
                step:0,
                price:0,
                coins:[],
                selectedCoin:{},

                buyForm:{
                    buyAmount:0,
                    transactionDoc:null,
                    buyCount:0,
                }
            }
        },
        methods:{
            createOrder(){
                if(this.selectedCoin.id && this.buyForm.transactionDoc!=null){
                    this.buyForm.coinId=this.selectedCoin.id;    
                    this.buyForm.perPrice=this.selectedCoin.current_price;
                    
                    this.buyForm.buyCount=parseFloat(new Intl.NumberFormat('en-US').format(this.buyForm.buyAmount / this.selectedCoin.current_price));
                    this.buyForm.coinSymbol=this.selectedCoin.symbol;
                    this.buyForm.coinImage=this.selectedCoin.image;
                    
                    let formData = new FormData();
                    formData.append('exchangeJson', JSON.stringify(this.buyForm));
                    formData.append('transactionDoc', this.buyForm.transactionDoc);

                    axios.post(apiDomain+'/exchange/create', formData, {
                        headers: getMultipartHeader()
                    }).then(response => {
                        console.log('response:',response.data);
                        this.clearForm();
                        this.$bvToast.toast(vue.i18n.translate("system.successMsg"), {
                            variant:"success",
                            title: vue.i18n.translate("system.successTitle"),
                            autoHideDelay: 5000
                        })                    
                    }).catch(error => {
                        console.log('error:',error)
                    });

                }
                console.log('buy form:',this.buyForm)
            },
            buyCrypto(step,selected){
                this.selectedCoin=selected;
                this.step=step;
                

            },
            async fetchCoins() {
                const endpoint = 'https://api.coingecko.com/api/v3/coins/markets?x_cg_demo_api_key=CG-UhwnpGqWNHeMipRrQ8Wr5Yxr';
                const params = {
                    vs_currency: 'usd',
                    days: 0, // Fetch 7 days of data
                    interval: 'daily',
                    //ids:ids,
                    order: 'market_cap_desc', // Order by market capitalization
                    per_page: 100, // Number of coins per page
                    page: 1, // Page number
                    sparkline: false // Disable sparkline
                };

                try {
                    const response = await axios.get(endpoint, {
                        params: params,
                        headers: {
                            'Content-Type': 'application/json',
                            'X-CoinGecko-Api-Key': 'CG-UhwnpGqWNHeMipRrQ8Wr5Yxr'
                        }
                    });
                    //console.log('all coins:', response.data);
                    this.coins = response.data;
                    
                } catch (error) {
                    console.error('Error fetching Bitcoin price data:', error);
                }
            },
            clearForm(){
                this.buyForm={
                    buyAmount:0,
                    transactionDoc:null,
                    buyCount:0,
                }
            }
           
        },
        mounted(){
            this.fetchCoins()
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