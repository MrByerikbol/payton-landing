<template>
    <b-row>
        <b-col lg="12">
            <b-form v-on:submit.prevent="submitObject">
                <b-form-row class="mb-3">
                    <b-col sm="auto" md="12">
                        <label for="catId">{{$t("carnet.wareHouseList.catName")}}</label>
                        <select class="form-control"
                            id="catId"
                            v-model="wareHouseForm.catId"  
                        >
                            <option value=0>{{$t("comboChooseText")}}</option>
                            <option v-for="(c,ci) in cats" :key="ci" :value=c.catId>  
                                {{$i18n.locale()=='kz' ? c.catNameKz : c.catNameRu}}
                            </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12">
                    <label for="classId">{{$t("carnet.wareHouseList.className")}}</label>
                        <select class="form-control"
                            id="classId"
                            v-model="wareHouseForm.classId"  
                        >
                            <option value=0>{{$t("comboChooseText")}}</option>
                            <option v-for="(c,ci) in classes" :key="ci" :value=c.classId>  
                                {{c.className}}
                            </option>
                        </select>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="wareHouseNameKz">{{$t("carnet.wareHouseForm.wareHouseNameKz")}}</label>
                        <b-form-input
                            id="wareHouseNameKz"
                            v-model="wareHouseForm.wareHouseNameKz"
                            required
                            :placeholder="$t('carnet.wareHouseForm.wareHouseNameKz')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="wareHouseNameRu">{{$t("carnet.wareHouseForm.wareHouseNameRu")}}</label>
                        <b-form-input
                            id="wareHouseNameRu"
                            v-model="wareHouseForm.wareHouseNameRu"
                            required
                            :placeholder="$t('carnet.wareHouseForm.wareHouseNameRu')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="wareHouseNameEn">{{$t("carnet.wareHouseForm.wareHouseNameEn")}}</label>
                        <b-form-input
                            id="wareHouseNameEn"
                            v-model="wareHouseForm.wareHouseNameEn"
                            required
                            :placeholder="$t('carnet.wareHouseForm.wareHouseNameEn')"
                        ></b-form-input>
                    </b-col>

                    <b-col sm="auto" md="12">
                        <label for="workTime">{{$t("carnet.wareHouseList.workTime")}}</label>
                        <b-form-input
                            id="workTime"
                            v-model="wareHouseForm.workTime"
                            required
                            :placeholder="$t('carnet.wareHouseList.workTime')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="wareHouseSize">{{$t("carnet.wareHouseList.wareHouseSize")}}</label>
                        <input
                            class="form-control"
                            type="number"
                            id="wareHouseSize"
                            v-model="wareHouseForm.wareHouseSize"
                            required
                            :placeholder="$t('carnet.wareHouseList.wareHouseSize')"
                        />
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="phoneNumber">{{$t("carnet.wareHouseList.phoneNumber")}}</label>
                        <b-form-input
                            id="phoneNumber"
                            v-model="wareHouseForm.phoneNumber"
                            required
                            :placeholder="$t('carnet.wareHouseList.phoneNumber')"
                        ></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12" lg="12" class="pt-2">
                        <b-form-group :label="$t('carnet.wareHouseForm.chooseServices')" v-slot="{ ariaDescribedby }">
                        <b-form-checkbox-group
                            id="checkbox-group-1"
                            v-model="wareHouseForm.services"
                            :options="services"
                            :aria-describedby="ariaDescribedby"
                            name="flavour-1"
                        ></b-form-checkbox-group>
                        </b-form-group>
                    </b-col>
                    <b-col sm="auto" md="12" lg="12">
                        <GoogleMap ref="theMap" :setInfo="setInfo"/>
                    </b-col>
                </b-form-row>
                <b-button type="submit" variant="primary" class="mr-2">{{$t("save")}}</b-button>
                <b-button type="reset" variant="danger">{{$t("reset")}}</b-button>
            </b-form>    
            
        </b-col>
    </b-row>
</template>
<script>
import GoogleMap from '@/components/ecarnet/GoogleMap.vue'
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
export default {
    name:"ObjectModal",
  
    components:{
        GoogleMap
    },
    data(){
        return{
            wareHouseForm :{
                wareHouseId:0 ,
                catId : 0,
                classId: 0,
                wareHouseNameKz:"",
                wareHouseNameRu:"",
                wareHouseNameEn:"",
                addressKz:"",
                addressRu:"",
                addressEn:"",
                workTime:"",
                wareHouseSize:0,
                phoneNumber :"",
                countryNameKz :"",
                countryNameRu :"",
                countryNameEn:"",
                lat:null,
                lan:null,
                services:[]
            },
            cats:[],
            classes:[],
            services:[],
        }
        
    },
    methods:{
        setInfo(obj){
            let kz = obj.addressKz.split(",");
            this.wareHouseForm.countryNameKz = kz[kz.length-1];
            this.wareHouseForm.cityNameKz = kz[kz.length-2].split(" ")[1];
            this.wareHouseForm.addressKz = obj.addressKz;

            let ru = obj.addressRu.split(",");
            this.wareHouseForm.countryNameRu = ru[ru.length-1];
            this.wareHouseForm.cityNameRu = ru[ru.length-2].split(" ")[1];
            this.wareHouseForm.addressRu = obj.addressRu;

            let en = obj.addressEn.split(",");
            this.wareHouseForm.countryNameEn = en[en.length-1];
            this.wareHouseForm.cityNameEn = en[en.length-2].split(" ")[1];
            this.wareHouseForm.addressEn = obj.addressEn;

            this.wareHouseForm.lat=obj.lat;
            this.wareHouseForm.lan=obj.lan;
            //alert(this.wareHouseForm.countryNameKz +  " " + this.wareHouseForm.lan);
        },
        submitObject(evt){
            evt.preventDefault();
            if(this.wareHouseForm.wareHouseId==0){
                axios.post(apiDomain+`/admin/carnet/warehouse`,this.wareHouseForm,{headers:getHeader()}).then(
                    res=>{if(res.data=='success'){window.location.href = "/#/objects";}}
                ).catch(error =>alert(error.message))
            }
            if(this.wareHouseForm.wareHouseId>0){
                axios.put(apiDomain+`/admin/carnet/warehouse`,this.wareHouseForm,{headers:getHeader()}).then(
                    res=>{if(res.data=='success'){window.location.href = "/#/objects";}}
                ).catch(error =>alert(error.message))
            }
        
    },
        
    wareHouseRefs(){
        //alert("yes");
        axios.get(apiDomain+`/admin/carnet/warehouse/cats`,{headers:getHeader()}).
            then((response) => {
            const result = response.data;
            this.cats = result.cats;
            this.classes = result.classes;
            this.services = result.services;
            this.services.forEach(s => {s.text = s.serviceNameRu;s.value = s.serviceId});
        }).catch(error => {
            alert(error.message);
        })
    },
    updateRecord(wareHouseId){
        axios.get(apiDomain+'/admin/carnet/warehouse/'+wareHouseId,{headers:getHeader()})
        .then(response=>{
            this.wareHouseForm=response.data;
            this.$refs.theMap.addMarker1(this.wareHouseForm.lat,this.wareHouseForm.lan);
        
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
  created(){
    this.wareHouseRefs();
    if(Number(this.$route.params.id)>0){
        this.updateRecord(Number(this.$route.params.id));
    }
  }
}
</script>
