
<template>
    <div class="content">
        <div class="ordertop">
            <div class="orderstatus">
                <div class="ordericon" >
                    <img src="../../../assets/images/order/ordertype1.png" alt="">
                    <div class="info">
                        <div class="t1">01订单结算-----------02服务费到账-----------03按比例分红-----------04分红完成</div>
                        <span class="t2">分润汇总信息</span>
                        <span class="t3">针对所有用户充电订单实收服务费金额</span>
                    </div>
                </div>
                <div>
                    <div class="icontitle" style="border-top: 1px solid #D4D9D7;padding-top: 15px;">
                        <img src="../../../assets/images/order/ordermap1.png" alt="">
                        <span>电站信息</span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :span="8">
                            <div class="grid-content">
                                <strong>电站名称：</strong>
                                <span>蜂潮智行-即刻行【掌合天下】</span>
                             </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="grid-content">
                                <strong>归属运营商：</strong>
                                <span>山西即刻行新能源科技有限公司</span>
                             </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="grid-content">
                                <strong>分红人数：</strong>
                                <span>2人</span>
                             </div>
                        </el-col>
                    </el-row>
                </div>
            </div>
        </div>        
        <div style="width: 100%; height: 15px; background-color: #f5f5f5"></div>
        
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist searchboxlist2">
                        <span>选择时间</span>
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
                            <el-date-picker v-model="queryParams.year" style="width: 100%;" value-format="yyyy-MM-dd"
                                :type="seldayId" placeholder="请选择查询年份"></el-date-picker>
                        </template>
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
        
        <div style="width: 100%; height: 15px; background-color: #f5f5f5"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">分润明细</span><el-tooltip 
                                 placement="top">
                                <div slot="content">分润明细说明规则</div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip>
                <span class="t2">
                    共计3条 订单<span>电费共计600.00元</span> 订单<span>服务费共计 300.00元 王总分红共计：210.00元 李总分红共计：90.00元</span>
                </span>
            </div>
            <div>
                <detailitem :loadingtype="loading" :tabledata="tabledata"></detailitem>
                <div style="width: 100%; height: 10px"></div>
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
    </div>
  </template>
  
  <script>
import { chargeOrderDetail } from "@/api/order/index"
import detailitem from '../components/detailitem'

  export default {
    name: "realorder",
    dicts: ["charge_mode"],
    components: {
        detailitem
    },
    data() {
      return {
        orderdetail:{},
        loading:false,
        tabledata:[
            {
                date:'2022-01-01',
                data1:'70%',
                data2:'100',
                data4:'100.00',
                data5:'70.00',
                data3:'100.00',
                data6:'30%',
                data7:'70.00',
                data8:'100.00',
                data9:'200.00',
                data10:'30.00',
            }
        ],
        total:1,
        dateRange:'',        
        selday: [{ value: 'daterange', label: '日' }, { value: 'monthrange', label: '月' }, { value: 'year', label: '年' },],
            seldayId: 'daterange',
        queryParams: {
                stationId: null,
                endTime: null,
                startTime: null,
                time: null,
                pageNum: 1,
                year:null,
                periodId:1,
                pageSize: 20
            }
      };
    },
    computed: {},
    mounted() {
        let id = this.$route.params&&this.$route.params.id
        // this.getoderdetail(id)
        // chargeOrderDetail
    },
    methods: {
        
        timetype() {
            this.dateRange = null
            this.queryParams.year = null
        },
        getstatistics(){

            this.$message('执行查询接口');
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
        sendtime() {
            this.$message('执行查询接口');
            // this.getstatistics()
        },
        
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getstatistics()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getstatistics()
        },
        reshdata(){
            this.queryParams = {
                stationId: null,
                endTime: null,
                startTime: null,
                time: null,
                pageNum: 1,
                pageSize: 20
            }
            this.queryParams.year = null
            this.dateRange = null
            
            this.$message('执行查询重置接口');
        },
        exportfun() {
            let that = this
            
            this.$message('执行导出订单接口');
            return
            this.download('/statistics/periodStatistics/export', {
                ...this.queryParams
            }, `时期统计_${new Date().getTime()}.xlsx`)
        },
        getoderdetail(e){
            let that = this
            chargeOrderDetail({chargeOrderId:e}).then(response => {
                
                this.orderdetail = response.data
                this.datatime = response.data.time
                this.data1 = response.data.xuQiuVoltage
                this.data2 = response.data.shiJiVoltage
                this.data3 = response.data.xuQiuCurrent
                this.data4 = response.data.shiJiCurrent
                this.data5 = response.data.temperature
                this.data6 = response.data.soc
            })
        },
    },
  };
  </script>
  
  <style lang="scss" scoped>
  .content {
    width: 100%;
    .ordertop{
        padding: 14px;
        width: 100%;
        box-sizing: border-box;
        background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
        .orderstatus{
            padding-top: 30px;
            .ordericon{
                display: flex;
                img{
                    width: 76px;
                    height: 80px;
                }
                .info{
                    margin-left: 16px;
                    .t1{
                        font-weight: 500;
                        font-size: 12px;
                        height: 28px;
                        color: #333333;
                        line-height: 28px;
                    }
                    .t2{
                        font-weight: 600;
font-size: 24px;
color: #333333;
                    }
                    .t3{
                        font-weight: 500;
font-size: 12px;
color: #333333;
margin-top: 5px;
                    }
                    span{
                        display: block;
                    }
                }
            }
            .orderno{
                font-weight: 600;
                font-size: 16px;
                color: #333333;
                line-height: 70px;
                border-bottom: 1px solid #D4D9D7;
            }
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
        span{
            color: #F56D1C;
        }
    }
}
  .icontitle{
    display: flex;
    align-items: center;
    margin-top: 20px;
    img{
        width: 16px;
        height: 16px;
    }
    span{
        font-weight: 600;
        font-size: 14px;
        color: #333333;
        margin-left: 8px;
    }
  }
  .grid-content {
    display: flex;
    align-items: center;
    margin-top: 18px;
    img{
        width: 32px;
        height: 32px;
    }
    strong{
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
    }
    span{
        font-weight: 400;
        font-size: 14px;
        color: #333333;
    }
    i{
        font-weight: 400;
        font-size: 14px;
        color: #F56D1C;
        font-style: normal;
        margin-left: 5px;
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
  </style>