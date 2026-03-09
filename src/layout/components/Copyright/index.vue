<template>
  <div>
    <footer v-if="visible" class="copyright">
    <span>{{ content }}</span>
  </footer>
  <div class="flexright">
    <div class="listbox">
      <img src="../../../assets/images/flex1.png" alt="">
      <span>在线客服</span>
    </div>
    <div class="listbox"  @mouseenter="showkf = true" @mouseleave="showkf = false">
      <img src="../../../assets/images/flex2.png" alt="">
      <span>电话咨询</span>
      <div class="flexbox" v-show="showkf">
        <div class="flexkf">
        <span class="t1">电话咨询</span>
        <span class="t2">7*24小时服务</span>
        <span class="t3">0355-2033755</span>
      </div>
      </div>
    </div>
    <div class="listbox"  @mouseenter="showapp = true" @mouseleave="showapp = false">
      <img src="../../../assets/images/flex3.png" alt="">
      <span>APP</span>
      
      <div class="flexbox" v-show="showapp">
        <div class="flexkf" style="padding: 0px;width: 131px;height: 131px;padding-top: 12px;">
        <img class="t6" src="../../../assets/images/appdown.png" alt="">
      </div>
    </div>
  </div>
  </div>
  </div>
</template>

<script>
export default {
  computed: {
    visible() {
      // return this.$store.state.settings.footerVisible
      return true
    },
    content() {
      return this.$store.state.settings.footerContent
    }
  },
  data() {
    return {
      showkf: false,
      showapp:false
    }
  },
}
</script>

<style scoped lang="scss">
.copyright {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 36px;
  padding: 10px 20px;
  text-align: center;
  background-color: #f5f5f5;
  color: #333333;
  font-size: 12px;
  /* border-top: 1px solid #e7e7e7; */
  z-index: 999;
}
.flexright{
  width: 50px;
  height: 150px;
  border-radius: 3px;
  background-color: #ffffff;
  position: fixed;
  top: 50vh;
  right: 20px;
  z-index: 20001;
  box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.29);
}
.listbox{
 width: 50px;
 height: 50px;  
 padding-top: 8px;
 box-sizing: border-box;
 position: relative;
 .flexbox{
  position: absolute;
  width: 141px;
  height: 117px;
  top: -23px;
  right: 50px;
 }
  .flexkf{
    width: 131px;
    height: 117px;
    background: #FFFFFF;
    box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.29);
    border-radius: 4px;
    
    padding:16px 6px;
    box-sizing: border-box;
   
    .t1{
      display: block;
      font-weight: 500;
      font-size: 12px;
      color: #F56D1C;
    }
    .t2{
      display: block;
      font-weight: 500;
font-size: 12px;
color: #333333;
line-height: 35px;
    }
    .t3{
      display: block;
      font-weight: 500;
font-size: 16px;
color: #333333;
    }
    .t6{
      width: 106px;
      height: 106px;
    }
    :before{
        content: "";
        width: 0px;
        height: 0px;
        border-top: 8px solid transparent;
        border-bottom: 8px solid transparent;
        border-left: 8px solid #ffffff;
        position: absolute;
        top: 40px;
        left: 131px;
    }
  }
 img{
  width: 22px;
  display: block;
  height: 22px;
  margin-left: 14px;
 } 
 >span{
  display: block;
  width: 100%;
  text-align: center;
  font-size: 10px;
  color: #7e7e7e;
  margin-top: 3px;
 }
}
</style>