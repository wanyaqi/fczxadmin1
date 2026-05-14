<template>
    <div class="content">
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="userinfo">
            <div class="usertop">
                <img src="../../../assets/images/profile.jpg" alt="">
                <span class="t1">蜂潮智行-TK2D</span>
                <span class="t2">作者 2026-01-12 15:46:32</span>
            </div>
            <div class="usernumitem">
                <span class="title">互动</span>
                <div class="numbox">
                    <div>
                        <span>点击量：</span>
                        <span class="t3">7</span>
                    </div>
                    <div>
                        <span>点赞量：</span>
                        <span class="t3">7</span>
                    </div>
                    <div>
                        <span>收藏量：</span>
                        <span class="t3">7</span>
                    </div>
                    <div>
                        <span>转发数：</span>
                        <span class="t3">7</span>
                    </div>
                    <div>
                        <span>评论数：</span>
                        <span class="t3">7</span>
                    </div>
                </div>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="contentm">
            <div class="artitle">
                <p>成品油价年内第八涨要来！</p>
            </div>
            <div class="contentbox">
                <div>这里是内容</div>
            </div>
            <div class="tagbox">
                <span>#蜂潮联盟#</span>
                <span>#蜂潮联盟#</span>
                <span>#蜂潮联盟#</span>
                <span>#蜂潮联盟#</span>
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

.userinfo {
    padding: 20px;
    overflow: hidden;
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

.usernumitem {
    margin-top: 30px;

    .title {
        display: block;
        font-weight: 500;
        font-size: 18px;
        color: #000000;
    }

    .numbox {
        display: flex;
        margin-top: 10px;

        div {
            margin-right: 20px;

            span {
                font-weight: 500;
                font-size: 14px;
                color: #74726B;
            }

            .t3 {
                font-weight: 700;
                font-size: 14px;
                color: #000000;
            }
        }
    }
}

.contentm {
    padding: 0px 20px 20px 20px;

    .artitle {
        border-bottom: 1px solid #CDCDCD;

        p {
            font-weight: 500;
            font-size: 24px;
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

    .tagbox {
        margin-top: 20px;

        span {
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
            margin-right: 10px;
        }
    }
}
</style>