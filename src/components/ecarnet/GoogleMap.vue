<template>
  <div id="app-map" style="padding:0;margin:0;">
    <h2>
        {{$t("carnet.wareHouseList.address")}}
        <!-- {{"addKz :"+addressInfo.addressKz}}<br>
        {{"addRu :"+addressInfo.addressRu}}<br>
        {{"addEn :"+addressInfo.addressEn}} -->
    </h2>
    <GmapAutocomplete style="width: 100%;" @place_changed="setPlace" />
    <!-- <button class="btn" @click="addMarker">Add</button> -->
    <GmapMap
      :center="center"
      :zoom="12"
      style="width: 100%; height: 400px; margin-top: 20px"
      @click="mark"
    >
      <GmapMarker
        :key="index"
        v-for="(m, index) in markers"
        :position="m.position"
        @click="center = m.position"
      />
    </GmapMap>
  </div>
</template>
<script>
import axios from 'axios';
export default {
  name: "GoogleMap",
  props:["setInfo"],
  data() {
    return {
      center: { lat: 45.508, lng: -73.587 },
      currentPlace: null,
      markers: [],
      addressInfo:{
        addressKz:null,
        addressRu:null,
        addressEn:null,
        lat:null,
        lan:null,
      }
    };
  },
  methods: {
     mark(event) {
      let lat = event.latLng.lat();
      let long = event.latLng.lng();
      if(lat , long){
        this.getStreetAddressFrom(lat,long);
      }
      
    },
    getReverseGeocodingData(lat, lng) {
        var latlng = new google.maps.LatLng(lat, lng);
        // This is making the Geocode request
        var geocoder = new google.maps.Geocoder();
        geocoder.geocode({ 'latLng': latlng,'language':'ru' },  (results, status) =>{
            if (status !== google.maps.GeocoderStatus.OK) {
                alert(status);
            }
            // This is checking to see if the Geoeode Status is OK before proceeding
            if (status == google.maps.GeocoderStatus.OK) {
                console.log(results);
                this.address = (results[0].formatted_address);
            }
        });
    },
    //http://maps.googleapis.com/maps/api/geocode/json?latlng=40.714224,-73.961452&sensor=false&language=ja
    async getStreetAddressFrom(lat, long,lang) {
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
            if(lang=="kk"){
              this.addressInfo.addressKz = data.results[0].formatted_address;
            }
            if(lang=="ru"){
              this.addressInfo.addressRu = data.results[0].formatted_address;
            }
            if(lang=="en"){
              this.addressInfo.addressEn = data.results[0].formatted_address;
            }
            if(this.addressInfo.addressKz !=null && this.addressInfo.addressRu!=null && this.addressInfo.addressEn!=null){
              this.addressInfo.lat = lat;
              this.addressInfo.lan = long;

              this.setInfo(this.addressInfo);

              this.addressInfo = {
                addressKz:null,
                addressRu:null,
                addressEn:null,
                lat:null,
                lan:null,
              }
            }
            
          }
      } catch (error) {
          console.log(error.message);
      }
    },
    setPlace(place) {
     
      this.currentPlace = place;
      let t =place.geometry.location;
      var latlng = new google.maps.LatLng(t);
      this.getStreetAddressFrom(latlng.lat(),latlng.lng(),"kk");
      this.getStreetAddressFrom(latlng.lat(),latlng.lng(),"ru");
      this.getStreetAddressFrom(latlng.lat(),latlng.lng(),"en");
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
        this.currentPlace = null;
      }
    },
    addMarker1(lat,lon) {
      const marker = {
        lat: Number(lat),
        lng: Number(lon),
      };
      this.markers.push({ position: marker });
      this.center = marker;
      this.currentPlace = null;
    },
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
.btn {
  margin-left: 20px;
  padding: 10px 20px;
  background-color: greenyellow;
}
</style>