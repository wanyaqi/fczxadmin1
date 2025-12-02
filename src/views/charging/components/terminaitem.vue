<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table :data="tableData" :max-height="tableAotoHeight" border style="width: 100%" highlight-current-row
            :header-cell-style="tableRowClassName">
            <el-table-column prop="name1" label="终端名称" width="220">
                <template slot-scope="scope">
                    <div class="editname" v-if="!openshow">
                        <span>XRZC002-B</span>
                        <img @click="openshow = !openshow" src="../../../assets/images/order/tran2.png" alt="">
                    </div>
                    <div class="editname" v-else>
                        <el-input v-model="input" placeholder="请输入内容"></el-input>
                        <img @click="openshow = !openshow" src="../../../assets/images/order/tran1.png" alt="">
                        <img @click="openshow = !openshow" src="../../../assets/images/order/tran3.png" alt="">
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="name" label="归属电站" width="250">
            </el-table-column>
            <el-table-column prop="city" label="设备类型" min-width="120">
            </el-table-column>
            <el-table-column prop="city" label="终端编码" min-width="120">
            </el-table-column>
            <el-table-column prop="city" label="电桩编码" min-width="120">
            </el-table-column>
            <el-table-column prop="city" label="终端功率" min-width="120">

                <template slot-scope="scope">
                    <div class="editname" v-if="!openshow">
                        <span>XRZC002-B</span>
                        <img @click="openshow = !openshow" src="../../../assets/images/order/tran2.png" alt="">
                    </div>
                    <div class="editname" v-else>
                        <el-input v-model="input" placeholder="请输入内容"></el-input>
                        <img @click="openshow = !openshow" src="../../../assets/images/order/tran1.png" alt="">
                        <img @click="openshow = !openshow" src="../../../assets/images/order/tran3.png" alt="">
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="city" label="当前状态" min-width="150">
                <template slot-scope="scope">
                    <div class="typebox">
                        <span class="t2">充电中</span>
                        <div class="t3">
                            <span>60%</span>
                            <div class="jindu">
                                <span></span>
                            </div>
                        </div>
                    </div>
                </template>
            </el-table-column>

            <el-table-column fixed="right" label="操作" width="180">
                <template slot-scope="scope">
                    <router-link :to="'/charging/station-data/detail/' + scope.row.id" class="link-type">
                        <el-button type="text" style="margin-right: 10px;" size="small">
                            充电订单
                        </el-button>
                    </router-link>

                    <el-switch v-model="value" active-color="#FF8916" inactive-color="#f5f5f5">
                    </el-switch>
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
            value: true,
            openshow: false,
            input: null,
            toopstyle: { color: 'red' },
            tableData: [{
                date: '2016-05-03',
                name: '乐聪即刻行充电站(掌合天下)',
                name1: 'NJKX001-A',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-02',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }]
        }
    },
    computed: {

    },
    mounted() {

        this.$nextTick(() => {
            var windowHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
            console.log(windowHeight)
            this.tableAotoHeight = windowHeight - 206
        })

    },
    methods: {

        tableRowClassName({ row, column, rowIndex, columnIndex }) {
            let rowBackground = {};
            console.log(row)
            console.log(column)
            console.log(rowIndex)
            console.log(columnIndex)
            if (rowIndex == 0) {
                if (columnIndex % 2 == 0) {
                    rowBackground.background = "#EFF6FE";
                } else {
                    rowBackground.background = "#FFF9F7";
                }
            }
            return rowBackground;
        },
    }
}
</script>

<style lang="scss" scoped>
.editname {
    display: flex;
    align-items: center;

    input {
        flex: 1;
    }

    span {
        display: block;
        flex: 1;
    }

    img {
        cursor: pointer;
        width: 12px;
        height: 12px;
        margin-left: 5px;
    }
}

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
.typebox{
        height: 36px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        .t2{
            font-weight: 500;
font-size: 14px;
color: #F56D1C;
        }
        .t4{
            display: flex;
            background: #F5F5F5;
            height: 100%;
            padding: 0px 4px;
            align-items: center;
            box-sizing: border-box;
            margin-left: 5px;
            span{
                color: #ABABAB;
                display: block;
                margin: 0px 2px;
            }
            .t5{
                display: block;
                width: 25px;
                height: 26px;
                background: #FFFFFF;
                font-weight: 500;
                font-size: 14px;
                color: #FF0101;
                line-height: 26px;
                text-align: center;
            }
        }
        .t3{
            flex: 1;
            padding: 0px 7px;
            box-sizing: border-box;
            span{
                display: block;
            }
            :nth-child(1){
                font-weight: 500;
                font-size: 14px;
                color: #F56D1C;
                text-align: center;
            }
            .jindu{
                width: 100%;
                height: 3px;
                margin-top: 3px;
                background: #EBECF0;
                position: relative;
                span{
                    position: absolute;
                    display: block;
                    left: 0px;
                    top: 0px;
                    height: 3px;
                    width: 60%;
                    background: #F56D1C;
                }
            }
        }
    }
</style>