<template>
    <div class="content tablestyle" style="width: 100%;">
            <el-table
    :data="tableData"
    :max-height="tableAotoHeight" border  style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
    <el-table-column
      prop="date"
      label="时间"
      width="150">
    </el-table-column>
      <el-table-column
        prop="name"
        label="尖电量（度）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="尖费用（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="峰电量（度）"
        min-width="120">
      </el-table-column>
    
      <el-table-column
        prop="name"
        label="峰费用（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="name"
        label="平电量（度）"
        min-width="140">
      </el-table-column>
      <el-table-column
        prop="name"
        label="平费用（元）"
        min-width="140">
      </el-table-column>
      <el-table-column
        prop="name"
        label="谷电量（度）"
        min-width="140">
      </el-table-column>
      <el-table-column
        prop="name"
        label="谷费用（元）"
        min-width="180">
      </el-table-column>
      <el-table-column
        prop="name"
        label="小计电量（度）"
        min-width="180">
      </el-table-column>
      <el-table-column
        prop="name"
        label="小计费用（元）"
        min-width="180">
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
            if(columnIndex % 2 == 0){
                rowBackground.background = "#EFF6FE";
            }else{
                rowBackground.background = "#FFF9F7";
            }
        }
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