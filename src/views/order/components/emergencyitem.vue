<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata"  :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <el-table-column label="故障提醒" width="180">
                <template slot-scope="scope">
                    <div class="leftcode textd">
                        <img src="../../../assets/images/order/emergency3.png" alt="">
                        <span>{{scope.row.gunName}}</span>
                    </div>
                    <div v-if="openshow" style="height: 104px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="故障名称" min-width="220">
                <template slot-scope="scope">
                    <span>{{scope.row.malfunctionName}}</span>
                    <div v-if="openshow" style="height: 104px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="故障时间" width="170">
                <template slot-scope="scope">
                    <span>{{scope.row.time}}</span>
                    <div v-if="openshow" style="height: 104px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="故障等级" width="120">
                <template slot-scope="scope">
                    <span>{{scope.row.malfunctionLevel}}</span>
                    <div v-if="openshow" style="height: 104px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="所属电站" width="300">
                <template slot-scope="scope">
                    <span>{{scope.row.stationName}}</span>
                    <div v-if="openshow" style="height: 104px;"></div>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="详情" width="300">
                <template slot-scope="scope">
                    <div>
                                        <!-- <div>
                                            <span style="color: #F56D1C;" @click="dialogTableVisible = true">设备一键报修</span>
                                        </div>
                                        <template>
                                            <div>
                                                <span style="color: #03BF8F;">维修中</span>
                                                <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                            </div>
                                            <div class="openinfo">
                                                <span>已派工</span>
                                                <span>维修人：王师傅</span>
                                                <span>电话：18335505085</span>
                                                <span>预估工时：3小时</span>
                                            </div>
                                        </template> -->
                                        
                                        <template v-if="openshow">
                                            <div  @click="openshow = !openshow">
                                            <span style="color: #7E7E7E;">{{scope.row.finish}}</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                            </div>
                                            <div class="openinfo" >
                                                <span>维修人：{{scope.row.maintenancePerson}}</span>
                                                <span>电话：{{scope.row.phone}}</span>
                                                <span>工时：{{scope.row.manHour}}</span>
                                                <span>原因：{{scope.row.reason}}</span>
                                            </div>
                                        </template>
                                        
                                        
                                        <div v-if="!openshow" @click="openshow = !openshow">
                                            <span style="color: #7E7E7E;">已完成</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                        </div>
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
            tableAotoHeight:0,
            openshow:false,
            toopstyle: { color: 'red' },
            // tableData: [{
            //     date: '2016-05-02',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1518 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }, {
            //     date: '2016-05-04',
            //     name: '王小虎',
            //     province: '上海',
            //     city: '普陀区',
            //     address: '上海市普陀区金沙江路 1517 弄',
            //     zip: 200333
            // }]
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