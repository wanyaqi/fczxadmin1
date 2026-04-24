<template>
  <div class="content">
    <div class="topflextitle">
      <div class="titlename">占用订单</div>
      <span class="toplable">温馨提示：目前占位统计为后台手动添加测试桩以及插枪未启动充电订单暂不收费。</span>
      <div class="sybox">
        <img src="../../../assets/images/syicon.png" alt="" />
        <span>使用指南</span>
      </div>
    </div>

    <div style="width: 100%; height: 10px; background-color: #f5f5f5"></div>
    <div class="occupyname">
      <el-row :gutter="10">
        <el-col :span="12">
          <div class="occupynameleft">
            <span class="t1">今日占位数量</span>
            <div class="t2">
              <span>{{nums}}</span>
            </div>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="occupynameleft leftblue">
            <span class="t1">今日占位时长</span>
            <div class="t2">
              <span>{{ hours }}:{{ minutes }}:</span>
              <span style="color: #ff0000">{{ seconds }}</span>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div style="width: 100%; height: 10px; background-color: #f5f5f5"></div>
    <div style="
        padding: 20px;
        background-color: #ffffff;
        box-sizing: border-box;
        padding-top: 0px;
      ">
      <div class="ordernum">
        <span class="t1">订单列表</span>
        <span class="t2">共{{total}}条信息</span>
      </div>
      <div>
        <occupyitem :loadingtype="loading" :tabledata="tabledata"></occupyitem>
        <div style="width: 100%; height: 10px"></div>
        <div class="pagination">
          <el-pagination
                    background
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :hide-on-single-page="true"
                        :current-page="queryParams.pageNum"
                        :page-sizes="[10, 20, 50, 100]"
                        :page-size="queryParams.pageSize"
                        layout="total, sizes, prev, pager, next, jumper"
                        :total="total">
                    </el-pagination>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

import { occupyorder,occupystatistics } from "@/api/order/index"
import occupyitem from "../components/occupyitem";
export default {
  name: "realorder",
  dicts: ["charge_mode"],
  components: {
    occupyitem,
  },
  data() {
    return {
      show3: false,
      dialogTableVisible: false,
      dateRange: "",
      tabledata:[],
      total:0,
      loading:false,
      timer: null,
      hours: 0,
      time: 19530,
      minutes: 0,
      seconds: '00',
      input: "",
      nums:0,
      queryParams: {
        pageNum: 1,
        pageSize: 10,
      },
    };
  },
  computed: {},
  mounted() {
    let that = this
    // this.timer = setInterval(() => {
    //   that.hours = Math.floor(that.time / 3600); // 获取小时数
    //   that.minutes = Math.floor((that.time % 3600) / 60); // 获取剩余分钟数
    //   that.seconds = that.time % 60 < 10 ? `0${that.time % 60}` : that.time % 60; // 获取剩余秒数
    //   that.time++
    // }, 1000);
    this.reportcentre()
    this.occupystatistics()
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  },
  methods: {
    
    handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.reportcentre()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.reportcentre()
        },
    reportcentre() {
            let that = this
            this.loading = true
            occupyorder(this.queryParams).then(response => {
                that.tabledata=[]
                
                that.loading = false
                that.total = response.total
                that.tabledata = response.rows.map(e=>{
                    return {
                      ...e,
                      showLabel:false
                    }
                })
            })
        },
        occupystatistics(){
          occupystatistics().then(response => {
            this.nums = response.data.occupyNums
            let arrtime = response.data.occupyTime.split(':')

            this.hours = arrtime[0]
            this.minutes = arrtime[1]
            this.seconds = arrtime[2]

            })
        },
  },
};
</script>

<style lang="scss" scoped>
.content {
  width: 100%;
}

.topflextitle {
  height: 50px;
  background: #ffffff;
  border-radius: 4px;
  padding: 0px 20px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: 100%;

  .toplable {
    font-weight: 500;
    font-size: 12px;
    color: #f56d1c;
    margin-left: 10px;
  }

  .titlename {
    font-weight: 500;
    font-size: 16px;
    color: #000000;
    line-height: 50px;
  }

  .sybox {
    display: flex;
    // display: inline-block;
    width: 95px;
    height: 50px;
    align-items: center;
    margin-left: auto;
    position: absolute;
    cursor: pointer;
    right: 10px;
    top: 0px;
    background: #ffffff;

    img {
      width: 12px;
      height: 14px;
    }

    span {
      font-weight: 500;
      margin-left: 10px;
      font-size: 14px;
      color: #333333;
    }
  }
}


.pagination {
  width: 100%;
  position: fixed;
  right: 20px;
  bottom: 36px;
  background-color: #ffffff;
  height: 40px;
  align-items: center;
  display: flex;
  justify-content: flex-end;
  z-index: 10;
}

.listboxstawm {
  .listboxsta {
    border-bottom: 1px solid #f2f2f2;
    border-left: 1px solid #f2f2f2;
    border-right: 1px solid #f2f2f2;

    box-sizing: border-box;
    cursor: pointer;
    font-weight: 500;
    font-size: 14px;
    line-height: 25px;
    color: #333333;

    .textd {
      overflow: hidden;
      /*超出部分隐藏*/
      white-space: nowrap;
      /*不换行*/
      text-overflow: ellipsis;
      /*超出部分文字以...显示*/
      width: 100%;
      display: block;
    }

    // background-color: red;
    > :nth-child(2n) {
      // background: linear-gradient(180deg, #FFFFFF, #FFF9F7);
    }

    .nameflex {
      display: flex;

      .t1 {}

      .t2 {
        font-weight: 500;
        font-size: 14px;
        color: #f56d1c;
        margin-left: 5px;
      }
    }

    .leftcode {
      display: flex;
      align-items: center;
      height: 25px;

      img {
        width: 16px;
        height: 16px;
        margin-right: 10px;
        margin-top: -4px;
      }

      span {
        display: block;
        line-height: 25px;
      }
    }

    .openinfo {
      span {
        display: block;
        border-bottom: 1px solid #f1f1f1;
        line-height: 25px;
        overflow: hidden;
        /*超出部分隐藏*/
        white-space: nowrap;
        /*不换行*/
        text-overflow: ellipsis;
        /*超出部分文字以...显示*/
        width: 100%;
        display: block;
      }

      :last-child {
        border-bottom: none;
      }
    }

    :hover {
      // background: red;
      background: linear-gradient(0deg, #ffffff, #fff9f7);
    }
  }
}

.occupyname {
  width: 100%;
  padding: 15px 19px;
  box-sizing: border-box;

  .occupynameleft {
    width: 100%;
    height: 143px;
    background: linear-gradient(0deg, #ffffff, #fff9f7);
    border-radius: 4px;
    border: 1px solid #f1f1f1;

    .t1 {
      display: block;
      font-weight: 500;
      font-size: 14px;
      color: #333333;
      line-height: 62px;
      padding-left: 20px;
    }

    .t2 {
      display: flex;
      justify-content: center;

      span {
        font-weight: 500;
        font-size: 30px;
        color: #333333;
        display: block;
        text-align: center;
      }
    }
  }

  .leftblue {
    background: linear-gradient(0deg, #ffffff, #eff6fe);
  }
}

.ordernum {
  width: 100%;
  height: 48px;
  margin-top: 10px;
  line-height: 48px;

  .t1 {
    font-weight: 500;
    font-size: 16px;
    color: #000000;
  }

  .t2 {
    font-weight: 500;
    font-size: 14px;
    color: #7e7e7e;
    margin-left: 12px;
  }
}
</style>