<template>
    <el-table
      :data="tableData"
      style="width: 100%" max-height="500">
      <el-table-column  prop="date1" label="类型" width="80">
        <template  >
            <span style="color: #F56D1C;">充值</span>
        </template>
      </el-table-column>
      <el-table-column prop="date" label="订单时间" width="180"> </el-table-column>
      <el-table-column prop="date6"  label="支付方式"> </el-table-column>
      <el-table-column prop="date3"  label="实付金额" width="240">
        <template  >
            <span style="color: #F56D1C;">+150</span>
        </template>
       </el-table-column>
      <el-table-column prop="date4"  label="场景" width="150"> </el-table-column>
      <el-table-column prop="date5"  label="可用余额" width="100"> </el-table-column>
      <el-table-column prop="date8"  label="备注" width="100"> </el-table-column>
      <el-table-column prop="date9"  label="订单编号" width="160"> </el-table-column>
      <el-table-column
      fixed="right"
      label="操作"
      width="100">
      <template slot-scope="scope">
        <el-button @click="handleClick(scope.row)" type="text" size="small">查看详情</el-button>
      </template>
    </el-table-column>
    </el-table>
  </template>

  <script>
    export default {
      data() {
        return {
          tableData: [{
            date: '2026-04-21 13:20',
            date1: '745641',
            date2: '冰箱564L零嵌入式 BCD-565WTDGVBPI山脊大牛肉好吃得很',
            date3: '好物自营自营',
            date4: '充电消费冻结',
            date5: '150.00',
            date6: '微信',
            date7: '50.00',
            date8: '-',
            date9: '2411041103589601',
          }]
        }
      }
    }
  </script>