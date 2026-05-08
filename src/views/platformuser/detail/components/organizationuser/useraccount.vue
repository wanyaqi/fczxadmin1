<template>
    <div class="topuser">
        <el-row :gutter="10">
            <el-col  :xs="24" :sm="24" :md="24" :lg="8" :xl="8" >
                <div style="width: 100%;background-color: #fff;padding: 0px 20px 20px 20px;border-bottom: 10px solid #F5F5F5;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/accicon.png" alt="">
                        <span>账户余额</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile">
                                <span class="t1">账户余额：</span>
                                <span class="t2">{{usertenant.balance}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">累积充值：</span>
                                <span class="t2">{{usertenant.totalAccumulateBalance}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">累积消费：</span>
                                <span class="t2">{{usertenant.totalAccumulateConsumption}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">提现手续费：</span>
                                <span class="t2">0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </el-col>
            <el-col  :xs="24" :sm="24" :md="24" :lg="16" :xl="16">
                <div style="width: 100%;background-color: #fff;padding: 0px 20px 20px 20px;border-bottom: 10px solid #F5F5F5;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/accicon03.png" alt="">
                        <span>成员总览</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="usernumber">
                            <div class="userlistchile">
                                <span class="t1">成员数</span>
                                <span class="t2">{{usertenant.memberCount}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">充电度数（度）</span>
                                <span class="t2">{{usertenant.totalDegree}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">实付金额（元）</span>
                                <span class="t2">{{usertenant.totalPayment}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">充电次数（次）</span>
                                <span class="t2">{{usertenant.totalChargeCount}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">电费（元）</span>
                                <span class="t2">{{usertenant.totalActualCostElectricity}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">服务费（元）</span>
                                <span class="t2">{{usertenant.totalActualCostService}}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </el-col>
        </el-row>
    </div>
</template>

<script>

export default {
    name: 'topuser',
    data() {
        return {
            url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        srcList: [
          'https://fuss10.elemecdn.com/8/27/f01c15bb73e1ef3793e64e6b7bbccjpeg.jpeg',
          'https://fuss10.elemecdn.com/1/8e/aeffeb4de74e2fde4bd74fc7b4486jpeg.jpeg'
        ]
        }
    },
    computed: {
    },
    props: {
        usertenant:{
            type: Object,
            default: () => {}
        }
    },
    mounted() {
    },
    methods: {

    }
}
</script>

<style lang="scss" scoped>
.interactionbox{
    padding: 0px 20px 20px 20px;
    background-color: #ffffff;
   border-bottom: 10px solid #f5f5f5;
}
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
}

.usernameinfo {
    padding-bottom: 5px;
    img {
        width: 94px;
        height: 94px;
    }
    .usernumber{
        display: flex;
        height: 50px;
        justify-content: space-between;
        .userlistchile {
            .t1 {
                font-weight: 500;
                font-size: 14px;
                display: block;
                color: #74726B;
                text-align: center;
            }

            .t2 {
                font-weight: 500;
                text-align: center;
                display: block;
                font-size: 18px;
                margin-top: 10px;
            }
        }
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