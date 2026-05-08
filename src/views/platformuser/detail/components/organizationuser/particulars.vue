<template>
    <el-table  v-loading="loadingtype" :data.sync="tenantbalancedata" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
        <el-table-column prop="type" label="类型" width="80">
        <template slot-scope="scope">
          <div class="shiodetail">
            <span style="color: #03BF8F;margin-left: 0px;" v-if="scope.row.type == 1">支出</span>
            <span style="color: #F56D1C;margin-left: 0px;" v-else>充值</span>
          </div>
        </template> 
      </el-table-column>
      <el-table-column  prop="changeTime" label="订单时间" min-width="160">
        <template slot-scope="scope">
          <span>{{parseTime(scope.row.changeTime) }}</span>
        </template> 
      </el-table-column>
      <el-table-column prop="date1"  label="登录账号"> </el-table-column>
     
      <el-table-column prop="date3"  label="电站名称" min-width="220"> </el-table-column>
      <el-table-column prop="date10"  label="终端名称" min-width="120"> </el-table-column>
      <el-table-column prop="date5"  label="充电量（度）" min-width="100"> </el-table-column>
      <el-table-column prop="date7"  label="金额（元）" min-width="100"></el-table-column>
      <el-table-column prop="date4"  label="余额剩余（元）" width="120"></el-table-column>
      <el-table-column prop="date2"  label="备注"></el-table-column>
      <el-table-column prop="date9"  label="订单编号" min-width="160"></el-table-column>
      <el-table-column fixed="right" label="操作" width="120">
                  <template>
                      <el-button type="text" size="small">查看详情</el-button>
                  </template>
              </el-table-column>
    </el-table>
  </template>
  
  <script>
    export default {
      data() {
        return {          
          openshow:false,
          tableAotoHeight:0,
          toopstyle: { color: 'red' },
          tableData: [{
            date: '2026-04-21 13:20',
            date1: '745641',
            date2: '额度分配',
            date3: '蜂潮智行-即刻行【掌合天下】',
            date4: '60',
            date5: '23.35',
            date6: '微信',
            date7: '600',
            date8: '2026-01-12 15:46:32',
            date9: '2411041103589601',
            date10: 'XRZC006-B',
          }]
        }
      },
      
    props: {
        loadingtype: {
            type: Boolean,
            default: false
        },
        tenantbalancedata: {
            type: Array,
            default: function () {
                return []
            }
        },
    },
    mounted() {
        
        this.$nextTick(() => {
            var windowHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
            this.tableAotoHeight = windowHeight - 206
        },100)
       
    },
    methods: {  
        todetail(){
            this.$router.push({ path: "/platformusers/user-commercial/detail/"+20});
        },
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
        let rowBackground = {};
        
        rowBackground.background = "#f5f5f5";
        if(columnIndex != 5){
            rowBackground.borderRight = "1px solid #EBEEF5";
        }
        return rowBackground;
        },
        sortchange(val){
            console.log(val)
        },
    }
    }
  </script>
  
  <style lang="scss" scoped>
    .shiodetailmm{
      display: flex;
      align-items: center;
      img{
        margin-left: 8px;
      }
    }
    .shiodetail{
      display: flex;
      img{
        width: 56px;
        height: 56px;
      }
      span{
        font-size: 14px;
        margin-left: 8px;
  color: #333333;
      }
    }
  </style>