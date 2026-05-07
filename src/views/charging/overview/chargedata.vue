<template>
    <div class="content">
        <div class="topbox" v-if="type != 1">
            <!-- {{ homeData }} -->
            <span class="title">经营数据</span>
            <!-- <span class="lable">7日蜂潮智行充电商家</span> -->
            <!-- <span class="sort">{{homeData.rankNum||'-'}}名</span> -->
            <span class="time">{{homeData.currentTime}}</span>
            <img class="resh" src="../../../assets/images/refresh.png" alt="" @click="reshTime()">
            <div class="timeselect">
                <span v-for="(item, index) in timelist" :key="index" :class="{ active: activeindex == index }"
                    @click="reshTime(index + 1)">{{ item }}</span>

            </div>
        </div>
        <div class="namuberbox">
            <div class="t1">
                <span class="t3">累计充电电量：</span>
                <span class="t4">{{ homeData.degreeTotal }}</span>
                <span class="t3">度</span>
            </div>
            <div class="t2">
                <span class="t3">累计订单金额：</span>
                <span class="t4">{{ homeData.amountTotal }}</span>
                <span class="t3">元</span>
            </div>
        </div>
        <!-- <div class="chargeName">
            <span class="t1">充电电量</span>
            <span class="t2">{{homeData.degree||1157.66}}度</span>
        </div> -->
        <div style="padding-left: 20px;">
            <el-row :gutter="20">
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">充电电量</span>
                        <div class="pricebox">
                            <span class="t1">{{homeData.degree}}度</span>
                        </div>
                        <div class="trendbox">
                            <span class="t1">较昨日</span>
                            <span class="t2" v-if="homeData.compareYesterdayPayPrice==0||homeData.compareYesterdayPayPrice==null">持平</span>
                            <span class="t3" v-else-if="homeData.compareYesterdayPayPrice<1">-{{(homeData.compareYesterdayPayPrice*100).toFixed(2)}}%</span>
                            <span class="t4" v-else>+ {{ (homeData.compareYesterdayPayPrice*100).toFixed(2) }}%</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">用户支付金额</span>
                        <div class="pricebox" @mouseenter="show1 = true" @mouseleave="show1 = false">
                            <span class="t1">{{homeData.payPrice}}</span>
                            <img src="../../../assets/images/gjicon.png" alt="">
                            <span class="t2">构成</span>
                            <div class="echbox" v-show="show1">
                                <span class="title">用户支付金额构成</span>
                                <div class="echart" id="mychart3" :style="myChartStyle"></div>
                            </div>
                        </div>
                        <div class="trendbox">
                            <span class="t1">较昨日</span>
                            <span class="t2" v-if="homeData.compareYesterdayPayPrice==0||homeData.compareYesterdayPayPrice==null">持平</span>
                            <span class="t3" v-else-if="homeData.compareYesterdayPayPrice<1">-{{(homeData.compareYesterdayPayPrice*100).toFixed(2)}}%</span>
                            <span class="t4" v-else>+ {{ (homeData.compareYesterdayPayPrice*100).toFixed(2) }}%</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">成交订单数</span>
                        <div class="pricebox" @mouseenter="show2 = true" @mouseleave="show2 = false">
                            <span class="t1">{{homeData.chargeOrderCount}}</span>
                            <img src="../../../assets/images/gjicon.png" alt="">
                            <span class="t2">构成</span>
                            <div class="echbox" v-show="show2">
                                <span class="title">成交订单数构成</span>
                                <div class="echart" id="mychart4" :style="myChartStyle"></div>
                            </div>
                        </div>
                        <div class="trendbox">
                            <span class="t1">较昨日</span>
                            <!-- <span class="t2">持平</span> -->
                            <!-- <span class="t3" v-if="item.trendnum < 0">{{ item.trendnum }}%</span> -->
                            <!-- <span class="t4">+ 120%</span> -->
                            
                            <span class="t2" v-if="homeData.compareYesterdayChargeOrderCount==0||homeData.compareYesterdayChargeOrderCount==null">持平</span>
                            <span class="t3" v-else-if="homeData.compareYesterdayChargeOrderCount<1">-{{(homeData.compareYesterdayChargeOrderCount*100).toFixed(2)}}%</span>
                            <span class="t4" v-else>+ {{ (homeData.compareYesterdayChargeOrderCount*100).toFixed(2) }}%</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">平均客单价</span>
                        <div class="pricebox">
                            <span class="t1">{{ homeData.averagePrice }}</span>
                        </div>
                        <div class="trendbox">
                            <span class="t1">较昨日</span>
                            <span class="t2" v-if="homeData.compareYesterdayAveragePrice==0||homeData.compareYesterdayAveragePrice==null">持平</span>
                            <span class="t3" v-else-if="homeData.compareYesterdayAveragePrice<1">-{{(homeData.compareYesterdayAveragePrice*100).toFixed(2)}}%</span>
                            <span class="t4" v-else>+ {{ (homeData.compareYesterdayAveragePrice*100).toFixed(2) }}%</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">订单电费</span>
                        <div class="pricebox">
                            <span class="t1">{{ homeData.electricityPrice }}</span>
                        </div>
                        <div class="trendbox">
                            <span class="t1">较昨日</span>
                            <span class="t2" v-if="homeData.compareElectricityPrice==0||homeData.compareElectricityPrice==null">持平</span>
                            <span class="t3" v-else-if="homeData.compareElectricityPrice<1">-{{(homeData.compareElectricityPrice*100).toFixed(2)}}%</span>
                            <span class="t4" v-else>+ {{ (homeData.compareElectricityPrice*100).toFixed(2) }}%</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">订单服务费</span>
                        <div class="pricebox">
                            <span class="t1">{{ homeData.servicePrice }}</span>
                        </div>
                        <div class="trendbox">
                            <span class="t1">较昨日</span>
                            <span class="t2" v-if="homeData.compareYesterdayServicePrice==0||homeData.compareYesterdayServicePrice==null">持平</span>
                            <span class="t3" v-else-if="homeData.compareYesterdayServicePrice<1">-{{(homeData.compareYesterdayServicePrice*100).toFixed(2)}}%</span>
                            <span class="t4" v-else>+ {{ (homeData.compareYesterdayServicePrice*100).toFixed(2) }}%</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">质保金余额（元）</span>
                        <div class="pricebox">
                            <!-- <span class="t1">{{ homeData.sharingPrice }}</span> -->
                            <span class="t1">0.00</span>
                        </div>
                        
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">分润金额（元） </span>
                        <div class="pricebox">
                            <!-- <span class="t1">{{ homeData.sharingPrice }}</span> -->
                            <span class="t1">{{ homeData.sharingPrice || 0.00}}</span>
                        </div>
                        
                    </div>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>

import * as echarts from "echarts";
export default {
    name: 'ScrollPane',
    data() {
        return {
            mychart3: {},
            mychart4: {},
            homeindex:{},
            show1: false,
            show2: false,
            myChartStyle: { float: "left", width: "275px", height: "275px" }, //图表样式
            activeindex: 0,
            timelist: ['实时', '昨日', '近7天', '近30天', '近一年'],
        }
    },
    computed: {

    },
    props:{
        homeData:{
            default:{}
        },
        type:{
            
        }
    },
    mounted() {
        // this.nextTick(() => {
        // },1000)
        // setTimeout(() => {
            // this.initEcharts()
        this.initEcharts1()
        // }, 2000);
    },
    methods: {
        reshTime(e){
            if(e){
                this.activeindex = e - 1
            }
            this.$emit('getdateFun', e)
        },
        initEcharts(ecdata) {
            console.log('echarts', ecdata)
            // 饼图
                let that  = this
            const option = {
                tooltip: {
                    trigger: 'item'
                },

                legend: {
                    orient: 'horizontal',
                    left: 'center',
                    itemHeight: 2,
                    itemWidth: 16
                },

                series: [
                    {
                        name: '订单数量',
                        type: 'pie',
                        radius: '38%',
                        //   color: ['#7E8E7E', '#D4D9D7'],
                        tooltip: {
                            // formatter: '{a} <br/>{b}: {c} 占比({d}%)'
                            formatter: '{b}: ￥{c} <br/>({d}%)'
                        },
                        color: ['#E4893A', '#F3BB66', '#323232', '#A9ADB2'],
                        label: {
                            alignTo: 'edge',
                            formatter: '{d}%\n{b}\n￥{c}',
                            minMargin: 5,
                            edgeDistance: 10,
                            lineHeight: 15,
                            rich: {
                                time: {
                                    fontSize: 10,
                                    color: '#999'
                                }
                            }
                        },
                        data: [
                            { value: ecdata.integerPayPrice || 0, name: '米豆' },
                            { value: ecdata.wechatPayPrice|| 0, name: '微信' },
                            { value: ecdata.alipayPayPrice|| 0, name: '支付宝' },
                            { value: ecdata.balancePayPrice|| 0, name: '余额' },
                        ],
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            };
            
            this.mychart3 = echarts.init(document.getElementById("mychart3"));
            this.mychart3.setOption(option);
            //随着屏幕大小调节图表
            // window.addEventListener("resize", () => {
            this.mychart3.resize();
            // });
        },

        initEcharts1(ecdata) {
            let that  = this
            // 饼图
            const option = {
                tooltip: {
                    trigger: 'item'
                },
                legend: {
                    orient: 'horizontal',
                    left: 'center',
                    itemHeight: 2,
                    itemWidth: 16
                },

                series: [
                    {
                        name: '订单数量',
                        type: 'pie',
                        radius: '38%',
                        //   color: ['#7E8E7E', '#D4D9D7'],
                        tooltip: {
                            // formatter: '{a} <br/>{b}: {c} 占比({d}%)'
                            formatter: '{b}: ￥{c} <br/>({d}%)'
                        },
                        color: ['#F5BB4F', '#98A682', '#334553'],
                        label: {
                            alignTo: 'edge',
                            formatter: '{d}%\n{b}\n{c}',
                            minMargin: 5,
                            edgeDistance: 10,
                            lineHeight: 15,
                            rich: {
                                time: {
                                    fontSize: 10,
                                    color: '#999'
                                }
                            }
                        },
                        data: [
                            { value: ecdata?ecdata.appChargeOrderCount :0, name: 'APP' },
                            { value: ecdata?ecdata.minChargeOrderCount: 0, name: '小程序' },
                            { value: ecdata?ecdata.thirdChargeOrderCount: 0, name: '三方平台' },
                        ],
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            };
            
            this.mychart4 = echarts.init(document.getElementById("mychart4"));
            this.mychart4.setOption(option);
            //随着屏幕大小调节图表
            // window.addEventListener("resize", () => {
            this.mychart4.resize();
            // });
        }
    }
}
</script>

<style lang="scss" scoped>
.content {
    background: #ffffff;
    height: 550px;
    border-radius: 4px;
    margin-top: 10px;
}
.namuberbox{
    display: flex;
    padding: 30px 20px;
    box-sizing: border-box;
    align-items: center;
    .t1,.t2{
        width: calc(50% - 10px);
        height: 58px;
        line-height: 58px;
        background: #F2F9FE;
        border-radius: 4px 4px 0px 0px;
        padding-left: 18px;
        box-sizing: border-box;
    }
    .t2{
        background: #FEFAF4;
        margin-left: 20px;
    }
    .t3{
        font-size: 14px;
color: #333333;
    }
    .t4{
        font-weight: 500;
font-size: 24px;
color: #F56D1C;
padding-right: 5px;
    }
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

    .lable {
        font-size: 14px;
        color: #7E7E7E;
        margin-left: 13px;
    }

    .sort {
        font-size: 14px;
        color: #F56D1C;
        margin-left: 5px;
    }

    .time {
        font-size: 14px;
        color: #7E7E7E;
        margin-left: auto;
    }

    .resh {
        width: 12px;
        height: 13px;
        margin-left: 13px;
        cursor: pointer;
    }

    .timeselect {
        display: flex;
        border: 1px solid #DCDEE1;
        border-radius: 4px;
        margin-left: 17px;

        span {
            width: 72px;
            height: 32px;
            text-align: center;
            line-height: 32px;
            display: block;
            cursor: pointer;
            border-right: 1px solid #DCDEE1;
        }

        :last-child {
            border-right: none;
        }

        .active {
            color: #F56D1C;
        }
    }
}

.chargeName {
    margin-top: 20px;
    padding-left: 20px;

    .t1 {
        font-weight: 600;
        font-size: 18px;
        color: #000000;
        display: block;
    }

    .t2 {
        font-weight: 500;
        font-size: 30px;
        color: #000000;
        margin-top: 10px;
        display: block;
    }
}

.listbox {
    width: 100%;
    height: 170px;
    padding-top: 50px;

    .title {
        font-size: 14px;
        color: #333333;
    }

    .pricebox {
        display: flex;
        align-items: center;
        margin-top: 10px;
        position: relative;
        height: 35px;
        .t1 {
            font-size: 24px;
            color: #333333;
        }

        img {
            width: 13px;
            height: 13px;
            margin-left: 8px;
            cursor: pointer;
        }

        .t2 {
            font-size: 12px;
            color: #F56D1C;
            padding-left: 5px;
            cursor: pointer;
        }

        .echbox {
            position: absolute;
            width: 275px;
            height: auto;
            background: #FFFFFF;
            box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.29);
            border-radius: 4px;
            top: 27px;
            left: -10px;
            z-index: 10;

            .title {
                font-weight: 500;
                font-size: 14px;
                color: #000000;
                line-height: 50px;
                padding-left: 12px;
            }
        }
    }

    .trendbox {
        display: flex;
        align-items: center;
        margin-top: 10px;

        .t1,
        .t2 {
            font-size: 12px;
            color: #7E7E7E;
        }

        .t3 {
            font-size: 12px;
            color: #03BF8F;
            margin-left: 10px;
        }

        .t4 {
            font-size: 12px;
            color: #F56D1C;
            margin-left: 10px;
        }
    }

    .lablebox {
        font-size: 12px;
        color: #7E7E7E;
        margin-top: 5px;
    }
}
</style>