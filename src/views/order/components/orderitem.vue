<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <el-table-column label="订单信息" width="290">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div v-if="type != 1">
                            <strong>结束原因：</strong>
                            <!-- <strong v-if="scope.row.endReason" style="color: #F56D1C;"><dict-tag :options="dict.type.charge_newend" :value="scope.row.endReason"/></strong> -->
                            <!-- <strong v-if="scope.row.endReason" style="color: #F56D1C;"><dict-tag :options="dict.type.charge_newend" :value="scope.row.endReason"/></strong> -->
                            <strong style="color: #F56D1C;">{{scope.row.endReasonName}}</strong>
                             <!-- {{ dict.type.charge_end }} -->
                            <!-- <dict-tag :options="dict.type.charge_end" :value="scope.row.endReason"/> -->
                            <!-- <span style="color: red;margin-right: 5px;" class="actsta"></span> -->
                            <!-- <el-tooltip class="item" popper-class="listtooltip" :toopstyle="toopstyle" v-if="scope.row.endReason"
                                 placement="top" effect="light">
                                <div slot="content"><dict-tag :options="dict.type.charge_newend" :value="scope.row.endReason"/></div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip> -->

                        </div>
                        <div v-else>
                            <strong>订单状态：</strong>
                            <strong v-if="scope.row.endReason" style="color: #F56D1C;"><dict-tag :options="dict.type.charge_newend" :value="scope.row.endReason"/></strong>
                            <strong v-else style="color: #F56D1C;">进行中</strong>
                             <!-- {{ dict.type.charge_end }} -->
                            <!-- <dict-tag :options="dict.type.charge_end" :value="scope.row.endReason"/> -->
                            <span style="color: red;margin-right: 5px;" class="actsta"></span>
                            <el-tooltip class="item" popper-class="listtooltip" :toopstyle="toopstyle" v-if="scope.row.endReason"
                                 placement="top" effect="light">
                                <div slot="content"><dict-tag :options="dict.type.charge_newend" :value="scope.row.endReason"/></div>
                                <i class="el-icon-question" style="color: #F56D1C;"></i>
                            </el-tooltip>

                        </div>
                        <div>
                            <strong>充电单号：</strong>
                            <span>{{scope.row.orderNumber}}</span>
                        </div>
                        <div>
                            <strong>登录账号：</strong>
                            <span>{{scope.row.user}}</span>
                        </div>
                        <div>
                            <strong>充电方式：</strong>
                            <span>
                                <dict-tag :options="dict.type.charging_method" :value="scope.row.chargingMethod"/></span>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="电站信息" min-width="300">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>电站名称：</strong>
                            <span>{{scope.row.stationName}}</span>
                        </div>
                        <div>
                            <strong>运营商：</strong>
                            <span>{{scope.row.merchantName}}</span>
                        </div>
                        <div>
                            <strong>终端名称：</strong>
                            <span>{{scope.row.gunName}}</span>
                        </div>
                        <div>
                            <strong>设备类型：</strong>
                            <span><dict-tag :options="dict.type.deviceld_type" :value="scope.row.deviceId"/></span>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="用户信息" width="320">

                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>企业名称：</strong>
                            <span>{{scope.row.companyName&&scope.row.companyId?scope.row.companyName:'-'}}</span>
                        </div>
                        <div>
                            <strong>用户昵称：</strong>
                            <strong style="color: #333333;">{{scope.row.nickName?scope.row.nickName:'-'}}</strong>
                            <span v-if="scope.row.companyId>0" style="color: #F56D1C;margin-left: 5px;">机构</span>
                            <span v-else-if="scope.row.level!=0" style="color: #F56D1C;margin-left: 5px;">VIP {{scope.row.level}}</span>
                        </div>
                        <div>
                            <strong>车牌号：</strong>
                            <span>{{scope.row.licensePlate?scope.row.licensePlate:'-'}}</span>
                        </div>
                        <div>
                            <strong>VIN码：</strong>
                            <span>-</span>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="充电信息" width="280">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>充电已充：</strong>
                            <span>{{scope.row.durationMinute}}分钟</span>
                        </div>
                        <div>
                            <strong>起始SOC：</strong>
                            <span>{{scope.row.startSoc}}%</span>
                        </div>
                        <div>
                            <strong>{{ type != 1 ? '结束SOC：' : '当前SOC：'}}</strong>
                            <span>{{scope.row.endSoc}}%</span>
                        </div>
                        <div>
                            <strong>开始充电：</strong>
                            <span>{{ scope.row.startTime?parseTime(scope.row.startTime):'-' }}</span>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="结算信息" width="300">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>订单金额：</strong>
                            <span>{{scope.row.chargePrice}}元</span>
                        </div>
                        <div>
                            <strong>订单折扣：</strong>
                            <span>{{ scope.row.rvalue?scope.row.rvalue==100?'无折扣':scope.row.rvalue/10+'折':'-' }}</span>
                        </div>
                        <div>
                            <strong>支付时间：</strong>
                            <span>{{ scope.row.payTime?parseTime(scope.row.payTime):'-' }}</span>
                        </div>
                        <div>
                            <strong>支付方式：</strong>
                            <span>
                                <dict-tag :options="dict.type.pay_mode" :value="scope.row.payMode"/>
                                
                            </span>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="详情" width="100">
                <template slot-scope="scope">
                    <el-button @click="topage(scope.row)" type="text" size="small">订单详情</el-button>
                </template>
            </el-table-column>
        </el-table>
       
    </div>
</template>

<script>

export default {
    name: 'realorder',
    dicts: ['charging_method','merchant_type','pay_mode','deviceld_type','charge_newend'],
    data() {
        return {
            tableAotoHeight:0,
            toopstyle: { color: 'red' },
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
        topage(data){
            if(this.type != 1){
                this.$router.push({ path: "/order/order-data/detail/"+data.chargeOrderId });
            }else{
                this.$router.push({ path: "/order/order-realorder/detail/"+data.chargeOrderId });
            }
        },
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
        let rowBackground = {};
        rowBackground.background = "#f5f5f5";
        if(columnIndex != 5){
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
}
</style>