<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table :data="tableData"  :height="tableAotoHeight"  style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <el-table-column label="电站信息" min-width="260">
                <template slot-scope="scope">
                    <span>乐聪即刻行充电站(星瑞众创)</span>
                    <div v-if="openshow" style="height: 155px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="占位信息" min-width="120">
                <template slot-scope="scope">
                    <span>XRZC006-B</span>
                    <div v-if="openshow" style="height: 155px;"></div>
                </template>
            </el-table-column>
            <el-table-column label="用户昵称" min-width="200">
                <span style="margin-right: 5px;display: inline-block;">蜂潮智行_hVnGT</span>
                <strong style="color: #F56D1C;">VIP1</strong>
                <div v-if="openshow" style="height: 155px;"></div>
            </el-table-column>
            <el-table-column label="插枪时间" min-width="180">
                <span>2025-11-14 09:38</span>
                
                <div v-if="openshow" style="height: 155px;"></div>
            </el-table-column>
            <el-table-column label="交易信息" min-width="200">
                <span>充电时长：104 分钟</span>
                
                <div v-if="openshow" style="height: 155px;"></div>
            </el-table-column>
            <el-table-column label="占位时长" min-width="200">
                <div>
                    <span style="color: #FF0101;">04</span>
                    <span>:</span>
                    <span style="color: #FF0101;">30</span>
                    <span>:</span>
                    <span style="color: #FF0101;">04</span>
                </div>
                
                <div v-if="openshow" style="height: 155px;"></div>
            </el-table-column>
            <el-table-column fixed="right" label="操作" width="300">
                <template slot-scope="scope">
                    <div>
                        <div v-if="!openshow" @click="openshow = !openshow">
                                            <span style="color: #7E7E7E;" @click="dialogTableVisible = true">查看详情</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                        </div>
                                        
                                        <template v-if="openshow">
                                            <div @click="openshow = !openshow">
                                            <span style="color: #7E7E7E;">查看详情</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                            </div>
                                            
                                            <div class="openinfo">
                                                <span>充电时长：52分钟</span>
                                                <span>充电电量：14.27度</span>
                                                <span>开始充电：2025-11-14 14:08:27</span>
                                                <span>结束充电：2025-11-14 15:00:00</span>
                                                <span>充电单号：102511141</span>
                                                <span>挪车电话：15523562584</span>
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