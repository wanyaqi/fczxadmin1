<template>
    <div class="content tablestyle" style="width: 100%;">
            <el-table
    :data="tableData"
    :max-height="tableAotoHeight" border  style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
    <el-table-column
      prop="date"
      label="日期"
      min-width="150">
    </el-table-column>
    <el-table-column label="基础信息">
      <el-table-column
        prop="name"
        label="充电订单数"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="充电时长（小时)"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="充电电量（度)"
        min-width="120">
      </el-table-column>
    </el-table-column>
    
    <el-table-column label="订单原始费用">
      <el-table-column
        prop="name"
        label="电费原价（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="服务费原价（元）"
        min-width="140">
      </el-table-column>
      <el-table-column
        prop="name"
        label="订单总金额（元）"
        min-width="140">
      </el-table-column>
    </el-table-column>
    <el-table-column label="运营商电站活动优惠(运营商开展的分时/统一折扣活动)">
      <el-table-column
        prop="name"
        label="电费原价（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="服务费原价（元）"
        min-width="140">
      </el-table-column>
      <el-table-column
        prop="name"
        label="订单总金额（元）"
        min-width="140">
      </el-table-column>
    </el-table-column>
    <el-table-column label="平台电站活动优惠(平台开展的分时/统一折扣活动)">
      <el-table-column
        prop="name"
        label="电费原价（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="服务费原价（元）"
        min-width="140">
      </el-table-column>
      <el-table-column
        prop="name"
        label="订单总金额（元）"
        min-width="140">
      </el-table-column>
    </el-table-column>
    <el-table-column label="流量方案优惠(向流量方平台所进行的折扣优惠)">
      <el-table-column
        prop="name"
        label="电费原价（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="服务费原价（元）"
        min-width="140">
      </el-table-column>
      <el-table-column
        prop="name"
        label="订单总金额（元）"
        min-width="140">
      </el-table-column>
    </el-table-column>
    <el-table-column label="订单应收金额(尚未扣除清分手续费、引流抽成等费用，如需査看实收数据)">
      <el-table-column
        prop="name"
        label="电费原价（元）"
        min-width="155">
      </el-table-column>
      <el-table-column
        prop="name"
        label="服务费原价（元）"
        min-width="155">
      </el-table-column>
      <el-table-column
        prop="name"
        label="订单总金额（元）"
        min-width="155">
      </el-table-column>
    </el-table-column>
    <el-table-column
      fixed="right"
      label="操作"
      width="150">
      <template slot-scope="scope">
        <el-button
          @click.native.prevent="deleteRow(scope.$index, tableData)"
          type="text"
          size="small">
          历史订单
        </el-button>
        <el-button
          @click.native.prevent="deleteRow(scope.$index, tableData)"
          type="text"
          size="small">
          结算账单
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
            tableAotoHeight:0,
            openshow:false,
            toopstyle: { color: 'red' },
            tableData: [{
          date: '2016-05-03',
          name: '王小虎',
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
        }, {
          date: '2016-05-04',
          name: '王小虎',
          province: '上海',
          city: '普陀区',
          address: '上海市普陀区金沙江路 1518 弄',
          zip: 200333
        }, {
          date: '2016-05-01',
          name: '王小虎',
          province: '上海',
          city: '普陀区',
          address: '上海市普陀区金沙江路 1518 弄',
          zip: 200333
        }, {
          date: '2016-05-08',
          name: '王小虎',
          province: '上海',
          city: '普陀区',
          address: '上海市普陀区金沙江路 1518 弄',
          zip: 200333
        }, {
          date: '2016-05-06',
          name: '王小虎',
          province: '上海',
          city: '普陀区',
          address: '上海市普陀区金沙江路 1518 弄',
          zip: 200333
        }, {
          date: '2016-05-07',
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
        if(rowIndex == 0 ){
            rowBackground.textAlign= 'center'
            if(columnIndex % 2 == 0){
                rowBackground.background = "#EFF6FE";
            }else{
                rowBackground.background = "#FFF9F7";
            }
        }else if(rowIndex == 1){
            const naturalIndex = columnIndex + 1;
            const group = (naturalIndex - 1) % 6
            if(group >= 0 && group < 3){
                rowBackground.background = "#FFF9F7";
            }else{
                rowBackground.background = "#EFF6FE";
            }
        }
        // if(columnIndex == 1){
            
        //     rowBackground.background = "#FF0000";
        // }else if(columnIndex == 1){
            
        //     rowBackground.background = "#FFF9F7";
        // }else if(columnIndex == 2){
            
        //     rowBackground.background = "#FFff00";
        // }
        return rowBackground;
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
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