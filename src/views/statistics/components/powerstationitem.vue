<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype"  :data="tabledata" border :max-height="tableAotoHeight"  style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <el-table-column
                type="index" label="排名" 
                width="50">
            </el-table-column>
            <el-table-column label="电站信息" min-width="320">
                <template slot-scope="scope">
                    <span>电站名称：{{scope.row.stationName}}</span>
                    <span>电站ID：{{scope.row.stationId}}</span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                </template>
            </el-table-column>
            <el-table-column label="充电量(度）" min-width="140">
                <template slot-scope="scope">
                    <span>总电量：{{scope.row.totalDegreeNumber}}</span>
                    <span>峰时：{{scope.row.fengDegreeNumber}}</span>
                    <span>尖时：{{scope.row.jianDegreeNumber}}</span>
                    <span>谷时：{{scope.row.guDegreeNumber}}</span>
                    <span>平时：{{scope.row.pingDegreeNumber}}</span>
                </template>
            </el-table-column>
            <el-table-column label="充电时长(分)" min-width="200">
                <template slot-scope="scope">
                    <span>总时长：{{scope.row.duration}}</span>
                    <span>直流：{{scope.row.zhiLiuDuration}}</span>
                    <span>交流：{{scope.row.jiaoLiuDuration}}</span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                </template>
            </el-table-column>
            <el-table-column label="充电次数" min-width="180">
                <template slot-scope="scope">
                    <span>总笔数：{{scope.row.totalNumber}}</span>
                    <span>直流：{{scope.row.zhiLiuNumber}}</span>
                    <span>交流：{{scope.row.jiaoLiuNumber}}</span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                </template>
            </el-table-column>
            <el-table-column label="充电总金额（元）" min-width="200">
                <template slot-scope="scope">
                    <span>总电费：{{scope.row.totalPrice}}</span>
                    <span>基础电费：{{scope.row.electricPrice}}</span>
                    <span>服务费：{{scope.row.servicePrice}}</span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                </template>
            </el-table-column>
            <el-table-column label="日均电量（度）" min-width="200">
                <template slot-scope="scope">
                    <span>电站日均：{{scope.row.dayAverageNumber}}</span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                </template>
            </el-table-column>
            <el-table-column label="单枪日均电量（度）" min-width="200">
                <template slot-scope="scope">
                    <span>单枪日均：{{scope.row.singleSpearDayAverageNumber}}</span>
                    <span>直流：{{scope.row.jiaoLiuSingleSpearDayAverage}}</span>
                    <span>交流：{{scope.row.zhiLiuSingleSpearDayAverage}}</span>
                    <span class="zwbox"></span>
                    <span class="zwbox"></span>
                </template>
            </el-table-column>
            <el-table-column
      fixed="right"
      label="操作"
      width="100">
      <template slot-scope="scope">
        <el-button
          @click.native.prevent="deleteRow(scope.row)"
          type="text"
          size="small">
          查看订单
        </el-button>       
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
        }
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
        deleteRow(rows) {
            this.$router.push({ path: "/order/history", query: {stationId: rows.stationId, stationName: rows.stationName} });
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