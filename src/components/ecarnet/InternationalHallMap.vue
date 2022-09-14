<template>
  <div id="app-map" style="padding:0;margin:0;">
    <h2>
        International hall
    </h2>
    <b-row>
      <b-col lg="6" class="text-left">
        <label for="wareHouseSize">Choose country</label>
        <GmapAutocomplete style="width: 100%;" @place_changed="setHallPlace"  :options="{fields: ['geometry', 'formatted_address', 'address_components']}"/>
      </b-col>
      <b-col lg="6" class="text-left">
        <label for="wareHouseSize">Choose city</label>
        <GmapAutocomplete style="width: 100%;" @place_changed="setPlace"  :options="{fields: ['geometry', 'formatted_address', 'address_components']}"/>
      </b-col>
    </b-row>
    <b-row>
      <b-col lg="3" class="text-left">
        <label for="wareHouseSize">FROM</label><br>
        <span class="text-danger text-uppercase">{{this.hallData.fromCountry.nameKz}}</span>
      </b-col>
      <b-col lg="3" class="text-left">
        <label for="wareHouseSize">TO</label><br>
        <span class="text-danger text-uppercase">{{this.hallData.toCountry.nameKz}}</span>
      </b-col>
      <b-col lg="6" class="text-left">
        <label for="wareHouseSize">CITIES</label><br>
        <span class="text-info text-uppercase font-weight-bold" v-for="(c,ci) in hallData.cities" :key="ci">
          {{c.fromAddress + ' ==> '+c.toAddress}} ; 
        </span>
      </b-col>
    </b-row>
    <b-row>
      <b-col lg="12" class="text-right">
        <b-button
          :disabled="hallData.cities.length == 0 || hallData.fromCountry.nameKz.length == 0 || hallData.toCountry.nameKz.length == 0 || submitted"
          @click="saveHall"
          variant="success">
          submit
        </b-button>
        <b-button variant="danger" class="ml-1" @click="reloadPage">
          clear
        </b-button>
      </b-col>
    </b-row>
    <!-- <button class="btn" @click="addMarker">Add</button> -->
    <GmapMap
      :center="center"
      :zoom="3"
      style="width: 100%; height: 400px; margin-top: 20px"
      ref="map"
      @click="mark"
    >
      <GmapMarker
        :key="index"        
        v-for="(m, index) in hallRoots"
        :position="m.position"
        icon="http://maps.google.com/mapfiles/ms/icons/red-dot.png"
        @click="clickRootMarker(index)"
      />

      <GmapMarker
        :key="index"
        v-for="(m, index) in markers"
        :position="m.position"
        icon="http://maps.google.com/mapfiles/ms/icons/green-dot.png"
        @click="clickCityMarker(index)"
      />

    </GmapMap>
  </div>
</template>
<script>
import axios from 'axios';
import {apiDomain,getHeader} from "@/config/config";
import Vue from 'vue';
export default {
  name: "InternationalHallMap",
  props:["setInfo"],
  data() {
    return {
      center: { lat: 45.508, lng: -73.587 },
      currentPlace : null , 
      markers: [],
      cityAddrss:[],


      // hallRoot data
      hallPlace :null, 
      hallRoots:[],
      hallData:{
        fromCountry:{nameKz:{},nameRu:{},nameEn:{}},
        toCountry:{nameKz:{},nameRu:{},nameEn:{}},
        cities:[]
      },
      submitted:false
    };
  },
  methods: {
    saveHall(){
      console.info(this.hallData);
      this.submitted=true;
      axios.post(apiDomain+'/admin/carnet/hall',this.hallData,{headers:getHeader()})
        .then(response=>{
            if(response.data=="success"){
                let alertMsg = Vue.i18n.translate("system.successMsg");
                this.$bvToast.toast(alertMsg, {
                    variant: 'info',
                    title: Vue.i18n.translate("system.successTitle"),
                    autoHideDelay: 5000
                })
                this.submitted=false;
            }
        })
        .catch(error => {
            //console.log(error.message)
            this.$bvToast.toast(error.message, {
                variant:"danger",
                title: Vue.i18n.translate("system.errorTitle"),
                autoHideDelay: 5000
            })
        }) 
    },
    reloadPage(){
      document.location.reload();
    },
    clickRootMarker(indexOfMap){
      if(indexOfMap==0){
        this.hallData.fromCountry = {nameKz:{},nameRu:{},nameEn:{}};
        this.hallData.toCountry = {nameKz:{},nameRu:{},nameEn:{}};
      }
      if(indexOfMap==1){
        this.hallData.toCountry = {nameKz:{},nameRu:{},nameEn:{}};
      }
      this.hallRoots.splice(indexOfMap,this.hallRoots.length)  
    },
    clickCityMarker(indexOfMap){
      this.markers.splice(indexOfMap,1)
      this.cityAddrss.splice(indexOfMap,1)
    },
    mark(event) {
      let lat = event.latLng.lat();
      let long = event.latLng.lng();
      if(lat , long){
        this.getCityAddress(lat,long,"en");
      }
      
    },

    async getStreetAddressFrom(lat, long,lang,index,type='root') {
      try {
          
          var {
            data
          } = await axios.get(
            "https://maps.googleapis.com/maps/api/geocode/json?latlng=" +
            lat +
            "," +
            long +
            "&key=AIzaSyAkUdrVbgXV_52Qrid_vdeqzTbBfmFxrNM&sensor=false&language="+lang+""
          );
          if (data.error_message) {
            console.log(data.error_message)
          } else {
            if(type=='root'){
              if(index==0 && lang=='kk'){
              this.hallData.fromCountry.nameKz = data.results[data.results.length-1].address_components[0].long_name;
              }
              if(index==0 && lang=='ru'){
                this.hallData.fromCountry.nameRu = data.results[data.results.length-1].address_components[0].long_name;
                
              }
              if(index==0 && lang=='en'){
                this.hallData.fromCountry.nameEn = data.results[data.results.length-1].address_components[0].long_name;
              }
              if(index==1 && lang=='kk'){
                this.hallData.toCountry.nameKz = data.results[data.results.length-1].address_components[0].long_name;
              }
              if(index==1 && lang=='ru'){
                this.hallData.toCountry.nameRu = data.results[data.results.length-1].address_components[0].long_name;
              }
              if(index==1 && lang=='en'){
                this.hallData.toCountry.nameEn = data.results[data.results.length-1].address_components[0].long_name;
              }
            }else{
              this.markers[index].address = data.results[0].address_components.filter(ac=>~ac.types.indexOf('locality'))[0].long_name;
              if(this.markers.length>1){
                let m1 = this.markers[index-1];
                let fromLat = m1.position.lat;
                let fromLan = m1.position.lng
                
                let m2 = this.markers[index];
                let toLat = m2.position.lat;
                let toLan = m2.position.lng

                var directionsService = new google.maps.DirectionsService;
                var directionsDisplay = new google.maps.DirectionsRenderer;
                directionsDisplay.setMap(this.$refs.map.$mapObject);

                let latlng1 = new google.maps.LatLng(m1.position.lat,m1.position.lng);
                let latlng2 = new google.maps.LatLng(m2.position.lat,m2.position.lng);

                let city = {}; //Object of hall data cities
                city.fromAddress = m1.address;
                city.fromLat = fromLat;
                city.fromLan = fromLan;

                city.toAddress = m2.address;
                city.toLat = toLat;
                city.toLan = toLan;
                city.orderIndex = this.hallData.cities.length+1;
                this.drawPath(directionsService, directionsDisplay, latlng1, latlng2,city);
              }
            }
            
          }
      } catch (error) {
          console.log(error.message);
      }
    },
    drawPath(directionsService, directionsDisplay,start,end,city) {
      let k = this;
      directionsService.route({
        origin: start,
        destination: end,
        optimizeWaypoints: true,
        travelMode: 'DRIVING'
      }, function(response, status) {
          if (status === 'OK') {
            let paths =  response.routes[0].overview_path;
            let wayPoints = [];
            paths.forEach(r => {
              wayPoints.push({"lat":r.lat(),"lng":r.lng()});
            });
            city.wayPoints = wayPoints;
            k.hallData.cities.push(city);
            console.info(k.hallData);
            directionsDisplay.setDirections(response);
          } else {
            window.alert('Problem in showing direction due to ' + status);
          }
      });
    },

    addHallRoot(){
      if(this.hallRoots.length >= 2){
        alert("Siz tek gana eki el tandai alasiz");
        return ;
      }
      if (this.hallPlace) {
        const marker = {
          lat: this.hallPlace.geometry.location.lat(),
          lng: this.hallPlace.geometry.location.lng(),
        };
        this.hallRoots.push({ position: marker });
        this.center = marker;
        this.hallPlace = null;

        if(this.hallRoots.length == 2) {
          // for the beginCountry
          this.getStreetAddressFrom(this.hallRoots[0].position.lat,this.hallRoots[0].position.lng,"kk",0);
          this.getStreetAddressFrom(this.hallRoots[0].position.lat,this.hallRoots[0].position.lng,"ru",0);
          this.getStreetAddressFrom(this.hallRoots[0].position.lat,this.hallRoots[0].position.lng,"en",0);
          // for the endCountry
          this.getStreetAddressFrom(this.hallRoots[1].position.lat,this.hallRoots[1].position.lng,"kk",1);
          this.getStreetAddressFrom(this.hallRoots[1].position.lat,this.hallRoots[1].position.lng,"ru",1);
          this.getStreetAddressFrom(this.hallRoots[1].position.lat,this.hallRoots[1].position.lng,"en",1);          
        }
      }
    },
    setHallPlace(place) {
      this.hallPlace = place;
      this.addHallRoot();
    },
    setPlace(place) {
      this.currentPlace = place;
      
      
      this.addMarker()
    },
    addMarker() {
      if (this.currentPlace) {
        const marker = {
          lat: this.currentPlace.geometry.location.lat(),
          lng: this.currentPlace.geometry.location.lng(),
        };
        this.markers.push({ position: marker });
        this.center = marker;
        this.getStreetAddressFrom(
          this.currentPlace.geometry.location.lat(),
          this.currentPlace.geometry.location.lng(),
          "ru",
          this.markers.length-1, //index of current city
          'city'
        );
        //this.currentPlace = null;
      }
    }
  },
  
};
</script>
<style scoped>
  #app-map {
    font-family: Avenir, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: #2c3e50;
    margin-top: 60px;
  }
  .pac-target-input {
    padding: 10px;
    width: 20%;
  }
  /* .btn {
    margin-left: 20px;
    padding: 10px 20px;
    background-color: greenyellow;
  } */
</style>