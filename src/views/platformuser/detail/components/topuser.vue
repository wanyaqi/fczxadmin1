<template>
       <div class="topuser">
            <div class="usertitle">
                <img src="../../../../assets/images/usericon.png" alt="">
                <span>基本信息</span>
            </div>
            <div class="usernameinfo">
                <div style="display: flex;">
                    <img :src="userdata.serverUrl+userdata.headPortrait" alt="">
                <div class="userlist">
                    <span class="tnumber">在蜂潮智行的第 {{userdata.diffDay}} 天</span>
                    <div class="userlistchile userlistchile1">
                        <span class="t1">用户昵称：</span>
                        <span class="t2">{{userdata.nickname}}</span>
                        <img src="../../../../assets/images/useredit.png" alt="">
                    </div>
                    <div class="userlistchile">
                        <span class="t1">用户性别：</span>
                        <span class="t2">{{userdata.sex== 0?'保密': userdata.sex == 1?'男':userdata.sex == 2?'女':'未知'}}</span>
                    </div>
                </div>
                </div>
                <div class="userlist">
                    <div class="userlistchile">
                        <span class="t1">登录账号：</span>
                        <span class="t2">{{userdata.phone}}</span>
                    </div>
                    <div class="userlistchile userlistchile1">
                        <span class="t1">注册地区：</span>
                        <span class="t2">{{userdata.loginIp}}</span>
                        <img src="../../../../assets/images/useredit.png" alt="">
                    </div>
                    <div class="userlistchile">
                        <span class="t1">加入日期：</span>
                        <span class="t2">{{parseTime(userdata.addtime)}}</span>
                    </div>
                </div>
                <div class="userlist">
                    <div class="userlistchile">
                        <span class="t1">登录密码：</span>
                        <span class="t2">****</span>
                        <img src="../../../../assets/images/useredit.png" alt="">
                    </div>
                    <div class="userlistchile userlistchile1">
                        <span class="t1">联系电话：</span>
                        <span class="t2">{{userdata.user}}</span>
                    </div>
                    <div class="userlistchile">
                        <span class="t1">生日日期：</span>
                        <span class="t2">{{this.parseTime(userdata.birthday)}}</span>
                    </div>
                </div>
                <div class="userlist" style="min-width: 240px;">
                    <div class="userlistchile">
                        <span class="t1">用户星级：</span>
                        <span v-if="userdata.level==0">-</span>
                        <img class="t5" v-else-if="userdata.level==1" src="../../../../assets/images/lv1.png" alt="">
                        <img class="t5" v-else-if="userdata.level==2" src="../../../../assets/images/lv2.png" alt="">
                        <img class="t5" v-else-if="userdata.level==3" src="../../../../assets/images/lv3.png" alt="">
                        <img class="t5" v-else-if="userdata.level==4" src="../../../../assets/images/lv4.png" alt="">
                        <img class="t5" v-else-if="userdata.level==5" src="../../../../assets/images/lv5.png" alt="">
                    </div>
                    <div class="userlistchile userlistchile1">
                        <span class="t1">用户头衔：</span>
                        <span class="t2" style="color: #F56D1C;">{{userdata.title||'-'}}</span>
                    </div>
                    <div style="height: 20px;">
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
        }
    },
    computed: {
    },
    props: {
        userdata:{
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
.usertitle{
    height: 49px;
    display: flex;
    align-items: center;
    img{
        width: 17px;
    }
    span{
        display: block;
        font-weight: 600;
        font-size: 14px;
        margin-left: 8px;
        color: #333333;
    }
}
.topuser{
    width: 100%;
    padding: 0px 30px 15px 30px;
    box-sizing: border-box;
    border-bottom: 10px solid #F5F5F5;
}
.usernameinfo{
    display: flex;
    align-items: center;
    justify-content: space-between;
    img{
        width: 94px;
        height: 94px;
    }
    .userlist{
        margin-left: 24px;
        .tnumber{
            display: block;
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
        }
        .userlistchile{
            display: flex;
            align-items: center;
            .t1{
                font-weight: 500;
font-size: 14px;
color: #74726B;
            }
            .t2{
                font-weight: 500;
font-size: 14px;
color: #000000;
            }
            img{
                width: 15px;
                height: 15px;
                margin-left: 8px;
            }
            .t5{
            width: 46px;
                margin-left: 0px;}
        }
        .userlistchile1{
            margin: 10px 0px;
        }
    }
}
</style>