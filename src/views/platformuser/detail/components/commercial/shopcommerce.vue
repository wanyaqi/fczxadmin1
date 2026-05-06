<template>
  <el-table  v-loading="loadingtype" :data.sync="tableData" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
    <el-table-column
    type="index"
    width="50" label="排名">
  </el-table-column>
    <el-table-column  prop="date" label="商品ID">
      <template>
        <div>
          <span>5000</span>
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="date1" label="商品信息" width="400">
      <template>
        <div class="shiodetail">
          <img src="../../../../../assets/images//profile.jpg" alt="">
          <span>冰箱564L零嵌入式 BCD-565WTDGVBPIVC2山脊灰 山脊灰</span>
        </div>
      </template> 
    </el-table-column>
    <el-table-column prop="date2"  label="商品售价">
      <template>  
        <div>
          <span>¥ 66.00-12.00</span>
        </div>
      </template>  </el-table-column>
    <el-table-column prop="date7"  label="总库存"></el-table-column>
    <el-table-column prop="date4"  label="总销量" sortable></el-table-column>
    <el-table-column prop="date5"  label="商品状态"> </el-table-column>
    <el-table-column prop="date8"  label="上架时间"> </el-table-column>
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
          date3: '好物自营自营',
          date4: '60',
          date5: '售卖中',
          date6: '微信',
          date7: '600',
          date8: '2026-01-12 15:46:32',
          date9: '2411041103589601',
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