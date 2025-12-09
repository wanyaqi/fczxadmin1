<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">乐聪即刻行充电站(星瑞众创)</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div>
            <div class="editboxleft">
                <span class="toptitle">基本信息</span>
                <div class="infobox">
                    <div class="toprdit">
                        <strong>基本信息</strong>
                        <span>编辑</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站头图：</strong>
                        <img class="t3" src="../../../assets/images/order/listback.png" alt="">
                    </div>    
                    <div class="liststyle">
                        <strong class="t1">电站名称：</strong>
                        <span class="t2">乐聪即刻行充电站(星瑞众创)</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">分润模式：</strong>
                        <span class="t2">服务费分润</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">分润比例：</strong>
                        <span class="t2">20%</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">运营状态：</strong>
                        <span class="t2">经营中</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站地址：</strong>
                        <div>
                            <span class="t2">山西省长治市体育路职业高级中学</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { stationList } from "@/api/order/index"
export default {
    name: 'period',
    dicts: ['charge_mode'],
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
}

.editboxleft {
    padding: 0px 20px;

    .toptitle {
        font-weight: 500;
        font-size: 16px;
        color: #F56D1C;
        line-height: 50px;
    }

    .infobox {
        width: 1000px;
        border-radius: 4px;
        border: 1px solid #C9C9C9;
        padding: 0px 27px;
        box-sizing: border-box;

        .toprdit {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 50px;

            strong {
                font-weight: 500;
                font-size: 14px;
                color: #333333;
            }

            span {
                height: 28px;
                padding: 0px 10px;
                border-radius: 4px;
                font-size: 14px;
                line-height: 28px;
                display: block;
                margin-left: auto;
                color: #F56D1C;
                border: 1px solid #F56D1C;
            }
        }
        .liststyle{
            display: flex;
            margin-top: 13px;
            .t1{
                font-weight: 500;
                font-size: 14px;
                color: #7E7E7E;
                margin-right: 40px;
            }
            .t3{
                width: 102px;
            }
            .t2{
                font-weight: 500;
font-size: 14px;
color: #333333;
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