
<template>
    <div class="content">
        <div class="ordertop">
            <div class="orderstatus">
                <div class="ordericon" v-if="orderdetail.chargeStatus == '已完成'">
                    <img src="../../../assets/images/order/ordertype1.png" alt="">
                    <div class="info">
                        <div class="t1">01准备充电-----------02开始充电-----------03结束充电-----------04订单结算</div>
                        <span class="t2">{{orderdetail.chargeStatus}}</span>
                        <span class="t3">订单交易完成</span>
                    </div>
                </div>
                <div class="ordericon" v-else>
                    <img src="../../../assets/images/order/ordertype2.png" alt="">
                    <div class="info">
                        <div class="t1"></div>
                        <span class="t2">{{orderdetail.chargeStatus}}</span>
                        <span class="t3">当前订单正在进行中</span>
                    </div>
                </div>
                <div class="orderno">充电单号：{{orderdetail.orderNo}}</div>
                <div>
                    <div class="icontitle">
                        <img src="../../../assets/images/order/ordermap1.png" alt="">
                        <span>电站信息</span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>电站名称：</strong>
                                <span>{{orderdetail.stationName}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>运营商：</strong>
                                <span>{{orderdetail.merchantName}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>终端名称：</strong>
                                <span>{{orderdetail.gunName}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>设备类型：</strong>
                                <span>{{orderdetail.gunMethodName}}</span>
                             </div>
                        </el-col>
                    </el-row>
                </div>
            </div>
        </div>        
        <div style="width: 100%; height: 15px; background-color: #f5f5f5"></div>
        <div style="padding: 14px;box-sizing: border-box;padding-top: 0px;">
            <div class="liststylr">
                    <div class="icontitle">
                        <img src="../../../assets/images/order/ordermap2.png" alt="">
                        <span>用户信息</span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>企业名称：</strong>
                                <span>{{orderdetail.companyName||'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>用户昵称：</strong>
                                <span>{{orderdetail.nickname}}</span>
                                <i style="color: #F56D1C;" v-if="orderdetail.companyId!=0">机构</i>
                                <i style="color: #F56D1C;" v-if="orderdetail.level!=0">VIP {{orderdetail.level}}</i>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>启动方式：</strong>
                                <span>{{orderdetail.qiDongType?orderdetail.qiDongType=1010?'微信小程序':'APP':'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>车牌号：</strong>
                                <span>{{orderdetail.licenseNumber||'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>VIN码：</strong>
                                <span>{{orderdetail.vin||'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>车型：</strong>
                                <span>{{orderdetail.cardType||'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>登录账号：</strong>
                                <span>{{orderdetail.user}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>用户头像：</strong>
                                <img :src="orderdetail.image" alt="">
                             </div>
                        </el-col>
                    </el-row>
                </div>
                <div class="liststylr">
                    <div class="icontitle">
                        <img src="../../../assets/images/order/ordermap3.png" alt="">
                        <span>充电信息</span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充电开始时间：</strong>
                                <span>{{orderdetail.startTime?parseTime(orderdetail.startTime):'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>实际充电开始时间：</strong>
                                <span>{{orderdetail.actualStartTime?parseTime(orderdetail.actualStartTime):'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>初始SOC：</strong>
                                <span>{{orderdetail.startSoc}}%</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充电时长：</strong>
                                <span>{{orderdetail.chargingDuration}}分钟</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充电结束时间：</strong>
                                <span>{{orderdetail.endTime?parseTime(orderdetail.endTime):'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>实际充电结束时间：</strong>
                                <span>{{orderdetail.actualEndTime?parseTime(orderdetail.actualEndTime):'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>结束SOC：</strong>
                                <span>{{orderdetail.endSoc}}%</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充后占用：</strong>
                                <span>{{orderdetail.occupyDuration}}分钟</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充电状态：</strong>
                                <span>{{orderdetail.chargeStatus}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>停止原因：</strong>
                                <span style="color: #F56D1C;">{{orderdetail.stopReason}}</span>
                             </div>
                        </el-col>
                    </el-row>
                </div>
                
                <div class="liststylr">
                    <div class="icontitle">
                        <img src="../../../assets/images/order/ordermap4.png" alt="">
                        <span>付款详情</span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>支付时间：</strong>
                                <span>{{orderdetail.payTime?parseTime(orderdetail.payTime):'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>支付方式：</strong>
                                <span>{{orderdetail.payType}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单电量：</strong>
                                <span>{{orderdetail.degree}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单电费：</strong>
                                <span>{{orderdetail.electricPrice}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单服务费：</strong>
                                <span>{{orderdetail.servicePrice}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>Sass服务费<el-tooltip 
                                 placement="top">
                                <div slot="content">单笔充电订单服务费的6%</div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip>

                                </strong>
                                <span>：{{orderdetail.servicePrice>0?((orderdetail.servicePrice)*0.06).toFixed(2):'0'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>优惠前总价：</strong>
                                <span>{{orderdetail.totalPrice}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单折扣：</strong>
                                <span>{{ orderdetail.discountRate?orderdetail.discountRate==100?'无折扣':orderdetail.discountRate/10+'折':'-' }}</span>
                                
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>折扣金额：</strong>
                                <span>{{orderdetail.discountPrice}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>券抵扣金额：</strong>
                                <span>{{orderdetail.couponPrice||'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>米豆抵扣：</strong>
                                <span>{{orderdetail.integralPrice}}</span>
                                <i style="color: #7E7E7E;font-size: 10px;">米豆可全额抵扣服务费和电费（1个米豆抵扣0.1元）</i>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>实付金额：</strong>
                                <span>{{orderdetail.actualPrice}}元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>支付手续费：</strong>
                                <span>{{orderdetail.commissionPrice}}元</span>
                                <i style="color: #7E7E7E;font-size: 10px;">微信支付收取0.6%手续费</i>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>平台分润：</strong>
                                <span>{{orderdetail.platformSharingPrice}}元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>预估到账金额：</strong>
                                <span style="color: #F56D1C;">{{orderdetail.receivePrice}}元</span>
                             </div>
                        </el-col>
                    </el-row>
                </div>
                
                <div class="liststylr" style="border-bottom: 0px;">
                    <div class="icontitle">
                        <img src="../../../assets/images/order/ordermap5.png" alt="">
                        <span>付款明细</span>
                    </div>
                    <el-row :gutter="10" v-for="(item,index) in orderdetail.chargeDetails" :key="index">
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>时间类型：</strong>
                                <span v-if="item.type == 1">峰时</span>
                                <span v-else-if="item.type == 2">平时</span>
                                <span v-else-if="item.type == 3">谷时</span>
                                <span v-else>未知</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>时间段：</strong>
                                <span>{{item.startTime1?parseTime(item.startTime1).substring(11, 19):'-'}}-{{item.endTime1?parseTime(item.endTime1).substring(11, 19):'-'}}</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>时间段电费：</strong>
                                <span>{{item.electricityFees}}元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>时间段服务费：</strong>
                                <span>{{item.serviceCharge}}元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单电量：</strong>
                                <span>{{item.degree}}度</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单电费：</strong>
                                <span>{{item.costElectricity}}元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单服务费：</strong>
                                <span>{{item.costService}}元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单金额：</strong>
                                <span>{{item.costTotal}}元</span>
                             </div>
                        </el-col>
                    </el-row>
                </div>
        </div>
        
        <div style="width: 100%; height: 15px; background-color: #f5f5f5"></div>
        <div style="padding:0px 14px;">
            <div class="liststylr">
                    <div class="icontitle">
                        <img src="../../../assets/images/order/ordermap6.png" alt="">
                        <span>历史监测数据列表</span>
                    </div>
            </div>
            <el-row :gutter="10">
                <el-col :span="12" style="padding-top: 20px;">
                    <echart1 :datatime="datatime" :data1="data1" :data2="data2"></echart1>
                </el-col>
                <el-col :span="12" style="padding-top: 20px;">
                    <echart2 :datatime="datatime" :data1="data3" :data2="data4"></echart2>
                </el-col>
                <el-col :span="12" style="padding-top: 20px;">
                    <echart3 :datatime="datatime" :data1="data5"></echart3>
                </el-col>
                <el-col :span="12" style="padding-top: 20px;">
                    <echart4 :datatime="datatime" :data1="data6"></echart4>
                </el-col>
            </el-row>
        </div>
    </div>
  </template>
  
  <script>
import { chargeOrderDetail } from "@/api/order/index"
    import echart1 from "../components/echart1";
    import echart2 from "../components/echart2";
    import echart3 from "../components/echart3";
    import echart4 from "../components/echart4";
    
  export default {
    name: "realorder",
    dicts: ["charge_mode"],
    components: {
        echart1,
        echart2,
        echart3,
        echart4
    },
    data() {
      return {
        datatime:[],
        data1:[],
        data2:[],
        data3:[],
        data4:[],
        data5:[],
        data6:[],
        orderdetail: {
            chargeDetails:[]
        }
      };
    },
    computed: {},
    mounted() {
        let id = this.$route.params&&this.$route.params.id
        this.getoderdetail(id)
        // chargeOrderDetail
    },
    methods: {
        getoderdetail(e){
            let that = this
            chargeOrderDetail({chargeOrderId:e}).then(response => {
                
                this.orderdetail = response.data
                this.datatime = response.data.time
                this.data1 = response.data.xuQiuVoltage
                this.data2 = response.data.shiJiVoltage
                this.data3 = response.data.xuQiuCurrent
                this.data4 = response.data.shiJiCurrent
                this.data5 = response.data.temperature
                this.data6 = response.data.soc
            })
        },
    },
  };
  </script>
  
  <style lang="scss" scoped>
  .content {
    width: 100%;
    .ordertop{
        padding: 14px;
        width: 100%;
        box-sizing: border-box;
        background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
        .orderstatus{
            padding-top: 30px;
            .ordericon{
                display: flex;
                img{
                    width: 76px;
                    height: 80px;
                }
                .info{
                    margin-left: 16px;
                    .t1{
                        font-weight: 500;
                        font-size: 12px;
                        height: 28px;
                        color: #333333;
                        line-height: 28px;
                    }
                    .t2{
                        font-weight: 600;
font-size: 24px;
color: #333333;
                    }
                    .t3{
                        font-weight: 500;
font-size: 12px;
color: #333333;
margin-top: 5px;
                    }
                    span{
                        display: block;
                    }
                }
            }
            .orderno{
                font-weight: 600;
                font-size: 16px;
                color: #333333;
                line-height: 70px;
                border-bottom: 1px solid #D4D9D7;
            }
        }
    }
  }
  .icontitle{
    display: flex;
    align-items: center;
    margin-top: 20px;
    img{
        width: 16px;
        height: 16px;
    }
    span{
        font-weight: 600;
        font-size: 14px;
        color: #333333;
        margin-left: 8px;
    }
  }
  .grid-content {
    display: flex;
    align-items: center;
    margin-top: 18px;
    img{
        width: 32px;
        height: 32px;
    }
    strong{
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
    }
    span{
        font-weight: 400;
        font-size: 14px;
        color: #333333;
    }
    i{
        font-weight: 400;
        font-size: 14px;
        color: #F56D1C;
        font-style: normal;
        margin-left: 5px;
    }
  }
  .liststylr{
    border-bottom: 1px solid #D4D9D7;padding-bottom: 20px;
  }
  </style>