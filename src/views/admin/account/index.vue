<template>
    <div class="content">

        <div class="topflextitle">
            <div class="titlename">账号管理</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>

        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div>
            <img style="width: 100%;" src="../../../assets/images/accback.png" alt="">
            <div class="companbox">
                <span class="companname">山西即刻行新能源科技有限公司</span>
                <el-row :gutter="10">
                    <el-col :xs="12" :sm="12" :md="8" :lg="8">
                        <div class="chaillist">
                            <div>
                                <strong>企业类型：</strong>
                                <span>企业</span>
                            </div>
                            <div style="margin-top: 30px;">
                                <strong>企业地址：</strong>
                                <span>山西省长治市太行西街中央商务大厦1002</span>
                            </div>
                        </div>
                    </el-col>
                    <el-col :xs="12" :sm="12" :md="8" :lg="7">
                        <div class="chaillist">
                            <div>
                                <strong>法人（负责人）： </strong>
                                <span>张三</span>
                            </div>
                            <div style="margin-top: 30px;">
                                <strong>身份证/统一社会信用代码：</strong>
                                <span>91140100MA0KAJGL5J</span>
                            </div>
                        </div>
                    </el-col>
                    <el-col :xs="12" :sm="12" :md="8" :lg="5">
                        <div class="chaillist">
                            <div>
                                <strong>管理员姓名：</strong>
                                <span>闫天帅</span>
                                <img src="../../../assets/images/order/tran2.png" alt="">
                            </div>
                            <div style="margin-top: 30px;">
                                <strong>管理员账号：</strong>
                                <span>15513145204</span>
                                <img src="../../../assets/images/order/tran2.png" alt="">
                            </div>
                        </div>
                    </el-col>
                    <el-col :xs="12" :sm="12" :md="8" :lg="4">
                        <div class="chaillistimg">
                            <img src="../../../assets/images/order/ranking1.png" alt="">
                            <span>尺寸：1600*1200px 格式：JPG/PNG图片 大小：不超过5M</span>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:20px;position: relative;">
            <span class="usertitle">账户信息</span>
            <div>
                <el-row :gutter="20">
                    <el-col :xs="12" :sm="12" :md="8" :lg="8">
                        <div class="useraccbox">
                            <div class="useraccedit">
                                <img src="../../../assets/images/order/accdel.png" alt="">
                                <img src="../../../assets/images/order/accedit.png" alt="">
                            </div>
                            <div class="useraccinfo">
                                <div>
                                    <strong class="t1">开户行名称：</strong>
                                    <span class="t2">长治潞州农村商业银行股份有限公司融泰支行</span>
                                    <span class="t3">默认</span>
                                </div>
                                <div>
                                    <strong class="t1">收款卡号：</strong>
                                    <span class="t2">457261010300000061910</span>
                                </div>
                                <div>
                                    <strong class="t1">预留手机：</strong>
                                    <span class="t2">15513145204</span>
                                </div>
                            </div>
                        </div>
                    </el-col>
                    <el-col :xs="12" :sm="12" :md="8" :lg="8">
                        <div class="useraccbox">
                            <div class="useraccedit" style="height: 16px;">
                            </div>
                            <div class="useraccicon">
                                <img src="../../../assets/images/order/addicon1.png" alt="">
                                <span>新建银行账户</span>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>

        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:0px 20px;">
            <div class="ordernum">
                <span class="t1">员工管理</span>
                <span class="t2">共100条信息</span>
            </div>
            <div>
                <el-table
      :data="tableData"
      style="width: 100%"  :header-cell-style="tableRowClassName">
      <el-table-column
        prop="date"
        label="员工账号"
        width="180">
      </el-table-column>
      <el-table-column
        prop="name"
        label="员工姓名"
        width="180">
      </el-table-column>
      <el-table-column
        prop="address"
        label="所属部门">
      </el-table-column>
      <el-table-column
        prop="address"
        label="创建时间">
      </el-table-column>
      <el-table-column
        prop="address"
        label="创建人">
      </el-table-column>
      <el-table-column
        prop="address"
        label="状态">
      </el-table-column>
      <el-table-column
        prop="address"
         fixed="right"
        label="操作">
        <template slot-scope="scope">
        <el-button
          @click.native.prevent="deleteRow(scope.$index, tableData)"
          type="text"
          size="small">
          详情
        </el-button>
        <el-button
          @click.native.prevent="deleteRow(scope.$index, tableData)"
          type="text"
          size="small">
          编辑
        </el-button>
        <el-button
          @click.native.prevent="deleteRow(scope.$index, tableData)"
          type="text"
          size="small">
          修改资料
        </el-button>
        <el-button
          @click.native.prevent="deleteRow(scope.$index, tableData)"
          type="text"
          size="small">
          删除
        </el-button>
      </template>
      </el-table-column>
    </el-table>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'astrict',
    components: {
    },
    data() {
        return {
            form: {
                desc: '',
                
            },
            tableData: [{
            date: '2016-05-02',
            name: '王小虎',
            address: '上海市普陀区金沙江路 1518 弄'
          }, {
            date: '2016-05-04',
            name: '王小虎',
            address: '上海市普陀区金沙江路 1517 弄'
          }, {
            date: '2016-05-01',
            name: '王小虎',
            address: '上海市普陀区金沙江路 1519 弄'
          }, {
            date: '2016-05-03',
            name: '王小虎',
            address: '上海市普陀区金沙江路 1516 弄'
          }]
        }
    },
    computed: {

    },
    mounted() {
    },
    methods: {
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
        let rowBackground = {};
        rowBackground.background = "#f5f5f5";
        if(columnIndex != 5){
            rowBackground.borderRight = "1px solid #EBEEF5";
        }
        return rowBackground;
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}

.companname {
    font-weight: 500;
    font-size: 16px;
    color: #000000;
    line-height: 50px;
}

.usertitle {
    font-weight: 500;
    font-size: 14px;
    color: #000000;
    line-height: 50px;
    position: absolute;
    left: 20px;
    top: 0px;
    width: 150px;
}

.usertitle1 {
    font-weight: 500;
    font-size: 14px;
    color: #000000;
    line-height: 50px;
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
        color: #7E7E7E;
        margin-left: 12px;
    }
}

.useraccbox {
    .useraccedit {
        display: flex;
        justify-content: flex-end;
        margin-bottom: 15px;

        img {
            width: 16px;
            height: 16px;
            margin-left: 20px;
            cursor: pointer;
        }
    }

    .useraccicon {
        border: 1px solid #D4D9D7;
        height: 116px;
        border-radius: 4px;
        padding-top: 25px;
        box-sizing: border-box;

        img {
            width: 32px;
            display: block;
            margin: 0 auto;
        }

        span {
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
            line-height: 40px;
            display: block;
            text-align: center;
        }
    }

    .useraccinfo {
        background: #FFFFFF;
        border-radius: 4px;
        border: 1px solid #F56D1C;
        padding: 12px;
        box-sizing: border-box;

        div {
            display: flex;
            align-items: center;

            .t1 {
                font-weight: 500;
                font-size: 14px;
                color: #7E7E7E;
                line-height: 30px;
                white-space: nowrap;
                width: 90px;
            }

            .t2 {
                font-weight: 500;
                font-size: 14px;
                color: #333333;
                line-height: 30px;
                overflow: hidden; //超出的文本隐藏
                text-overflow: ellipsis; //溢出用省略号显示
                white-space: nowrap;
            }

            .t3 {
                width: 48px;
                height: 19px;
                background: #F5F5F5;
                border-radius: 2px;
                font-weight: 500;
                font-size: 14px;
                color: #F56D1C;
                text-align: center;
            }
        }
    }
}

.companbox {
    padding: 0px 20px;

    .chaillist {
        margin-top: 20px;
        padding-bottom: 20px;

        div {
            display: flex;
            align-items: center;

            strong {
                font-weight: 500;
                font-size: 14px;
                color: #7E7E7E;
                white-space: nowrap;
            }

            span {
                font-weight: 500;
                font-size: 14px;
                color: #333333;

                overflow: hidden; //超出的文本隐藏
                text-overflow: ellipsis; //溢出用省略号显示
                white-space: nowrap; // 默认不换行；
            }

            img {
                width: 12px;
                margin-left: 5px;
                cursor: pointer;
            }
        }

    }

    .chaillistimg {
        display: flex;
        align-items: flex-end;
        padding-bottom: 20px;

        img {
            height: 90px;
        }

        span {
            font-weight: 500;
            font-size: 12px;
            color: #7E7E7E;
            line-height: 18px;
            margin-left: 5px;
        }
    }
}

.topflextitle {
    height: 50px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 0px 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    width: 100%;

    .toplable {
        font-weight: 500;
        font-size: 12px;
        color: #F56D1C;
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
            width: 14px;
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
</style>