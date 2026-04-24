<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">实时订单</div>
        </div>     
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="topflextitle" style="display: block;height: auto;padding-bottom: 20px;">
            <div class="titlename">数据概览</div>
            <div>
                <el-row :gutter="10">
                    <el-col :span="6">
                        <div class="datastyle">
                            <span class="t1">成交订单数（个）</span>
                            <span class="t2">8888</span>
                            <div class="t3">
                                <span>较昨日</span>
                                <span class="t4">持平</span>
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="6">
                        <div class="datastyle">
                            <span class="t1">充电电量（度）</span>
                            <span class="t2">8888</span>
                            <div class="t3">
                                <span>较昨日</span>
                                <span class="t4">+2.5%</span>
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="6">
                        <div class="datastyle">
                            <span class="t1">营收（元）</span>
                            <span class="t2">8888</span>
                            <div class="t3">
                                <span>较昨日</span>
                                <span class="t4">-53.5%</span>
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="6">
                        <div class="datastyle">
                            <span class="t1">异常订单数（个）</span>
                            <span class="t2" style="color: #FE0000;">8</span>
                            <div class="t3">
                                <span>较昨日</span>
                                <span class="t4">-53.5%</span>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>     
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0px;">
            <el-row :gutter="10">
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
                        <span>充电方式</span>
                        <el-select v-model="queryParams.chargingMethod" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.charging_method" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                        
                    <div class="searchboxlist">
                                <span>用户昵称</span>
                                <el-input v-model="queryParams.nickName" class='el-input' placeholder="请输入">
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
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>终端编号</span>
                                <el-select v-model="queryParams.gunName" placeholder="请选择" clearable>
                                    <el-option v-for="dict in gunlist" :key="dict.gunId" :label="dict.name"
                                        :value="dict.name" />
                                </el-select>
                            </div>
                        </el-col>
            </el-row>
            <el-collapse-transition>
                <div v-show="show3">
                    <el-row :gutter="10">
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
                                <span>支付方式</span>
                                <el-select v-model="queryParams.payType" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.pay_mode" :key="dict.value" :label="dict.label"
                                        :value="dict.value" />
                                </el-select>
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
                                <span>企业名称</span>
                                <el-select v-model="queryParams.companyId" placeholder="请选择" clearable>
                                    <el-option v-for="dict in companylist" :key="dict.companyId" :label="dict.name"
                                        :value="dict.companyId" />
                                </el-select>    
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>订单状态</span>
                                <el-select v-model="queryParams.orderStatus" placeholder="请选择" clearable>
                                    <el-option v-for="dict in ordertype" :key="dict.value"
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
                <!-- <el-button size="small">导出订单</el-button> -->
                <div class="filtratetext" @click="show3 = !show3">
                    <span>更多筛选</span>
                    <i :class="show3 ? 'el-icon-arrow-up' : 'el-icon-arrow-down'" style="font-size: 14px;"></i>
                </div>
            </div>
        </div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">订单列表</span>
               <span class="t2">
                <span @click="queryParams.chargingMethod=null,queryParams.isCompany=null,queryParams.isLevel=null,toquery()">共{{dataNum.totalNum}}条信息</span>                    | 
                    <span :class="queryParams.chargingMethod==1010?'active':''" @click="queryParams.chargingMethod=1010,queryParams.isCompany=null,queryParams.isLevel=null,toquery()">微信小程序 {{dataNum.minNum}}条</span> | 
                    <span :class="queryParams.chargingMethod==1001?'active':''" @click="queryParams.chargingMethod=1001,queryParams.isCompany=null,queryParams.isLevel=null,toquery()">蜂潮智行APP {{dataNum.appNum}}条</span> | 
                    <span :class="queryParams.isLevel==1?'active':''" @click="queryParams.isLevel=1,queryParams.chargingMethod=null,queryParams.isCompany=null,toquery()">会员订单 {{dataNum.vipNum}}条</span> | 
                    <span :class="queryParams.isCompany==2?'active':''" @click="queryParams.isCompany=2,queryParams.isLevel=null,queryParams.chargingMethod=null,toquery()">机构订单 {{dataNum.companyNum}}条</span>
         </span>
            </div>
            <div>
                <div class="listboxstawm">
                    <!-- <div v-for="i in 10" :key="i" class="listboxsta"> -->
                        <orderitem :loadingtype="loading" :tabledata="tabledata" type="1"></orderitem>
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
import { stationorderlist,stationList,gunList,companyList,realorderstatistics } from "@/api/order/index"
import orderitem from '../components/orderitem'
export default {
    name: 'realorder',
    dicts: ['charging_method','deviceld_type','user_level','pay_mode'],
    components: {
        orderitem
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
            ordertype: [{
                value: 1,
                label: '实时订单'
                }, {
                value: 2,
                label: '异常订单'
            }],
            input: '',
            total: 0,
            dataNum:{},
            queryParams: {
                payType:null,
                isLevel:null,
                levelId:null,
                deviceType:null,
                stationId:null,
                chargingMethod:null,
                orderNumber:null,
                orderStatus:null,
                companyId:null,
                gunName:null,
                nickName:null,
                user:null,
                pageNum: 1,
                pageSize: 10,
                chargingMethod:null,
                isCompany:null,
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getList()
        this.getstationList()
        this.getgunList()
        this.getcompanyList()
        this.getrealorderstatistics()
    },
    methods: {
        reshdata(){
            this.queryParams = {
                payType:null,
                isLevel:null,
                levelId:null,
                deviceType:null,
                stationId:null,
                chargingMethod:null,
                orderNumber:null,
                orderStatus:null,
                companyId:null,
                gunName:null,
                nickName:null,
                user:null,
                pageNum: 1,
                pageSize: 10,
                isCompany:null,
            }
            this.getList()
        },
        getrealorderstatistics(){
            let that = this
            realorderstatistics(this.queryParams).then(response => {
                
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
            gunList().then(response => {
                
                that.gunlist = response.data
            })
        },
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                
                that.stationlist = response.rows
            })
        },
        //筛选
        toquery(){
            this.queryParams.pageNum = 1
            this.serloading = true
            this.getList()
            this.getrealorderstatistics()
        },
        /** 查询字典类型列表 */
        getList() {
            let that = this
        this.loading = true
        stationorderlist(this.queryParams).then(response => {
            that.tabledata=[]
            
            that.loading = false
            that.serloading = false
            that.total = response.total
            that.tabledata = response.rows
        })
        },
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getList()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getList()
        },
    }
}
</script>

<style lang="scss" scoped>
.content {

    width: 100%;
}
.datastyle{
    border: 1px solid #D4D9D7;
    padding: 10px 20px;
    box-sizing: border-box;
    .t1{
        display: block;
        font-size: 14px;
color: #333333;
    }
    .t2{
        font-weight: 500;
        display: block;
        margin-top: 10px;
font-size: 24px;
color: #333333;
    }
    .t3{
        font-weight: 500;
font-size: 12px;
color: #7E7E7E;
.t4{
    margin-left: 5px;
}
    }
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