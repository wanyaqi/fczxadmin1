<template>
  <div class="content">
    <div class="topbox">
      <span class="title">用户占比</span>
    </div>
    <div class="echboxright">
      <div class="t1">
        <div class="echart" id="mychart" :style="myChartStyle"></div>
        <div class="t3">
          <img src="../../../assets/images/chatday.png" alt="">
          <span>占比总和</span>
        </div>
      </div>
      <div class="t2">
        <div class="linebox">
          <span class="linewx"></span>
          <span class="name">小程序</span>
          <span class="lineapp"></span>
          <span class="name">APP</span>
        </div>
        <div class="usernum">
          <span>APP用户：<b style="color: #F56D1C;">{{ usercount.appCount || 0}}</b>人</span>
          <span>小程序用户：<b style="color: #F56D1C;">{{ usercount.wechatCount || 0}}</b>人</span>
        </div>
      </div>
    </div>

    <div class="echboxright">
      <div class="t1">
        <div class="echart" id="mychart1" :style="myChartStyle"></div>
        <div class="t3">
          <img src="../../../assets/images/chats.png" alt="">
          <span>本月新增</span>
        </div>
      </div>
      <div class="t2">
        <div class="linebox">
          <span class="linewx"></span>
          <span class="name">小程序</span>
          <span class="lineapp"></span>
          <span class="name">APP</span>
        </div>
        <div class="usernum">
          <span>APP本月新增用户：<b style="color: #F56D1C;">{{homeData.monthChargeAccountNumber}}</b>人</span>
          <span>小程序本月新增用户：<b style="color: #F56D1C;">{{homeData.monthTotalAccountNumber}}</b>人</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as echarts from "echarts";
import { patronsource} from "@/api/order/index"
export default {
  data() {
    return {
      myChart: {},
      myChart1: {},
      usercount:{},
      pieName: [],
      myChartStyle: { float: "left", width: "200px", height: "200px" } //图表样式
    };
  },
  props: {
    homeData: {
      default: {}
    }
  },
  mounted() {
    this.patronsexFun();
  },
  methods: {
    patronsexFun(){
      patronsource().then(response => {
        console.log('response.dataresponse.dataresponse.data')
        this.usercount = response.data
        console.log(response.data)
        this.initEcharts(response.data)
      })
    },
    initEcharts(e) {
      let that = this
      let ecdata={}
      console.log(ecdata)
      // 饼图
      const option = {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          top: '5%',
          left: 'center',
          show: false
        },
        series: [
          {
            name: '占比总和',
            type: 'pie',
            radius: ['50%', '80%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            color: ['#7E8E7E', '#D4D9D7'],
            tooltip: {
              // formatter: '{a} <br/>{b}: {c} 占比({d}%)'
              formatter: '{b}: {c}人 <br/>占比({d}%)'
            },
            emphasis: {
              label: {
                show: false,
                fontSize: 12,
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: [
              { value: e.wechatCount|0, name: '小程序用户' },
              { value: e.appCount||0, name: 'APP用户' }
            ]
          }
        ]
      };
      //第二个
      
      const option1 = {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          top: '5%',
          left: 'center',
          show: false
        },
        series: [
          {
            name: '充电用户',
            type: 'pie',
            radius: ['50%', '80%'],
            avoidLabelOverlap: false,
            label: {
              show: false,
              position: 'center'
            },
            color: ['#7E8E7E', '#D4D9D7'],
            tooltip: {
              // formatter: '{a} <br/>{b}: {c} 占比({d}%)'
              formatter: '{b}: {c}人 <br/>占比({d}%)'
            },
            emphasis: {
              label: {
                show: false,
                fontSize: 12,
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: [
              { value: ecdata.monthMinAccountNumber|| 20, name: '小程序用户' },
              { value: ecdata.monthAppAccountNumber|| 60, name: 'APP用户' }
            ]
          }
        ]
      };
      
      this.myChart = echarts.init(document.getElementById("mychart"));
      this.myChart.setOption(option);
      //随着屏幕大小调节图表
      window.addEventListener("resize", () => {
        this.myChart.resize();
      });


      this.myChart1 = echarts.init(document.getElementById("mychart1"));
      this.myChart1.setOption(option1);
      //随着屏幕大小调节图表
      window.addEventListener("resize", () => {
        this.myChart1.resize();
      });
    }
  }
};

</script>

<style lang="scss" scoped>
.content {
  background: #ffffff;
  height: 506px;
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

  .title {
    font-weight: 500;
    font-size: 18px;
    color: #000000;
    margin: 0px;
    text-align: left;
  }
}

.echboxright {
  display: flex;
  width: 100%;

  .t1 {
    width: 200px;
    height: 200px;
    position: relative;
  }

  .t3 {
    width: 100px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: calc(50% - 12px);
    left: 50px;

    span {
      font-weight: 500;
      font-size: 14px;
      color: #000000;
    }

    img {
      width: 14px;
      height: 14px;
      margin-right: 10px;
    }
  }

  .t2 {
    width: calc(100% - 220px);

    .linebox {
      display: flex;
      height: 65px;
      align-items: center;

      .name {
        font-weight: 500;
        font-size: 14px;
        color: #333333;
      }

      .linewx {
        width: 30px;
        height: 2px;
        background: #7E8E7E;
        margin: 0px 9px;
      }

      .lineapp {
        width: 30px;
        height: 2px;
        background: #D4D9D7;
        margin: 0px 9px 0px 27px;
      }
    }

    .usernum {
      width: 100%;
      padding: 0px 16px;
      background-color: #f5f5f5;
      height: 105px;
      padding-top: 12px;
      box-sizing: border-box;

      span {
        display: block;
        font-weight: 500;
        font-size: 14px;
        color: #333333;
        line-height: 40px;
      }
    }
  }
}
</style>