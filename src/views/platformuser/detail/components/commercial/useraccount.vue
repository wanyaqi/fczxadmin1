<template>
    <div class="topuser">
        <el-row :gutter="10">
            <el-col  :xs="24" :sm="24" :md="24" :lg="24" :xl="8" >
                <div style="width: 100%;background-color: #fff;padding: 0px 20px 20px 20px;border-bottom: 10px solid #F5F5F5;height: 360px;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/accicon.png" alt="">
                        <span>账户余额</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile">
                                <span class="t1">账户余额：</span>
                                <span class="t2">1895</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">待入账金额：</span>
                                <span class="t2">10000.00 元</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">已到卡金额：</span>
                                <span class="t2">27953.70  元</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">提现手续费：</span>
                                <span class="t2">200.00  元</span>
                            </div>
                        </div>
                    </div>
                    <div class="usertitle">
                        <img src="../../../../../assets/images/accicon01.png" alt="">
                        <span>账户提现</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile" style="width: 100%;">
                                <span class="t1">开户银行：</span>
                                <span class="t2">长治潞州农村商业银行股份有限公司融泰支行</span>
                            </div>
                            <div class="userlistchile" style="width: 100%;">
                                <span class="t1">银行卡号：</span>
                                <span class="t2">8959 5956 6621 6321 321</span>
                            </div>
                            <div class="userlistchile" style="width: 100%;">
                                <span class="t1">手机号：</span>
                                <span class="t2">15513145205</span>
                            </div>
                        </div>
                    </div>
                </div>
            </el-col>
            <el-col  :xs="24" :sm="24" :md="24" :lg="12" :xl="8">
                <div style="width: 100%;background-color: #fff;padding: 0px 20px 20px 20px;border-bottom: 10px solid #F5F5F5;height: 360px;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/accicon.png" alt="">
                        <span>商户信息</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile" style="width: 100%;">
                                <span class="t1">主营类别：</span>
                                <span class="t2">食品与生鲜</span>
                            </div>
                            <div class="userlistchile" style="width: 100%;">
                                <span class="t1">详细地址：</span>
                                <span class="t2">山西省长治市太行北路198号福万达2幢103室</span>
                            </div>
                            <div class="userlistchile" style="align-items: flex-start;width: 100%;">
                                <span class="t1">统一社会信用代码：</span>
                                <span class="t2">91140100MA0KAJGL5J</span>
                            </div>
                            <div class="userlistchile" style="align-items: flex-start;width: 100%;">
                                <span class="t1">营业执照：</span>
                                <div class="t3" style="display: flex;">
                                    <!-- <img src="../../../../assets/images/profile.jpg" alt=""> -->
                                    <el-image 
                                        style="width: 70px; height: 70px;margin-right: 10px;"
                                        :src="url" 
                                        :preview-src-list="srcList">
                                    </el-image>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </el-col>
            <el-col  :xs="24" :sm="24" :md="24" :lg="12" :xl="8">
                <div style="width: 100%;background-color: #fff;padding: 0px 20px 20px 20px;border-bottom: 10px solid #F5F5F5;height: 360px;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/accicon02.png" alt="">
                        <span>商户法人</span>
                    </div>
                    <div class="usernameinfo">
                        <div class="userlist">
                            <div class="userlistchile" style="width: 100%;align-items: flex-start;">
                                <span class="t1">门店logo ：</span>
                                <span class="t2">
                                    <img style="width: 100px;height: 100px;" src="../../../../../assets/images/profile.jpg" alt="">
                                </span>
                            </div>
                            <div class="userlistchile" style="width: 100%;">
                                <span class="t1">店铺简介 ：</span>
                                <span class="t2">官方自营·品质保证 本店为蜂潮智行官方直营渠道，主营会员特</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">法人姓名 ：</span>
                                <span class="t2">霍凯泽</span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">证件类型：</span>
                                <span class="t2">身份证 </span>
                            </div>
                            <div class="userlistchile">
                                <span class="t1">身份证号：</span>
                                <span class="t2">140411199010151254 </span>
                            </div>
                            
                            <div class="userlistchile" style="align-items: flex-start;width: 100%;">
                                <span class="t1">身份证正背：</span>
                                <div class="t3" style="display: flex;">
                                    <!-- <img src="../../../../assets/images/profile.jpg" alt=""> -->
                                    <el-image 
                                        style="width: 70px; height: 70px;margin-right: 10px;"
                                        :src="url" 
                                        :preview-src-list="srcList">
                                    </el-image>
                                    <el-image 
                                        style="width: 70px; height: 70px;margin-right: 10px;"
                                        :src="url" 
                                        :preview-src-list="srcList">
                                    </el-image>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </el-col>
            <div style="clear:both"></div>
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