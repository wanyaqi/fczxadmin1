<template>
    <div class="app-container home">
        <div class="col-item">
            <div class="amountbox">
                <span class="title">核心数据</span>
                <div class="flexnum">
                    <div class="flexnumchil" v-for="(item, index) in toplisttext" :key="index">
                        <div v-for="(item1, index1) in item.name" :key="index1">
                            <span class="t4">{{ item1.name }}</span>
                            <span class="t5">{{ item1.num }}</span>
                            <div class="t6" style="margin-bottom: 80px;">
                                <span>{{ item1.text }}</span>
                                <span style="margin-left: 8px;">较昨日</span>
                                <span style="margin-left: 8px;">{{ item1.num3 }}%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div style="width: 100%; height: 10px;background-color: #f5f5f5;"></div>
        <div>
            <div class="topbox">
                <span class="title">流量分析</span>
                <span class="time">2026年5月12日15:54:54</span>
                <img class="resh" src="../../assets/images/refresh.png" alt="" @click="reshTime()">
                <div class="timeselect">
                    <span v-for="(item, index) in timelist" :key="index" :class="{ active: activeindex == index }"
                        @click="reshTime(index + 1)">{{ item }}</span>

                </div>
                <div style="width: 290px;margin-left: 15px;">
                    <el-date-picker v-model="value1" type="daterange" range-separator="至" start-placeholder="开始日期"
                        end-placeholder="结束日期">
                    </el-date-picker>
                </div>
            </div>
            <div
                style="border-radius: 4px 4px 4px 4px;border: 1px solid #DCDEE1;width: calc(100%-30px);margin-left: 20px;padding-top: 20px;padding-bottom: 20px;">
                <div class="topseltime">
                    <div class="rightech">
                        <span class="t1" style="font-size: 16px;color: #000000;">数据趋势</span>
                        <div class="t2">
                            <div class="t3" style="border-right: 1px solid #F56D1C;" @click="shoutype = 1">
                                <img src="../../assets/images/finicon1.png" alt="">
                                <span>趋势图</span>
                            </div>
                            <div class="t3 t4" style="border-left: 0px;">
                                <img src="../../assets/images/finicon2.png" alt="" @click="shoutype = 2">
                                <span>数据列表</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="boxlist" style="height: auto;">
                    <div class="titleboxlist">
                        <span class="t1" style="font-size: 14px; color: #7E7E7E;">展现量-阅读量</span>
                    </div>
                    <div style="padding: 0px 20px 20px 20px;">
                        <div style="border-left: 1px solid #EBEEF5;border-right: 1px solid #EBEEF5;">
                            <el-table :data="tableData" stripe style="width: 100%"
                                :header-cell-style="tableRowClassName">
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
                            <el-pagination background @size-change="handleSizeChange"
                                @current-change="handleCurrentChange" :hide-on-single-page="true"
                                :current-page="queryParams.pageNum" :page-sizes="[20, 50, 100, 200]"
                                :page-size="queryParams.pageSize" layout="total, sizes, prev, pager, next, jumper"
                                :total="total">
                            </el-pagination>
                        </div>
                    </div>
                    <div style="width: 100%;height: 400px;">
                        <div class="echart" id="mychartfin" :style="myChartStyle"></div>
                    </div>
                </div>
            </div>

        </div>
        <div style="padding: 20px;padding-right: 10px;">
            <div style="border-radius: 4px 4px 4px 4px;border: 1px solid #DCDEE1;">
                <div class="topbox">
                    <span class="title">数据趋势</span>
                </div>
                <div style="padding: 0px 20px;">
                    <el-row :gutter="10">
                        <el-col :xs="24" :sm="24" :md="8" :lg="8">
                            <div>
                                <div class="toplisttitle">
                                    <div class="echart" id="mychart13" :style="myChartStyle"></div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="8" :lg="8">
                            <div>
                                <div class="toplisttitle">
                                    <div class="echart" id="mychart14" :style="myChartStyle"></div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="8" :lg="8">
                            <div>
                                <div class="toplisttitle">
                                    <div class="echart" id="mychart15" :style="myChartStyle"></div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                </div>

            </div>
        </div>
        <div style="width: 100%; height: 10px;background-color: #f5f5f5;"></div>
        <div>
            <div class="topbox">
                <span class="title">点击量前三</span>
            </div>
            <div class="listboxstawm">
                    <el-table :data="tabledata" style="width: 100%" border
                        highlight-current-row :header-cell-style="tableRowClassName">
                        <el-table-column prop="gunName" label="排名">
                            <template slot-scope="scope">
                                <span>1</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stationName" label="作品" min-width="280px">
                            <template slot-scope="scope">
                                <div class="infolistch">
                                    <img src="../../assets/images/accicon01.png" style="width: 50px;height: 50px;" alt="">
                                    <div>
                                        <span>长治市第二中学滨湖新校区规划，神农湖改造计划saa1</span>
                                        <span style="font-size: 14px;color: #333333;margin-top: 5px;">2026-02-25 15:25</span>
                                    </div>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stationId" label="展现量">
                            <template slot-scope="scope">
                                <span>300</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stationId" label="阅读量">
                            <template slot-scope="scope">
                                <span>200</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stationId" label="点击率">
                            <template slot-scope="scope">
                                <span>20</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stationId" label="阅读时长">
                            <template slot-scope="scope">
                                <span>2000</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stationId" label="点赞量">
                            <template slot-scope="scope">
                                <span>200</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stationId" label="评论量">
                            <template slot-scope="scope">
                                <span>212</span>
                            </template>
                        </el-table-column>
                        <el-table-column fixed="right" label="操作" width="100">
                            <template slot-scope="scope">
                                <el-button type="text" size="small">
                                    查看详情
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
        </div>
    </div>
</template>

<script>

import { patronstatistics, stationList, monthchannel, monthchannelsort, patronsex, patronage, patronsystem } from "@/api/order/index"
import * as echarts from "echarts";
export default {
    name: "Index",
    components: {
    },
    data() {
        return {
            myChart2: {},
            myChart1: {},
            myChart: {},
            tabledata:[
                {
                    name: '充电量',
                    num: '100.00',
                    num1: '50.00',
                    num2: '20.00',
                    num3: '20.00',
                    num4: '10.00',
                }
            ],
            myChartStyle: { float: "left", width: "99%", height: "200px" },
            value1: '',
            activeindex: 0,
            timelist: ['实时', '昨日', '近7天', '近30天', '近一年'],
            toplisttext: [
                {
                    name: [
                        { name: '点击量', num: '100.00', text: '粉丝展现量', num2: '20.00', num3: 100 },
                        { name: '互动率', num: '100.00', text: '', num2: '20.00', num3: 23.30 },
                    ]
                },
                {
                    name: [
                        { name: '阅读量', num: '100.00', text: '粉丝阅读(播放)量', num2: '20.00', num3: 20.00 },
                        { name: '转发量', num: '100.00', text: '', num2: '20.00', num3: -20.00 },
                    ]
                },
                {
                    name: [
                        { name: '评论量', num: '100.00', text: '', num2: '20.00', num3: 20.00 },
                        { name: '收藏量', num: '100.00', text: '', num2: '20.00', num3: -20.00 },
                    ]
                },
                {
                    name: [
                        { name: '点赞量', num: '100.00', text: '', num2: '20.00', num3: 20.00 },
                        { name: '新增粉丝数', num: '100.00', text: '', num2: '20.00', num3: -20.00 },
                    ]
                },
            ],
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
        this.initEcharts1()
        this.initEcharts2()
        this.initEcharts3()

    },
    methods: {
        reshTime(e) {
            if (e) {
                this.activeindex = e - 1
            }
        },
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
                    bottom: 5,
                    data: ['展现量', '阅读量', '粉丝展现量', '粉丝阅读量', '评论量', '点赞量', '转发量', '收藏量']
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
                    data: ['2026-04-02', '2026-04-03', '2026-04-04', '2026-04-05', '2026-04-06', '2026-04-07', '2026-04-08', '2026-04-09']
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                        name: '展现量', type: 'line',
                        smooth: true,
                        data: [1124, 1194, 1330, 952, 1380, 1459, 1067, 1067]
                    },
                    {
                        name: '阅读量',
                        type: 'line',
                        smooth: true,
                        data: [586, 614, 737, 592, 1499, 305, 667, 1067]
                    },
                    {
                        name: '粉丝展现量', type: 'line',
                        smooth: true,
                        data: [401, 766, 322, 550, 1108, 212, 919, 1067]
                    },
                    {
                        name: '粉丝阅读量', type: 'line',
                        smooth: true,
                        data: [108, 1250, 1259, 1091, 819, 472, 541, 1067]
                    },
                    {
                        name: '评论量', type: 'line',
                        smooth: true,
                        data: [1015, 567, 553, 1111, 1198, 1425, 1252, 1369]
                    },
                    {
                        name: '点赞量', type: 'line',
                        smooth: true,
                        data: [1319, 1296, 810, 1305, 845, 1427, 1214, 602]
                    },
                    {
                        name: '转发量', type: 'line',
                        smooth: true,
                        data: [745, 1100, 1336, 1497, 1358, 886, 1357, 1005]
                    },
                    {
                        name: '收藏量', type: 'line',
                        smooth: true,
                        data: [822, 1347, 1245, 1366, 636, 1213, 924, 661]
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

        initEcharts3(echartsData) {
            let that = this
            // 饼图
            const option = {
                title: {
                    text: '展现位置'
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
                        name: '展现位置',
                        type: 'pie',
                        radius: ['30%', '50%'],
                        center: ['30%', '50%'],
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
                            { value: 63, name: '推荐频道' },
                            { value: 31, name: '个人主页' },
                            { value: 20, name: '搜素' },
                            { value: 12, name: '其它' }
                        ]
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

        initEcharts1(pricedata) {
            let that = this
            // 饼图
            const option = {
                title: {
                    text: '推荐频道流量细分'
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
                        name: '推荐频道流量细分',
                        type: 'pie',
                        radius: ['30%', '50%'],
                        center: ['30%', '50%'],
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
                            { value: 60, name: '首页推荐' },
                            { value: 30, name: '分类推荐' },
                            { value: 10, name: '相关推荐' }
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

        initEcharts2(pricedata) {
            let that = this
            // 饼图
            const option = {
                title: {
                    text: '搜索渠道流量细分'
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
                        name: '搜索渠道流量细分',
                        type: 'pie',
                        radius: ['30%', '50%'],
                        center: ['30%', '50%'],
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
                            { value: 63.1, name: '关键词搜索' },
                            { value: 31.84, name: '话题搜索' },
                            { value: 4.96, name: '其它' }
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
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
            let rowBackground = {};
            rowBackground.background = "#F5F5F5";
            return rowBackground;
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
                display: flex;
                align-items: center;
                justify-content: center;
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
    align-items: center;

    .t1 {
        font-weight: 500;
        font-size: 14px;
        color: #8D8F92;
    }

    .t2 {
        height: 32px;
        display: flex;
        align-items: center;
        margin-left: auto;

        .t3 {

            border-radius: 4px 0px 0px 4px;
            border: 1px solid #F56D1C;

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

        .t4 {

            border-radius: 0px 4px 4px 0px;
            border: 1px solid #D4D9D7;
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
    padding: 0px 22px;
    box-sizing: border-box;
    width: 100%;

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

.col-item {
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
.listboxstawm{
    padding: 0px 20px;
    box-sizing: border-box;
}
.infolistch{
    display: flex;
    align-items: center;
    width: 100%;
    img{
        width: 63px;
        height: 63px;
        display: block;
    }
    div{
        margin-left: 8px;
        flex: 1;
        width: 100%;
        span{
            font-size: 14px;
            width: 100%;
            display: block;
            color: #000000;
            white-space: nowrap;    /* 不换行 */
  overflow: hidden;       /* 超出隐藏 */
  text-overflow: ellipsis;/* 显示 ... */
        }
    }
}
</style>