<template>
    <div class="content tablestyle" style="width: 100%;">
        <!-- {{ tabledata }} -->
        <el-table  v-loading="loadingtype" :data.sync="tabledata" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <el-table-column  prop="addtime" label="流水时间"  width="180"> 
                <template slot-scope="scope">
                    <span>{{ scope.row.settlementTime?parseTime(scope.row.settlementTime):'-' }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="chargeOrderSn" label="订单单号" width="220"> </el-table-column>
            <el-table-column prop="payMode" label="支付方式">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.pay_mode" :value="scope.row.payMode"/>
                </template> 
            </el-table-column>
            <el-table-column prop="status" label="结算状态" width="130">
                <template slot-scope="scope">
                    <span v-if="scope.row.status==4100">待结算</span>
                    <span v-else-if="scope.row.status==4110">结算中</span>
                    <span v-else-if="scope.row.status==4120">已完成</span>
                    <span v-else-if="scope.row.status==4150">结算异常</span>
                    <span v-else>未知</span>
                </template> </el-table-column>
            <el-table-column prop="settlementTime" label="结算完成时间" width="180">
                <template slot-scope="scope">
                    <span>{{ scope.row.settlementTime?parseTime(scope.row.settlementTime):'-' }}</span>
                </template> </el-table-column>
            <!-- <el-table-column prop="orderType" label="流水状态" width="80">
                <template slot-scope="scope">
                    <span v-if="scope.row.orderType==3100">充电流水</span>
                    <span v-else-if="scope.row.orderType==3200">充电结算</span>
                    <span v-else>未知</span>
                </template> </el-table-column> -->
            <el-table-column prop="stationName" label="电站名称" width="220"> </el-table-column>
            <el-table-column prop="gunCode" label="枪编号" width="240"> </el-table-column>
            <el-table-column label="订单原价" style="text-align: center;" align="center">
                <el-table-column prop="chargeTotalPrice" label="订单总额" width="80"> </el-table-column>
                <el-table-column prop="originalCostElectricity" label="电费原价" width="80"> </el-table-column>
                <el-table-column prop="originalCostService" label="服务费原价" width="100"></el-table-column>
            </el-table-column>
            <el-table-column label="蜂潮智行平台活动优惠" align="center">
                <el-table-column prop="platDiscountAmount" label="平台卡券" width="80"> </el-table-column>
                <el-table-column prop="integralAmount" label="米豆支付" width="80"> </el-table-column>
                <el-table-column prop="levelRateAmount" label="会员折扣" width="80"> </el-table-column>
            </el-table-column>
            <el-table-column label="运营商活动" align="center">
                <el-table-column prop="merchantDeductionAmount" label="运营商卡券" width="120">  </el-table-column>
                <el-table-column prop="merchantDiscountAmount" label="运营商折扣" width="120"> 
                  
                </el-table-column>
            </el-table-column>
            <el-table-column label="运营商应收" align="center">
                <el-table-column prop="merchantReceivableAmount" label="应收金额" width="80"> 
                </el-table-column>
                <el-table-column prop="merchantReceivableElectricityAmount" label="应收电费" width="80"> </el-table-column>
                <el-table-column prop="merchantReceivableServiceAmount" label="应收服务费" width="100"> </el-table-column>
            </el-table-column>
            <!-- <el-table-column prop="stationName" label="充电场站" width="220"> </el-table-column> -->
            <!-- <el-table-column prop="settleSource" label="订单来源" width="160">
                <template slot-scope="scope">
                    <span v-if="scope.row.settleSource==6100">充电收入</span>
                    <span v-else>其他</span>
                </template> </el-table-column> -->
            <!-- <el-table-column prop="merchantReceivableAmount" label="运营商应收金额（元）" width="170"> </el-table-column>
            <el-table-column prop="platformSubsidyAmount" label="平台营销补贴（元）" width="150"> </el-table-column>
            <el-table-column  prop="sharingType" label="分润方式"  width="120">
                <template>
                    <span>-</span>
                </template> </el-table-column> -->
            <!-- <el-table-column prop="shareAmount" label="分润" width="80"> </el-table-column> -->
            <el-table-column prop="saasAmount" label="sass服务费" width="100">
                <template slot="header">
       <span>sass服务费</span>
       <el-tooltip 
                                 placement="top">
                                <div slot="content">充电订单服务费的6%</div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip>
      </template>
     </el-table-column>
            <el-table-column prop="commissionAmount" label="三方支付手续费" width="140"> </el-table-column>
            <el-table-column prop="taxAmount" label="订单税费" width="100"> </el-table-column>
            <el-table-column prop="otherReferralAmount" label="三方引流抽成" width="120"> </el-table-column>
            <el-table-column label="运营商实收" align="center">
                <el-table-column prop="settlementCostElectricityAmount" label="实收电费" width="80"> 
                </el-table-column>
                <el-table-column prop="settlementCostServiceAmount" label="实收服务费" width="100"> 
                </el-table-column>
                <el-table-column prop="settlementTotalPrice" label="实收金额" width="80"> 
                    <template slot-scope="scope">
                        <span style="color: #F56D1C;">{{ scope.row.settlementTotalPrice }}</span>
                    </template>
                </el-table-column>
            </el-table-column>
            <el-table-column prop="saasAmount" label="结算金额" width="100">
                <template slot="header">
       <span>结算金额</span>
       <el-tooltip 
                                 placement="top">
                                <div slot="content">实收金额-三方支付手续</div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip>
      </template>
     </el-table-column>
            <!-- <el-table-column prop="name16" label="其他"><template>
                    <span>-</span>
                </template> </el-table-column>
            <el-table-column prop="settlementCostElectricityAmount" label="应清分电费" width="120"> </el-table-column>
            <el-table-column prop="settlementCostServiceAmount" label="应清分服务费" width="120"> </el-table-column>
            <el-table-column prop="merchantReceivableAmount" label="应清分金额"  width="120"> </el-table-column>
            <el-table-column prop="expectSettlementTime" label="订单结算时间"  width="180"> 
                <template slot-scope="scope">
                    <span>{{ scope.row.expectSettlementTime?parseTime(scope.row.expectSettlementTime):'-' }}</span>
                </template> 
            </el-table-column>
            <el-table-column prop="chargeOrderSn" label="关联清分单号" width="200"> </el-table-column>
            <el-table-column prop="expectSettlementTime" label="清分时间"  width="180"> 
                <template slot-scope="scope">
                    <span>{{ scope.row.expectSettlementTime?parseTime(scope.row.expectSettlementTime):'-' }}</span>
                </template> 
            </el-table-column> -->
        </el-table>
       
    </div>
</template>

<script>

export default {
    name: 'realorder',
    dicts: ['pay_mode',],
    data() {
        return {
            tableAotoHeight:0,
            toopstyle: { color: 'red' },
            url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
            srcList: [
          'https://fuss10.elemecdn.com/8/27/f01c15bb73e1ef3793e64e6b7bbccjpeg.jpeg',
          'https://fuss10.elemecdn.com/1/8e/aeffeb4de74e2fde4bd74fc7b4486jpeg.jpeg'
        ]
        }
    },
    computed: {

    },
    props: {
        loadingtype: {
            type: Boolean,
            default: false
        },
        type: {
            type: String,
            default: '2'
        },
        tabledata: {
            default: []
        }
    },
    mounted() {
        this.$nextTick(() => {
            
            var windowHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
            this.tableAotoHeight = windowHeight - 206
        },100)
    },
    methods: {
        
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
        let rowBackground = {};
        rowBackground.background = "#f5f5f5";
        if(columnIndex != 20){
            rowBackground.borderRight = "1px solid #EBEEF5";
        }
        return rowBackground;
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    box-sizing: border-box;
    border: 1px solid #EBEEF5;
    border-bottom: 0px;
    border-radius: 4px;
    overflow: hidden;
}
.listflexbox {
    >div {
        display: flex;
        width: 100%;
        align-items: center;

        strong {
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
            line-height: 28px;
        }

        span {
            font-weight: 500;
            font-size: 14px;
            line-height: 28px;
            color: #333333;
            flex: 1;
            overflow: hidden;
            /*超出部分隐藏*/
            white-space: nowrap;
            /*不换行*/
            text-overflow: ellipsis;
            /*超出部分文字以...显示*/
        }

        .pricedw{
            color: #F56D1C;
        }
        .actsta {
            flex-grow: 0;
            /* 不允许增长 */
            flex-shrink: 0;
            /* 不允许缩小 */
            flex-basis: auto;
            /* 使用默认的基础大小 */

        }
    }
}

.btnstyle {
    font-size: 14px;
    color: #F56D1C;
    cursor: pointer;
img{
    width: 80px;
    height: 80px;
}
}
</style>