<template>
    <div class="content">
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="userinfo">
            <div class="usertop">
                <img src="../../../assets/images/profile.jpg" alt="">
                <span class="t1">蜂潮智行-TK2D</span>
                <span class="t2">提问者 2026-01-12 15:46:32</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="contentm">
            <div class="artitle">
                <p>充电枪跳枪怎么办?  </p>
            </div>
            <div class="contentbox">
                <div>这里是内容</div>
            </div>
        </div>
        <div class="sendinfo">
            <div class="">
                <span class="huidastyle">回答</span>
                <div class="usertop" style="margin-top: 20px;">
                    <img src="../../../assets/images/profile.jpg" alt="">
                    <span class="t1">蜂潮智行-TK2D</span>
                    <span class="t2">提问者 2026-01-12 15:46:32</span>
                </div>
            </div>
            <div style="display: flex;margin: 20px 0px;align-items: center;">
                <span style="margin-right: auto;display: block;">10-11 20:39</span>
                <el-button type="primary">修改</el-button>
                <el-button >删除</el-button>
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
}
.sendinfo{
    padding: 20px;
    box-sizing: border-box;
    background-color: #F5F5F5;
}
.userinfo {
    padding: 20px;
    overflow: hidden;
}
.huidastyle{
    font-size: 14px;
color: #333333;
font-weight: 500;
width: 34px;
text-align: center;
border-bottom: 2px solid #EC6615;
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
        border-bottom: 1px solid #CDCDCD;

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