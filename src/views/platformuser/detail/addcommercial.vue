<template>
    <div class="content">
        <div class="topmenu">
           <div class="topmenulist" :class="activeName == 1 ? 'active' : ''" @click="activeName = 1">
                <img src="../../../assets/images/addicon01.png" alt="">
                <span>电站商户</span>
           </div>
           <div class="topmenulist"  :class="activeName == 2 ? 'active' : ''" @click="activeName = 2">
                <img src="../../../assets/images/addicon02.png" alt="">
                <span>商城商户</span>
           </div>
           <div class="topmenulist"  :class="activeName == 3 ? 'active' : ''" @click="activeName = 3">
                <img src="../../../assets/images/addicon03.png" alt="">
                <span>租车商户</span>
           </div>
        </div>
        <div style="width: 100%;height: 10px;background: #f5f5f5"></div>
        <div>
            <station v-if="activeName == 1"></station>
            <commercial v-if="activeName == 2"></commercial>
            
        </div>
    </div>
</template>

<script>


import station from "./components/adduser/station";
import commercial from "./components/adduser/commercial";
// import usermap from "./components/adduser/usermap";

export default {
    name: 'realorder',
    data() {
        return {
            activeName: 1,
            dateRange: [],
            dialogForm:{
                address: '',
                latitude: '',
                longitude: '',
            },
            showAmapDialog: false,
            defaultMarker: null,
        }
    },
    components: {
        station,
        commercial,
        // usermap
    },
    computed: {
    },
    props: {
    },
    mounted() {
    },
    methods: {

handAddress() {
  // 判断是否已经选择了位置，已经选择了就回显位置
  let defaultMarker = null
  if (this.dialogForm.address && this.dialogForm.latitude && this.dialogForm.longitude) {
        defaultMarker = {
          address: this.dialogForm.address,
          location: {
            lng: this.dialogForm.longitude,
            lat: this.dialogForm.latitude,
          },
        }
      }
      this.defaultMarker = defaultMarker
      this.showAmapDialog = true
  },
 
// 地址回调
onMarker(e) {
  this.dialogForm.address = e?.address ?? ''
  this.dialogForm.latitude = e?.location?.lat ?? ''
  this.dialogForm.longitude = e?.location?.lng ?? ''
  },
    }
}
</script>

<style lang="scss" scoped>
.content {
    padding: 0px;
    box-sizing: border-box;
}
.topmenu{
    padding: 16px 30px 9px 30px;
    box-sizing: border-box;
    width: 100%;
    display: flex;
    .topmenulist{
        display: flex;
        margin-right: 66px;
        align-items: center;
        width: 84px;
        cursor: pointer;
        justify-content: space-between;
        padding: 6px 0px;
        border-bottom: 2px solid #ffffff;
        img{
            width: 18px;
        }
        span{
            font-weight: 500;
            font-size: 14px;
            color: #333333;
            font-weight: 600;
        }
    }
    .active{
        border-bottom: 2px solid #F56D1C;
        
        span{
            color: #F56D1C;
        }
    }
}
</style>