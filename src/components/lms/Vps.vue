<template>
<b-modal id="vpsModal" :title="$t('lms.vps.manageVps')" hide-footer size="lg" @hidden="sysChange()" @shown="listVps();clearForm()">
    <b-row class="pt-2">
        <b-col lg="12">
            <b-row>
                <b-col lg="12">
                    <b-form v-on:submit.prevent="createVps">
                        <b-form-row class="mb-3">
                            <b-col sm="auto" lg="12">
                                <label for="vpsName">{{$t('lms.vps.vpsName')}}</label>
                                <b-form-input
                                    id="serverName"
                                    v-model="vpsForm.vpsName"
                                    required
                                ></b-form-input>

                                <b-row class="pt-2 text-right">
                                    <b-col lg="12" class="text-right">
                                        <b-button size="sm" variant="primary" class="mr-2" type="submit">{{$t("lms.add")}}</b-button>
                                        <b-button size="sm" variant="danger" @click="clearForm">{{$t("lms.clear")}}</b-button>
                                    </b-col>
                                </b-row>
                            </b-col>
                            
                        </b-form-row>
                    </b-form>
                </b-col>
                <b-col lg="12">
                    <b-row class="font-weight-bold">
                        <b-col lg="8">
                            VPS
                        </b-col>
                        <b-col lg="2" class="text-center">{{$t("system.update")}}</b-col>
                        <b-col lg="2" class="text-center">{{$t("system.delete")}}</b-col>
                        <b-col lg="12">
                            <hr>
                        </b-col>
                    </b-row>
                    <b-row v-for="(v,vi) in vpses" :key="vi">
                        <b-col lg="8">
                            <b>{{vi+1}}.</b> {{v.vpsName}}
                        </b-col>
                        <b-col lg="2" class="text-center">
                            <b-icon-pencil style="cursor:pointer;" variant="success"  @click="currentVps(vi)"></b-icon-pencil>
                        </b-col>
                        <b-col lg="2" class="text-center">
                            <b-icon-trash variant="danger" style="cursor:pointer;" @click="delVps(v.vpsId)"></b-icon-trash>
                        </b-col>
                        <b-col lg="12">
                            <hr>
                        </b-col>
                    </b-row>
                </b-col>
            </b-row>
      </b-col>
    </b-row>
</b-modal>
</template>
<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import vue from 'vue';
export default {
    name:"Server",
    props:["reload"],
    data(){
        return {
            vpsForm:{
                vpsId :0,
                vpsName:""
            },
            vpses:[]
        }
    },
    methods:{
        sysChange(){
            this.reload();
            this.clearForm();
        },
        currentVps(i){
            this.vpsForm=this.vpses[i];
        },
        createVps(){
            axios.post(apiDomain+'/server/createvps',this.vpsForm,{headers:getHeader()})
            .then(response=>{
                if(response.data=="success"){
                    this.$bvToast.toast(vue.i18n.translate("system.successTitle"),{
                        title:vue.i18n.translate("system.successMsg"),
                        autoHideDelay: 5000,
                        variant:"success"
                    })
                    this.listVps();
                    this.clearForm();
                    return 
                }
                this.$bvToast.toast(vue.i18n.translate("system.errorTitle"),{
                    title:vue.i18n.translate("system.failMsg"),
                    autoHideDelay: 5000,
                    variant:"danger"
                })
                return 
            })
            .catch(error => {
                //console.log(error.message)
                this.$bvToast.toast(error.message, {
                    title: 'алдаа',
                    autoHideDelay: 5000
                })
            })      
        },
        listVps(){
            axios.post(apiDomain+'/server/listvps',{},{headers:getHeader()})
            .then(response=>{
                this.vpses=response.data;
            })
            .catch(error => {
                this.$bvToast.toast(error.message, {
                    title: 'алдаа',
                    autoHideDelay: 5000
                })
            })
        },
        delVps(vpsId){
            axios.post(apiDomain+'/server/deletevps',{vpsId:vpsId},{headers:getHeader()})
            .then(response=>{
                let warn = confirm(vue.i18n.translate("system.confirmMsg"));
                if(warn){
                    if(response.data=="success"){
                        this.$bvToast.toast(vue.i18n.translate("system.successTitle"),{
                            title:vue.i18n.translate("system.successMsg"),
                            autoHideDelay: 5000,
                            variant:"success"
                        })
                        this.listVps();
                        return 
                    }
                    this.$bvToast.toast(vue.i18n.translate("system.errorTitle"),{
                        title:vue.i18n.translate("system.failMsg"),
                        autoHideDelay: 5000,
                        variant:"danger"
                    })
                    return 
                }
            })
            .catch(error => {
                this.$bvToast.toast(error.message, {
                    title: 'алдаа',
                    autoHideDelay: 5000
                })
            })
        },
        clearForm(){
            this.vpsForm={
                vpsId :0,
                vpsName:""
            }
        }
    },
    created(){
        this.listVps();
    }
}
</script>
