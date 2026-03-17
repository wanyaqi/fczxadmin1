<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <el-table-column label="基本信息" min-width="280">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>提现状态：</strong>
                            <span style="color: #F56D1C;margin-right: 5px;" class="actsta" v-if="scope.row.status==3100">提现中</span>
                            <span style="margin-right: 5px;" class="actsta" v-else-if="scope.row.status==3200">提现成功</span>
                            <span style="margin-right: 5px;color: red;" class="actsta" v-else-if="scope.row.status==3300">提现失败</span>
                            <span style="margin-right: 5px;" class="actsta" v-else>暂不打款</span>

                        </div>
                        <div>
                            <strong>提现时间：</strong>
                            <span>{{ scope.row.addtime?parseTime(scope.row.addtime):'-' }}</span>
                        </div>
                        <div>
                            <strong>提现单号：</strong>
                            <span>{{scope.row.orderSn}}</span>
                        </div>
                        <!-- <div>
                            <strong>充电方式：</strong>
                            <span>
                                <dict-tag :options="dict.type.charging_method" :value="scope.row.chargingMethod"/></span>
                        </div> -->
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="提现金额信息" min-width="180">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                         
                         <strong>申请提现金额：</strong>
                         <strong class="pricedw">￥</strong>
                         <span>{{scope.row.amount}}</span>
                        </div>
                        <div>
                            <strong>提现手续费：</strong>
                            <strong class="pricedw">￥</strong>
                            <span>{{scope.row.commissionAmount}}</span>
                        </div>
                        <div>
                            <strong>实到账金额：</strong>
                            <strong class="pricedw">￥</strong>
                            <span>{{scope.row.realityAmount}}</span>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="账户信息" min-width="280">

                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                        <strong>收款户名：</strong>
                        <span>{{scope.row.accountName}}</span>
                    </div>
                    <div>
                        <strong>收款卡号：</strong>
                        <span>{{scope.row.cardNo}}</span>
                    </div>
                    <div>
                        <strong>预留手机号：</strong>
                        <span>{{scope.row.phone}}</span>
                    </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="操作人"  min-width="220">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>申请账号：</strong>
                            <strong style="color: #333333;">{{scope.row.user}}</strong>
                            <span style="color: #F56D1C;margin-left: 5px;">主账号</span>
                        </div>
                        <div style="height: 56px;"></div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="回执单" width="100">
                <template slot-scope="scope">
                    <span class="btnstyle" v-if="scope.row.receipt">
                    <el-image 
    style="width: 80px; height: 80px"
    :src="scope.row.receipt" 
    fit="cover"
    :preview-src-list="[scope.row.receipt]">
  </el-image>
                    <!-- <img src="../../../assets/logo/logo96.png" alt="" fit> -->
                </span>
                <span v-else>-</span>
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