<template>
    <el-table  v-loading="loadingtype" :data.sync="tableData" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
      <el-table-column
      type="index"
      width="50" label="排名">
    </el-table-column>
      <el-table-column  prop="date" label="电站信息" width="300">
        <template>
          <div>
            <span>电站名称：</span>
            <span>蜂潮智行-乐聪【定昌卫生院】</span>
          </div>
          <div>
            <span>电站ID：</span>
            <span>23</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="date1" label="充电量(度）">
        <template>
          <div>
            <span>总电量：</span>
            <span>1262.58</span>
          </div>
          <div>
            <span>峰时：</span>
            <span>355.18</span>
          </div>
          <div>
            <span>尖时：</span>
            <span>0.00</span>
          </div>
          <div>
            <span>谷时：</span>
            <span>515.98</span>
          </div>
          <div>
            <span>平时：</span>
            <span>391.42</span>
          </div>
        </template> 
      </el-table-column>
      <el-table-column prop="date2"  label="充电时长(分)">
        <template>  
          <div>
            <span>总时长：</span>
            <span>1855</span>
          </div>
          <div>
            <span>直流：</span>
            <span>1855</span>
          </div>
          <div>
            <span>交流：</span>
            <span>0</span>
          </div>
        </template>  </el-table-column>
      <el-table-column prop="date3"  label="商户名称"> <template>  
          <div>
            <span>总笔数：</span>
            <span>450</span>
          </div>
          <div>
            <span>直流：</span>
            <span>450</span>
          </div>
          <div>
            <span>交流：</span>
            <span>0</span>
          </div>
        </template></el-table-column>
      <el-table-column prop="date4"  label="充电总金额（元）"><template>  
          <div>
            <span>总电费：</span>
            <span>1855</span>
          </div>
          <div>
            <span>基础电费：</span>
            <span>1855</span>
          </div>
          <div>
            <span>服务费：</span>
            <span>0</span>
          </div>
        </template> </el-table-column>
      <el-table-column prop="date5"  label="日均电量（度）"> 
        <template>  
          <div>
            <span>电站日均：</span>
            <span>1855</span>
          </div>
        </template>

      </el-table-column>
      <el-table-column prop="date8"  label="单枪日均电量（度）"> 
        <template>  
          <div>
            <span>单枪日均：</span>
            <span>1855</span>
          </div>
          <div>
            <span>直流：</span>
            <span>1855</span>
          </div>
          <div>
            <span>交流：</span>
            <span>0</span>
          </div>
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
            date3: '好物自营自营',
            date4: 'XRZC006-B',
            date5: '9折',
            date6: '微信',
            date7: '50.00',
            date8: '27.57',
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