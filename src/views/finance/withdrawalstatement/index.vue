<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">提现账单</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0px;">
            <el-row :gutter="10">
                <el-col  :xs="24" :sm="12" :md="8" :lg="8">
                    <div class="cpmpaninfo">
                        <div style="width: 100%;">
                            <span class="t1">主体名称</span>
                            <span class="t2">{{staticsData.merchantName}}</span>
                            <span class="t3">ID：{{staticsData.merchantId}}</span>
                        </div>
                    </div>
                </el-col>
                <el-col  :xs="24" :sm="12" :md="8" :lg="8">              
                    <div class="cpmpaninfo">
                       <div>
                        <span class="t1" style="color: #F56D1C;">已提现(元)</span>
                        <span class="t2">{{staticsData.withdrawalAmount}}</span>
                        <span class="t3">到账金额</span>
                       </div>
                       <div>
                        <span class="t1"></span>
                        <span class="t2">{{staticsData.withdrawalCommission}}</span>
                        <span class="t3">手续费</span>
                       </div>
                    </div>
                </el-col>
                <el-col  :xs="24" :sm="12" :md="8" :lg="8">
                    <div class="cpmpaninfo" style="border-right: 0px;">
                       <div>
                        <span class="t1" style="color: #03BF8F;">提现中(元)</span>
                        <span class="t2">{{staticsData.withdrawingAmount}}</span>
                        <span class="t3">应到卡金额</span>
                       </div>
                       <div>
                        <span class="t1"></span>
                        <span class="t2">{{staticsData.withdrawingCommission}}</span>
                        <span class="t3">手续费</span>
                       </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>提现日期</span>
                        <el-date-picker v-model="queryParams.txtime" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="timefun"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>提现单号</span>
                        <el-input v-model="queryParams.orderNumber" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>提现状态</span>
                        <el-select v-model="queryParams.withdrawType" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.withdraw_status" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
            </el-row>
            

            <div class="filtratebox">
                <el-button type="primary" size="small" @click="getlist">查询</el-button>
                <el-button size="small" @click="reshdata">重置</el-button>
                <el-button size="small" @click="exportfun">导出订单</el-button>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">订单列表</span>
                <span class="t2">共{{staticsData.totalNum}}条信息 | 提现成功 {{staticsData.withdrawalNum}}条 | 提现中 {{staticsData.withdrawingNum}}条 </span>
            </div>
            <div>
                <div class="listboxstawm">
                    
                    <orderitem :loadingtype="loading" :tabledata="tabledata"></orderitem>
                    <!-- <div v-for="i in 10" :key="i" class="listboxsta">
                    </div> -->
                </div>
                <div style="width: 100%;height: 10px;"></div>
                <div class="pagination">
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

import orderitem from '../components/orderitem'
import { withdrawStatics,withdrawlist } from "@/api/order/index"

export default {
    name: 'realorder',
    dicts: ['withdraw_status'],
    components: {
        orderitem,
        // itemllist
    },
    data() {
        return {
            show3: false,
            dateRange: '',    
            total:0,        
            loading: false,
            staticsData:{},
            tabledata:[],
            input: '',
            queryParams: {
                orderNumber: null,
                pageNum: 1,
                pageSize: 10,
                endTime: null,
                txtime: null,
                withdrawType:null,
                startTime: null,
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstatics()
        this.getlist()
    },
    methods: {
        
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getlist()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getlist()
        },
        reshdata(){
            this.queryParams = {
                orderNumber: null,
                endTime: null,
                pageNum: 1,
                pageSize: 10,
                txtime: null,
                withdrawType:null,
                startTime: null,
            }
            this.getlist()
        },
        
        exportfun(){
            let that = this
            this.download('/withdraw/export', {
                ...this.queryParams
            }, `withdrawalstatement_${new Date().getTime()}.xlsx`)
        },
        //获取列表
        
        getlist(){
            let that = this
            withdrawlist(this.queryParams).then(response => {
                that.tabledata=[]
                console.log(response)
                that.loading = false
                that.serloading = false
                that.total = response.total
                that.tabledata = response.rows
            })
        },
        getstatics(){
            let that = this
            withdrawStatics(this.queryParams).then(response => {
                console.log(response)
                this.staticsData = response.data
            })
        },
        
        timefun(val){
            console.log(val)
            if(val){
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            }else{
                this.queryParams.startTime = null
                this.queryParams.endTime = null
            }
        },
        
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
.cpmpaninfo{
    border-right: 1px solid #f6f5f5;
    width: 100%;
    display: flex;
    margin-bottom: 20px;
    div{
        width: 50%;
    }
    span{
        display: block;
       width: 100%;
       overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
    }
    .t1{
            font-weight: 500;
font-size: 14px;
color: #333333;
height: 22px;
line-height: 22px;
        }
        .t2{
            font-weight: 500;
font-size: 24px;
color: #333333;
line-height: 50px;
        }
        .t3{
            font-weight: 500;
font-size: 12px;
color: #7E7E7E;
        }
}
.topheader {
    height: 52px;
    position: sticky;
    background: #ffffff;
    top: 0px;
    z-index: 1;
    .linerig{
    display: flex;
    height: 100%;
    width: 100%;
    align-items: center;    
    .t1{
        display: block;
        line-height: 42px;
        font-weight: 500;
        font-size: 14px;
        color: #000000;
        }
        .t2{
            width: 1px;
            height: 16px;
            display: block;
            background: #C2C3C5;
            margin-left: auto;
        }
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
            background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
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