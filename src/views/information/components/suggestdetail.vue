<template>
    <div class="content">
        <div class="userinfo">
            <div class="usertopname">
                <img class="t6" src="../../../assets/images/profile.jpg" alt="">
                <div class="t1">
                    <div class="t2">
                        <span>蜂潮智行-TK2D</span>
                        <img src="../../../assets/images/lv1.png" alt="">
                    </div>
                    <div class="t3">
                        <span>创作达人</span>
                        <span>联盟商家</span>
                    </div>
                </div>
                <span class="t4">2026-01-12 15:46:32</span>
            </div>
        </div>
        <div class="contentcolor">
            <span class="title">被举报文章：</span>
            <span class="content1">文章标题加粗了下面是发文章的人和正文</span>
            <div class="usertopname">
                <img class="t6" src="../../../assets/images/profile.jpg" alt="">
                <div class="t1">
                    <div class="t2">
                        <span>蜂潮智行-TK2D</span>
                        <img src="../../../assets/images/lv1.png" alt="">
                    </div>
                    <div class="t3">
                        <span>创作达人</span>
                        <span>联盟商家</span>
                    </div>
                </div>
                <span class="t4">2026-01-12 15:46:32</span>
            </div>
            <div style="margin-top: 20px;">
                <span>文章内容</span>
            </div>
            <div class="idstyle">
                <span class="t11">文章ID：</span>
                <span class="t12">12345</span>
                <img src="../../../assets/images/copyucon.png" alt="">
            </div>
        </div>

        <div class="contentcolor" style="margin-top: 20px;">
            <div class="idstyle" style="margin-top: 0px;">
                <span class="t11" style="color: #EF001E;">举报原因：</span>
                <span class="t12" style="color: #4DC170;">虚假不实</span>
            </div>
            <div style="font-size: 14px;color: #333333;margin-top: 10px;line-height: 24px;">举报内容举报内容举报内容举报内容举报内容</div>
        </div>
        <p style="line-height: 54px;font-size: 14px;
color: #F56D1C;padding-left: 20px;">用户举报</p>
        <div class="contentcolor" style="padding: 0px;border: 0px;">
            <el-input type="textarea" v-model="desc" :rows="6" placeholder="管理人员请填写处理意见"></el-input>
        </div>
        <div class="contentm">
            <!-- <div class="artitle">
                <p>充电枪跳枪怎么办? </p>
            </div> -->
            <div class="contentbox">
                <div>
                    这里是用户建议的文字详情这里是用户建议的文字详情这里是用户建议的文字详情这里是用户建议的文字详情？这里是用户建议的文字详情这里是用户建议的文字详情这里是用户建议的文字详情这里是用户建议的文字详情？这里是用户建议的文字详情这里是用户建议的文字详情这里是用户建议的文字详情这里是用户建议的文字详情？
                </div>
            </div>
            <div style="margin-top: 20px;">
                <img src="../../../assets/images/profile.jpg" alt="" style="width: 180px;height: 180px;">
            </div>
            <div class="artitle">
                <p>联系方式：1231321</p>
            </div>
            <div class="typelist">
                <span style="color: #4DC170;">其他建议</span>
                <span style="color: #F56D1C;">用户建议</span>
                <span style="color: #FE0000;">充电</span>
            </div>
        </div>
        <div class="sendinfo">
            <div class="">
                <el-input type="textarea" v-model="desc" :rows="6" placeholder="管理人员请填写处理意见"></el-input>
            </div>
            <div style="display: flex;align-items: center;padding: 20px 0px;">
                <span style="font-size: 14px;color: #7E7E7E;">提交工单部门：</span>
                <el-checkbox-group v-model="checkList">
                    <el-checkbox label="技术部"></el-checkbox>
                    <el-checkbox label="运营部"></el-checkbox>
                    <el-checkbox label="美编部"></el-checkbox>
                    <el-checkbox label="客服部"></el-checkbox>
                </el-checkbox-group>
            </div>
            <div style="display: flex;margin: 20px 0px;align-items: center;    justify-content: flex-end;">
                <el-button type="primary">完成</el-button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'realorder',
    dicts: [],
    components: {
    },
    data() {
        return {
            desc: null,
            checkList: ['技术部', '运营部', '美编部', '客服部']
        }
    },
    computed: {

    },
    mounted() {
    },
    methods: {
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
    box-sizing: border-box;
    width: calc(100% - 40px);
    margin-left: 20px;
    background-color: #F5F5F5;
}

.contentcolor {
    width: calc(100% - 40px);
    margin-left: 20px;
    background: linear-gradient(90deg, #FFFFFF 0%, #FFF9F7 100%);
    border-radius: 0px 0px 0px 0px;
    border: 1px solid #D4D9D7;
    padding: 20px;
    box-sizing: border-box;

    .title {
        font-weight: 500;
        font-size: 14px;
        color: #EF001E;
        display: block;
        margin-bottom: 10px;
    }

    .content1 {
        font-size: 14px;
        color: #000000;
        display: block;
        margin-bottom: 10px;
        line-height: 24px;

    }

    .idstyle {
        display: flex;
        align-items: center;
        margin-top: 20px;

        .t11 {
            color: #7E7E7E;
            font-size: 14px;
        }

        .t12 {
            color: #333333;
            font-size: 14px;
        }

        img {
            width: 14px;
            height: 14px;
        }
    }
}

.sendinfo {
    padding: 20px;
    box-sizing: border-box;
    background-color: #F5F5F5;
}

.userinfo {
    padding: 20px;
    overflow: hidden;
}

.typelist {
    display: flex;
    align-items: center;
    margin-top: 20px;

    span {
        font-weight: 500;
        font-size: 14px;
        margin-right: 20px;
    }
}

.huidastyle {
    font-size: 14px;
    color: #333333;
    font-weight: 500;
    width: 34px;
    text-align: center;
    border-bottom: 2px solid #EC6615;
}

.usertopname {
    display: flex;
    align-items: center;

    .t6 {
        width: 40px;
        height: 40px;
        border-radius: 20px;
    }

    .t1 {
        padding: 0px 10px;

        .t2 {
            display: flex;
            align-items: center;

            img {
                width: 48px;
                margin-left: 5px;
            }

            span {
                font-weight: 500;
                font-size: 14px;
                color: #333333;
            }
        }

        .t3 {
            display: flex;
            align-items: center;

            span {
                font-size: 12px;
                color: #7E7E7E;
                margin-right: 5px;
            }
        }
    }

    .t4 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
        margin-left: auto;
    }
}

.usertop {
    display: flex;
    align-items: center;

    img {
        width: 40px;
        height: 40px;
        border-radius: 20px;
    }

    .t1 {
        font-weight: 500;
        font-size: 14px;
        color: #333333;
        margin: 0px 10px;
    }

    .t2 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
    }
}


.contentm {
    padding: 0px 20px 20px 20px;

    .artitle {

        p {
            font-weight: 500;
            font-size: 14px;
            color: #000000;
        }
    }

    .contentbox {
        margin-top: 20px;

        div {
            font-weight: 500;
            font-size: 16px;
            color: #000000;
        }
    }

}
</style>