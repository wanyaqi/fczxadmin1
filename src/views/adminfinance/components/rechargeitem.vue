<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table v-loading="loadingtype" :data="tabledata" :max-height="tableAotoHeight" style="width: 100%"
            highlight-current-row :header-cell-style="tableRowClassName">
            <el-table-column prop="gunName" label="用户ID" width="80">
                <template slot-scope="scope">
                    <span>0001</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationName" label="用户昵称">
                <template slot-scope="scope">
                    <span>蜂潮智行_2A8MH</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="手机号码">
                <template slot-scope="scope">
                    <span>17732229087</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="交易类型">
                <template slot-scope="scope">
                    <span>后台充值</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="收款金额">
                <template slot-scope="scope">
                    <span>100.00</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="赠送金额">
                <template slot-scope="scope">
                    <span>100.00</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="赠送米豆">
                <template slot-scope="scope">
                    <span>100</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="操作员">
                <template slot-scope="scope">
                    <span>张三</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="缴费时间">
                <template slot-scope="scope">
                    <span>2026年5月9日15:30:44</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="备注">
                <template slot-scope="scope">
                    <span>测试</span>
                </template>
            </el-table-column>
        </el-table>

    </div>
</template>

<script>

export default {
    name: 'realorder',
    data() {
        return {
            tableAotoHeight: 0,
            openshow: false,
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
        })

    },
    methods: {

        tableRowClassName({ row, column, rowIndex, columnIndex }) {
            let rowBackground = {};
            // if (rowIndex == 0) {
            //     if (columnIndex % 2 == 0) {
            //         rowBackground.background = "#EFF6FE";
            //     } else {
            //         rowBackground.background = "#FFF9F7";
            //     }
            // }
            rowBackground.background = "#F5F5F5";
            return rowBackground;
        },
    }
}
</script>

<style lang="scss" scoped>
.content {}

.textd {
    overflow: hidden;
    /*超出部分隐藏*/
    white-space: nowrap;
    /*不换行*/
    text-overflow: ellipsis;
    /*超出部分文字以...显示*/
    width: 100%;
    display: block;
}

.leftcode {
    display: flex;
    align-items: center;
    height: 25px;

    img {
        width: 16px;
        height: 16px;
        margin-right: 10px;
        margin-top: -4px;
    }

    span {
        display: block;
        line-height: 25px;
    }
}

.openinfo {
    span {
        display: block;
        border-bottom: 1px solid #F1F1F1;
        line-height: 25px;
        overflow: hidden;
        /*超出部分隐藏*/
        white-space: nowrap;
        /*不换行*/
        text-overflow: ellipsis;
        /*超出部分文字以...显示*/
        width: 100%;
        display: block;
    }

    :last-child {
        border-bottom: none;
    }
}

.btnstyle {
    font-size: 14px;
    color: #F56D1C;
    cursor: pointer;
}
</style>