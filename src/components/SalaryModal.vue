<template>
    <b-modal
        @hide="onSalaryModalHide"
        @show="onSalaryModalShow" 
        id="salaryModal" title="Жалақы" size="lg" hide-footer>  
        <b-row>
            <b-col lg="12">
                <b-row class="mb-2" v-for="(s,i) in salaryInfo" :key="i"> 
                    <b-col col="3">{{s.catName}}</b-col>
                    <b-col col="4">
                        <input 
                            type="number"
                            v-model="s.constPrice"
                            class="w-100 form-sm-control" 
                            @change="updateSalary(s.constId,i)" />
                    </b-col>
                    <b-col col="5">{{s.lastModiDate}}</b-col>
                </b-row>    
            </b-col>  
        </b-row>
    </b-modal>
</template>

<script>
import axios from 'axios';
import {apiDomain,getHeader} from "../config/config";
require('moment/locale/es')
export default {
  name:"SalaryModal",
  props:['salaryInfo'],
 
  data(){
    return {

    }
  },
  
  methods:{
      updateSalary(constId,index){
          let constSalary = this.salaryInfo[index].constPrice;
          axios.post(apiDomain+'/admin/calculation/updateconstsalary',
            {constSalary:constSalary,constId:constId},{headers:getHeader()})
          .then((response)=>{
            let result = response.data;
            if(result=='success'){
                this.$bvToast.toast('Операция сәтті аяқталды.', {
                    title: 'Жетістік',
                    autoHideDelay: 5000,
                    variant:"success"
                });
            }
          })
          .catch(error => {
            alert(error.message);    
          })
      },
      onSalaryModalHide(){

      },
      onSalaryModalShow(){

      }
  },
 
 
}
</script>