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
         
          <b-nav-item  href="javascript:void(0)" v-b-tooltip.hover="{ variant: 'primary' }" v-if="!hasRole('STUDENT')" title="Ресурстан іздеу">
            <b-icon-search ></b-icon-search>
          </b-nav-item>

          <b-nav-item  href="javascript:void(0)" v-b-tooltip.hover="{ variant: 'primary' }" v-if="!hasRole('STUDENT')" title="Жүйеге кіру">
            <b-icon-box-arrow-right v-b-modal.regModal></b-icon-box-arrow-right>
          </b-nav-item>
          
        </b-navbar-nav>


        <!-- <b-navbar-nav  class="text-uppercase font-weight-bold ml-auto" style="font-family: 'Ubuntu' !important;" variant="dark" v-if="loginedUser.email" >
          <b-nav-item-dropdown right :text="loginedUser.email" class="w-100" variant="dark" >
           
            
            <b-dropdown-item href="javascript:void(0)" class="text-lowercase" style="font-family: 'Ubuntu' !important;" @click="logOut">
              {{$t('logOut')}}
            </b-dropdown-item>
          </b-nav-item-dropdown>
         
        </b-navbar-nav> -->
        <b-dropdown id="dropdown-1"
          @toggle="courseCount()"
         :text="loginedUser.email" right variant="outline-secondary" style="font-family: 'Ubuntu' !important;" 
          v-if="hasRole('STUDENT')">
          <b-dropdown-item @click="assignedCourse()">{{$t("lms.myCourses")}} <b-badge pill variant="secondary" class="ml-2">{{cCount}}</b-badge></b-dropdown-item>
          <b-dropdown-item @click="logOut">{{$t('logOut')}}</b-dropdown-item>
          <!-- <b-dropdown-item>Third Action</b-dropdown-item>
          <b-dropdown-divider></b-dropdown-divider>
          <b-dropdown-item active>Active action</b-dropdown-item>
          <b-dropdown-item disabled>Disabled action</b-dropdown-item> -->
      </b-dropdown>
    
      </b-collapse>
    </b-navbar>
    <ClientLogin></ClientLogin>
  </div>  
</template>

<script>
import {mapActions,mapState} from 'vuex';
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import ClientLogin from '@/components/lmslanding/ClientLogin';
import {EventBus} from '@/EventBus.js';
export default {
  name: 'LandingHeader',
  components:{
    ClientLogin
  },
  data(){
    return {
      cCount:0,
      statisticData:null,
      showOrderLoanModal : false,
      salaryInfo:[],
    }
  },

  methods:{
    assignedCourse(){
      window.location.href = "/#/assigned";  
    },
    courseCount(){
      axios.post(apiDomain+'/landing/coursecount',{},{headers:getHeader()})
      .then((res)=>{
          this.cCount = res.data;
      })
      .catch(error => {
          alert(error.message);    
      })
    },
    showLoanModal(){
      this.showOrderLoanModal=true;
      this.$bvModal.show("orderLoanModal");
    },
    
    
    logOut : function(){
      //alert("Server taliin token arilgahaa martavaa Bek chuhal shvv!!! ");
      EventBus.$emit("logout")
      
      window.localStorage.removeItem("authUser");
      window.localStorage.removeItem("loginedUser");
      window.localStorage.clear();
      this.logoutSystem();
      this.$router.push({name:'Intro'});
      
      // axios.get(apiDomain+'/admin/logout',{headers:getHeader()})
      // .then(()=>{
      //     window.localStorage.removeItem("authUser");
      //     window.localStorage.removeItem("loginedUser");
      //     window.localStorage.clear();
      //     this.$router.push({name:'Intro'});
      // })
      // .catch(error => {
      //     alert(error.message);    
      // })

      
       
    },
    ...mapActions([
       'logoutSystem'
    ]),
   
  
    hasRole(roleName){
      if(this.loginedUser){
        if(this.loginedUser.userRoles){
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
        return false;
      }
      return false;
      
      
      
    }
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
