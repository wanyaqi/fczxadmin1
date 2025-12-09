<template>
    <div class="content">

        <div class="topflextitle">
            <div class="titlename">消息中心</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>

        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="msgcontent">
            <div class="leftbox">
                <div>
                    <span>系统消息</span>
                    <strong>1</strong>
                </div>
                <div>
                    <span>系统消息</span>
                    <strong>1</strong>
                </div>
            </div>
            <div class="rightbox">
                <div class="top">
                    <span class="t1">全部消息</span>
                    <el-checkbox v-model="checked">只看未读</el-checkbox>
                </div>
                <div class="maglistdata">
                    <div class="maglistdatach">
                        <div>
                            <strong></strong>
                            <span>蜂潮智行平台充电站运营商户基本操作规范 拷贝</span>
                        </div>
                        <span>充电站运营商户基本操作规范 拷贝</span>
                        <span>2025-09-29 17:56:01 拷贝 2</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'astrict',
    components: {
    },
    data() {
        return {
            form: {
                desc: '',
                
            },
            checked:false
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
    height: calc(100% - 90px);
}
.msgcontent{
    width: calc(100% - 40px);
    margin-left: 20px;
    margin-top: 20px;
    height: 100%;
    box-sizing: border-box;
    border: 1px solid #F1F1F1;
    border-radius: 4px;
    display: flex;
    .leftbox{
        height: 100%;
        width: 170px;
        border-right: 1px solid #F1F1F1;
        box-sizing: border-box;
        div{
            width: 169px;
            height: 42px;
            cursor: pointer;
            background: #FFFFFF;
            border-bottom: 1px solid #F1F1F1;
            display: flex;
            align-items: center;
            justify-content: center;
            span{
                font-weight: 500;
                font-size: 14px;
                color: #333333;
            }
            strong{
                width: 14px;
                height: 14px;
                display: block;
                background: #FF0000;
                border-radius: 50%;
                font-weight: 500;
                font-size: 12px;
                margin-left: 12px;
                color: #FFFFFF;
                line-height: 14px;
                text-align: center;
            }
        }
        .active{
            span{
                color: #F56D1C; 
            }
        }
    }
    .rightbox{
        flex: 1;
        padding: 0px 15px;
        .top{
            width: 100%;
            height: 42px;
            align-items: center;
            display: flex;
            border-bottom: 1px solid #F1F1F1;
            .t1{
                font-weight: 500;
font-size: 14px;
color: #333333;
margin-right: 15px;
            }
        }
        .maglistdata{
            padding: 15px 0px;
            border-bottom: 1px solid #F1F1F1;
        }
        .maglistdatach{
            width: 100%;
            div{
                display: flex;
                align-items: center;
                strong{
                    width: 4px;
                    height: 4px;
                    background: #FF0000;
                    border-radius: 50%;
                    display: block;
                    margin-right: 10px;
                }
                span{
                    font-weight: 600;
font-size: 16px;
color: #333333;
                }
            }
            
            span{
                    font-weight: 500;
                    display: block;
                    font-size: 14px;
                    color: #333333;
                    line-height: 26px;
                }
        }
    }
}
.topflextitle {
    height: 50px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 0px 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    width: 100%;

    .toplable {
        font-weight: 500;
        font-size: 12px;
        color: #F56D1C;
        margin-left: 10px;
    }

    .titlename {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
        line-height: 50px;
    }

    .sybox {
        display: flex;
        // display: inline-block;
        width: 95px;
        height: 50px;
        align-items: center;
        margin-left: auto;
        position: absolute;
        cursor: pointer;
        right: 10px;
        top: 0px;
        background: #ffffff;

        img {
            width: 14px;
            height: 14px;
        }

        span {
            font-weight: 500;
            margin-left: 10px;
            font-size: 14px;
            color: #333333;
        }
    }
}
</style>