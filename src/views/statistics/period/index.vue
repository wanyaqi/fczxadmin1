<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">时期统计</div>
            <span class="toplable">运营商数据列表 按照[订单结算时间]维度统计所有历史的充电订单数据</span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist searchboxlist2">
                        <span>日期查询</span>
                        <div class="searchbox">
                            <el-select v-model="seldayId" placeholder="请选择" width="60" @change="timetype" >
                                <el-option v-for="(item, index) in selday" :key="index" :label="item.label"
                                    :value="item.value"/>
                            </el-select>
                        </div>
                        <template v-if="seldayId != 'year'">
                            <el-date-picker v-model="dateRange" style="width: 100%;" value-format="yyyy-MM-dd"
                                :type="seldayId" range-separator="-" start-placeholder="开始日期" placeholder="请选择"
                                end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
                        </template>
                        <template v-if="seldayId == 'year'">
                            <el-date-picker v-model="queryParams.year" style="width: 100%;" value-format="yyyy-MM-dd"
                                :type="seldayId" placeholder="请选择查询年份"></el-date-picker>
                        </template>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>电站名称</span>
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="filtratebox">
                        <el-button type="primary" size="small" @click="sendtime">查询</el-button>
                        <el-button size="small" @click="reshdata">重置</el-button>
                        <el-button size="small" @click="exportfun">导出订单</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;">
            <!-- <div style="width: 100%;"><img style="width: 100%;" src="../../../assets/images/order/orderback.png" alt=""></div> -->
            <el-row :gutter="10">
                <el-col :span="8" style="border-right: 1px solid #f5f5f5;">
                    <div>
                        <div class="toplisttitle">
                            <span class="t1">充电量</span>
                            <div class="t2">
                                <span class="t3">{{totalPrice1}}</span>
                                <span class="t4">度</span>
                            </div>
                            <div class="echart" id="mychart13" :style="myChartStyle"></div>
                        </div>
                    </div>
                </el-col>
                <el-col :span="8" style="border-right: 1px solid #f5f5f5;">
                    <div>
                        <div class="toplisttitle">
                            <span class="t1" style="padding-left: 10px">充电费-原价</span>
                            <div class="t2" style="padding-left: 10px">
                                <span class="t3">{{pricedata[0].充电费原价}}</span>
                                <span class="t4">元</span>
                            </div>
                            <div class="echart" id="mychart14" :style="myChartStyle"></div>
                        </div>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div>
                        <div class="toplisttitle">
                            <span class="t1" style="padding-left: 10px">充电费-折后</span>
                            <div class="t2" style="padding-left: 10px">
                                <span class="t3">{{pricedata[0].充电费折后}}</span>
                                <span class="t4">元</span>
                            </div>
                            <div class="echart" id="mychart15" :style="myChartStyle"></div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">订单结算记录</span>
                <span class="t2">共{{ total }}条信息 运营商应收合计 {{ totalPrice }} 元</span>
            </div>
            <div>
                <perioditem :loadingtype="loading" :tabledata="tabledata"></perioditem>
                <div style="width: 100%; height: 10px"></div>
                <div class="pagination">
                    <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination> -->
                    <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
                        :hide-on-single-page="true" :current-page="queryParams.pageNum" :page-sizes="[10, 20, 50, 100]"
                        :page-size="queryParams.pageSize" layout="total, sizes, prev, pager, next, jumper"
                        :total="total">
                    </el-pagination>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
import { stationList, statistics_periodStatistics,getpowerStatistics,getpriceStatistics } from "@/api/order/index"
import perioditem from '../components/perioditem'
import * as echarts from "echarts";
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
        perioditem
    },
    data() {
        return {
            stationlist: [],
            pricedata:[{}],
            totalPrice1:0,
            echartsData:[],
            myChartStyle: { float: "left", width: "99%", height: "200px" },
            myChart: {},
            myChart1: {},
            myChart2: {},
            selday: [{ value: 'daterange', label: '日' }, { value: 'monthrange', label: '月' }, { value: 'year', label: '年' },],
            seldayId: 'daterange',
            dateRange: '',
            totalPrice: null,
            tabledata: [],
            total: 0,
            loading: false,
            queryParams: {
                stationId: null,
                endTime: null,
                startTime: null,
                time: null,
                pageNum: 1,
                year:null,
                periodId:1,
                pageSize: 20
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList()
        this.getstatistics()
        this.initEcharts1()
    },
    methods: {
        timetype() {
            this.dateRange = null
            this.queryParams.year = null
        },
        reshdata() {
            this.queryParams = {
                stationId: null,
                endTime: null,
                startTime: null,
                time: null,
                pageNum: 1,
                pageSize: 20
            }
            this.queryParams.year = null
            this.dateRange = null
            this.getstatistics()
        },
        sendtime() {
            this.getstatistics()
        },

        exportfun() {
            let that = this
            this.download('/statistics/periodStatistics/export', {
                ...this.queryParams
            }, `时期统计_${new Date().getTime()}.xlsx`)
        },
        //获取数据

        getstatistics() {
            this.loading = true
            let that = this
            if(this.seldayId=='daterange'){
                this.queryParams.periodId = 1
            }else if(this.seldayId=='monthrange'){
                this.queryParams.periodId = 2
            }else if(this.seldayId=='year'){
                this.queryParams.periodId = 3
            }
            getpowerStatistics(this.queryParams).then(response => {
                console.log(response.rows)
                response.rows.forEach((item, index) => {
                    item.value=item.totalPower
                    item.name=item.typeName
                })
                this.echartsData = response.rows
                this.totalPrice1 = response.totalPrice
                console.log(response.rows)
                this.initEcharts()
            })
            getpriceStatistics(this.queryParams).then(response => {
                console.log(response.rows)
                this.pricedata = response.rows
                this.initEcharts1()
                this.initEcharts2()
                // response.rows.forEach((item, index) => {
                //     item.value=item.totalPower
                //     item.name=item.typeName
                // })
                // this.echartsData = response.rows
                // this.totalPrice1 = response.totalPrice
                // console.log(response.rows)
                // this.initEcharts()
            })
            statistics_periodStatistics(this.queryParams).then(response => {

                that.tabledata = []

                that.loading = false
                that.total = response.total
                that.totalPrice = response.totalPrice
                that.tabledata = response.rows
            })
        },
        //获取电站列表
        getstationList() {
            let that = this
            stationList().then(response => {

                that.stationlist = response.rows
            })
        },
        paytimefun(val) {

            if (val) {
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            } else {
                this.queryParams.startTime = null
                this.queryParams.endTime = null
            }
        },

        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getstatistics()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getstatistics()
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
                    right: '12%',
                    top: 'middle',
                    bottom: 20,
                    formatter: function(name) {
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
                        center: ['20%', '50%'],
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
                        data: this.echartsData
                    }
                ]
            };

            this.myChart = echarts.init(document.getElementById("mychart13"));
            this.myChart.setOption(option);
            //随着屏幕大小调节图表
            window.addEventListener("resize", () => {
                this.myChart.resize();
            });
        },
        
        initEcharts1() {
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
                    right: '12%',
                    top: 'middle',
                    bottom: 20,
                    formatter: function(name) {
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
                        name: '充电费-原价',
                        type: 'pie',
                        radius: ['40%', '60%'],
                        center: ['20%', '50%'],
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
                            { value: this.pricedata[0].电费, name: '电费' },
                            { value: this.pricedata[0].服务费, name: '服务费' }
                        ]
                    }
                ]
            };
            this.myChart1 = echarts.init(document.getElementById("mychart14"));
            this.myChart1.setOption(option);
            //随着屏幕大小调节图表
            window.addEventListener("resize", () => {
                this.myChart1.resize();
            });
        },
        
        initEcharts2() {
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
                    right: '12%',
                    top: 'middle',
                    bottom: 20,
                    formatter: function(name) {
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
                        name: '充电费-原价',
                        type: 'pie',
                        radius: ['40%', '60%'],
                        center: ['20%', '50%'],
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
                            { value: this.pricedata[0].实付电费, name: '电费' },
                            { value: this.pricedata[0].实付服务费, name: '服务费' }
                        ]
                    }
                ]
            };
            this.myChart2 = echarts.init(document.getElementById("mychart15"));
            this.myChart2.setOption(option);
            //随着屏幕大小调节图表
            window.addEventListener("resize", () => {
                this.myChart2.resize();
            });
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}

.toplisttitle {
    width: 100%;

    .t1 {
        display: block;
        font-size: 14px;
    }

    .t2 {
        display: flex;
        align-items: baseline;
        margin-top: 15px;

        .t3 {
            font-size: 22px;
        }

        .t4 {
            font-size: 14px;
            margin-left: 5px;
        }
    }
}

.topflextitle {
    height: 50px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 0px 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    width: 100%;

    .toplable {
        font-weight: 500;
        font-size: 12px;
        color: #F56D1C;
        margin-left: 10px;
    }

    .titlename {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
        line-height: 50px;
    }

    .sybox {
        display: flex;
        // display: inline-block;
        width: 95px;
        height: 50px;
        align-items: center;
        margin-left: auto;
        position: absolute;
        cursor: pointer;
        right: 10px;
        top: 0px;
        background: #ffffff;

        img {
            width: 14px;
            height: 14px;
        }

        span {
            font-weight: 500;
            margin-left: 10px;
            font-size: 14px;
            color: #333333;
        }
    }
}

.searchboxlist {
    display: flex;
    height: 34px;
    position: relative;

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


.searchboxlist1 {
    display: flex;
    height: 34px;
    position: relative;
    // margin-bottom: 16px;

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

}

.filtratebox {
    display: flex;
    align-content: center;

    .filtratetext {
        display: flex;
        align-items: center;
        margin-left: 20px;
        cursor: pointer;

        span {
            font-weight: 500;
            margin-right: 5px;
            font-size: 14px;
            color: #F56D1C;
        }
    }
}

.ordernum {
    width: 100%;
    height: 64px;
    line-height: 64px;

    .t1 {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
    }

    .t2 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
        margin-left: 12px;
    }
}

.pagination {
    width: 100%;
    position: fixed;
    right: 20px;
    bottom: 36px;
    background-color: #ffffff;
    height: 40px;
    align-items: center;
    display: flex;
    justify-content: flex-end;
    z-index: 10;
}
</style>