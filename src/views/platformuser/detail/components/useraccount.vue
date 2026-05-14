<template>
    <div class="topuser">
        <el-row :gutter="10">
            <el-col  :xs="24" :sm="24" :md="24" :lg="12" :xl="8">
                <div style="width: 100%;height: 238px;background-color: #fff;padding: 0px 20px 20px 20px;border-bottom: 10px solid #F5F5F5;">
                    <div class="usertitle">
                        <img src="../../../../assets/images/accicon.png" alt="">
                        <span>账户信息</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile">
                                <span class="t1">米豆数量：</span>
                                <span class="t2">{{ userdata.integral }}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">账户余额：</span>
                                <span class="t2">{{ userdata.balance }} 元</span>
                                <img src="../../../../assets/images/useredit.png" alt="">
                            </div>
                            <div class="userlistchile">
                                <span class="t1">账户E值：</span>
                                <span class="t2">{{ userdata.evalue }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="usertitle">
                        <img src="../../../../assets/images/accicon01.png" alt="">
                        <span>账户提现</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile">
                                <span class="t1">开户银行：</span>
                                <span class="t2">{{boundDebitList?boundDebitList.bankName:'-'}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">姓名：</span>
                                <span class="t2">{{boundDebitList?boundDebitList.customerName:'-'}}</span>
                            </div>
                            <div class="userlistchile" style="width: 100%;">
                                <span class="t1">银行卡号：</span>
                                <span class="t2">{{boundDebitList?boundDebitList.bankNumber:'-'}}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </el-col>
            <el-col  :xs="24" :sm="24" :md="24" :lg="12" :xl="8">
                <div style="width: 100%;height: 238px;background-color: #fff;padding: 0px 20px 20px 20px;border-bottom: 10px solid #F5F5F5;">
                    <div class="usertitle">
                        <img src="../../../../assets/images/accicon.png" alt="">
                        <span>车辆信息</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile">
                                <span class="t1">车牌号码：</span>
                                <span class="t2">{{vehicleList?vehicleList.licensePlate:'-'}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">车型：</span>
                                <span class="t2" v-if="vehicleList">{{vehicleList.useType ==1?'私家车':vehicleList.useType==2?'网约车':vehicleList.useType==3?'出租车':vehicleList.useType==4?'物流车':vehicleList.useType==5?'通勤大巴':'-'}}</span>
                                <span class="t2" v-else>-</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">品牌车系：</span>
                                <span class="t2">{{vehicleList?vehicleList.brand:'-'}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">VIN：</span>
                                <span class="t2">{{vehicleList?vehicleList.code:'-'}}</span>
                            </div>
                            <div class="userlistchile" style="align-items: flex-start">
                                <span class="t1">驾驶证：</span>
                                <div class="t3" style="display: flex;">
                                    <!-- <img src="../../../../assets/images/profile.jpg" alt=""> -->
                                    <el-image 
                                    v-if="vehicleList"
                                        style="width: 70px; height: 70px;margin-right: 10px;"
                                        :src="userdata.serverUrl+vehicleList.drivierLicenseFront" 
                                        :preview-src-list="[userdata.serverUrl+vehicleList.drivierLicenseFront]">
                                    </el-image>
                                    <span v-else>-</span>
                                    <el-image 
                                    v-if="vehicleList"
                                        style="width: 70px; height: 70px"
                                        :src="userdata.serverUrl+vehicleList.drivierLicenseOpposite" 
                                        :preview-src-list="[userdata.serverUrl+vehicleList.drivierLicenseOpposite]">
                                    </el-image>
                                </div>
                            </div>
                            <div class="userlistchile" style="align-items: flex-start">
                                <span class="t1">行驶证：</span>
                                <div class="t3" style="display: flex;">
                                    <!-- <img src="../../../../assets/images/profile.jpg" alt=""> -->
                                    <el-image 
                                    v-if="vehicleList"
                                        style="width: 70px; height: 70px;margin-right: 10px;"
                                        :src="userdata.serverUrl+vehicleList.drivingLicenseFront" 
                                        :preview-src-list="[userdata.serverUrl+vehicleList.drivingLicenseFront]">
                                    </el-image>
                                    <span v-else>-</span>
                                    <el-image 
                                    v-if="vehicleList"
                                        style="width: 70px; height: 70px"
                                        :src="userdata.serverUrl+vehicleList.drivingLicenseOpposite" 
                                        :preview-src-list="[userdata.serverUrl+vehicleList.drivingLicenseOpposite]">
                                    </el-image>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </el-col>
            <el-col  :xs="24" :sm="24" :md="24" :lg="24" :xl="8">
                <div style="width: 100%;height: 238px;background-color: #fff;padding: 0px 20px 20px 20px;border-bottom: 10px solid #F5F5F5;">
                    <div class="usertitle">
                        <img src="../../../../assets/images/accicon02.png" alt="">
                        <span>收货地址</span>
                    </div>
                    <div class="usernameinfo" style="overflow-y: scroll;height: 160px;">
                        <div class="userlist" v-for="(item,index) in addressList" :key="index">
                            <div class="userlistchile">
                                <span class="t1">收件人 ：</span>
                                <span class="t2">{{item.name || '-'}}</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">手机号：</span>
                                <span class="t2">{{item.mobile || '-'}}</span>
                            </div>
                            <div class="userlistchile" style="width: 100%;align-items: flex-start">
                                <span class="t1">收货地址：</span>
                                <span class="t2" style="flex: 1;">{{item.province+item.city+item.county+item.address}}</span>
                            </div>
                        </div>
                        <div class="noaddress" v-if="addressList.length == 0">
                            <img src="../../../../assets/images/nopage.png" alt="">
                            <span>暂无收货地址</span>
                        </div>
                    </div>
                </div>
            </el-col>
        </el-row>
        <div class="interactionbox">
            <div class="usertitle">
                <img src="../../../../assets/images/accicon02.png" alt="">
                <span>互动贡献</span>
            </div>
            <div class="hdstyle">
                <div>
                    <span class="t1">消费金额：</span>
                    <span class="t2">{{userdata.accumulateConsumption}}</span>
                </div>
                <div>
                    <span class="t1">充电次数：</span>
                    <span class="t2">{{userdata.accumulateConsumption}}</span>
                </div>
                <div>
                    <span class="t1">商城单量：</span>
                    <span class="t2">0</span>
                </div>
                <div>
                    <span class="t1">发帖量：</span>
                    <span class="t2">{{userdata.release}}</span>
                </div>
                <div>
                    <span class="t1">点击量：</span>
                    <span class="t2">{{userdata.likes}}</span>
                </div>
                <div>
                    <span class="t1">收藏量：</span>
                    <span class="t2">{{userdata.collect}}</span>
                </div>
                <div>
                    <span class="t1">转发数：</span>
                    <span class="t2">0</span>
                </div>
                <div>
                    <span class="t1">评论数：</span>
                    <span class="t2">0</span>
                </div>
                <div>
                    <span class="t1">粉丝数：</span>
                    <span class="t2">{{ userdata.fans }}</span>
                </div>
                <div>
                    <span class="t1">关注数：</span>
                    <span class="t2">{{userdata.follow}}</span>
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
        userdata:{
            type: Object,
            default: () => {}
        },
        boundDebitList:{
            type: Object,
            default: () => {}
        },
        vehicleList:{
            type: Object,
            default: () => {}
        },
        addressList:{
            type: Array,
            default: () => []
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
    .noaddress{
        width: 100%;
        img{
            width: 114px;
            height: 100px;
            margin: 0 auto;
            display: block;
        }
        span{
            display: block;
            margin-top: 20px;
            text-align: center;
            font-size: 14px;
            color: #74726B;
        }
    }
    .userlist {
        display: flex;
    flex-wrap: wrap;  /* 自动换行 */
    gap: 10px;   
    margin-bottom: 15px;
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