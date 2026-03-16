<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">历史订单</div>
            <span class="toplable">温馨提示：历史订单默认查询一个月充电订单数据，需要查看其他数据请使用查询功能。</span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>支付时间</span>
                        <el-date-picker  v-model="queryParams.payTime" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>结束时间</span>
                        <el-date-picker v-model="queryParams.endTime" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="statimefun"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>快捷选择</span>
                        <el-select v-model="queryParams.timeType" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                        <div class="searchboxlist">
                            <span>订单编号</span>
                            <el-input v-model="queryParams.orderNumber" class='el-input' placeholder="请输入">
                            </el-input>
                        </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>登录账号</span>
                                <el-input v-model="queryParams.user" class='el-input' placeholder="请输入">
                                </el-input>
                            </div>
                        </el-col>                        
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>用户昵称</span>
                                <el-input v-model="queryParams.nickName" class='el-input' placeholder="请输入">
                                </el-input>
                            </div>
                        </el-col>
            </el-row>
            <el-collapse-transition>
                <div v-show="show3">
                    <el-row :gutter="10">
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>电站名称</span>
                                <el-select v-model="queryParams.stationId" placeholder="请选择" clearable @change="getgunList()">
                                    <el-option v-for="(item,index) in stationlist" :key="index" :label="item.name"
                                        :value="item.stationId" />
                                </el-select>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>终端编号</span>
                                <el-select v-model="queryParams.gunName" placeholder="请选择" clearable>
                                    <el-option v-for="dict in gunlist" :key="dict.gunId" :label="dict.name"
                                        :value="dict.name" />
                                </el-select>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>设备类型</span>
                                <el-select v-model="queryParams.deviceType" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.deviceld_type" :key="dict.value" :label="dict.label"
                                        :value="dict.value" />
                                </el-select>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>企业名称</span>
                                <el-select v-model="queryParams.companyId" placeholder="请选择" clearable>
                                    <el-option v-for="dict in companylist" :key="dict.companyId" :label="dict.name"
                                        :value="dict.companyId" />
                                </el-select>    
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>车牌号码</span>                                
                                <el-input v-model="queryParams.carNumber" class='el-input' placeholder="请输入">
                                </el-input>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>VIN码</span>
                                <el-input v-model="queryParams.vin" class='el-input' placeholder="请输入">
                                </el-input>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>用户星级</span>
                                <el-select v-model="queryParams.levelId" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.user_level" :key="dict.value"
                                        :label="dict.label" :value="dict.value" />
                                </el-select>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>结束原因</span>
                                <el-select v-model="queryParams.endReason" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.charge_newend" :key="dict.value"
                                        :label="dict.label" :value="dict.value" />
                                </el-select>
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </el-collapse-transition>

            <div class="filtratebox">
                <el-button type="primary" size="small" @click="toquery()"  :loading="serloading">查询</el-button>
                <el-button size="small" @click="reshdata">重置</el-button>
                <el-button size="small" @click="historyexportfun">导出订单</el-button>
                <div class="filtratetext" @click="show3 = !show3">
                    <span>更多筛选</span>
                    <i :class="show3 ? 'el-icon-arrow-up' : 'el-icon-arrow-down'" style="font-size: 14px;"></i>
                </div>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;">
            <div class="topmenu">
                <el-row :gutter="10" >
                    <el-col :span="5">
                        <itemllist styletype="2" title="充电电量（度）" :timeType="timeType"  :num="dataNum.degree" :ratio="dataNum.degreeCompare"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="1" title="充电次数（单）" :timeType="timeType" :num="dataNum.count" :ratio="dataNum.countCompare"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="2" title="订单总金额（元）" :timeType="timeType" :num="dataNum.totalPrice" :ratio="dataNum.totalPriceCompare"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="1" title="订单总电费（元）" :timeType="timeType" :num="dataNum.elePrice" :ratio="dataNum.elePriceCompare"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="2" title="订单总服务费（元）" :timeType="timeType" :num="dataNum.servicePrice" :ratio="dataNum.servicePriceCompare"></itemllist>
                    </el-col>
                </el-row>
                
            </div>
            <div class="ordernum">
                <span class="t1">订单列表</span>
                <span class="t2">
                    <span @click="queryParams.chargingMethod=null,queryParams.isCompany=null,queryParams.isLevel=null,toquery()">共{{dataNum.totalNum}}条信息</span>                    | 
                    <span :class="queryParams.chargingMethod==1010?'active':''" @click="queryParams.chargingMethod=1010,queryParams.isCompany=null,queryParams.isLevel=null,toquery()">微信小程序 {{dataNum.minNum}}条</span> | 
                    <span :class="queryParams.chargingMethod==1001?'active':''" @click="queryParams.chargingMethod=1001,queryParams.isCompany=null,queryParams.isLevel=null,toquery()">蜂潮智行APP {{dataNum.appNum}}条</span> | 
                    <span :class="queryParams.isLevel==2?'active':''" @click="queryParams.isLevel=1,queryParams.chargingMethod=null,queryParams.isCompany=null,toquery()">会员订单 {{dataNum.vipNum}}条</span> | 
                    <span :class="queryParams.isCompany==2?'active':''" @click="queryParams.isCompany=2,queryParams.isLevel=null,queryParams.chargingMethod=null,toquery()">机构订单 {{dataNum.companyNum}}条</span>
                </span>
            </div>
            <div>
                <div class="listboxstawm">
                    <!-- <div v-for="i in 10" :key="i" class="listboxsta"> -->
                        <orderitem :loadingtype="loading" :tabledata="tabledata"></orderitem>
                    <!-- </div> -->
                </div>
                <div style="width: 100%;height: 10px;"></div>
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
    </div>
</template>

<script>
import { historyList,stationList,gunList,companyList,historystatistics,historyexport } from "@/api/order/index"
import orderitem from '../components/orderitem'
import itemllist from '../components/history/itemllist'
export default {
    name: 'realorder',
    dicts: ['order_day_type','deviceld_type','charge_newend','user_level'],
    components: {
        orderitem,
        itemllist
    },
    data() {
        return {
            show3: false,
            serloading:false,
            loading: false,
            tabledata:[],
            gunlist:[],
            companylist:[],
            stationlist:[],
            dateRange: '',
            input: '',
            total: 0,
            dataNum:{},
            timeType:null,
            queryParams: {
                isLevel:null,
                levelId:null,
                timeType:null,
                deviceType:null,
                stationId:null,
                orderNumber:null,
                endReason:null,
                vin:null,
                companyId:null,
                gunName:null,
                carNumber:null,
                endTime:null,
                payTime:null,
                status: '1',
                nickName:null,
                user:null,
                pageNum: 1,
                pageSize: 10,
                endStartTime: null,
                endEndTime: null,
                payStartTime: null,
                payEndTime: null,
                chargingMethod: null,
                isCompany: null
            }
        }
    },
    computed: {

    },
    mounted() {
        if(this.$route.query.stationId){
            this.queryParams.stationId = Number(this.$route.query.stationId)
        }
        if(this.$route.query.date){
            this.queryParams.endTime = [this.$route.query.date,this.$route.query.date]
            this.queryParams.endStartTime = this.$route.query.date
            this.queryParams.endEndTime = this.$route.query.date
        }
        if(this.$route.query.gunName){
            this.queryParams.gunName = this.$route.query.gunName
        }
        
        this.getstationList()
        this.getgunList()
        this.getList()
        this.getcompanyList()
        this.gethistorystatistics()
    },
    methods: {
        reshdata(){
            this.queryParams = {
                levelId:null,
                timeType:null,
                deviceType:null,
                stationId:null,
                orderNumber:null,
                endReason:null,
                vin:null,
                isLevel:null,
                companyId:null,
                gunName:null,
                carNumber:null,
                endTime:null,
                payTime:null,
                status: '1',
                nickName:null,
                user:null,
                pageNum: 1,
                pageSize: 10,
                endStartTime: null,
                endEndTime: null,
                payStartTime: null,
                payEndTime: null,
                isCompany: null
            }
            this.timeType = null
            this.getList()
            this.gethistorystatistics()
        },
        gethistorystatistics(){
            let that = this
            historystatistics(this.queryParams).then(response => {
                
                this.dataNum = response.data
            })
        },
        //获取公司列表
        getcompanyList(){
            let that = this
            companyList().then(response => {
                
                that.companylist = response.data
            })
        },
        //获取电枪列表
        getgunList(){
            let that = this
            gunList({stationId:this.queryParams.stationId}).then(response => {
                
                that.gunlist = response.data
                if(this.$route.query.gunName){
            this.queryParams.gunName = this.$route.query.gunName
        }
            })
        },
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                
                that.stationlist = response.rows
                
                if(this.$route.query.stationId){
                    this.queryParams.stationId = Number(this.$route.query.stationId)
                }
            })
        },
        //筛选
        toquery(){
            this.queryParams.pageNum = 1
            this.serloading = true            
            this.timeType = this.queryParams.timeType
            this.getList()
            this.gethistorystatistics()
        },
        /** 查询字典类型列表 */
        getList() {
            let that = this
        this.loading = true
        historyList(this.queryParams).then(response => {
            that.tabledata=[]
            
            that.loading = false
            that.serloading = false
            that.total = response.total
            that.tabledata = response.rows
        })
        },
        //订单导出
        historyexportfun(){
            let that = this
            this.$notify({
                title: '提示',
                message: '由于数据量过大，请耐心等待下载完成！'
                });
            this.download('/order/export', {
                ...this.queryParams
            }, `历史订单_${new Date().getTime()}.xlsx`)
        },
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getList()
        },
        paytimefun(val){
            
            if(val){
                this.queryParams.payStartTime = val[0]
                this.queryParams.payEndTime = val[1]
            }else{
                this.queryParams.payStartTime = null
                this.queryParams.payEndTime = null
            }
        },
        statimefun(val){
            if(val){
                this.queryParams.endStartTime = val[0]
                this.queryParams.endEndTime = val[1]
            }else{
                this.queryParams.endStartTime = null
                this.queryParams.endEndTime = null
            }
            
            
        }
    }
}
</script>

<style lang="scss" scoped>
.content {

    width: 100%;
}
.topmenu .el-col-5{
	width: 20%;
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
            width: 12px;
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

.listboxstawm {
    .listboxsta {
        border-bottom: 1px solid #F2F2F2;
        border-left: 1px solid #F2F2F2;
        border-right: 1px solid #F2F2F2;
        // padding: 15px 20px;
        box-sizing: border-box;
        cursor: pointer;

        // background-color: red;
        >:nth-child(2n) {
            // background: linear-gradient(180deg, #FFFFFF, #FFF9F7);
        }

        :hover {
            // background: red;
            // background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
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
    height: 48px;
    margin-top: 10px;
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
        span{
            cursor: pointer;
        }
        span:hover {
            color: #F56D1C;
        }
        .active{
            color: #F56D1C;
        }
    }
}
</style>