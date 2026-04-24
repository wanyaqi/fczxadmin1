<template>
    <div class="content">

        <div>
            <!-- <div style="width: 100%;"><img style="width: 100%;" src="../../../assets/images/order/orderback.png" alt=""></div> -->
            <el-row :gutter="10">
                <el-col :xs="24" :sm="24" :md="24" :lg="16"
                    style="background-color: #ffffff;padding:0px 20px;box-sizing: border-box;">

                    <div class="titleboxlist">
                        <span class="t1">周期统计<el-tooltip placement="top">
                                <div slot="content">平台电站周期统计。</div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip></span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :xs="24" :sm="24" :md="24" :lg="8" style="border-right: 1px solid #f5f5f5;">
                            <div>
                                <div class="toplisttitle">
                                    <span class="t1">充电量</span>
                                    <div class="t2">
                                        <span class="t3">{{ totalPrice1 }}</span>
                                        <span class="t4">度</span>
                                    </div>
                                    <div class="echart" id="mychart13" :style="myChartStyle"></div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="24" :lg="8" style="border-right: 1px solid #f5f5f5;">
                            <div>
                                <div class="toplisttitle">
                                    <span class="t1" style="padding-left: 10px">充电费-原价</span>
                                    <div class="t2" style="padding-left: 10px">
                                        <span class="t3">{{ pricedata[0].充电费原价 }}</span>
                                        <span class="t4">元</span>
                                    </div>
                                    <div class="echart" id="mychart14" :style="myChartStyle"></div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="24" :lg="8">
                            <div>
                                <div class="toplisttitle">
                                    <span class="t1" style="padding-left: 10px">充电费-折后</span>
                                    <div class="t2" style="padding-left: 10px">
                                        <span class="t3">{{ pricedata[0].充电费折后 }}</span>
                                        <span class="t4">元</span>
                                    </div>
                                    <div class="echart" id="mychart15" :style="myChartStyle"></div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                </el-col>
                <el-col :xs="24" :sm="24" :md="24" :lg="8" style="background-color: #ffffff;padding:0px 20px;box-sizing: border-box;height: 331px;border-left: 10px solid #f5f5f5;">
                    <div style="width: 100%;box-sizing: border-box;">
                        <div class="titleboxlist" style="padding-right: 10px;">
                        <span class="t1">月度明星电站 前5<el-tooltip placement="top">
                                <div slot="content">月度明星电站 前5名的统计信息</div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip></span>
                            <span class="t2">电量/度</span>
                    </div>
                        <div class="listscoll">
                            <div class="listboxinfo">
                                <span class="t4">1、</span>
                                <span class="t1">蜂潮智行-即刻行【掌合天下】</span>
                                <span class="t3">94.36 万</span>
                            </div>
                            <div class="listboxinfo">
                                <span class="t4">2、</span>
                                <span class="t1">蜂潮智行-即刻行【星瑞众创】</span>
                                <span class="t3">56.00 万</span>
                            </div>
                            <div class="listboxinfo">
                                <span class="t4">3、</span>
                                <span class="t1">蜂潮智行-乐聪【明悦酒店】</span>
                                <span class="t3">8255.62</span>
                            </div>
                            <div class="listboxinfo">
                                <span class="t4">4、</span>
                                <span class="t1">蜂潮智行-乐聪【定昌卫生院】</span>
                                <span class="t3">1255.62</span>
                            </div>
                            <div class="listboxinfo">
                                <span class="t4">5、</span>
                                <span class="t1">蜂潮智行-即刻行【邱村站】</span>
                                <span class="t3">655.62 万</span>
                            </div>
                        </div>                             
                    </div>
                </el-col>
            </el-row>



        </div>
    </div>
</template>

<script>
import { stationList, statistics_periodStatistics, getpowerStatistics, getpriceStatistics } from "@/api/order/index"
import * as echarts from "echarts";
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
    },
    data() {
        return {
            stationlist: [],
            pricedata: [{}],
            totalPrice1: 0,
            echartsData: [],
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
                year: null,
                periodId: 1,
                pageSize: 20
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstatistics()
        this.initEcharts1()
    },
    methods: {

        getstatistics() {
            this.loading = true
            let that = this
            if (this.seldayId == 'daterange') {
                this.queryParams.periodId = 1
            } else if (this.seldayId == 'monthrange') {
                this.queryParams.periodId = 2
            } else if (this.seldayId == 'year') {
                this.queryParams.periodId = 3
            }
            getpowerStatistics(this.queryParams).then(response => {
                console.log(response.rows)
                response.rows.forEach((item, index) => {
                    item.value = item.totalPower
                    item.name = item.typeName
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

.titleboxlist {
    width: 100%;
    height: 70px;
    padding: 18px 20px 5px 0px;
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
        color: #000000;
        margin-left: auto;
    }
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
    // width: 28px;
    // text-align: center;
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
    padding-right: 10px;
    box-sizing: border-box;
}
</style>