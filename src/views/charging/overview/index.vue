<template>
    <div class="app-container home">
      <div style="padding:18px 20px 2px 20px;background-color: #ffffff;box-sizing: border-box;margin-bottom: 0px;">
              <el-row :gutter="10">
                  <el-col :span="6">
                      <div class="searchboxlist">
                          <span>商户名称</span>
                          <el-select v-model="queryParams.stationId" placeholder="请选择" clearable  @change="getgunList()">
                              <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                  :value="item.stationId" />
                          </el-select>
                      </div>
                  </el-col>
                  <el-col :span="6">
                      <div class="searchboxlist">
                          <span>电站名称</span>
                          <el-select v-model="queryParams.gunId" placeholder="请选择" clearable multiple>
                              <el-option v-for="(item, index) in gunlist" :key="index" :label="item.name"
                                  :value="item.gunId" />
                          </el-select>
                      </div>
                  </el-col>
                  <el-col :span="6">
                      <div class="filtratebox">
                          <el-button type="primary" size="small">查询</el-button>
                          <el-button size="small">重置</el-button>
                      </div>
                  </el-col>
              </el-row>
          </div>
      <!-- <el-row>
        <el-col :sp="24">
            <div class="chargelist">
      <el-checkbox :indeterminate="isIndeterminate" v-model="checkAll" @change="handleCheckAllChange">全选</el-checkbox>
      <div style="width: 30px;display: block;"></div>
    <el-checkbox-group v-model="checkedCities" @change="handleCheckedCitiesChange">
      
      <el-checkbox v-for="city in cities" :label="city.stationId" :key="city.stationId">{{city.name}}</el-checkbox>
    </el-checkbox-group>
            </div>
        </el-col>
      </el-row> -->
      <el-row :gutter="10">
        <el-col :xs="24" :sm="24" :md="24" :lg="16">
          <chargedata :homeData="homeindex" @getdateFun="getdateFun" ref="chargedata"></chargedata>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="8">
          <chargeechart :homeData="homeindex" ref="chargeechart"></chargeechart>
        </el-col>
      </el-row>
      <div>
          <div class="boxlist" style="height: auto;">
            <div class="titleboxlist">
              <span class="t1">月度渠道电量排行</span>
            </div>
            <el-row :gutter="10">
              <el-col :xs="24" :sm="24" :md="24" :lg="16">
                <div class="echart" id="mychart11" :style="myChartStyle"></div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="24" :lg="8">
                <div style="width: 100%;padding:10px 20px;box-sizing: border-box;">
                  <div class="toptitle">
                    <strong class="t1">渠道</strong>
                    <strong class="t2">电量/度</strong>
                    <strong class="t3">占比</strong>
                  </div>
                  <div class="listscoll">
                    <div class="listboxinfo" v-for="(item, index) in sortlist" :key="index">
                      <span class="t4">{{index+1}}</span>
                      <span class="t1">{{ item.chargingMethod }}</span>
                      <span class="t2">{{ item.quantity>1000 ? (item.quantity/1000).toFixed(2) + 'KW' : item.quantity}}</span>
                      <span class="t3">{{ (item.proportion*100).toFixed(2) }}%</span>
                    </div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </div>
        <div style="margin: 10px 0px;height: auto;background: none;" class="boxlist">
          <chargehuan></chargehuan>
        </div>
      <el-row :gutter="10">
        <el-col  :span="24">
          <div class="boxlist" style="height: auto;">
            <div class="titleboxlist">
              <span class="t1">月度电站排行</span>
            </div>
            <div style="padding: 0px 20px 20px 20px;">
              <div style="border-left: 1px solid #EBEEF5;border-right: 1px solid #EBEEF5;">
              <el-table
        :data="tableData"
        stripe
        style="width: 100%"  :header-cell-style="tableRowClassName">
        <el-table-column
        type="index"
        label="排名"
        width="80">
        <template slot-scope="scope">
         <div class="sortboximg">
          <img v-if="scope.$index == 0" src="../../../assets/images/sort1.png" alt="">
          <img v-else-if="scope.$index == 1" src="../../../assets/images/sort2.png" alt="">
          <img v-else-if="scope.$index == 2" src="../../../assets/images/sort3.png" alt="">
         </div>
        </template>
        </el-table-column>
          <el-table-column prop="stationName" label="商户名称" min-width="120"></el-table-column>
          <el-table-column  prop="totalDegree"  label="累计充电度数（度）"> </el-table-column>
          <el-table-column  prop="averageDegree"  label="累计收益（元）"> </el-table-column>
          <el-table-column  prop="singleAverageDegree"  label="累计订单（个）"> </el-table-column>
          <el-table-column  prop="gunNumber"  label="电站数量（个）"> </el-table-column>
          <el-table-column  prop="gunNumber1"  label="终端数量（个）"> </el-table-column>
          <el-table-column  prop="gunNumber2"  label="质保金余额（元）"> </el-table-column>
          <el-table-column  prop="gunNumber3"  label="累计提现金额（元）"> </el-table-column>
          <el-table-column  prop="gunNumber4"  label="账户余额（元）"> </el-table-column>
        </el-table>
      </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </template>
  
  <script>
  
  import { home_index,stationList ,monthchannel,monthchannelsort} from "@/api/order/index"
  import chargedata from './chargedata'
  import chargeechart from './chargeechart'
  import chargehuan from './chargehuan'
  
  import * as echarts from "echarts";
  export default {
    name: "Index",
    components: {
      chargedata,
      chargeechart,
      chargehuan
    },
    data() {
      return {
        checkList:['全部电站'],
        isIndeterminate:true,
        myChart:{},
        myChartStyle: { float: "left", width: "100%", height: "300px" },
        homeindex:{
          zhiLiuList:{},
          jiaoLiuList:{},
        },
        gunlist:[],
        arrpush:[],
        businessKeys:[],
        ecdate:[],
        sortlist:[],
        checkAll: true,
        stationlist:[],
          checkedCities: [],
          cities: [],
          isIndeterminate: true,
  
        chargedata1: [{name:'充电中',number:0,},{name:'空闲中',number:0,},{name:'离线中',number:0,},{name:'故障中',number:0,}],
        chargedata2: [{name:'充电中',number:0,},{name:'空闲中',number:0,},{name:'离线中',number:0,},{name:'故障中',number:0,}],
        // 版本号
        version: "3.9.0",
        tableData: [],
        queryParams: {
          timeType:1,
          stationId:null,
        }
      }
    },
    mounted() {
      this.getstationList()
      this.getmonthchannel()
      // this.gethome_index()
    },
    methods: {
      goTarget(href) {
        window.open(href, "_blank")
      },
      //不同时间段
      getdateFun(e){
        if(e){
          this.queryParams.timeType = e
        }
        this.gethome_index()
      },
      
      tomonitoring(){
        this.$router.push({ path: "/charging/monitoring"});
      },
      tosettleaccounts(){
        this.$router.push({ path: "/finance/overview", query: {showview: 1,}});
      },
      getmonthchannel(){
  
  
  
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
                  let arr= []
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
                  
              })
        monthchannelsort().then(response => {
            console.log(response.data)
            if(response.data.length>0){

              this.sortlist = response.data
            }else{
              this.sortlist = [
                {
                  chargingMethod:'蜂潮智行-小程序',
                  quantity:764564.43,
                  proportion:60,
                },{
                  chargingMethod:'蜂潮智行--APP',
                  quantity:4564.43,
                  proportion:40,
                }
              ]
            }
        })
      },
      gethome_index(){
              let that = this
              if(this.checkAll){
                  this.queryParams.stationId = null
              }else{
                  this.queryParams.stationId = this.checkedCities.join(',')
              }
              this.tableData = [
                        {
                          stationName:'山西即刻行新能源科技有限公司',
                          totalDegree:'94.36 万',
                          averageDegree:'1112.48 万',
                          singleAverageDegree:'546 万',
                          gunNumber:3,
                          gunNumber1:'142',
                          gunNumber2:'3000.00',
                          gunNumber3:'1112.48 万',
                          gunNumber4:'1.11万',
                        }
                      ]
              home_index(this.queryParams).then(response => {
                  this.homeindex = response.data
                  // console.log()
                  this.$refs.chargeechart.initEcharts(response.data)
                  this.$refs.chargedata.initEcharts(response.data)
                  this.$refs.chargedata.initEcharts1(response.data)
                  // console.log(this.homeindex)
                  // if(response.data.stationRankingList.length>0){
                  //   this.tableData = response.data.stationRankingList
                  // }else{
                     
                  // }
                  this.chargedata1[0].number = this.homeindex.zhiLiuList.chargingGunNumber
                  this.chargedata1[1].number = this.homeindex.zhiLiuList.idleGunNumber
                  this.chargedata1[2].number = this.homeindex.zhiLiuList.offlineGunNumber
                  this.chargedata1[3].number = this.homeindex.zhiLiuList.faultGunNumber
                  this.chargedata2[0].number = this.homeindex.jiaoLiuList.chargingGunNumber
                  this.chargedata2[1].number = this.homeindex.jiaoLiuList.idleGunNumber
                  this.chargedata2[2].number = this.homeindex.jiaoLiuList.offlineGunNumber
                  this.chargedata2[3].number = this.homeindex.jiaoLiuList.faultGunNumber
              })
          },
          //获取电站列表
          getstationList(){
              let that = this
              stationList().then(response => {
                  
                  that.cities = response.rows
                  this.handleCheckAllChange(true)
              })
          },
          handleCheckAllChange(val) {
            
            let list = this.cities.map(item => {
              return item.stationId
            })
          this.checkedCities = val ? list : [];
          this.isIndeterminate = false;
          this.gethome_index()
        },
        handleCheckedCitiesChange(value) {
          let checkedCount = value.length;
          this.checkAll = checkedCount === this.cities.length;
          this.isIndeterminate = checkedCount > 0 && checkedCount < this.cities.length;
          
          this.gethome_index()
        },
        
      initEcharts() {
        let that = this
        // 饼图
        const option = {
          title: {
      text: ''
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: this.businessKeys
    },
    grid: {
      left: '3%',
      right: '30',
      bottom: '4%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: this.ecdate
    },
    yAxis: {
      type: 'value'
    },
    series: this.arrpush
        };
        
        this.myChart = echarts.init(document.getElementById("mychart11"));
        this.myChart.setOption(option);
        //随着屏幕大小调节图表
        window.addEventListener("resize", () => {
          this.myChart.resize();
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
  .listboxinfo,.toptitle{
    margin-bottom: 15px;
    width: 100%;
    display: flex;
    padding-left: 28px;
    strong{
      font-size: 16px;
      color: #000000;
      font-weight: 500;
    }
    span{
      font-size: 14px;
      display: block;
      font-weight: 500;
      line-height: 28px;
    }
    .t1{
      flex: 1;
    }
    .t2{
      display: block;
      width: 80px;
    }
    .t3{
      display: block;
      width: 70px;
      text-align: right;
    }
    .t4{
      width: 28px;
      text-align: center;
      font-weight: 700;
      color: #000;
    }
  }
  .listboxinfo{
    padding-left: 0px;
    margin-bottom: 0px;
    margin: 8px 0px;
  }
  .listscoll{
    width: 100%;
    height: 240px;
    overflow-y: scroll;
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
  
    font-family: "open sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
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
  .chargelist{
    width: 100%;
    //height: 50px;
    background: #ffffff;
    display: flex;
    align-items: center;
    padding: 18px 20px;
    box-sizing: border-box;
    border-radius: 4px;
  }
  .boxlist{
    height: 222px;
    margin-top: 10px;
  background: #FFFFFF;
  border-radius: 4px;
  .titleboxlist{
    width: 100%;
          height: 70px;
          padding: 18px 20px 5px 20px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          .t1{
              font-weight: 500;
              font-size: 18px;
              color: #000000;
          }
          .t2{
            font-size: 14px;
            color: #F56D1C;
              margin-left: auto;
          }
          }
  }
  
  
  .searchboxlist {
      display: flex;
      height: 34px;
      position: relative;
      margin-bottom: 16px;
      span {
          display: inline-block;
          line-height: 34px;
          position: absolute;
          left: 12px;
          top: 0px;
          z-index: 1;
          font-weight: 500;
          font-size: 14px;
          color: #8D8F92;
      }
  
      .searchbox {
          position: absolute;
          top: 0px;
          left: 80px;
          z-index: 10;
          width: 60px;
      }
  
  }
  .accountbox{
    padding:0px 20px;
    box-sizing: border-box;
    .accountban{
      .t1{
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
        margin-bottom: 5px;
      }
      .t2{
        font-weight: 500;
        font-size: 24px;
        color: #333333;
        margin-bottom: 20px;
      }
    }
    .accountfl{
      display: flex;
      .t1{
        font-weight: 500;
  font-size: 14px;
  color: #7E7E7E;
  span{
    display: block;
    margin-bottom: 10px;
  }
      }
      .t2{
        font-weight: 500;
  font-size: 14px;
  color: #333333;
  margin-left: auto;
  display: inline-block;
  text-align: right;
  span{
    display: block;
    font-size: 14px;
  color: #333333;
  margin-bottom: 10px;
  }
      }
    }
  }
  .sortboximg{
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    img{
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
  //         </div>
  </style>
  
  