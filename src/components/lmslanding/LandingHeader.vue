<template>
  <div>
    <b-navbar toggleable="lg" type="dark" variant="dark" class="fixed-top py-3 ">
      <b-navbar-brand href="/#/intro" class="text-light">{{$t('logoName')}}</b-navbar-brand>
      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
      <b-collapse id="nav-collapse" class="d-flex" is-nav>
        <b-navbar-nav class="text-uppercase mx-auto font-weight-bold">
          <b-nav-item  href="/#/landing">
            <b-icon-unlock></b-icon-unlock>
            <!-- {{$t('lMenu.freeCourses')}} -->
             <span style="font-family: 'Ubuntu' !important;" class="ml-1">PRO</span>
          </b-nav-item>
          <b-nav-item  href="/#/landing" class="ml-3">
            <b-icon-briefcase></b-icon-briefcase>
            <!-- {{$t('lMenu.courses')}} -->
           
            <span style="font-family: 'Ubuntu' !important;" class="ml-1">Курсы</span>
           
          </b-nav-item>
           <!-- <b-nav-item  href="/#/landing">
            <b-icon-tags></b-icon-tags>
            tags
          </b-nav-item> -->
        </b-navbar-nav>      
        <b-navbar-nav class="mr-0">
          <b-nav-item  href="/#/landing" v-b-tooltip.hover="{ variant: 'primary' }" title="Ресурстан іздеу">
            <b-icon-search ></b-icon-search>
          </b-nav-item>

          <b-nav-item  href="/#/landing" v-b-tooltip.hover="{ variant: 'primary' }" title="Жүйеге кіру">
            <b-icon-box-arrow-right></b-icon-box-arrow-right>
          </b-nav-item>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>  
</template>

<script>
import {mapActions,mapState} from 'vuex';
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";

export default {
  name: 'LandingHeader',
  data(){
    return {
      statisticData:null,
      showOrderLoanModal : false,
      salaryInfo:[],
    }
  },

  methods:{
    showLoanModal(){
      this.showOrderLoanModal=true;
      this.$bvModal.show("orderLoanModal");
    },
    
    
    logOut : function(){
      //alert("Server taliin token arilgahaa martavaa Bek chuhal shvv!!! ");
     
      axios.get(apiDomain+'/admin/logout',{headers:getHeader()})
      .then(()=>{
          window.localStorage.removeItem("authUser");
          window.localStorage.clear();
          this.$router.push({name:'Login'});
      })
      .catch(error => {
          alert(error.message);    
      })
       
    },
    ...mapActions([
        'setDeliveryRefs',
        'setDeliveryFormObject'
    ]),
   
  
    hasRole(roleName){
      let roleNames = this.loginedUser.userRoles;
      if(roleNames.length>0){
        //alert(JSON.stringify(roleNames));
        for(let r=0;r<roleNames.length;r++){
          
          if(roleNames[r].name===roleName){
            return true;
          }
        }
      }
      else{
        return false;
      }
      
    }
  },
  created(){
    // this.setDeliveryRefs(1);
    // this.setDeliveryRefs(2);
    // this.setDeliveryRefs(9);
    // this.setDeliveryRefs(10);
  },
  computed:{
    ...mapState([
        'loginedUser'
    ]),
  }
}
</script>
<style scoped>
  .pulse {
  
  display: inline-block;
  margin-top: 5px;

  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #007bff;
  cursor: pointer;
  box-shadow: 0 0 0 rgba(204,169,44, 0.4);
  animation: pulse 1s infinite;
}
.pulse:hover {
  animation: none;
}

@-webkit-keyframes pulse {
  0% {
    -webkit-box-shadow: 0 0 0 0 rgba(204,169,44, 0.4);
  }
  70% {
      -webkit-box-shadow: 0 0 0 10px rgba(204,169,44, 0);
  }
  100% {
      -webkit-box-shadow: 0 0 0 0 rgba(204,169,44, 0);
  }
}
@keyframes pulse {
  0% {
    -moz-box-shadow: 0 0 0 0 rgba(204,169,44, 0.4);
    box-shadow: 0 0 0 0 rgba(204,169,44, 0.4);
  }
  70% {
      -moz-box-shadow: 0 0 0 10px rgba(204,169,44, 0);
      box-shadow: 0 0 0 10px rgba(204,169,44, 0);
  }
  100% {
      -moz-box-shadow: 0 0 0 0 rgba(204,169,44, 0);
      box-shadow: 0 0 0 0 rgba(204,169,44, 0);
  }
}
</style>
