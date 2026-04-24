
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
                    <div class="icontitle" style="border-top: .0625rem solid #D4D9D7;padding-top: .9375rem;">
                        <img src="../../../assets/images/order/ordermap1.png" alt="">
                        <span>电站信息</span>
                    </div>
                    <el-row :gutter="10">
                        <el-col :span="8">
                            <div class="grid-content">
                                <strong>电站名称：</strong>
                                <span>{{stationName}}</span>
                             </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="grid-content">
                                <strong>归属运营商：</strong>
                                <span>{{operatorName}}</span>
                             </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="grid-content">
                                <strong>分红人数：</strong>
                                <span>{{namearr.length}}人</span>
                             </div>
                        </el-col>
                    </el-row>
                </div>
            </div>
        </div>        
        <div style="width: 100%; height: .9375rem; background-color: #f5f5f5"></div>
        
        <div style="padding:1.125rem 1.25rem;background-color: #ffffff;box-sizing: border-box;">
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
                        <template v-if="seldayId == 'daterange'">
                            <el-date-picker v-model="dateRange" style="width: 100%;" value-format="yyyy-MM-dd"
                                :type="seldayId" range-separator="-" start-placeholder="开始日期" placeholder="请选择"
                                end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
                        </template>
                        <template v-else-if="seldayId == 'monthrange'">
                            <el-date-picker v-model="dateRange" style="width: 100%;" value-format="yyyy-MM-dd"
                                :type="seldayId" range-separator="-" start-placeholder="开始月份" placeholder="请选择"
                                end-placeholder="结束月份" @change="paytimefun"></el-date-picker>
                        </template>
                        <template v-else-if="seldayId == 'year'">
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
        
        <div style="width: 100%; height: .9375rem; background-color: #f5f5f5"></div>
        <div style="padding: 1.25rem;box-sizing: border-box;padding-top: 0rem;">
            <div class="ordernum">
                <span class="t1">分润明细</span><el-tooltip 
                                 placement="top">
                                <div slot="content">各参与方收益分配的具体账目与计算依据</div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip>
                <span class="t2">
                    共计{{total}}条 订单<span>电费共计{{totalElectricity}}元</span> 订单<span>服务费共计 {{totalServiceCharge}}元</span>
                    <span v-for="(item,index) in pricearr" :key="index" style="margin-left: 12px;">{{item.name}}分红共计：{{item.price}}元</span>
                </span>
            </div>
            <div>
                <detailitem :loadingtype="loading" :tabledata="tabledata" :namearr="namearr"></detailitem>
                <div style="width: 100%; height: .625rem"></div>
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
import { profitdetail } from "@/api/order/index"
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
        detailId:null,
        stationName: '',
        operatorName: '',
        namearr:[],
        pricearr:[],
        tabledata:[
           
        ],
        totalElectricity:0,
        totalServiceCharge:0,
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
        this.detailId = id
        this.getoderdetail(id)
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
            // this.$message('执行查询接口');
            if(this.seldayId == 'daterange'){
                if(!this.dateRange){
                    this.$message.error('请选择查询日期');
                    return
                }
            }else if(this.seldayId == 'monthrange'){
                if(!this.dateRange){
                    this.$message.error('请选择查询月份');
                    return
                }
            }else if(this.seldayId == 'year'){
                if(!this.queryParams.year){
                    this.$message.error('请选择查询年份');
                    return
                }
            }
            if(this.seldayId=='daterange'){
                this.queryParams.periodId = 1
            }else if(this.seldayId=='monthrange'){
                this.queryParams.periodId = 2
            }else if(this.seldayId=='year'){
                this.queryParams.periodId = 3
            }
            this.getoderdetail()
        },
        
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getoderdetail()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getoderdetail()
        },
        reshdata(){
            this.queryParams = {               
                stationId: null,
                endTime: null,
                startTime: null,
                time: null,
                pageNum: 1,
                year:null,
                periodId:1,
                pageSize: 20
            }
            this.queryParams.year = null
            this.dateRange = null
            this.getoderdetail()
            // this.$message('执行查询重置接口');
        },
        exportfun() {
            let that = this
            this.download('/profitSharing/export', {
                ...this.queryParams,profitId:that.detailId
            }, `分润账单_${new Date().getTime()}.xlsx`)
        },
        getoderdetail(e){
            let that = this
            this.loading = true
            profitdetail({...this.queryParams,profitId:that.detailId}).then(response => {
                that.totalElectricity = response.totalElectricity
                that.totalServiceCharge = response.totalServiceCharge
                this.operatorName= response.operatorName
                this.stationName= response.stationName
                that.total = response.total
                if(response.list.length){
                    that.tabledata=[]
                that.loading = false
                that.tabledata = response.list
                    let arr  = []
                    for (let i = 1; i <= 99; i++) {
                        if (this.tabledata[0][`sharingPart${i}`]) {
                        arr.push(this.tabledata[0][`sharingPart${i}`]);
                        }
                    }
                    this.namearr = [...arr]
                    let pricearr = this.namearr.map((item,index)=>{
                        return {
                            name:item,
                            price:response[`totalDividend${index+1}`]
                        }
                    })
                    this.pricearr = pricearr
                }else{
                    this.loading = false
                    that.total = 0
                    this.tabledata = []
                    this.namearr = []
                    this.pricearr =[]
                }
            })
        },
       
    },
  };
  </script>
  
  <style lang="scss" scoped>
  .content {
    width: 100%;
    .ordertop{
        padding: .875rem;
        width: 100%;
        box-sizing: border-box;
        background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
        .orderstatus{
            padding-top: 1.875rem;
            .ordericon{
                display: flex;
                img{
                    width: 4.75rem;
                    height: 5rem;
                }
                .info{
                    margin-left: 1rem;
                    .t1{
                        font-weight: 500;
                        font-size: .75rem;
                        height: 1.75rem;
                        color: #333333;
                        line-height: 1.75rem;
                    }
                    .t2{
                        font-weight: 600;
font-size: 1.5rem;
color: #333333;
                    }
                    .t3{
                        font-weight: 500;
font-size: .75rem;
color: #333333;
margin-top: .3125rem;
                    }
                    span{
                        display: block;
                    }
                }
            }
            .orderno{
                font-weight: 600;
                font-size: 1rem;
                color: #333333;
                line-height: 4.375rem;
                border-bottom: .0625rem solid #D4D9D7;
            }
        }
    }
  }
  .ordernum {
    width: 100%;
    height: 4rem;
    line-height: 4rem;

    .t1 {
        font-weight: 500;
        font-size: 1rem;
        color: #000000;
    }

    .t2 {
        font-weight: 500;
        font-size: .875rem;
        color: #7E7E7E;
        margin-left: .75rem;
        span{
            color: #F56D1C;
        }
    }
}
  .icontitle{
    display: flex;
    align-items: center;
    margin-top: 1.25rem;
    img{
        width: 1rem;
        height: 1rem;
    }
    span{
        font-weight: 600;
        font-size: .875rem;
        color: #333333;
        margin-left: .5rem;
    }
  }
  .grid-content {
    display: flex;
    align-items: center;
    margin-top: 1.125rem;
    img{
        width: 2rem;
        height: 2rem;
    }
    strong{
        font-weight: 500;
        font-size: .875rem;
        color: #7E7E7E;
    }
    span{
        font-weight: 400;
        font-size: .875rem;
        color: #333333;
    }
    i{
        font-weight: 400;
        font-size: .875rem;
        color: #F56D1C;
        font-style: normal;
        margin-left: .3125rem;
    }
  }
  
.searchboxlist {
    display: flex;
    height: 2.125rem;
    position: relative;

    span {
        display: inline-block;
        line-height: 2.125rem;
        position: absolute;
        left: .75rem;
        top: 0rem;
        z-index: 1;
        font-weight: 500;
        font-size: .875rem;
        color: #8D8F92;
    }

    .searchbox {
        position: absolute;
        top: 0rem;
        left: 5rem;
        z-index: 10;
        width: 3.75rem;
    }

}


.searchboxlist1 {
    display: flex;
    height: 2.125rem;
    position: relative;
    // margin-bottom: 1rem;

    span {
        display: inline-block;
        line-height: 2.125rem;
        position: absolute;
        left: .75rem;
        top: 0rem;
        z-index: 1;
        font-weight: 500;
        font-size: .875rem;
        color: #8D8F92;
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
.filtratebox {
    display: flex;
    align-content: center;

    .filtratetext {
        display: flex;
        align-items: center;
        margin-left: 1.25rem;
        cursor: pointer;

        span {
            font-weight: 500;
            margin-right: .3125rem;
            font-size: .875rem;
            color: #F56D1C;
        }
    }
}
  </style>