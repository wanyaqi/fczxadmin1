<template>
  <div class="app-container home">
    <el-row :gutter="10">
      <el-col :xs="24" :sm="24" :md="24" :lg="16">
        <chargedata :homeData="homeuserData" @getdateFun="getdateFun" ref="chargedata"></chargedata>
      </el-col>
      <el-col :xs="24" :sm="24" :md="24" :lg="8">
        <chargeechart :homeData="homeuserData" ref="chargeechart"></chargeechart>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :xs="24" :sm="24" :md="24" :lg="24">
        <div class="boxlist" style="height: auto;">
          <div class="titleboxlist">
            <span class="t1">用户喜爱</span>
          </div>
          <div style="display: flex;">
            <div class="echart" id="mychart11" :style="myChartStyle"></div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="24" :md="8" :lg="6">
        <div class="boxlist" style="height: auto;">
          <div class="titleboxlist">
            <span class="t1">性别分布</span>
          </div>
          <div style="display: flex;padding-bottom: 30px;">
            <div class="echart" id="mychart21" :style="myChartStyle"></div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="24" :md="16" :lg="12">
        <div class="boxlist" style="height: auto;">
          <div class="titleboxlist">
            <span class="t1">年龄分布</span>
          </div>
          <div style="display: flex;padding-bottom: 30px;">
            <div class="echart" id="mychart22" :style="myChartStyle"></div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="24" :md="24" :lg="6">
        <div class="boxlist" style="height: auto;">
          <div class="titleboxlist">
            <span class="t1">系统占比</span>
          </div>
          <div style="width: 100%;padding:0px 20px;box-sizing: border-box;">
            <div class="toptitle">
              <strong class="t0">排行</strong>
              <strong class="t1">机型</strong>
              <strong class="t2">用户数</strong>
              <strong class="t3">占比</strong>
            </div>
            <div class="listscoll">
              <div class="listboxinfo">
                <span class="t4">1</span>
                <span class="t1">安卓</span>
                <span class="t2">{{ systemList.androidCount }}</span>
                <span class="t3">{{ (systemList.androidCount/(systemList.iosCount+systemList.androidCount)*100).toFixed(2) }}%</span>
              </div>
              <div class="listboxinfo">
                <span class="t4">2</span>
                <span class="t1">苹果</span>
                <span class="t2">{{ systemList.iosCount }}</span>
                <span class="t3">{{ (systemList.iosCount/(systemList.iosCount+systemList.androidCount)*100).toFixed(2) }}%</span>
              </div>
            </div>
          </div>
        </div>
      </el-col>
      <!-- <el-col :xs="12" :sm="12" :md="12" :lg="12">
        <div class="boxlist"  style="height: auto;">
          <div class="titleboxlist">
            <span class="t1">年龄分布</span>
          </div>
          <div style="display: flex;">
            <div class="echart" id="mychart21" :style="myChartStyle"></div>
          </div>
        </div>
      </el-col> -->
    </el-row>
  </div>
</template>

<script>

import { patronstatistics, stationList, monthchannel, monthchannelsort,patronsex,patronage,patronsystem } from "@/api/order/index"
import chargedata from '../components/chargedata'
import chargeechart from '../components/chargeechart'
import * as echarts from "echarts";
export default {
  name: "Index",
  components: {
    chargedata,
    chargeechart
  },
  data() {
    return {
      systemList:{
        iosCount:0,
        androidCount:0
      },
      checkList: ['全部电站'],
      homeuserData:{
        starLevelUsers:{}
      },
      isIndeterminate: true,
      myChart: {},
      myChart1: {},
      myChart2: {},
      myChartStyle: { float: "left", width: "100%", height: "300px" },
      myChartStyle1: { float: "left", width: "100%", height: "400px" },
      homeindex: {
        zhiLiuList: {},
        jiaoLiuList: {},
      },
      arrpush: [],
      businessKeys: [],
      ecdate: [],
      sortlist: [],
      checkAll: true,
      stationlist: [],
      checkedCities: [],
      cities: [],
      isIndeterminate: true,

      chargedata1: [{ name: '充电中', number: 0, }, { name: '空闲中', number: 0, }, { name: '离线中', number: 0, }, { name: '故障中', number: 0, }],
      chargedata2: [{ name: '充电中', number: 0, }, { name: '空闲中', number: 0, }, { name: '离线中', number: 0, }, { name: '故障中', number: 0, }],
      // 版本号
      version: "3.9.0",
      tableData: [],
      queryParams: {
        timeType: 1,
        stationId: null,
      }
    }
  },
  mounted() {
    this.getmonthchannel()
    this.gethome_index()
    this.patronsexFun()
  },
  methods: {
    goTarget(href) {
      window.open(href, "_blank")
    },
    tomonitoring() {
      this.$router.push({ path: "/charging/monitoring" });
    },
    tosettleaccounts() {
      this.$router.push({ path: "/finance/overview", query: { showview: 1, } });
    },
    patronsexFun(){
      patronsex().then(response => {
        console.log(response.data)
        this.initEcharts1(response.data.maleCount,response.data.femaleCount,response.data.unknownCount)
      })
      patronage().then(response => {
        console.log(response.data)
        this.initEcharts2(response.data)
      })
      patronsystem().then(response => {
        console.log(response.data)
        this.systemList = response.data
      })
    },
    getmonthchannel() {



      // 3. 根据 key 获取对应的数据
      // const appData = data["蜂潮智行-APP"];
      // console.log("APP 对应数据：", appData); // 输出：["1", "2", "3"]

      monthchannel().then(response => {
        console.log(response.data)
        this.ecdate = response.data.date

        const data = response.data
        // 1. 获取 data 中所有的 key（最基础需求）
        const allKeys = Object.keys(data);
        // 2. 排除 date，只获取业务相关的 key（常用场景）
        const businessKeys = allKeys.filter(key => key !== "date");
        this.businessKeys = businessKeys;
        console.log("业务类 key：", businessKeys);
        // 输出：["蜂潮智行-小程序", "蜂潮智行-APP"]
        let arr = []
        businessKeys.forEach(key => {
          let data01 = {
            name: key,
            type: 'line',
            smooth: true,
            data: data[key]
          }
          console.log(data01)
          arr.push(data01)
        })
        this.arrpush = arr

        // this.queecdate = response.data.quantity
        this.initEcharts()
        // this.initEcharts2()
      })
      this.sortlist=[{
        chargingMethod: '苹果',
        quantity: 112356,
        proportion: 40
      },
      {
        chargingMethod: '华为',
        quantity: 54627,
        proportion: 30
      },
      {
        chargingMethod: '小米',
        quantity: 45897,
        proportion: 30
      }]
    },
    getdateFun() {
      
    },
    gethome_index() {
      let that = this
      patronstatistics(this.queryParams).then(response => {
        // this.homeindex = response.data
        this.homeuserData = response.data
        this.homeuserData.currentTime=this.parseTime(new Date())
        // console.log()
        // this.$refs.chargeechart.initEcharts(response.data)
        // this.$refs.chargedata.initEcharts(response.data)
        let xjdata = response.data.starLevelUsers.map(item => {
          return {
          value: item.userCount,
        name: item.starLevel
          }

        })
        this.$refs.chargedata.initEcharts1(xjdata)
        this.$refs.chargedata.initEcharts({merchantCount:response.data.merchantCount,shopSupplierCount:response.data.shopSupplierCount})
        
        // // console.log(this.homeindex)
        // this.tableData = response.data.stationRankingList
      })
    },
    initEcharts() {
      let that = this
      // 饼图
      const option = {
        title: {
          text: ''
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'vertical',
          right: '30%',
          top: 'middle',
          bottom: 20,
          formatter: function (name) {
            let data = option.series[0].data;
            let total = 0;
            let tarValue;
            for (let i = 0; i < data.length; i++) {
              total += data[i].value;
              if (data[i].name === name) {
                tarValue = data[i].value;
              }
            }
            // 数量
            let v = tarValue;
            // 百分比
            let p = Math.round(((tarValue / total) * 100));
            // return `${name}  ${v}次(${p}%)`;
            return `${name}：${v}`;
          },
        },


        series: [
          {
            name: '充电量',
            type: 'pie',
            radius: ['40%', '60%'],
            center: ['40%', '50%'],
            avoidLabelOverlap: true,
            label: {
              show: false,
              position: 'center'
            },
            itemStyle: {
              borderRadius: 2,
              borderColor: '#fff',
              borderWidth: 1
            },
            emphasis: {
              label: {
                show: false,
                fontSize: 40,
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: [
              { value: 1048, name: '充电' },
              { value: 735, name: '趣玩' },
              { value: 580, name: '我的' },
              { value: 484, name: '消息' },
              { value: 300, name: '社区' }
            ]
          }
        ]
      };

      this.myChart = echarts.init(document.getElementById("mychart11"));
      this.myChart.setOption(option);
      //随着屏幕大小调节图表
      window.addEventListener("resize", () => {
        this.myChart.resize();
      });
    },

    initEcharts1(a,b,c) {
      let that = this
      // 饼图
      const option = {
        title: {
          text: ''
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          // orient: 'vertical',
          // right: '30%',
          top: 'bottom',
          bottom: 50,
          formatter: function (name) {
            let data = option.series[0].data;
            let total = 0;
            let tarValue;
            for (let i = 0; i < data.length; i++) {
              total += data[i].value;
              if (data[i].name === name) {
                tarValue = data[i].value;
              }
            }
            // 数量
            let v = tarValue;
            // 百分比
            let p = Math.round(((tarValue / total) * 100));
            // return `${name}  ${v}次(${p}%)`;
            return `${name}：${v}`;
          },
        },


        series: [
          {
            name: '性别分布',
            type: 'pie',
            radius: ['40%', '60%'],
            // center: ['50%', '50%'],
            avoidLabelOverlap: true,
            label: {
              show: false,
              position: 'center'
            },
            itemStyle: {
              borderRadius: 2,
              borderColor: '#fff',
              borderWidth: 1
            },
            emphasis: {
              label: {
                show: false,
                fontSize: 40,
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: [
              { value: a, name: '男' },
              { value: b, name: '女' },
              { value: c, name: '未知' }
            ]
          }
        ]
      };

      this.myChart1 = echarts.init(document.getElementById("mychart21"));
      this.myChart1.setOption(option);
      //随着屏幕大小调节图表
      window.addEventListener("resize", () => {
        this.myChart1.resize();
      });
    },

    initEcharts2(e) {
      let that = this
      // 饼图
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        grid: {
          left: 20,
          top: 20, // 距离容器左侧的距离
          right: 20, // 距离容器右侧的距离
          bottom: 0, // 距离容器底部的距离
          containLabel: true // 保证标签不被裁剪
        },
        xAxis: {
          type: 'category',
          data: ['0-18', '18-23', '24-30', '31-40', '41-50', '50+', '未知'],
          axisTick: {
            alignWithLabel: true
          }
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            data: [e.under18Count||0, e.age18to23Count||0, e.age24to30Count||0, e.age31to40Count||0, e.age41to50Count||0, e.over50Count||0, e.unknownAgeCount||0],
            type: 'bar',
            barMaxWidth: 40, // 柱图宽度
            label: {
              show: true,
              position: 'top',
              formatter: (params) => {
                let total = 750; // 你的总数
                let percent = ((params.value / total) * 100).toFixed(1);
                return percent + '%';
              },
              fontSize: 12,
              color: '#333'
            }
          }
        ]
      };

      this.myChart2 = echarts.init(document.getElementById("mychart22"));
      this.myChart2.setOption(option);
      //随着屏幕大小调节图表
      window.addEventListener("resize", () => {
        this.myChart2.resize();
      });
    },
    tableRowClassName({ row, column, rowIndex, columnIndex }) {
      let rowBackground = {};
      rowBackground.background = "#f5f5f5";
      return rowBackground;
      if (rowIndex === 0) {
        return "background: oldlace";
      } else if (rowIndex === 3) {
        return "background: #f0f9eb";
      }
      return "";
    },
  }
}
</script>

<style scoped lang="scss">
.listboxinfo,
.toptitle {
  width: 100%;
  display: flex;

  strong {
    font-size: 16px;
    color: #000000;
    font-weight: 500;
    color: #7F7F7F;
  }

  span {
    font-size: 14px;
    display: block;
    font-weight: 500;
    line-height: 28px;
    color: #7F7F7F;
  }

  .t0 {
    display: block;
    width: 60px;
    font-size: 14px;
  }

  .t1 {
    font-size: 14px;
    flex: 1;
  }

  .t2 {
    font-size: 14px;
    display: block;
    width: 80px;
  }

  .t3 {
    font-size: 14px;
    display: block;
    width: 70px;
    text-align: right;
  }

  .t4 {
    font-size: 14px;
    width: 60px;
    font-weight: 700;
    color: #000;
    color: #F56D1C;
  }
}

.listboxinfo {
  padding-left: 0px;
  margin-bottom: 0px;
  margin: 8px 0px;
}

.listscoll {
  width: 100%;
  height: 300px;
  // overflow-y: scroll;
  box-sizing: border-box;
}

.home {
  background: #f5f5f5;
  padding: 0px 0px;
  box-sizing: border-box;
  width: calc(100% - 10px);

  blockquote {
    padding: 10px 20px;
    margin: 0 0 20px;
    font-size: 17.5px;
    border-left: 5px solid #eee;
  }

  hr {
    margin-top: 20px;
    margin-bottom: 20px;
    border: 0;
    border-top: 1px solid #eee;
  }

  .col-item {
    margin-bottom: 20px;
  }

  ul {
    padding: 0;
    margin: 0;
  }

  font-size: 13px;
  color: #676a6c;
  overflow-x: hidden;

  ul {
    list-style-type: none;
  }

  h4 {
    margin-top: 0px;
  }

  h2 {
    margin-top: 10px;
    font-size: 26px;
    font-weight: 100;
  }

  p {
    margin-top: 10px;

    b {
      font-weight: 700;
    }
  }

  .update-log {
    ol {
      display: block;
      list-style-type: decimal;
      margin-block-start: 1em;
      margin-block-end: 1em;
      margin-inline-start: 0;
      margin-inline-end: 0;
      padding-inline-start: 40px;
    }
  }
}

.boxlist {
  height: 222px;
  margin-top: 10px;
  background: #FFFFFF;
  border-radius: 4px;

  .titleboxlist {
    width: 100%;
    height: 70px;
    padding: 18px 20px 5px 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;

    .t1 {
      font-weight: 500;
      font-size: 18px;
      color: #000000;
    }

    .t2 {
      font-size: 14px;
      color: #F56D1C;
      margin-left: auto;
    }
  }
}


.sortboximg {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 22px;
    height: 22px;
  }
}

// <div class="boxlist">
//           <div class="titleboxlist">
//             <span class="t1">终端状态</span>
//             <span class="t2">电站监控</span>
//           </div>
//           <div class="datalistbox">
//             <div class="datalistlable">直流</div>
//             <el-row :gutter="10">
//               <el-col :span="4">
//                 <div class="datalistnum">
//                   <span class="t1">充电中</span>
//                   <span class="t2">3</span>
//                 </div>
//               </el-col>
//             </el-row>
//           </div>
//         </div></style>