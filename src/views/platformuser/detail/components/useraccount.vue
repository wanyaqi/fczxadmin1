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
                                <span class="t2">1895</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">账户余额：</span>
                                <span class="t2">10000.00 元</span>
                                <img src="../../../../assets/images/useredit.png" alt="">
                            </div>
                            <div class="userlistchile">
                                <span class="t1">账户E值：</span>
                                <span class="t2">11895</span>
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
                                <span class="t2">中国银行储蓄卡</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">姓名：</span>
                                <span class="t2">张丹微</span>
                            </div>
                            <div class="userlistchile" style="width: 100%;">
                                <span class="t1">银行卡号：</span>
                                <span class="t2">8959 5956 6621 6321 321</span>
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
                                <span class="t2">晋D888888</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">车型：</span>
                                <span class="t2">出租车</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">品牌车系：</span>
                                <span class="t2">比亚迪海豹</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">VIN：</span>
                                <span class="t2">465464V46E54FD54S</span>
                            </div>
                            <div class="userlistchile" style="align-items: flex-start">
                                <span class="t1">驾驶证：</span>
                                <div class="t3" style="display: flex;">
                                    <!-- <img src="../../../../assets/images/profile.jpg" alt=""> -->
                                    <el-image 
                                        style="width: 70px; height: 70px;margin-right: 10px;"
                                        :src="url" 
                                        :preview-src-list="srcList">
                                    </el-image>
                                    <el-image 
                                        style="width: 70px; height: 70px"
                                        :src="url" 
                                        :preview-src-list="srcList">
                                    </el-image>
                                </div>
                            </div>
                            <div class="userlistchile" style="align-items: flex-start">
                                <span class="t1">行驶证：</span>
                                <div class="t3" style="display: flex;">
                                    <!-- <img src="../../../../assets/images/profile.jpg" alt=""> -->
                                    <el-image 
                                        style="width: 70px; height: 70px;margin-right: 10px;"
                                        :src="url" 
                                        :preview-src-list="srcList">
                                    </el-image>
                                    <el-image 
                                        style="width: 70px; height: 70px"
                                        :src="url" 
                                        :preview-src-list="srcList">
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
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile">
                                <span class="t1">收件人 ：</span>
                                <span class="t2">王小白</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">手机号：</span>
                                <span class="t2">18995955959 </span>
                            </div>
                            <div class="userlistchile" style="width: 100%;align-items: flex-start">
                                <span class="t1">收货地址：</span>
                                <span class="t2" style="flex: 1;">山西省长治市潞州区太行西街街道中央商务大厦1002室内 大厦1002室内</span>
                            </div>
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
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">充电次数：</span>
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">商城单量：</span>
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">发帖量：</span>
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">点击量：</span>
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">收藏量：</span>
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">转发数：</span>
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">评论数：</span>
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">粉丝数：</span>
                    <span class="t2">25642.32</span>
                </div>
                <div>
                    <span class="t1">关注数：</span>
                    <span class="t2">25642.32</span>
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