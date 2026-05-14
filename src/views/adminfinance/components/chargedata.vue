<template>
    <div class="content">
        <div class="topbox">
            <!-- {{ homeData }} -->
            <span class="title">财务数据</span>
            <span class="time">2026-04-29 14:49:26 </span>
            <img class="resh" src="../../../assets/images/refresh.png" alt="" @click="reshTime()">
        </div>
        <div class="chargeName">
            <span class="t1">平台累计销售总金额（元）</span>
            <span class="t2">3155666.23</span>
            <div class="t3">
                <span>电站销售额：125315.32</span>
                <span style="margin-left: 20px;">商城销售额：5315.32</span>
            </div>
        </div>
        <div style="padding-left: 20px;">
            <el-row :gutter="20">
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">账户余额（元）</span>
                        <div class="pricebox">
                            <span class="t1">10000.00</span>
                        </div>
                        <div class="trendbox">
                            <span class="t1">电站：7000.00</span>
                            <span class="t2">商城：937.55</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">商户待提现（元）</span>
                        <div class="pricebox">
                            <span class="t1">8000.00</span>
                        </div>
                        <div class="trendbox">
                            <span class="t1">电站：7000.00</span>
                            <span class="t1">商城：937.55</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">商户已提现（元）</span>
                        <div class="pricebox">
                            <span class="t1">2215446.37</span>
                        </div>
                        <div class="trendbox">
                            <span class="t1">电站：7000.00</span>
                            <span class="t2">商城：937.55</span>
                        </div>
                    </div>
                </el-col>
                
                
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">抽成汇总（元）</span>
                        <div class="pricebox" >
                            <!-- <span class="t1">{{ homeData.profitSharingRate *100 }}%</span> -->
                            <span class="t1">5446.37</span>
                        </div>
                        <div class="trendbox">
                            <span class="t1">电站：7000.00</span>
                            <span class="t2">商城：937.55</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="listbox">
                        <span class="title">提现手续费（元）</span>
                        <div class="pricebox">
                            <span class="t1">100.00</span>
                        </div>
                        
                        <div class="trendbox">
                            <span class="t1">电站：7000.00</span>
                            <span class="t2">商城：937.55</span>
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
        //     this.initEcharts()
        // this.initEcharts1()
        // }, 2000);
    },
    methods: {
        reshTime(e){
            if(e){
                this.activeindex = e - 1
            }
            this.$emit('getdateFun', e)
        },
       
    }
}
</script>

<style lang="scss" scoped>
.content {
    background: #ffffff;
    height: 506px;
    border-radius: 4px;
    padding-top: 10px;
    
    border-right: 10px solid #f5f5f5;
    box-sizing: border-box;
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
    margin-top: 10px;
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
    .t3{
        font-weight: 500;
font-size: 12px;
color: #7E7E7E;
    }
}

.listbox {
    width: 100%;
    // height: 140px;
    padding-top: 40px;

    .title {
        font-size: 14px;
        color: #333333;
    }

    .pricebox {
        display: flex;
        align-items: center;
        margin-top: 10px;
        position: relative;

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
        // display: flex;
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
        span{
            display: block;
        }
    }

    .lablebox {
        font-size: 12px;
        color: #7E7E7E;
        margin-top: 5px;
    }
}
</style>