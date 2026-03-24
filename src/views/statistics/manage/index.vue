<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">经营总览</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist1">
                        <!-- <span>支付时间</span> -->
                        <el-date-picker v-model="queryParams.tiem" style="width: 100%;height: 32px;"
                            value-format="yyyy-MM-dd"  type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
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
                        <el-button type="primary" size="small" @click="sendfun">查询</el-button>
                        <el-button size="small" @click="reshdata">重置</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 6px;">
            <el-row :gutter="14">
                <el-col :xs="12" :sm="8" :md="8" :lg="8">
                    <div class="stanamebox">
                        <div class="titletop"><span>电桩数量（个）</span></div>
                        <div class="contentnum">
                            <img src="../../../assets/images/order/men01.png" alt="">
                            <span>{{ topview.pileNumber }}</span>
                        </div>
                    </div>
                </el-col>
                <el-col :xs="12" :sm="8" :md="8" :lg="8">
                    <div class="stanamebox">
                        <div class="titletop"><span>电枪数量（个）</span><span>直流：{{ topview.zhiLiuPileNumber }}</span><span
                                style="margin-left: 8px;">交流：{{ topview.jiaoLiuPileNumber }}</span></div>
                        <div class="contentnum">
                            <img src="../../../assets/images/order/men02.png" alt="">
                            <span>{{ topview.gunNumber }}</span>
                        </div>
                    </div>
                </el-col>
                <el-col :xs="12" :sm="8" :md="8" :lg="8">
                    <div class="stanamebox">
                        <div class="titletop"><span>总充电金额（元 ）</span></div>
                        <div class="contentnum">
                            <img src="../../../assets/images/order/men03.png" alt="">
                            <span>{{ topview.price }}</span>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 6px;">
            <el-row :gutter="14">
                <el-col :xs="12" :sm="8" :md="8" :lg="5" v-for="(item, index) in list" :key="index">
                    <div class="topbpx" v-if="item.name">
                        <div class="topboxtitle" v-if="item.name">
                            <span>{{ item.name }}</span>
                            <span>TOP</span>
                        </div>
                        <div class="contentnum" v-if="item.listchil" :class="'contentnum' + (index + 1)">
                            <div class="rankinglist" v-for="(item1, index1) in item.listchil" :key="index1">
                                <!-- <img v-if="index1 == 0" src="../../../assets/images/order/ranking1.png" alt="">
                                <img v-else-if="index1 == 1" src="../../../assets/images/order/ranking2.png" alt="">
                                <img v-else src="../../../assets/images/order/ranking3.png" alt=""> -->
                                <div class="rankingname" :class="'rankingname' + (index1 + 1)">
                                    <span v-if="item.id == 'channel'">{{index1+1}}.{{ item1.type == '1010' ? '小程序' : 'APP' }}</span>
                                    <span v-else>{{index1+1}}.{{ item1.type }}</span>
                                    <div class="rankingnum" v-if="item.id == 'channel'">
                                        <span style="padding-right: 5px;">电量：{{ item1.object }} 度</span>
                                        <span>占比：{{ item1.number }}%</span>
                                    </div>
                                    <div class="rankingnum" v-else-if="item.id == 'degreeCount'">
                                        <span style="padding-right: 5px;">电量：{{ item1.object }} 度</span>
                                        <span>占比：{{ item1.number }}%</span>
                                    </div>
                                    <div class="rankingnum" v-else-if="item.id == 'degreeRank'">
                                        <span style="padding-right: 5px;">次数：{{ item1.object }} 度</span>
                                        <span>占比：{{ item1.number }}%</span>
                                    </div>
                                    <div class="rankingnum" v-else-if="item.id == 'gunCount'">
                                        <span style="padding-right: 5px;">终端：{{ item1.object }} 度</span>
                                        <span>次数：{{ item1.number }}%</span>
                                    </div>
                                    <div class="rankingnum" v-else-if="item.id == 'water'">
                                        <span style="padding-right: 5px;">总流水：{{ item1.object }} 度</span>
                                        <span>占比：{{ item1.number }}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">经营总览</span>
                <span class="t2">共{{ total }}条信息</span>
                <div style="margin-left: auto;">
                    <el-button size="small" type="primary" @click="historyexportfun">导出订单</el-button>
                </div>
            </div>
            <div>
                <div class="listboxstawm">
                    <!-- <div v-for="i in 10" :key="i" class="listboxsta"> -->
                    <manageitem :loadingtype="loading" :tabledata="tabledata" type="1"></manageitem>
                    <!-- </div> -->
                </div>
                <div style="width: 100%;height: 10px;"></div>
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
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">对比分析</span>
            </div>
            <div class="topsel">
                <div>
                    <el-radio-group v-model="qurechartdata.type" @input="dayduibi()">
                        <el-radio-button :label="1">日对比</el-radio-button>
                        <el-radio-button :label="2">周对比</el-radio-button>
                        <el-radio-button :label="3">月对比</el-radio-button>
                    </el-radio-group>
                </div>
                <div>
                    <div class="">
                        <span style="font-size: 16px;color: #606266;margin-left: 20px;">目标周期：</span>
                        <template v-if="qurechartdata.type == 1">
                            <el-date-picker v-model="day1" value-format="yyyy-MM-dd" type="date"
                                placeholder="选择天" @change="comparisonTargetsin"></el-date-picker>
                        </template>
                        <template v-else-if="qurechartdata.type == 2">
                            <el-date-picker v-model="week1" type="week" format="yyyy 第 WW 周"
                                placeholder="选择周" @change="comparisonTargetsin">
                            </el-date-picker>
                        </template>
                        <template v-else-if="qurechartdata.type == 3">
                            <el-date-picker v-model="month1" type="month" placeholder="选择月" @change="comparisonTargetsin">
                            </el-date-picker>
                        </template>
                    </div>
                </div>
                <div>
                    <div class="">
                        <span style="font-size: 16px;color: #606266;margin-left: 20px;">对比周期：</span>
                        <template v-if="qurechartdata.type == 1">
                            <el-date-picker v-model="day2" value-format="yyyy-MM-dd" type="date"
                                placeholder="选择天" @change="comparisonTargetsin"></el-date-picker>
                        </template>
                        <template v-else-if="qurechartdata.type == 2">
                            <el-date-picker v-model="week2" type="week" format="yyyy 第 WW 周"
                                placeholder="选择周" @change="comparisonTargetsin">
                            </el-date-picker>
                        </template>
                        <template v-else-if="qurechartdata.type == 3">
                            <el-date-picker v-model="month2" type="month" placeholder="选择月" @change="comparisonTargetsin">
                            </el-date-picker>
                        </template>
                    </div>
                </div>
            </div>
            <div style="margin-top: 20px;margin-bottom: 20px;">
                <el-radio-group v-model="qurechartdata.comparisonTargets" size="small" @input="comparisonTargetsin()">
                    <el-radio-button :label="1">充电数</el-radio-button>
                    <el-radio-button :label="2">充电量</el-radio-button>
                    <el-radio-button :label="3">服务费原价总额</el-radio-button>
                    <el-radio-button :label="4">服务费折后总额</el-radio-button>
                </el-radio-group>
                <!-- <div>
                    <span>目标</span>
                </div> -->
            </div>
            <div>
                <div class="echart" id="mychart12" :style="myChartStyle"></div>
            </div>
        </div>
    </div>
</template>

<script>
import { stationList, busheader, bustop, buslist, overviewcompare } from "@/api/order/index"
import manageitem from '../components/manageitem'
import * as echarts from "echarts";
export default {
    name: 'manage',
    dicts: ['charge_mode'],
    components: {
        manageitem
    },
    data() {
        return {
            show3: false,
            myChartStyle: { float: "left", width: "100%", height: "400px" },
            myChart: {},
            qurechartdata: {
                type: 1,
                comparisonTargets: 1,
                goal: null,
                compare: null,
                year:null,
                week:null,
                compareYear:null,
                compareWeek:null,
                goalMonth:null,
                compareMonth:null,
            },
            stationlist: [],
            queryParams: {
                stationId: null,
                endTime: null,
                startTime: null,
                time: null,
                pageNum: 1,
                pageSize: 20
            },
            loading: false,
            total: 0,
            topview: {},
            tabledata: [],
            list: [
                { 'name': '渠道电量', 'listchil': [], id: 'channel' }, { 'name': '电量排名', 'listchil': [], id: 'degreeCount' }, { 'name': '充电次数', 'listchil': [], id: 'degreeRank' }, { 'name': '终端排行', 'listchil': [], id: 'gunCount' }, { 'name': '总流水排名', 'listchil': [], id: 'water' },
            ],
            inputaccount: '',
            radio: 1,
            dialogTableVisible: false,
            dateRange: '',
            input: '',
            dayarr: [],
            daytime: [],
            daydata: [],
            daydata1: [],
            day1: '',
            day2: '',
            week1: '',
            week2: '',
            month1: '',
            month2: '',
        }
    },
    watch: {
       
        // queryParams: {
        //     handler(newVal, oldVal) {
        //         this.getbusheader()
        //         this.getbustop()
        //     }
        // },
    },
        computed: {

        },
        mounted() {
            console.log(this.$route.query.id)
            if(!this.day1){
                let today = new Date();
                let yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                console.log(this.formatDate(yesterday)); // 输出昨天的日期和时间
                this.day1=this.formatDate(today)
                this.day2=this.formatDate(yesterday)

            }
            this.getstationList()
            
        },
        methods: {
            sendfun() {
                this.getbusheader()
                this.getbustop()
                this.getbuslist()
            },            
            //订单导出
            historyexportfun(){
                let that = this
                this.download('/business/overview/export', {}, `经营总览_${new Date().getTime()}.xlsx`)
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
                this.getbusheader()
                this.getbustop()
                this.getbuslist()
            },
            //获取经营头部数据        
            getbusheader() {
                let that = this
                busheader(this.queryParams).then(response => {

                    this.topview = response.data
                })
            },
            getbustop() {
                let that = this
                bustop(this.queryParams).then(response => {

                    this.list[0].listchil = response.data.channel
                    this.list[1].listchil = response.data.degreeCount
                    this.list[2].listchil = response.data.degreeRank
                    this.list[3].listchil = response.data.gunCount
                    this.list[4].listchil = response.data.water
                })
            },
            getbuslist() {
                this.loading = true
                let that = this
                buslist(this.queryParams).then(response => {

                    that.tabledata = []

                    that.loading = false
                    that.total = response.total
                    that.tabledata = response.rows
                })
            },
            //数据
            getoverviewcompare() {
                if(this.qurechartdata.type == 1){
                    this.qurechartdata.goal = this.formatDate(this.day1)
                    this.qurechartdata.compare = this.formatDate(this.day2)
                }else if(this.qurechartdata.type == 2){
                    this.qurechartdata.year = this.getWeekInfo(this.week1).year
                    this.qurechartdata.week = this.getWeekInfo(this.week1).weekNumber
                    this.qurechartdata.compareYear = this.getWeekInfo(this.week2).year
                    this.qurechartdata.compareWeek = this.getWeekInfo(this.week2).weekNumber
                }else if(this.qurechartdata.type == 3){
                    this.qurechartdata.goalMonth = this.formatDate(this.month1).substring(0,7)
                    this.qurechartdata.compareMonth = this.formatDate(this.month2).substring(0,7)
                }
                console.log(this.qurechartdata)
                // return
                overviewcompare(this.qurechartdata).then(response => {
                    // console.log(response.data.data)
                    if (this.qurechartdata.type == 1) {
                        this.dayarr = ['目标-'+response.data.data.diffList[0], '对比-'+response.data.data.diffList[1]]
                    }else if (this.qurechartdata.type == 2) {
                        this.dayarr = ['目标-'+this.qurechartdata.year+'年 第'+response.data.data.diffList[0]+'周', '对比-'+this.qurechartdata.compareYear+'年 第'+response.data.data.diffList[1]+'周']
                    }else {
                        this.dayarr = ['目标-'+response.data.data.diffList[0], '对比-'+response.data.data.diffList[1]]
                    }
                    
                    this.daytime = response.data.data.dateList
                    this.daydata = response.data.data.goalList
                    this.daydata1 = response.data.data.compareList
                    this.initEcharts()
                })
            },
            //获取电站列表
            getstationList() {
                let that = this
                stationList().then(response => {

                    that.stationlist = response.rows
                    
                    if(this.$route.query.id){
                        this.queryParams.stationId=Number(this.$route.query.id)
                    }
                    this.getbusheader()
                    this.getbustop()
                    this.getbuslist()
                    this.getoverviewcompare()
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
                this.getbuslist()
            },
            handleCurrentChange(val) {
                this.queryParams.pageNum = val
                this.getbuslist()
            },
            comparisonTargetsin(){
                this.getoverviewcompare()
            },
            dayduibi() {
                console.log(this.qurechartdata)
                if (this.qurechartdata.type == 1) {
                   

                } else if (this.qurechartdata.type == 2) {
                    if(!this.week1){
                        this.week1 = new Date()
                        var currentDate = new Date();
                        currentDate.setDate(currentDate.getDate() - 7);
                        this.week2 = currentDate
                    }

                } else {
                    if(!this.month1){
                        let today = new Date();
                        const lastMonthToday = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
                        this.month1 = this.formatDate(lastMonthToday).substring(0, 7)
                        this.month2 = this.formatDate(today).substring(0, 7)
                    }
                    // this.dayarr = ['目标-2026-01', '对比-2026-02']
                    // this.daytime = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31']
                    // this.daydata = [345, 289, 456, 200, 500, 398, 277, 412, 305, 223, 488, 356, 299, 401, 255, 387, 444, 210, 333, 490, 267, 378, 421, 245, 310, 476, 234, 367, 432, 288, 399]
                    // this.daydata1 = [287, 419, 355, 208, 492, 331, 264, 457, 388, 229, 471, 303, 245, 406, 372, 298, 444, 215, 366, 483, 275, 328, 469, 251, 397, 422, 238, 349, 478, 211, 381]
                }
                this.getoverviewcompare()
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
                        data: this.dayarr,
                        right: '30px'
                    },
                    grid: {
                        left: '10px',
                        right: '20px',
                        bottom: '50px',
                        containLabel: true
                    },
                    xAxis: {
                        type: 'category',
                        boundaryGap: false,
                        data: this.daytime
                    },
                    yAxis: {
                        type: 'value'
                    },
                    series: [
                        {
                            name: this.dayarr[0],
                            type: 'line', symbol: 'circle',
                            smooth: true,
                            data: this.daydata
                        },
                        {
                            name: this.dayarr[1],
                            type: 'line', symbol: 'circle',
                            smooth: true,
                            data: this.daydata1
                        }
                    ]
                };

                this.myChart = echarts.init(document.getElementById("mychart12"));
                this.myChart.setOption(option);
                //随着屏幕大小调节图表
                window.addEventListener("resize", () => {
                    this.myChart.resize();
                });
            },
            //时间格式
            formatDate(date) {
                let d = new Date(date),
                    month = '' + (d.getMonth() + 1),
                    day = '' + d.getDate(),
                    year = d.getFullYear();

                if (month.length < 2) 
                    month = '0' + month;
                if (day.length < 2) 
                    day = '0' + day;

                return [year, month, day].join('-');
            },
            //今天是第几周
            getWeekInfo(date) {
                const now = new Date(date);
                const startOfYear = new Date(now.getFullYear(), 0, 1); // 获取年初
                const diffDays = Math.floor((now - startOfYear) / (24 * 60 * 60 * 1000)); // 计算从年初到现在的天数差
                const weekNumber = Math.ceil((diffDays + startOfYear.getDay() + 1) / 7); // 计算周数
                let year = now.getFullYear();

               

                return {year,weekNumber};

                // const now = new Date();
                // const startOfYear = new Date(now.getFullYear(), 0, 1); // 获取年初
                // const diffDays = Math.floor((now - startOfYear) / (24 * 60 * 60 * 1000)); // 计算从年初到现在的天数差
                // const weekNumber = Math.ceil((diffDays + startOfYear.getDay() + 1) / 7); // 计算周数
                // let year = now.getFullYear()+' 第'+weekNumber+'周';

                // const lastWeek = new Date(now);
                // lastWeek.setDate(now.getDate() - 7); // 减去7天得到上一周的日期

                // const startOfYear1 = new Date(lastWeek.getFullYear(), 0, 1); // 获取年初
                
                // const diffDays1 = Math.floor((lastWeek - startOfYear1) / (24 * 60 * 60 * 1000)); // 计算从年初到现在的天数差
                // const weekNumber1 = Math.ceil((diffDays1 + startOfYear1.getDay() + 1) / 7); // 计算周数
                // let year1 = lastWeek.getFullYear()+' 第 '+weekNumber1+' 周';

                // return { year, year1 };
            }
        }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}

.topsel {
    display: flex;
    align-items: center;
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

.stanamebox {
    width: 100%;
    background: rgba(251, 245, 233, 0.99);
    border-radius: 4px;
    border: 1px solid #EEEEEE;
    padding-bottom: 18px;
    margin-top: 14px;

    .titletop {
        display: flex;
        align-items: center;
        height: 40px;
        padding: 0px 20px;
        box-sizing: border-box;

        span {
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
        }

        span:nth-child(1) {
            font-weight: 500;
            font-size: 14px;
            color: #333333;
        }
    }

    .contentnum {
        display: flex;
        align-items: center;
        justify-content: center;

        img {
            width: 19px;
            height: 20px;
        }

        span {
            font-weight: 500;
            font-size: 24px;
            color: #333333;
            margin-left: 14px;
        }
    }
}

.topbpx {
    width: 100%;

    .topboxtitle {
        display: flex;
        align-items: center;
        height: 50px;

        span {
            font-weight: 500;
            font-size: 14px;
            color: #333333;
        }

        span:nth-child(2) {
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
            margin-left: 7px;
        }
    }

    .contentnum {
        background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
        border-radius: 30px 30px 4px 4px;
        border: 1px solid #F1F1F1;

        .rankinglist {
            display: flex;
            padding: 0px 16px 0px 11px;
            box-sizing: border-box;
            align-items: flex-end;
            margin-top: 28px;
            position: relative;

            img {
                position: absolute;
                width: 62px;
                height: 63px;
                bottom: 0px;
                left: 11px;
            }

            .rankingname {
                width: 100%;
                background: #FBF5E9;
                border-radius: 20px 20px 0px 0px;
                // padding-left: 70px;
                padding: 0px 10px;
                box-sizing: border-box;
                padding-bottom: 3px;

                >span {
                    font-weight: 500;
                    font-size: 14px;
                    color: #D6A855;
                    padding-top: 10px;
                    padding-bottom: 5px;
                    display: block;
                    width: 100%;
                    overflow: hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                    -o-text-overflow: ellipsis;
                }

                .rankingnum {
                    display: flex;
                    padding-left: 10px;
                    width: 100%;
                    overflow: hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                    -o-text-overflow: ellipsis;

                    span {
                        font-weight: 500;
                        font-size: 12px;
                        color: #7E7E7E;
                    }
                }
            }

            .rankingname2 {
                background: #F4F4F5;
            }

            .rankingname3 {
                background: #FDF7EF;
            }
        }
    }

    .contentnum2,
    .contentnum4 {
        background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
    }
}

.el-col-5 {
    width: 20%;
}

@media only screen and (min-width: 1200px) {
    .el-col-lg-5 {
        width: 20%;
    }
}

.ordernum {
    width: 100%;
    height: 48px;
    margin-top: 10px;
    line-height: 48px;
    display: flex;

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
    // position: fixed;
    // right: 50px;
    // bottom: 36px;
    background-color: #ffffff;
    height: 40px;
    align-items: center;
    display: flex;
    justify-content: flex-end;
    z-index: 10;
}
</style>