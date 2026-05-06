<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata"  :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <el-table-column label="电站信息" min-width="260">
                <template slot-scope="scope">
                    <span>{{scope.row.stationName}}</span>
                    <div v-if="scope.row.showLabel" style="height: 155px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="占位信息" min-width="160">
                <template slot-scope="scope">
                    <span>{{scope.row.gunName}}</span>
                    <div v-if="scope.row.showLabel" style="height: 155px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="用户昵称" min-width="200">
                <template slot-scope="scope">
                    <span style="margin-right: 5px;display: inline-block;">{{scope.row.nickName}}</span>
                    <!-- <strong style="color: #F56D1C;">{{scope.row.gunName}}</strong> -->
                    <div v-if="scope.row.showLabel" style="height: 155px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="插枪时间" min-width="180">
                <template slot-scope="scope">
                    <span>{{scope.row.beginRechargeTime}}</span>
                    <div v-if="scope.row.showLabel" style="height: 155px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="交易信息" min-width="200">
                <template slot-scope="scope">
                    <span>充电时长：</span>
                    <span>{{scope.row.rechargeDuration}}</span>
                    <div v-if="scope.row.showLabel" style="height: 155px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="占位时长">
                <template slot-scope="scope">
                    <div>
                        <span style="color: #FF0101;">{{scope.row.placeholderDuration}}</span>
                        <!-- <span>:</span>
                        <span style="color: #FF0101;">30</span>
                        <span>:</span>
                        <span style="color: #FF0101;">04</span> -->
                    </div>
                    
                    <div v-if="scope.row.showLabel" style="height: 155px;"></div>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="操作" width="300">
                <template slot-scope="scope">
                    <div>
                        <div v-if="!scope.row.showLabel" @click="scope.row.showLabel = !scope.row.showLabel" style="cursor: pointer;">
                                            <span style="color: #7E7E7E;" @click="dialogTableVisible = true">查看详情</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                        </div>
                                        
                                        <template v-if="scope.row.showLabel">
                                            <div @click="scope.row.showLabel = !scope.row.showLabel" style="cursor: pointer;">
                                            <span style="color: #7E7E7E;">查看详情</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                            </div>
                                            
                                            <div class="openinfo">
                                                <!-- 充电时长： -->
                                                <span>充电时长：{{scope.row.rechargeDuration}}</span>
                                                <span>充电电量：{{scope.row.rechargeQuantity}}度</span>
                                                <span>开始充电：{{scope.row.beginRechargeTime}}</span>
                                                <span>结束充电：{{scope.row.endRechargeTime}}</span>
                                                <span>充电单号：{{scope.row.orderSn}}</span>
                                                <span>挪车电话：{{scope.row.tel}}</span>
                                            </div>
                                        </template>
                                    </div>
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
            openshow:false,
            tableAotoHeight:0,
            toopstyle: { color: 'red' },
            tableData: [{
                date: '2016-05-02',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-04',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1517 弄',
                zip: 200333
            }]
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

        .textd{
            overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
            width: 100%;
            display: block;
        }
        .leftcode{
            display: flex;
            align-items: center;
            height: 25px;
            img{
                width: 16px;
                height: 16px;
                margin-right: 10px;
                margin-top: -4px;
            }
            span{
                display: block;
                line-height: 25px;
            }
        }
        .openinfo{
            span{
                display: block;
                border-bottom: 1px solid #F1F1F1;
                line-height: 25px;
                overflow: hidden;/*超出部分隐藏*/
                white-space: nowrap;/*不换行*/
                text-overflow:ellipsis;/*超出部分文字以...显示*/
                width: 100%;
                display: block;
            }
            :last-child{
                border-bottom: none;
            }
        }
.btnstyle {
    font-size: 14px;
    color: #F56D1C;
    cursor: pointer;
}
</style>