<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table :data="tabledata"  v-loading="loadingtype" :max-height="tableAotoHeight" border style="width: 100%" highlight-current-row
            :header-cell-style="tableRowClassName">
            <el-table-column prop="name1" label="终端名称" width="220">
                <template slot-scope="scope">
                    <div class="editname" v-if="!scope.row.nameinput">
                        <span>{{scope.row.gunName}}</span>
                        <img @click="scope.row.nameinput = !scope.row.nameinput" src="../../../assets/images/order/tran2.png" alt="">
                    </div>
                    <div class="editname" v-else>
                        <el-input v-model="scope.row.gunName" placeholder="请输入内容"></el-input>
                        <img @click="scope.row.nameinput = !scope.row.nameinput" src="../../../assets/images/order/tran1.png" alt="">
                        <img @click="fungunteredit(scope.row,2)" src="../../../assets/images/order/tran3.png" alt="">
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="stationName" label="归属电站" width="250">
            </el-table-column>
            <el-table-column prop="type" label="设备类型" min-width="120">
            </el-table-column>
            <el-table-column prop="pileCode" label="终端编码" min-width="200">
            </el-table-column>
            <el-table-column prop="gunCode" label="电桩编码" min-width="200">
            </el-table-column>
            <el-table-column prop="power" label="终端功率" min-width="120">

                <template slot-scope="scope">
                    <div class="editname" v-if="!scope.row.kwinput">
                        <span>{{scope.row.power}}KW</span>
                        <img @click="scope.row.kwinput = !scope.row.kwinput" src="../../../assets/images/order/tran2.png" alt="">
                    </div>
                    <div class="editname" v-else>
                        <el-input v-model="scope.row.power" placeholder="请输入内容"></el-input>
                        <img @click="scope.row.kwinput = !scope.row.kwinput" src="../../../assets/images/order/tran1.png" alt="">
                        <img @click="fungunteredit(scope.row,1)" src="../../../assets/images/order/tran3.png" alt="">
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="city" label="当前状态" min-width="150">
                <template slot-scope="scope">
                    <div class="typebox">
                        <span class="t2" v-if="scope.row.operateState == '0'" style="color: #76747C;">离线</span>
                        <span class="t2" v-else-if="scope.row.operateState == '1'" style="color: #E55240;">故障</span>
                        <span class="t2" v-else-if="scope.row.operateState == '2'" style="color: #67C23A;">空闲</span>
                        <span class="t2" v-else-if="scope.row.operateState == '3'">充电</span>
                        <span class="t2" v-else-if="scope.row.operateState == '4'" style="color: #F415DC;">占用</span>
                        <div class="t3" v-if="scope.row.soc">
                            <span>{{scope.row.soc}}%</span>
                            <div class="jindu">
                                <span :style="{width:scope.row.soc+`%`}"></span>
                            </div>
                        </div>
                    </div>
                </template>
            </el-table-column>

            <el-table-column fixed="right" label="操作" width="250">
                <template slot-scope="scope">
                   
                        <el-button type="text" @click="deleteRow(scope.row)" style="color: #FF8916;" size="small">
                            充电订单
                        </el-button>
                        <span style="width: 20px;display: inline-block;"></span>
                    <el-switch style="font-size: 12px;" v-model="scope.row.status" active-value="1" inactive-value="0" active-color="#FF8916" inactive-color="#f5f5f5" active-text="启用中"
                    inactive-text="停用中">
                    </el-switch>
                </template>
            </el-table-column>
        </el-table>

    </div>
</template>

<script>

import { gunteredit } from "@/api/order/index"
export default {
    name: 'realorder',
    data() {
        return {
            tableAotoHeight: 0,
            value: true,
            openshow: false,
            input: null,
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
            console.log(windowHeight)
            this.tableAotoHeight = windowHeight - 206
        })

    },
    methods: {
        fungunteredit(e,f){
            gunteredit({gunId:e.gunId,name:e.gunName,power:e.power}).then(response => {
                console.log(response)
                if(response.code == 200){
                    this.$message({
                        message: response.msg,
                        type: 'success'
                    });
                    if(f == 1){
                        e.kwinput = !e.kwinput
                    }else{
                        e.nameinput = !e.nameinput
                    }
                }else{
                    this.$message({
                        message: response.msg,
                        type: 'error'
                    });
                }
                
           
            })
        },
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
            let rowBackground = {};
            if (rowIndex == 0) {
                if (columnIndex % 2 == 0) {
                    rowBackground.background = "#EFF6FE";
                } else {
                    rowBackground.background = "#FFF9F7";
                }
            }
            return rowBackground;
        },
        
        deleteRow(rows) {
            console.log(rows)
            this.$router.push({ path: "/order/history", query: {stationId: rows.stationId, stationName: rows.stationName, gunName: rows.gunName, gunCode: rows.gunCode} });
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
                    width: 0%;
                    background: #F56D1C;
                }
            }
        }
    }
</style>