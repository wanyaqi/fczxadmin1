<template>
  <el-table  v-loading="loadingtype" :data.sync="tableData" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
  
    <el-table-column  prop="date" label="创建时间" width="160"></el-table-column>
    <el-table-column prop="date1" label="头像" width="100">
      <template>
        <div class="shiodetail">
          <img src="../../../../../assets/images//profile.jpg" alt="">
        </div>
      </template> 
    </el-table-column>
    <el-table-column prop="date3"  label="昵称"> </el-table-column>
    <el-table-column prop="date1"  label="登录账号"> </el-table-column>
    <el-table-column prop="date10"  label="手机号"> </el-table-column>
    <el-table-column prop="date3"  label="登录密码" width="140">
      <template>
        <div class="shiodetailmm">
          <span>*******</span>
          <img src="../../../../../assets/images//look.png" alt="" style="width: 18px;height: 11px;">
          <img src="../../../../../assets/images//useredit.png" alt="" style="width: 15px;height: 14px;">
        </div>
      </template>   
    </el-table-column>
    <el-table-column prop="date7"  label="余额（元）"></el-table-column>
    <el-table-column prop="date4"  label="累计消费（元）"></el-table-column>
    <el-table-column fixed="right" label="操作" width="280">
                <template>
                    <el-button type="text" size="small">查看详情</el-button>
                    <el-button type="text" size="small">修改</el-button>
                    <el-button type="text" size="small">分配额度</el-button>
                    <el-button type="text" size="small">回扣金额</el-button>
                    <el-popconfirm
                        confirm-button-text='确定'
                        cancel-button-text='取消'
                        icon="el-icon-info"
                        icon-color="red"
                        title="确定删除该用户吗？"
                    >
                    <el-button slot="reference"  type="text" size="small" style="color: red;margin-left: 10px;">删除</el-button>
                    </el-popconfirm>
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
          date2: '冰箱564L零嵌入式 BCD-565WTDGVBPI山脊大牛肉好吃得很',
          date3: '用户001',
          date4: '60',
          date5: '售卖中',
          date6: '微信',
          date7: '600',
          date8: '2026-01-12 15:46:32',
          date9: '2411041103589601',
          date10: '13356565656',
        }]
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