
<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">电站统计</div>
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
                    <div class="searchboxlist searchboxlist2">
                        <span>日期查询</span>
                        <div class="searchbox">
                            <el-select v-model="seldayId" placeholder="请选择" width="60">
                                    <el-option v-for="(item,index) in selday" :key="index" :label="item.label"
                                        :value="item.value" @change="timetype" />
                                </el-select>
                        </div>
                        <template v-if="seldayId != 'year'">
                            <el-date-picker v-model="dateRange" style="width: 100%;" value-format="yyyy-MM-dd"
                            :type="seldayId" range-separator="-" start-placeholder="开始日期" placeholder="请选择"
                            end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
                        </template>
                        <template v-if="seldayId == 'year'">
                            <el-date-picker v-model="dateRange1" style="width: 100%;" value-format="yyyy-MM-dd"
                            :type="seldayId"  placeholder="请选择查询年份"></el-date-picker>
                        </template>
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
                    <div class="filtratebox">
                <el-button type="primary" size="small" @click="sendtime">查询</el-button>
                <el-button size="small" @click="reshdata">重置</el-button>
                <el-button size="small" @click="exportfun">导出订单</el-button>
            </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <!-- <div style="padding: 20px;box-sizing: border-box;padding-bottom: 0px;">
            <div style="width: 100%;"><img style="width: 100%;" src="../../../assets/images/order/orderback2.png" alt=""></div>
        </div> -->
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
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">订单结算记录</span>
                <span class="t2">共{{total}}条信息 运营商应收合计 {{totalPrice}} 元</span>
            </div>
            <div>
                <powerstationitem :loadingtype="loading" :tabledata="tabledata"></powerstationitem>
        <div style="width: 100%; height: 10px"></div>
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
import { stationList,statistics_stationStatistics,busheader} from "@/api/order/index"
import powerstationitem from '../components/powerstationitem'
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
        powerstationitem
    },
    data() {
        return {
            stationlist:[],
            selday:[{value:'daterange',label:'日'},{value:'monthrange',label:'月'},{value:'year',label:'年'},],
            seldayId:'daterange',
            dateRange: '',
            dateRange1: '',
            tabledata:[],
            totalPrice:null,
            loading:false,
            total:0,
            topview:{},
            queryParams: {
                stationId:null,
                endTime:null,
                periodId:null,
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
        this.getbusheader()
    },
    methods: {
        //获取经营头部数据        
        getbusheader() {
                let that = this
                if(this.seldayId=='daterange'){
                    this.queryParams.periodId = 1
                }else if(this.seldayId=='monthrange'){
                    this.queryParams.periodId = 2
                }else if(this.seldayId=='year'){
                    this.queryParams.periodId = 3
                }
                busheader(this.queryParams).then(response => {

                    this.topview = response.data
                })
            },
        timetype(){
            this.dateRange = null
            this.dateRange1 = null
        },
        
        exportfun(){
            let that = this
            this.download('/statistics/stationStatistics/export', {
                ...this.queryParams
            }, `电站统计_${new Date().getTime()}.xlsx`)
        },
        reshdata(){
            this.queryParams = {
                stationId:null,
                endTime:null,
                startTime:null,
                time:null,
                pageNum:1,
                pageSize:10
            }
            this.dateRange = null
            this.dateRange1 = null
            this.getstatistics()
            this.getbusheader()
        },
        sendtime(){
            this.getstatistics()            
            this.getbusheader()
        },
        //获取数据
        
        getstatistics(){
            this.loading = true
            let that = this
            if(this.seldayId=='daterange'){
                this.queryParams.periodId = 1
            }else if(this.seldayId=='monthrange'){
                this.queryParams.periodId = 2
            }else if(this.seldayId=='year'){
                this.queryParams.periodId = 3
            }
            statistics_stationStatistics(this.queryParams).then(response => {
                
                that.tabledata=[]
                
                that.loading = false
                that.total = response.total
                that.totalPrice = response.totalPrice
                that.tabledata = response.rows
            })
        },
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                
                that.stationlist = response.rows
            })
        },
        paytimefun(val){
            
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
</style>