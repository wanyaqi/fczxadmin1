
<template>
    <div class="content">
        <div class="ordertop">
            <div class="orderstatus">
                <div class="ordericon">
                    <img src="../../../assets/images/order/ordertype1.png" alt="">
                    <div class="info">
                        <div class="t1">01准备充电-----------02开始充电-----------03结束充电-----------04订单结算</div>
                        <span class="t2">交易完成</span>
                        <span class="t3">订单交易完成</span>
                    </div>
                </div>
                <div class="orderno">充电单号：2411041103589601</div>
                <div>
                    <div class="icontitle">
                        <img src="../../../assets/images/order/ordermap1.png" alt="">
                        <span>电站信息</span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>电站名称：</strong>
                                <span>乐聪即刻行充电站(星瑞众创)</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>运营商：</strong>
                                <span>乐聪（山西）智能科技有限公司</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>终端名称：</strong>
                                <span>XRZC006-B</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>设备类型：</strong>
                                <span>直流</span>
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
                                <span>乐聪即刻行充电站(星瑞众创)</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>用户昵称：</strong>
                                <span>蜂潮智行_bR7Ho</span>
                                <i style="color: #F56D1C;">VIP 1  机构</i>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>启动方式：</strong>
                                <span>蜂潮智行APP</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>车牌号：</strong>
                                <span>晋ADU1230</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>VIN码：</strong>
                                <span>-</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>车型：</strong>
                                <span>极氪H5L</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>登录账号：</strong>
                                <span>176****3504</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>用户头像：</strong>
                                <img src="../../../assets/images/order/goleft.png" alt="">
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
                                <span>2025-11-28 11:53:39</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>实际充电开始时间：</strong>
                                <span>2025-11-28 11:53:39</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>初始SOC：</strong>
                                <span>20%</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充电时长：</strong>
                                <span>64分钟</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充电结束时间：</strong>
                                <span>2025-11-27 10:53:28</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>实际充电结束时间：</strong>
                                <span>2025-11-27 10:53:25</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>结束SOC：</strong>
                                <span>90%</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充后占用：</strong>
                                <span>0分钟</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>充电状态：</strong>
                                <span>充电完成</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>停止原因：</strong>
                                <span style="color: #F56D1C;">手动停止充电</span>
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
                                <span>2025-11-28 11:53:39</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>支付方式：</strong>
                                <span>微信支付</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单电量：</strong>
                                <span>40.98度</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单电费：</strong>
                                <span>33.27元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单服务费：</strong>
                                <span>18.44元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>优惠前总价：</strong>
                                <span>51.00元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单折扣：</strong>
                                <span>9折</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>折扣金额：</strong>
                                <span>5.00元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>券抵扣金额：</strong>
                                <span>0.00元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>米豆抵扣：</strong>
                                <span>0.00</span>
                                <i style="color: #7E7E7E;">米豆可全额抵扣服务费和电费（1个米豆抵扣0.1元）</i>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>实付金额：</strong>
                                <span>50.00元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>支付手续费：</strong>
                                <span>-0.50元</span>
                                <i>微信支付收取0.6%手续费</i>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>平台分润：</strong>
                                <span>-2.00元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>预估到账金额：</strong>
                                <span style="color: #F56D1C;">45.00元</span>
                             </div>
                        </el-col>
                    </el-row>
                </div>
                
                <div class="liststylr" style="border-bottom: 0px;">
                    <div class="icontitle">
                        <img src="../../../assets/images/order/ordermap5.png" alt="">
                        <span>付款明细</span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>时间类型：</strong>
                                <span>峰时</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>时间段：</strong>
                                <span>09:49-10:53</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>服务费：</strong>
                                <span>0.45元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>总金额：</strong>
                                <span>1.26元/度</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单电量：</strong>
                                <span>40.98度</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单电费：</strong>
                                <span>33.00元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单服务费：</strong>
                                <span>18.44元</span>
                             </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="grid-content">
                                <strong>订单金额：</strong>
                                <span>51.71元</span>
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
                    <echart1></echart1>
                </el-col>
                <el-col :span="12" style="padding-top: 20px;">
                    <echart2></echart2>
                </el-col>
            </el-row>
        </div>
    </div>
  </template>
  
  <script>
    import echart1 from "../components/echart1";
    import echart2 from "../components/echart2";
  export default {
    name: "realorder",
    dicts: ["charge_mode"],
    components: {
        echart1,
        echart2
    },
    data() {
      return {
      };
    },
    computed: {},
    mounted() {
    },
    methods: {},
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