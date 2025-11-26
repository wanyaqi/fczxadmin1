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
                        <el-date-picker v-model="queryParams.payTime" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>结束时间</span>
                        <el-date-picker v-model="queryParams.endTime" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期"></el-date-picker>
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
                    <el-row :gutter="20">
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>电站名称</span>
                                <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.charge_mode" :key="dict.value" :label="dict.label"
                                        :value="dict.value" />
                                </el-select>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>终端编号</span>
                                <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.charge_mode" :key="dict.value" :label="dict.label"
                                        :value="dict.value" />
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
                                <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.charge_mode" :key="dict.value" :label="dict.label"
                                        :value="dict.value" />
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
                                <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.charge_mode" :key="dict.value"
                                        :label="dict.label" :value="dict.value" />
                                </el-select>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>结束原因</span>
                                <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.charge_mode" :key="dict.value"
                                        :label="dict.label" :value="dict.value" />
                                </el-select>
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </el-collapse-transition>

            <div class="filtratebox">
                <el-button type="primary" size="small" @click="toquery()"  :loading="serloading">查询</el-button>
                <el-button size="small">重置</el-button>
                <el-button size="small">导出订单</el-button>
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
                        <itemllist styletype="2" title="充电电量（度）" :num="860.43" :ratio="0"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="1" title="充电次数（单）" :num="45" :ratio="-28"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="2" title="订单总金额（元）" :num="733.14" :ratio="100"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="1" title="订单总电费（元）" :num="400.52" :ratio="-28"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="2" title="订单总服务费（元）" :num="332.62" :ratio="-28"></itemllist>
                    </el-col>
                </el-row>
                
            </div>
            <div class="ordernum">
                <span class="t1">订单列表</span>
                <span class="t2">共300条信息 | 微信小程序 200条 | 蜂潮智行APP 100条 | 会员订单 100条 | 机构订单 10条</span>
            </div>
            <div>
                <div class="listboxstawm">
                    <!-- <div v-for="i in 10" :key="i" class="listboxsta"> -->
                        <orderitem :loadingtype="loading" :tabledata="tabledata"></orderitem>
                    <!-- </div> -->
                </div>
                <div style="width: 100%;height: 45px;"></div>
                <div class="pagination">
                    <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination> -->
                    <el-pagination
                    background
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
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


    import { historyList } from "@/api/order/index"
import orderitem from '../components/orderitem'
import itemllist from '../components/history/itemllist'
export default {
    name: 'realorder',
    dicts: ['charge_mode','order_day_type','deviceld_type'],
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
            dateRange: '',
            input: '',
            total: 0,
            queryParams: {
                timeType:null,
                deviceType:null,
                orderNumber:null,
                vin:null,
                carNumber:null,
                endTime:null,
                payTime:null,
                status: '1',
                nickName:null,
                user:null,
                pageNum: 1,
                pageSize: 10
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getList()
    },
    methods: {
        //筛选
        toquery(){
            this.queryParams.pageNum = 1
            this.serloading = true
            this.getList()
        },
        /** 查询字典类型列表 */
        getList() {
            let that = this
        this.loading = true
        historyList(this.queryParams).then(response => {
            that.tabledata=[]
            console.log(response)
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
    }
}
</style>