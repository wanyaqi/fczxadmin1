<template>
    <div class="topuser">
        <div class="usertitle">
            <img src="../../../../../assets/images/usericon.png" alt="">
            <span>基本信息</span>
        </div>
        <div class="usernameinfo">
            
           
           
        <el-row :gutter="10">
            <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="6">
                <div class="userlist">
                <span class="tnumber">入驻蜂潮智行的第 5125 天</span>
                <div class="userlistchile userlistchile1">
                    <span class="t1">机构名称：</span>
                    <span class="t2">长治市春意浓商贸有限公司</span>
                    <img @click="openpassword(1)" src="../../../../../assets/images/useredit.png" alt="">
                </div>
                <div class="userlistchile">
                    <span class="t1">加入日期：：</span>
                    <span class="t2">2023-02-19</span>
                </div>
            </div>
            </el-col>
            <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="6">
                <div class="userlist">
                <div class="userlistchile">
                    <span class="t1">登录账号：</span>
                    <span class="t2">18396568956</span>
                </div>
                <div class="userlistchile  userlistchile1">
                    <span class="t1">登录密码：</span>
                    <span class="t2">****</span>
                    <img @click="openpassword(2)" src="../../../../../assets/images/useredit.png" alt="">
                </div>
                <div class="userlistchile userlistchile1">
                    <span class="t1">归属地区：：</span>
                    <span class="t2">山西省 长治市 潞州区高新技术产业园区...</span>
                </div>
            </div>
            </el-col>
            <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="6">
                <div class="userlist">
                <div class="userlistchile">
                    <span class="t1">联系人：</span>
                    <span class="t2">蜂潮智行_5E831</span>
                </div>
                <div class="userlistchile userlistchile1">
                    <span class="t1">联系电话：</span>
                    <span class="t2">183 3550 5061</span>
                </div>
                <div class="userlistchile">
                    <span class="t1">加盟属性：</span>
                    <span class="t2" style="color: #F56D1C;">企业单位</span>
                </div>
            </div>
            </el-col>
            <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="6">
                <div class="userlist">
                <div class="userlistchile">
                    <span class="t1">充电费折扣：</span>
                    <span class="t2">无折扣</span>
                </div>
                <div class="userlistchile userlistchile1">
                    <span class="t1">服务费折扣：</span>
                    <span class="t2" style="color: #F56D1C;">65折</span>
                </div>
                <div class="userlistchile userlistchile1">
                    <span class="t1">公司税号/身份证号：</span>
                    <span class="t2">911404257296626076</span>
                </div>
                <!-- <div style="height: 20px;">
                    </div> -->
            </div>
            </el-col>
        </el-row>
           
        </div>
    </div>
</template>

<script>

export default {
    name: 'topuser',
    data() {
        return {
        }
    },
    computed: {
    },
    props: {
    },
    mounted() {
    },
    methods: {

        openpassword(type){
            this.$prompt(type==1?'请输入新的机构名称':'请输入新的登录密码', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                // inputPattern: /[\w!#$%&'*+/=?^_`{|}~-]+(?:\.[\w!#$%&'*+/=?^_`{|}~-]+)*@(?:[\w](?:[\w-]*[\w])?\.)+[\w](?:[\w-]*[\w])?/,
                // inputErrorMessage: '邮箱格式不正确'
            }).then(({ value }) => {
                this.$message({
                    type: 'success',
                    message: '你的密码是: ' + value
                });
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '取消输入'
                });       
            });
        },
    }
}
</script>

<style lang="scss" scoped>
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
    padding: 0px 30px 15px 30px;
    box-sizing: border-box;
    border-bottom: 10px solid #F5F5F5;
}

.usernameinfo {
   

    img {
        width: 94px;
        height: 94px;
    }

    .userlist {
        .tnumber {
            display: block;
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
        }

        .userlistchile {
            display: flex;
            align-items: center;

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