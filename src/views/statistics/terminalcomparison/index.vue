<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">终端对比</div>
            <span class="toplable">统计数据不包含当天订单数据</span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist searchboxlist3">
                        <span>订单结算时间</span>
                        <el-date-picker v-model="dateRange" style="width: 100%;" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期" placeholder="请选择"
                            end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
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
                                <span>统计内容</span>
                                <el-select v-model="queryParams.type" placeholder="请选择" clearable>
                                    <el-option v-for="(item, index) in selday" :key="index" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </div>
                        </el-col>
                <el-col :span="8">
                    <div class="filtratebox" style="margin-top: 16px;">
                <el-button type="primary" size="small" @click="sendtime">查询</el-button>
                <el-button size="small" @click="reshdata">重置</el-button>
                <el-button size="small" @click="exportfun">导出订单</el-button>
            </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-bottom: 0px;">
            <div style="width: 100%;"><img style="width: 100%;" src="../../../assets/images/order/orderback6.png" alt=""></div>
        </div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">电站维度统计表</span>
                <span class="t2">共计{{total}}个电站 共计{{tabledatalist.length}}天 合计 {{totalPrice}} 元</span>
            </div>
            <div>
                <terminalcomparisonitem :loadingtype="loading" :tabledata="tabledata" :tabledatalist="tabledatalist"></terminalcomparisonitem>
        <div style="width: 100%; height: 10px"></div>
        <div class="pagination">
                    <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination> -->
                    <el-pagination
                    background
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :hide-on-single-page="false"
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
import { stationList,statistics_gunCompareStatistics,statistics_compareStatisticsDate} from "@/api/order/index"
import terminalcomparisonitem from '../components/terminalcomparisonitem'
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
        terminalcomparisonitem
    },
    data() {
        return {
            stationlist:[],
            selday: [{ value: 1, label: '电量' }, { value: 2, label: '电费' }, { value: 3, label: '服务费' },{ value: 4, label: '充电时长' },{ value: 5, label: '充电次数' },{ value: 6, label: '平台补贴' },{ value: 7, label: '平台扣费' }],
            seldayId:'daterange',
            dateRange: '',
            dateRange1: '',
            tabledata:[],
            tabledatalist:[],
            totalPrice:null,
            loading:false,
            total:0,
            queryParams: {
                stationId:null,
                endTime:null,
                type:null,
                startTime:null,
                time:null,
                pageNum:1,
                pageSize:10
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList()
        this.getstatistics()
    },
    methods: {
        exportfun(){
            let that = this
            this.download('/statistics/gunCompareStatistics/export', {
                ...this.queryParams
            }, `terminalcomparison_${new Date().getTime()}.xlsx`)
        },
        timetype(){
            this.dateRange = null
            this.dateRange1 = null
        },
        reshdata(){
            this.queryParams = {
                stationId:null,
                endTime:null,
                startTime:null,
                time:null,
                type:null,
                pageNum:1,
                pageSize:10
            }
            this.getstatistics()
        },
        sendtime(){
            this.getstatistics()
        },
        //获取数据
        
        getstatistics(){
            this.loading = true
            let that = this
            
            statistics_compareStatisticsDate(this.queryParams).then(response => {
                that.tabledatalist=[]
                that.tabledatalist = response.data
               
            })
            statistics_gunCompareStatistics(this.queryParams).then(response => {
                console.log(response)
                that.tabledata=[]
                console.log(response)
                that.loading = false
                that.total = response.total
                that.totalPrice = response.totalPrice
                that.tabledata = [...response.rows,response.totalList]
            })
        },
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                console.log(response)
                that.stationlist = response.rows
            })
        },
        paytimefun(val){
            console.log(val)
            if(val){
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            }else{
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
    .searchbox{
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