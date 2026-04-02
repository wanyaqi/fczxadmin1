<template>
    <div class="content tablestyle" style="width: 100%;">
            <el-table
    :data="tabledata"
    v-loading="loadingtype" 
    :max-height="tableAotoHeight" border  style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
    <el-table-column
      prop="date"
      label="日期"
      min-width="150">
    </el-table-column>
    <el-table-column label="王总">
      <el-table-column
        prop="data1"
        label="分红占比（%）"
        min-width="120">
        <template  slot-scope="scope">
        <span style="color: #F56D1C;">{{ scope.row.data1 }}</span>
      </template>
      </el-table-column>
      <el-table-column
        prop="data2"
        label="用户支付金额（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="data3"
        label="订单电费（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="data4"
        label="订单服务费（元）"
        min-width="120">
      </el-table-column>
      
      <el-table-column
        prop="data5"
        label="分红金额（元）"
        min-width="120">
        
        <template  slot-scope="scope">
        <span style="color: #F56D1C;">{{ scope.row.data5 }}</span>
      </template>
      </el-table-column>
    </el-table-column>
    
    <el-table-column label="李总">
      <el-table-column
        prop="data6"
        label="分红占比（%）"
        min-width="120">
        <template  slot-scope="scope">
        <span style="color: #F56D1C;">{{ scope.row.data6 }}</span>
      </template>
      </el-table-column>
      <el-table-column
        prop="data7"
        label="用户支付金额（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="data8"
        label="订单电费（元）"
        min-width="120">
      </el-table-column>
      <el-table-column
        prop="data9"
        label="订单服务费（元）"
        min-width="120">
      </el-table-column>
      
      <el-table-column
        prop="data10"
        label="分红金额（元）"
        min-width="120">
        
        <template  slot-scope="scope">
        <span style="color: #F56D1C;">{{ scope.row.data10 }}</span>
      </template>
      </el-table-column>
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
        if(rowIndex == 0 ){
            rowBackground.textAlign= 'center'
            if(columnIndex % 2 == 0){
                rowBackground.background = "#EFF6FE";
            }else{
                rowBackground.background = "#FFF9F7";
            }
        }else if(rowIndex == 1){
            const naturalIndex = columnIndex + 1;
            const group = (naturalIndex - 1) % 10
            if(group >= 0 && group < 5){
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
        deleteRow1(rows) {
            this.$router.push({ path: "/finance/settleaccounts", query: {date: rows.date} });
        },
        deleteRow(rows) {
            this.$router.push({ path: "/order/history", query: {date: rows.date} });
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