<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table :data="tableData" border :max-height="tableAotoHeight"  style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            
            <el-table-column label="电站信息" min-width="420">
                <template slot-scope="scope">
                    <span>电站名称：乐聪即刻行充电站(星瑞众创)</span>
                    <span>电站ID：23</span>
                    <span>电站地址：山西省长治市潞州区体育路与捉马西大街交叉口西南180米</span>
                    <span>运营商：山西即刻行新能源科技有限公司</span>
                </template>
            </el-table-column>
               
            <el-table-column label="设备信息" min-width="140">
                <template slot-scope="scope">
                    <span>终端总数：45641</span>
                    <span>120kw :123</span>
                    <span>直流：523</span>
                    <span>交流：498</span>
                </template>
            </el-table-column>
            <el-table-column label="APP展示" min-width="200">
                <template slot-scope="scope">
                    <div>电站启用：
                        <el-switch
                        v-model="value"
                        active-color="#FF8916"
                        inactive-color="#f5f5f5">
                        </el-switch>
                    </div>
                    <span style="font-size: 12px;color: #7E7E7E;margin: 5px 0px;">关闭后电桩奖无法启动充电</span>                    
                    <div>APP可见：
                        <el-switch
                        v-model="value"
                        active-color="#FF8916"
                        inactive-color="#f5f5f5">
                        </el-switch>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="充电次数" min-width="180">
                <template slot-scope="scope">                      
                    <span>分润范围：全部</span>
                    <span>分润模式：服务费分润</span>
                    <span>分润比例：20%</span>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="操作" width="100">
                <template slot-scope="scope">
                    <router-link :to="'/charging/station-data/detail/' + scope.row.id" class="link-type">
                        <el-button
                            type="text"
                            size="small">
                            基本信息
                            </el-button>
                    </router-link>
                    <router-link :to="'/charging/price/detail/' + scope.row.id" class="link-type">
                        <el-button
                            type="text"
                            size="small">
                            电价管理
                            </el-button>
                    </router-link>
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
            value:true,
            tableAotoHeight:0,
            toopstyle: { color: 'red' },
            tableData: [{
                date: '2016-05-02',
                name: '王小虎',
                province: '上海',
                id:100,
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-04',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                id:200,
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
    span{
        display: block;
    }
    .zwbox{
        height: 23px;
        width: 100%;
    }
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