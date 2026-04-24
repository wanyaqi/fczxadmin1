<template>
    <el-table
      :data="tableData"
      style="width: 100%" max-height="500">
      <el-table-column  prop="date" label="订单时间" width="180"></el-table-column>
      <el-table-column prop="date1" label="商品ID" width="120"> </el-table-column>
      <el-table-column prop="date2"  label="商品信息" show-overflow-tooltip> </el-table-column>
      <el-table-column prop="date3"  label="商户名称" width="240"> </el-table-column>
      <el-table-column prop="date4"  label="订单数量" width="150"> </el-table-column>
      <el-table-column prop="date5"  label="订单折扣" width="100"> </el-table-column>
      <el-table-column prop="date8"  label="实付金额" width="100"> </el-table-column>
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
            date4: 'XRZC006-B',
            date5: '9折',
            date6: '微信',
            date7: '50.00',
            date8: '27.57',
            date9: '2411041103589601',
          }]
        }
      }
    }
  </script>