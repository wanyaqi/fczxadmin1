<template>
    <div class="app-container home">
        <el-row :gutter="10">
            <el-col :xs="24" :sm="24" :md="24" :lg="16">
                <chargedata @getdateFun="getdateFun" ref="chargedata"></chargedata>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="8">
                <div class="amountbox">
                    <span class="title">保证金</span>
                    <div class="amountlist">
                        <div class="t1">
                            <span>预付电站商户保证金</span>
                            <span class="t2">¥ 30000.00</span>
                        </div>
                        <div class="t1">
                            <span>电站商户保证金</span>
                            <span class="t2">¥ 30000.00</span>
                        </div>
                        <div class="t1">
                            <span>商城商户保证金</span>
                            <span class="t2">¥ 30000.00</span>
                        </div>
                    </div>
                </div>
            </el-col>
        </el-row>
        <div class="col-item">
            <div class="amountbox">
                <span class="title">概览</span>
                <div class="flexnum">
                    <div class="flexnumchil">
                        <span class="t4">昨日收益（元）</span>
                        <span class="t5">10000.00</span>
                        <span class="t6">电站：7000.00　商城：937.55</span>
                    </div>
                    <div class="flexnumchil">
                        <span class="t4">本月收益（元）</span>
                        <span class="t5">10000.00</span>
                        <span class="t6">电站：7000.00　商城：937.55</span>
                    </div>
                    <div class="flexnumchil">
                        <span class="t4">本年收益（元）</span>
                        <span class="t5">10000.00</span>
                        <span class="t6">电站：7000.00　商城：937.55</span>
                    </div>
                </div>
            </div>
        </div>
        <div>
            <div class="amountbox">
                <span class="title">收益趋势分析</span>
            </div>
            <div class="topseltime">
                <span>时间</span>
                <span class="active">7天</span>
                <span>14天</span>
                <span>30天</span>
                <div class="searchboxlist" style="width: 35%;max-width: 300px;">
                    <span>查询时间</span>
                    <el-date-picker v-model="dateRange" style="width: 100%;" value-format="yyyy-MM-dd"
                        type="datetimerange" range-separator="-" start-placeholder="开始日期" placeholder="请选择"
                        end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
                </div>
                <el-button type="primary" size="small" @click="sendtime" style="margin-left: 15px;">查询</el-button>
                <div class="rightech">
                    <span class="t1">单位：元</span>
                    <div class="t2">
                        <div class="t3" style="border-right: 1px solid #D4D9D7;" @click="shoutype = 1">
                            <img src="../../assets/images/finicon1.png" alt="">
                            <span>趋势图</span>
                        </div>
                        <div class="t3">
                            <img src="../../assets/images/finicon2.png" alt="" @click="shoutype = 2">
                            <span>数据列表</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="boxlist" style="height: auto;">
                <div class="titleboxlist">
                    <span class="t1">收益趋势分析</span>
                </div>
                <div style="padding: 0px 20px 20px 20px;">
                    <div style="border-left: 1px solid #EBEEF5;border-right: 1px solid #EBEEF5;">
                        <el-table :data="tableData" stripe style="width: 100%" :header-cell-style="tableRowClassName">
                            <el-table-column prop="date" label="日期"></el-table-column>
                            <el-table-column prop="name" label="总计"></el-table-column>
                            <el-table-column prop="name1" label="微信"></el-table-column>
                            <el-table-column prop="name2" label="支付宝"></el-table-column>
                            <el-table-column prop="name3" label="余额"></el-table-column>
                            <el-table-column prop="name4" label="米豆"></el-table-column>
                        </el-table>
                    </div>
                    <div style="width: 100%; height: 10px"></div>
                    <div class="pagination">
                        <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                        </el-pagination> -->
                        <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
                            :hide-on-single-page="true" :current-page="queryParams.pageNum"
                            :page-sizes="[20, 50, 100, 200]" :page-size="queryParams.pageSize"
                            layout="total, sizes, prev, pager, next, jumper" :total="total">
                        </el-pagination>
                    </div>
                </div>
                <div>
                    <div class="echart" id="mychartfin" :style="myChartStyle"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import { patronstatistics, stationList, monthchannel, monthchannelsort, patronsex, patronage, patronsystem } from "@/api/order/index"
import chargedata from './components/chargedata'
import * as echarts from "echarts";
export default {
    name: "Index",
    components: {
        chargedata,
    },
    data() {
        return {
            dateRange: [],
            myChartStyle: { float: "left", width: "100%", height: "400px" },
            shoutype: 1,
            queryParams: {
                pageNum: 1,
                pageSize: 20,
            },
            total: 10000,
            tableData: [{
                date: '2016-05-02',
                name: '100.00',
                name1: '50.00',
                name2: '20.00',
                name3: '20.00',
                name4: '10.00',
            }],
        }
    },
    mounted() {
        this.initEcharts()
    },
    methods: {
        getdateFun(data) {

        },
        paytimefun() {

        },
        sendtime() {

        },
        getList() {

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
                    top: 'bottom',    // 放底部
    left: 'center',   // 水平居中
    bottom: 5  ,
                    data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine',]
                },
                grid: {
                    left: '30',
                    right: '30',
                    bottom: '30',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                        name: 'Email', type: 'line',
                        smooth: true,
                        data: [1124, 1194, 1330, 952, 1380, 1459, 1067]
                    },
                    {
                        name: 'Union Ads',
                        type: 'line',
                        smooth: true,
                        data:[586, 614, 737, 592, 1499, 305, 667]
                    },
                    {
                        name: 'Video Ads', type: 'line',
                        smooth: true,
                        data: [401, 766, 322, 550, 1108, 212, 919]
                    },
                    {
                        name: 'Direct', type: 'line',
                        smooth: true,
                        data:  [108, 1250, 1259, 1091, 819, 472, 541]
                    },
                    {
                        name: 'Search Engine', type: 'line',
                        smooth: true,
                        data:  [1014, 718, 217, 1084, 649, 405, 832]
                    }
                ]
            };

            this.myChart = echarts.init(document.getElementById("mychartfin"));
            this.myChart.setOption(option);
            //随着屏幕大小调节图表
            window.addEventListener("resize", () => {
                this.myChart.resize();
            });
        },
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getList()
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
.amountbox {
    width: 100%;
    padding: 0px 22px;
    box-sizing: border-box;

    .title {
        font-weight: 500;
        font-size: 18px;
        color: #000000;
        line-height: 67px;
        display: block;
    }

    .flexnum {
        display: flex;
        align-items: center;
        justify-content: space-evenly;
        margin: 15px 0px;

        .flexnumchil {
            span {
                display: block;
                text-align: center;
            }

            .t4 {
                font-weight: 500;
                font-size: 14px;
                color: #333333;
            }

            .t5 {
                font-weight: 500;
                font-size: 24px;
                color: #333333;
                margin: 15px 0px;
            }

            .t6 {
                font-weight: 500;
                font-size: 12px;
                color: #7E7E7E;
            }
        }
    }

    .amountlist {
        width: 100%;

        .t1 {
            background-color: #f5f5f5;
            padding: 15px;
            box-sizing: border-box;
            margin-bottom: 18px;

            span {
                display: block;
                font-size: 14px;
                color: #333333;
            }

            .t2 {
                font-weight: 500;
                font-size: 24px;
                color: #333333;
                margin-top: 10px;
            }
        }
    }
}

.rightech {
    display: flex;
    margin-left: auto;
    padding-right: 20px;
    align-items: center;

    .t1 {
        font-weight: 500;
        font-size: 14px;
        color: #8D8F92;
        margin-right: 15px;
    }

    .t2 {
        height: 32px;
        border-radius: 4px 0px 0px 4px;
        border: 1px solid #D4D9D7;
        display: flex;
        align-items: center;

        .t3 {
            width: 100px;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;

            img {
                width: 16px;
            }

            span {
                font-weight: 500;
                font-size: 14px;
                color: #F56D1C;
                margin-left: 5px;
            }
        }
    }
}

.pagination {
    width: 100%;
    background-color: #ffffff;
    height: 40px;
    align-items: center;
    display: flex;
    justify-content: center;
}

.topseltime {
    display: flex;
    padding: 0px 22px;
    box-sizing: border-box;
    width: 100%;
    align-items: center;

    >span {
        margin-right: 26px;
        font-weight: 500;
        font-size: 14px;
        color: #333333;
        cursor: pointer;
    }

    .active {
        color: #F56D1C;
    }
}

.col-item {
    border-top: 10px solid #f5f5f5;
    width: 100%;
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

.home {
    background: #ffffff;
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
</style>