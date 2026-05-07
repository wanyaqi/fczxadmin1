<template>
    <div class="topuser">
            <div   style="height: auto;">
                <div style="width: 100%;height: 100%;background-color: #fff;padding: 0px 20px 0px 20px;">
                    <div class="usertitle">
                        <img src="../../../../assets/images/icon05.png" alt="">
                        <span>电站消费</span>
                    </div>
                    <div>
                        <el-table :data="chargeOrderStatistics"  style="width: 100%">
                            <el-table-column  prop="stationName" label="电站名称" min-width="220px"></el-table-column>
                            <el-table-column  prop="chargeCount" label="充电次数"></el-table-column>
                            <el-table-column prop="totalPayment" label="充电金额（元）" min-width="130"></el-table-column>
                        </el-table>
                    </div>
                </div>
            </div>
            <div  style="height: auto;width: calc(34% - 20px);margin:0px 10px;">
                <div style="width: 100%;height: 100%;background-color: #fff;padding: 0px 20px 0px 20px;">
                    <div class="usertitle">
                        <img src="../../../../assets/images/icon06.png" alt="">
                        <span>星级变动</span>
                    </div>
                    <div>
                        <el-table :data="tableData1"  style="width: 100%">
                            <el-table-column  prop="date" label="时间" min-width="160px"></el-table-column>
                            <el-table-column  prop="name" label="类型"></el-table-column>
                            <el-table-column prop="address" label="会员星级" min-width="90"></el-table-column>
                        </el-table>
                    </div>
                </div>
            </div>
            <div   style="height: auto;">
                <div style="width: 100%;height: 100%;background-color: #fff;padding: 0px 20px 0px 20px;">
                    <div class="usertitle">
                        <img src="../../../../assets/images/icon07.png" alt="">
                        <span>商城消费</span>
                    </div>
                    <div>
                        <el-table :data="shopOrderStatistics"  style="width: 100%">
                            <el-table-column  prop="shopName" label="店铺名称"></el-table-column>
                            <el-table-column  prop="orderCount" label="订单数量" width="120"></el-table-column>
                            <el-table-column prop="totalPayment" label="支付金额（元）" width="120"></el-table-column>
                        </el-table>
                    </div>
                </div>
            </div>
    </div>
</template>

<script>

export default {
    name: 'topuser',
    data() {
        return {
            tableData: [{
            date: '蜂潮智行-即刻行【掌合天下】',
            name: '249',
            address: '2.21万'
          }, {
            date: '蜂潮智行-乐聪【定昌卫生院】',
            name: '120',
            address: '1256.23'
          }, {
            date: '蜂潮智行-即刻行【星瑞众创】',
            name: '89',
            address: '256.23'
          }, {
            date: '蜂潮智行-乐聪【定昌卫生院】',
            name: '89',
            address: '256.23'
          }],
            tableData1: [{
            date: '2026-04-21 10:41',
            name: '249',
            address: '一星级'
          }, {
            date: '2026-04-21 10:41',
            name: '249',
            address: '二星级'
          }, {
            date: '2026-04-21 10:41',
            name: '249',
            address: '普通用户'
          }, {
            date: '2026-04-21 10:41',
            name: '249',
            address: '普通用户'
          }],
            tableData2: [{
            date: '好物自营',
            name: '6',
            address: '300.00'
          }, {
            date: '海信电器旗舰店',
            name: '10',
            address: '305.00'
          }]
        }
    },
    computed: {
    },
    props: {
        chargeOrderStatistics: {
            type: Array,
            default: () => {
                return []
            }
        },
        shopOrderStatistics: {
            type: Array,
            default: () => {
                return []
            }
        }
    },
    mounted() {
    },
    methods: {

    }
}
</script>

<style lang="scss" scoped>
.hdstyle{
    display: flex;
    justify-content: space-between;
    div{
        .t1 {
                font-weight: 500;
                font-size: 14px;
                color: #74726B;
            }

            .t2 {
                font-weight: 500;
                font-size: 14px;
                color: #000000;
            }

    }
}
.usertitle {
    height: 49px;
    display: flex;
    align-items: center;

    img {
        width: 17px;
    }

    span {
        display: block;
        font-weight: 600;
        font-size: 14px;
        margin-left: 8px;
        color: #333333;
    }
}

.topuser {
    width: 100%;
    // padding: 0px 30px 15px 30px;
    box-sizing: border-box;
    background-color: #f5f5f5;
    border-bottom: 10px solid #f5f5f5;
    display: flex;
    >div {
        width: 32%;
    }
}

.usernameinfo {
    padding-bottom: 5px;
    img {
        width: 94px;
        height: 94px;
    }

    .userlist {
        display: flex;
    flex-wrap: wrap;  /* 自动换行 */
    gap: 10px;   
        .tnumber {
            display: block;
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
        }

        .userlistchile {
            display: flex;
            align-items: center;
            width: calc(50% - 10px);
            .t1 {
                font-weight: 500;
                font-size: 14px;
                color: #74726B;
            }

            .t2 {
                font-weight: 500;
                font-size: 14px;
                color: #000000;
            }

            img {
                width: 15px;
                height: 15px;
                margin-left: 8px;
            }
            .t3{
              
            }

            .t5 {
                width: 46px;
                margin-left: 0px;
            }
        }

        .userlistchile1 {
            margin: 10px 0px;
        }
    }
}
</style>