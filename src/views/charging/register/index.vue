
<template>
    <div class="content">
        <!-- <div class="topflextitle">
            <div class="titlename">终端列表</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div> -->
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <div class="ordernum">
                <span class="t1">终端列表</span>
                <span class="t2">共{{data.length}}条消息</span>
            </div>
            <el-row :gutter="20">
                <el-col  :xs="24" :sm="24" :md="24" :lg="12" v-for="(item,index) in data" :key="index">
                    <div class="listbox">
                        <div class="toptitle" :class="index%2==0?'toptitle1':''">
                            <img src="../../../assets/images/order/iconmenu.png" alt="">
                            <span>{{item.name}}</span>
                        </div>
                        <div class="itembox">
                            <div><strong>电站ID：</strong><span>{{ item.stationId }}</span></div>
                            <div><strong>运营商名称：</strong><span>{{ item.serviceProvider }}</span></div>
                            <div><strong>建站时间：</strong><span>{{ item.createTime?parseTime(item.createTime):'-' }}</span></div>
                            <div><strong>正式投运时间：</strong><span>{{ item.operationTime?parseTime(item.operationTime):'-' }}</span></div>
                            <div><strong>充电站备案号：</strong><span>-</span></div>
                            <div><strong>申报公司名称：</strong><span>{{ item.serviceProvider }}</span></div>
                            <div><strong>统一社会信用代码：</strong><span>-</span></div>
                            <div><strong>站点类型：</strong><span>企业</span></div>
                            <div><strong>建设场所：</strong><span><dict-tag :options="dict.type.constructionsite" :value="item.constructionSite"/></span></div>
                            
                            <div><strong>站点额定总功率：</strong><span>120kw</span></div>
                        </div>
                        <img src="../../../assets/images/order/listback.png" alt="" class="backimg">
                    </div>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
import { stationList } from "@/api/order/index"
export default {
    name: 'register',
    dicts: ['constructionsite'],
    components: {
    },
    data() {
        return {
            data:[]
        }
    },
    computed: {

    },
    mounted() {
        this.getstation_list()
    },
    methods: {
         //获取电站列表
         getstation_list(){
            let that = this
            stationList().then(response => {
                console.log(response)
                this.data = response.rows
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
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
.listbox{
    width: 100%;
    border-radius: 4px;
border: 1px solid #D4D9D7;
position: relative;
margin-bottom: 20px;
.backimg{
    position: absolute;
    right: 0px;
    bottom: 0px;
    height: 100%;
    z-index: 1;
}
    .toptitle{
        display: flex;
        position: relative;
        z-index: 2;
        align-items: center;
        justify-content: center;
        background: #FFF9F7;
        height: 38px;
        border-bottom: 1px solid #D4D9D7;
        margin-top: 0px;
        img{
            width: 14px;
            height: 14px;
        }
        span{
            font-size: 14px;
            color: #333333;
            margin-left: 6px;
        }
    }
    .toptitle1{
        background: #EFF6FE;
    }
    .itembox{
        padding-bottom: 20px;
        position: relative;
        z-index: 2;
        >div{
            margin-top: 15px;
            display: flex;
            strong{
                display: block;
                width: 150px;
                text-align: right;
                font-weight: 500;
                font-size: 14px;
                color: #7E7E7E;
            }
            span{
                font-weight: 500;
font-size: 14px;
color: #333333;
            }
        }
    }
}

.ordernum {
    width: 100%;
    height: 24px;
    line-height: 64px;
    display: flex;
    align-items: center;
    margin-bottom: 15px;
    .t1 {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
    }
    img{
        width: 14px;
        height: 14px;
        margin-left: 5px;
    }
    .t2 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
        margin-left: 7px;
    }
}
</style>