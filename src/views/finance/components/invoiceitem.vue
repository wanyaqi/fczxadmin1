<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table v-loading="loadingtype" :data.sync="tabledata" :max-height="tableAotoHeight" style="width: 100%"
            highlight-current-row :header-cell-style="tableRowClassName">
            <el-table-column prop="addtime" label="申请信息" min-width="310">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>开票状态：</strong>
                            <span v-if="scope.row.status == 0" style="color: #F56D1C;margin-right: 5px;"
                                class="actsta">待开票</span>
                            <span v-else-if="scope.row.status == 1" style="color: #333333;margin-right: 5px;"
                                class="actsta">已开票</span>
                            <span v-else-if="scope.row.status == 2" style="color: red;margin-right: 5px;"
                                class="actsta">拒绝开票</span>
                            <span v-else-if="scope.row.status == 3" style="color: red;margin-right: 5px;"
                                class="actsta">申请退票</span>
                            <span v-else-if="scope.row.status == 4" style="color: red;margin-right: 5px;"
                                class="actsta">已退票</span>
                            <span v-else-if="scope.row.status == 5" style="color: red;margin-right: 5px;"
                                class="actsta">取消开票</span>
                        </div>
                        <div>
                            <strong>申请时间：</strong>
                            <span>{{ scope.row.addtime ? parseTime(scope.row.addtime) : '-' }}</span>
                        </div>
                        <div>
                            <strong>申请账号：</strong>
                            <span>{{ scope.row.user || '-' }}</span>
                        </div>
                        <div>
                            <strong>用户昵称：</strong>
                            <strong style="color: #333333;">{{ scope.row.nickname|| '-' }}</strong>
                            <!-- <img @click="copyText(scope.row.serialNo)" src="../../../assets/images/order/codecopy.png" alt=""> -->
                        </div>
                        <div style="height: 28px;">
                        </div>
                        <!-- <div>
                            <strong>电站名称：</strong>
                            <span>{{ scope.row.stationName }}</span>
                        </div> -->
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="status" label="抬头信息" min-width="280">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>发票类型：</strong>
                            <strong style="color: #333333;">{{ scope.row.invoiceType == 0 ? '增值税普通发票' : '增值税专用发票' }}</strong>
                            <img @click="copyText(scope.row.invoiceType == 0 ? '增值税普通发票' : '增值税专用发票')" src="../../../assets/images/order/codecopy.png" alt="">
                        </div>
                        <div>
                            <strong>发票抬头：</strong>
                            <span>{{ scope.row.titleName  || '-'}}</span>
                        </div>
                        <div>
                            <strong>企业税号：</strong>
                            <span>{{ scope.row.taxId  || '-'}}</span>
                        </div>
                        <div>
                            <strong>开户行名称：</strong>
                            <span>{{ scope.row.bank  || '-'}}</span>
                        </div>
                        <div style="height: 28px;">
                        </div>
                    </div>
                </template> </el-table-column>
            <el-table-column prop="settlementTime" label="开票金额" min-width="280">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>开票电量(度)：</strong>
                            <span>{{ scope.row.degree  || '-'}}</span>
                        </div>
                        <div>
                            <strong>电费(元)：</strong>
                            <span>{{ scope.row.electricityAmount || '-' }}</span>
                        </div>
                        <div>
                            <strong>服务费(元)：</strong>
                            <span>{{ scope.row.serviceAmount  || '-'}}</span>
                        </div>
                        <div>
                            <strong>开票总额(元)：</strong>
                            <span>{{ scope.row.amount  || '-'}}</span>
                        </div>
                        <div>
                            <strong>税费(元)：</strong>
                            <span>{{ scope.row.totalNumber  || '-'}}</span>
                        </div>
                    </div>
                </template> </el-table-column>
            <el-table-column prop="orderType" label="收件信息" min-width="280">
                <template slot-scope="scope">
                    <div class="listflexbox">
                        <div>
                            <strong>开票主体：</strong>
                            <span>{{ scope.row.merchantName  || '-'}}</span>
                        </div>
                        <div>
                            <strong>领取方式：</strong>
                            <span>电子邮箱</span>
                        </div>
                        <div>
                            <strong>电子邮箱：</strong>
                            <strong style="color: #333333;">{{ scope.row.email  || '-'}}</strong>
                            <img @click="copyText(scope.row.email)" src="../../../assets/images/order/codecopy.png" alt="">
                        </div>
                        <div>
                            <strong>收件电话：</strong>
                            <span>{{ scope.row.phone  || '-'}}</span>
                        </div>
                        <div style="height: 28px;">
                        </div>
                    </div>
                </template> </el-table-column>

            <el-table-column fixed="right" label="操作" width="100">
                <template slot-scope="scope">
                    <el-button :disabled="scope.row.status !== 0" @click.native.prevent="deleteRow(scope.row)" type="text" size="small">
                        开具发票
                    </el-button>
                </template>
            </el-table-column>
        </el-table>

    </div>
</template>

<script>

export default {
    name: 'realorder',
    dicts: ['charging_method', 'merchant_type', 'pay_mode', 'deviceld_type', 'charge_newend'],
    data() {
        return {
            tableAotoHeight: 0,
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
        }, 100)
    },
    methods: {
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
            let rowBackground = {};
            rowBackground.background = "#f5f5f5";
            if (columnIndex != 5) {
                rowBackground.borderRight = "1px solid #EBEEF5";
            }
            return rowBackground;
        },
        deleteRow(e){
            this.$emit('openInvoice', e);

        },
        async copyText(text) {
            try {
                await navigator.clipboard.writeText(text);
                this.$modal.msgSuccess("复制成功");
            } catch (err) {
                this.$modal.msgError("复制失败");
            }
        }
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

        .pricedw {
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

    img {
        width: 80px;
        height: 80px;
    }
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

        img {
            width: 14px;
            margin-left: 5px;
            height: 14px;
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

        .pricedw {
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
}
</style>
