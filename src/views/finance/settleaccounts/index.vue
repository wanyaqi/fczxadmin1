
<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">结算账单</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="occupyname">            
            <span class="nametitle">结算订单流程说明</span>
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="occupynameleft">
                        <span class="t1">订单汇总</span>
                        <div class="t2"> 
                            <span>订单通过线上付款方式支付给平台，完成订单结算； </span>
                            <span>如有异常订单平台会处理完成，以免影响订单结算时效。</span>
                        </div>
                        <img class="toleft" src="../../../assets/images/order/goleft.png" alt="">
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="occupynameleft">
                        <span class="t1">订单结算</span>
                        <div class="t3"> 
                            <span>平台按照不同充电客户的结算账期，通过监管银行将资金清分结算给运营商 （应收款T+1结算，平台补贴为月结）。</span>
                        </div>
                        <img class="toleft" src="../../../assets/images/order/goleft.png" alt="">
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="occupynameleft">
                        <span class="t1">结算提现</span>
                        <div class="t3"> 
                            <span>平台结算完成后，资金将实时汇入您在平台开通的监管账户，您可申请提现； 扣除手续费、分润费、税费等费用后，最终实际到账的金额。</span>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0rem;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>结算日期</span>
                        <el-date-picker v-model="queryParams.time" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="jstimefun"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>订单单号</span>
                        <el-input v-model="queryParams.orderNumber" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>电站名称</span>
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                                    <el-option v-for="(item,index) in stationlist" :key="index" :label="item.name"
                                        :value="item.stationId" />
                                </el-select>
                    </div>
                </el-col>
            </el-row>
            

            <div class="filtratebox">
                <el-button type="primary" size="small" @click="getstatics">查询</el-button>
                <el-button size="small" @click="reshdata()">重置</el-button>
                <el-button size="small" @click="exportfun">导出订单</el-button>
            </div>
        </div>
        
        <div class="occupyname occupynameprice" style="margin-top: 0px;">
            <el-row :gutter="10">
                <el-col :xs="12" :sm="12" :md="12" :lg="3">
                    <div class="occupynameleft">
                        <span class="t1">实收金额</span>
                        <div class="t2"> 
                            <span>{{staticsData.amount}}</span>
                        </div>
                        <img class="toleft" src="../../../assets/images/order/icondeng.png" alt="">
                    </div>
                </el-col>
                <el-col :xs="12" :sm="12" :md="12" :lg="3">
                    <div class="occupynameleft" style="background-color: #EFF6FE;">
                        <span class="t1">订单原价</span>
                        <div class="t2"> 
                            <span>{{staticsData.chargeAmount}}</span>
                        </div>
                        <img class="toleft" src="../../../assets/images/order/iconjian.png" alt="">
                    </div>
                </el-col>
                
                <el-col :xs="24" :sm="24" :md="24" :lg="12">
                    <div class="occupynameleft">
                        <span class="t1">扣款金额</span>
                        <div class="t2"> 
                            <span>{{staticsData.deductionTotalAmount}}</span>
                        </div>
                        <div class="addinfo">
                            <div v-for="(item,index) in itemlist" :key="item.id">
                                <div>
                                <div>
                                    <span>{{ item.name }}</span>
                                    <el-tooltip class="item"  effect="light" placement="top">
                                        <div slot="content" v-if="item.id!=3">{{item.remark}}</div>
                                        <div slot="content" v-else>用户支付手续费费是由微信、银联、支付宝等支付通道收取，从每月应结算的充电费总额中扣除千分之6，<br>每笔结算必须扣除。结算总金额*千分之六。由第三方支付收取6‰ 的通道费用（通道费 = 结算金额 * 6‰） </div>
                                        <img src="../../../assets/images/order/ywicon.png" alt="">
                                    </el-tooltip>
                                   
                                </div>
                                <span>{{item.price}}</span>
                            </div>
                            <img v-if="index != 5" src="../../../assets/images/order/addicon.png" alt="">
                            </div>
                           
                        </div>
                        <img class="toleft" src="../../../assets/images/order/iconjian.png" alt="">
                    </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="4">
                    <div class="occupynameleft occupynameleftimg" >
                        <span class="t1">蜂潮智行平台活动</span>
                        <div class="t2"> 
                            <span>{{staticsData.subsidyAmount}}</span>  
                        </div>
                        <div class="addinfo" style="justify-content: flex-start">
                            <div v-for="(item,index) in itemlist1" :key="item.id">
                                <div>
                                <div>
                                    <span>{{ item.name }}</span>
                                    <el-tooltip class="item"  effect="light" placement="top">
                                        <div slot="content">{{item.remark}}</div>
                                        <img src="../../../assets/images/order/ywicon.png" alt="">
                                    </el-tooltip>
                                </div>
                                <span>{{item.price}}</span>
                            </div>
                            <img v-if="index != 1" src="../../../assets/images/order/addicon.png" alt="">
                            </div>
                           
                        </div>
                    </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="2">
                    <div class="occupynameleft" style="background: #fee5af;">
                        <span class="t1">米豆

                            <el-tooltip class="item"  effect="light" placement="top">
                                        <div slot="content">米豆是平台虚拟资产，可抵扣充电费用。</div>
                                        <img style="width: 10px;height: 10px;" src="../../../assets/images/order/ywicon.png" alt="">
                                    </el-tooltip>
                        </span>
                        <div class="t2"> 
                            <span>{{itemlist1md}}</span>  
                        </div>
                        
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <!-- <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0rem;">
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
                            <el-date-picker v-model="querylistParams.year" style="width: 100%;" value-format="yyyy-MM-dd"
                                :type="seldayId" placeholder="请选择查询年份"></el-date-picker>
                        </template>
                    </div>
                </el-col>
                <el-col :span="16">
                    <div class="filtratebox">
                <el-button type="primary" size="small" @click="getplalist()">查询</el-button>
                <el-button size="small" @click="reshdata1()">重置</el-button>
                <el-button size="small" @click="exportfun">导出订单</el-button>
            </div>
                </el-col>
            </el-row>
        </div> -->
        
        
        <div class="occupyname" style="padding-top: 10px;">
            <div class="ordernum">
                <span class="t1">订单列表</span>
                <span class="t2">共{{total}}条信息</span>
                <span style="font-size: 12px;color: #F56D1C;margin-left: 5px;">运营商实收 =订单原价-运营商活动-Sass服务费-订单税费-三方引流抽成</span>
            </div>
            <div>
                <settleaccountsitem :loadingtype="loading" :tabledata="tabledata"></settleaccountsitem>
                <!-- <el-table :data="tableData" stripe border style="width: 100%"  :header-cell-style="tableRowClassName">
                    <el-table-column  prop="name1" label="流水生成时间"  width="160"> </el-table-column>
                    <el-table-column prop="name2" label="订单单号" width="220"> </el-table-column>
                    <el-table-column prop="name3" label="平台结算状态" width="130"> </el-table-column>
                    <el-table-column prop="name4" label="平台结算完成时间" width="180"> </el-table-column>
                    <el-table-column prop="name5" label="流水状态" width="80"> </el-table-column>
                    <el-table-column prop="name6" label="电站ID" width="80"> </el-table-column>
                    <el-table-column prop="name7" label="充电场站" width="220"> </el-table-column>
                    <el-table-column prop="name8" label="订单来源" width="160"> </el-table-column>
                    <el-table-column prop="name9" label="运营商应收金额（元）" width="170"> </el-table-column>
                    <el-table-column prop="name10" label="平台营销补贴（元）" width="150"> </el-table-column>
                    <el-table-column  prop="name11" label="分润方式"  width="120"> </el-table-column>
                    <el-table-column prop="name12" label="分润" width="80"> </el-table-column>
                    <el-table-column prop="name13" label="sass服务费" width="100"> </el-table-column>
                    <el-table-column prop="name14" label="支付手续费" width="100"> </el-table-column>
                    <el-table-column prop="name15" label="引流抽成（元）" width="120"> </el-table-column>
                    <el-table-column prop="name16" label="其他"> </el-table-column>
                    <el-table-column prop="name17" label="应清分电费" width="120"> </el-table-column>
                    <el-table-column prop="name18" label="应清分服务费" width="120"> </el-table-column>
                    <el-table-column prop="name19" label="应清分金额"  width="120"> </el-table-column>
                    <el-table-column prop="name20" label="订单结算时间"  width="160"> </el-table-column>
                    <el-table-column prop="name21" label="关联清分单号" width="200"> </el-table-column>
                    <el-table-column prop="name22" label="清分时间"  width="160"> </el-table-column>
                </el-table> -->
            </div>
            <div style="width: 100%;height: 15px;"></div>
                <div class="pagination">
                    <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination> -->
                    <el-pagination
                    background
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :hide-on-single-page="true"
                        :current-page="queryParams.pageNum"
                        :page-sizes="[10, 20, 50, 100]"
                        :page-size="queryParams.pageSize"
                        layout="total, sizes, prev, pager, next, jumper"
                        :total="total">
                    </el-pagination>
                </div>
        </div>
        
    </div>
</template>

<script>

import { plastatics,stationList,plalist } from "@/api/order/index"

import settleaccountsitem from '../components/settleaccountsitem'
import { time } from "echarts";
export default {
    name: 'realorder',
    dicts: ['charge_mode'],
    components: {
        settleaccountsitem
    },
    data() {
        return {
            show3: false,
            inputaccount:'',
            radio:1,
            loading:true,
            dialogTableVisible:false,
            dateRange: '',
            total:0,
            stationlist:[],
            staticsData:{},
            tabledata:[],
            selday: [{ value: 'daterange', label: '日' }, { value: 'monthrange', label: '月' }, { value: 'year', label: '年' },],
            seldayId: 'daterange',
            input: '',
            itemlist:[
                {name:'运营商卡券',remark:'运营商卡卷抵扣金额。',price:0,id:1},
                {name:'运营商折扣',remark:'运营商折扣金额。',price:0,id:7},
                {name:'sass费',remark:'充电订单服务费的6%',price:0,id:2},
                {name:'支付手续费',remark:'用户支付手续费金额',price:0,id:3},
                {name:'订单税费',remark:'用户开票所收税费',price:0,id:4},
                {name:'三方引流抽成其他',remark:'暂无',price:0,id:5},
                // {name:'税费',remark:'用户开票所收税费',price:0,id:6},
            ],
            itemlist1:[
                {name:'平台卡券',remark:'平台营销发放，用户抵扣消费。',price:0,id:1},
                {name:'会员折扣',remark:'平台星级用户可享受的充电服务费折扣。',price:0,id:3}
            ],
            itemlist1md:0,
            itemlist2:[{name:'米豆',remark:'米豆是平台虚拟资产，可抵扣充电费用。',price:0,id:2},],
            queryParams: {
                stationId:null,
                endTime:null,
                startTime:null,
                orderNumber:null,
                time:null,                
                year:null,
                pageNum: 1,
                pageSize: 20,   
            },
            querylistParams: {
                endTime:null,
                startTime:null,
                time:null,
                pageNum: 1,
                pageSize: 20,                
                year:null,
                // periodId:1,
            },
            tableData: [],
        }
    },
    computed: {

    },
    mounted() {
        if(this.$route.query.date){
            this.queryParams.endTime =this.$route.query.date
            this.queryParams.startTime = this.$route.query.date
            this.queryParams.time = [this.$route.query.date,this.$route.query.date]
            
            this.querylistParams.endTime =this.$route.query.date
            this.querylistParams.startTime = this.$route.query.date
            this.querylistParams.time = [this.$route.query.date,this.$route.query.date]
        }
        this.getstationList()
        this.getstatics()
        this.getplalist()
    },
    methods: {
        timetype() {
            this.dateRange = null
            this.queryParams.year = null
        },
        // exportfun(){
        //     let that = this
        //     this.download('/invoice/export', {
        //         ...this.queryParams
        //     }, `发票管理_${new Date().getTime()}.xlsx`)
        // },
        getstatics(){
            let that = this
            plastatics(this.queryParams).then(response => {
                
                if(response.code == 200){
                    response.data.subsidyAmount = parseFloat(response.data.discountAmount)+parseFloat(response.data.levelRateAmount)
                    this.staticsData = response.data
                    this.itemlist1[0].price = response.data.discountAmount
                    this.itemlist1[1].price = response.data.levelRateAmount
                    // this.itemlist2[0].price = response.data.integralAmount
                    this.itemlist1md=response.data.integralAmount
                    this.itemlist[0].price = response.data.merchantCouponAmount
                    this.itemlist[1].price = response.data.merchantDiscountAmount
                    this.itemlist[2].price = response.data.sassAmount
                    this.itemlist[3].price = response.data.payAmount
                    this.itemlist[4].price = response.data.chargeOrderTaxAmount
                    this.itemlist[5].price = response.data.referralAmount

                }else{
                    this.$message({
                        message: response.msg,
                        type: 'error'
                    });
                }
               
            })
            this.getplalist()
        },
        paytimefun(val) {
            if (val) {
                this.querylistParams.startTime = val[0]
                this.querylistParams.endTime = val[1]
            } else {
                this.querylistParams.startTime = null
                this.querylistParams.endTime = null
            }
        },
        //重置
        reshdata(){
            this.queryParams = {
                stationId:null,
                endTime:null,
                startTime:null,
                orderNumber:null,
                time:null
            }
            this.getstatics()
            this.getplalist()
        },
        
        exportfun(){
            let that = this
            this.$notify({
                title: '提示',
                message: '由于数据量过大，请耐心等待下载完成！'
                });
            this.download('/platformSettlement/export', {
                ...this.queryParams
            }, `结算账单_${new Date().getTime()}.xlsx`)
        },
        //重置
        reshdata1(){
            this.querylistParams = {
                endTime:null,
                startTime:null,
                time:null,
                pageNum: 1,
                pageSize: 20,            
                year:null,
                // periodId:1
            }
            this.getplalist()
        },
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                                
                that.stationlist = response.rows
            })
        },
        
        getplalist(){
            // if(this.seldayId=='daterange'){
            //     this.querylistParams.periodId = 1
            // }else if(this.seldayId=='monthrange'){
            //     this.querylistParams.periodId = 2
            // }else if(this.seldayId=='year'){
            //     this.querylistParams.periodId = 3
            // }
            let that = this
            plalist(this.queryParams).then(response => {
                that.tabledata=[]
                that.loading = false
                that.total = response.total
                that.tabledata = response.rows
            })
        },
        
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getplalist()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getplalist()
        },
        listtimefun(val){
            
            if(val){
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            }else{
                this.queryParams.startTime = null
                this.queryParams.endTime = null
            }
        },
        jstimefun(val){
            
            if(val){
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            }else{
                this.queryParams.startTime = null
                this.queryParams.endTime = null
            }
        },
    tableRowClassName({ row, column, rowIndex, columnIndex }) {
      let rowBackground = {};
      rowBackground.background = "#f5f5f5";
      return rowBackground;
    },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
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
.occupyname{
    width: 100%;
    padding: 15px 19px;
    padding-top: 0px;
    box-sizing: border-box;
    .nametitle{
        font-weight: 500;
font-size: 14px;
color: #333333;
margin-bottom: 20px;
margin-top: 20px;
display: block;
    }
    .occupynameleft{
        width: 100%;
        height: 120px;
        background: #F8F9FA;
        border-radius: 4px;
        position: relative;
        >div{
            width: 100%;
        }
        .t1{
            display: block;
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
            line-height: 52px;
            padding-left: 20px;
            
        }
        .iconbox{
                display: flex;
                align-items: center;
                img{
                    width: 14px;
                    height: 14px;
                    margin-left: 5px;
                }
            }
        .t2{
            padding-left: 20px;
            span{
                text-align: left;
                display: block;
                font-weight: 500;
                font-size: 14px;
                line-height: 24px;
                color: #7E7E7E;
                overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
            }
        }
        .t3{
            padding-left: 20px;
            padding-right: 20px;
            box-sizing: border-box;
            span{
                text-align: left;
                display: block;
                font-weight: 500;
                font-size: 14px;
                line-height: 24px;
                color: #7E7E7E;
                display: -webkit-box;
                -webkit-line-clamp: 2; /* 显示的行数 */
                -webkit-box-orient: vertical;
                overflow: hidden;
            }
        }
        .toleft{
            position: absolute;
            left: calc(100% - 9px);
            width: 28px;
            height: 28px;
            top: 46px;
            z-index: 1;
        }
        .withdrawbox{
            display: flex;
           
        }
    }
    .occupynameleftimg{
        background: url('../../../assets/images/iconbacky.png') no-repeat !important;background-size: 100% 100% !important;width: 100%;height: 100%;
    }
    .leftblue{
        background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
    }
}
.occupynameprice{
    margin-top: 20px;
    .occupynameleft{
        height: 160px;
        background: #FFF9F7;
        margin-top: 10px;
        .toleft{
            top: 66px;
        }
        .t1{
            color: #333333;
        }
        .t2{
        span{
            font-weight: 500;
font-size: 24px;
color: #333333;
        }
    }
    }
   
}
.diatitle{
    width: 100%;
    height: 60px;
    display: flex;
    background: #F5F5F5;
border: 1px solid #F1F1F1;
align-items: center;
padding:0px 16px;
box-sizing: border-box;
    .t1{
        font-weight: 600;
font-size: 16px;
color: #333333;
    }
    .t2{
        margin-left: 13px;
        font-weight: 500;
font-size: 14px;
color: #F56D1C;
    }
    img{
        margin-left: auto;
        width: 12px;
        cursor: pointer;
    }
}
    .addinfo{
        width: calc(100% - 40px) !important;
        margin-left: 20px;
        padding: 10px;
        margin-top: 10px;
        box-sizing: border-box;
        
        background: #FFFFFF;
        border-radius: 4px;
        display: flex;
            align-items: center;
            justify-content: space-between;
        >div{
            display: flex;
            align-items: center;
            >div{
            >div{
                display: flex;
                align-items: center;
                span{
                    font-weight: 500;
                    font-size: 12px;
                    color: #7E7E7E;
                }
                img{
                    width: 10px;
                    height: 10px;
                    margin-left: 4px;
                }
            }
            span{
                font-weight: 500;
font-size: 14px;
color: #333333;
            }
        }
        >img{
            width: 18px;
            height: 18px;
            margin: 0px 10px;
        }
        }
    }
    
.ordernum {
    width: 100%;
    height: 48px;
    line-height: 48px;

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
    right: 50px;
    bottom: 36px;
    background-color: #ffffff;
    height: 40px;
    align-items: center;
    display: flex;
    justify-content: flex-end;
    z-index: 10;
}
.tooltipclass{
    max-width: 300px;
    width: 300px;
}
</style>