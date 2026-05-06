<template>
  <div class="content">
    <div class="topbox">
      <span class="title">商户数据</span>
      <span class="lablesty" @click="tomonitoring" style="cursor: pointer;">电站监控</span>
    </div>
    <div class="usernumber">
      <span class="t1">商户数：</span>
      <span class="t2">{{homeData.merchantCount}}</span>
    </div>
    <div class="chaernum">

      
      <div class="chillist">
        <div class="titlename">
          <span class="t1"></span>
          <span class="t2">交流</span>
        </div>
        <div class="liststyle">
          <div class="t1">
            <span class="t2">{{homeData.zhiLiuList.chargingGunNumber}}</span>
            <span class="t3">充电中</span>
          </div>
          <div class="t1">
            <span class="t2" style="text-align: center;">{{homeData.zhiLiuList.idleGunNumber}}</span>
            <span class="t3" style="text-align: center;">空闲中</span>
          </div>
          <div class="t1">
            <span class="t2" style="text-align: right;">{{homeData.zhiLiuList.chaGunNumber}}</span>
            <span class="t3" style="text-align: right;">已插枪</span>
          </div>
          <div class="t1">
            <span class="t2">{{homeData.zhiLiuList.offlineGunNumber}}</span>
            <span class="t3">离线中</span>
          </div>
          <div class="t1">
            <span class="t2" style="text-align: center;">{{homeData.zhiLiuList.faultGunNumber}}</span>
            <span class="t3" style="text-align: center;">故障中</span>
          </div>
        </div>
      </div>
      <div class="chillist">
        <div class="titlename">
          <span class="t1"></span>
          <span class="t2">直流</span>
        </div>
        <div class="liststyle">
          <div class="t1">
            <span class="t2">{{homeData.jiaoLiuList.chargingGunNumber}}</span>
            <span class="t3">充电中</span>
          </div>
          <div class="t1">
            <span class="t2" style="text-align: center;">{{homeData.jiaoLiuList.idleGunNumber}}</span>
            <span class="t3" style="text-align: center;">空闲中</span>
          </div>
          <div class="t1">
            <span class="t2" style="text-align: right;">{{homeData.jiaoLiuList.chaGunNumber}}</span>
            <span class="t3" style="text-align: right;">已插枪</span>
          </div>
          <div class="t1">
            <span class="t2">{{homeData.jiaoLiuList.offlineGunNumber}}</span>
            <span class="t3">离线中</span>
          </div>
          <div class="t1">
            <span class="t2" style="text-align: center;">{{homeData.jiaoLiuList.faultGunNumber}}</span>
            <span class="t3" style="text-align: center;">故障中</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
    };
  },
  props: {
    homeData: {
      default: {}
    }
  },
  mounted() {
  },
  methods: {
    tomonitoring(){
        this.$router.push({ path: "/powerstation/monitoring"});
      },
  }
};

</script>

<style lang="scss" scoped>
.content {
  background: #ffffff;
  height: 550px;
  border-radius: 4px;
  margin-top: 10px;
}

.topbox {
  width: 100%;
  height: 70px;
  padding: 18px 20px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .title {
    font-weight: 500;
    font-size: 18px;
    color: #000000;
    margin: 0px;
    text-align: left;
  }

  .lablesty {
    font-weight: 500;
    font-size: 14px;
    color: #F56D1C;
  }
}

.usernumber {
  width: calc(100% - 40px);
  height: 80px;
  margin-left: 20px;
  background-image: url('../../../assets/images/userbackimg.png');
  background-size: 100% 100%;
  display: flex;
  align-items: center;
  padding: 0px 20px;
  box-sizing: border-box;

  .t1 {
    font-weight: 500;
    font-size: 16px;
    color: #F56D1C;
  }

  .t2 {
    font-weight: 500;
    font-size: 28px;
    color: #F56D1C;
  }
}

.chaernum {
  width: calc(100% - 40px);
  margin-left: 20px;
  margin-top: 10px;

  .chillist {
    background: #F6F7FA;
    border-radius: 4px;
    width: 100%;
    padding: 5px 18px;
    box-sizing: border-box;
    margin-bottom: 10px;
    .liststyle{
      width: 100%;
      overflow: hidden;
      .t1{
        width: 33%;
        margin: 5px 0px;
        float: left;
        .t2{
          display: block;
          font-weight: 500;
font-size: 28px;
color: #333333;
        }
        .t3{
          display: block;
          font-weight: 500;
          font-size: 14px;
          color: #7E7E7E;
        }
      }
    }
  }

  .titlename {
    display: flex;
    align-items: center;
    padding: 10px 0px;
    .t1 {
      display: block;
      width: 2px;
      height: 16px;
      background: #F56D1C;
      margin-right: 5px;
    }

    .t2 {
      font-weight: 500;
      font-size: 16px;
      color: #F56D1C;
    }
  }
}
</style>