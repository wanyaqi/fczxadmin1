
<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">占用订单</div>
            <span class="toplable">温馨提示：目前占位统计为后台手动添加测试桩以及插枪未启动充电订单暂不收费。</span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="occupyname">
            <el-row :gutter="10">
                <el-col :span="12">
                    <div class="occupynameleft">
                        <span class="t1">今日占位数量</span>
                        <div class="t2">
                            <span>8</span>
                        </div>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="occupynameleft leftblue">
                        <span class="t1">今日占位时长</span>
                        <div class="t2">
                            <span>12:25:</span>
                            <span style="color: #FF0000;">30</span>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 0px;">
           
            <div class="ordernum">
                <span class="t1">订单列表</span>
                <span class="t2">共300条信息</span>
            </div>
            <div>
                <div class="topheader">
                    <div style="width: 100%;height: 10px;background-color: #ffffff;"></div>
                    <div class="topheaderpos">
                        <el-row :gutter="10">
                            <el-col :span="4">
                                <div class="linerig"><span class="t1">电站信息</span><span class="t2"></span></div></el-col>
                            <el-col :span="3">
                                <div class="linerig"><span class="t1">占位信息</span><span class="t2"></span></div></el-col>
                            <el-col :span="4">
                                <div class="linerig"><span class="t1">用户昵称</span><span class="t2"></span></div></el-col>
                            <el-col :span="3">
                                <div class="linerig"><span class="t1">插枪时间</span><span class="t2"></span></div></el-col>
                            <el-col :span="3">
                                <div class="linerig"><span class="t1">交易信息</span><span class="t2"></span></div></el-col>
                            <el-col :span="3">
                                <div class="linerig"><span class="t1">占位时长</span><span class="t2"></span></div></el-col>
                            <el-col :span="4">
                                <div class="linerig"><span class="t1">操作</span></div></el-col>
                        </el-row>
                    </div>
                </div>
                <div class="listboxstawm">
                    <div v-for="i in 10" :key="i" class="listboxsta">
                        <div style="padding: 9px 20px;">
                            <el-row :gutter="10">
                                <!-- <el-col :span="4">
                                    <div class="leftcode">
                                        <img src="../../../assets/images/order/emergency3.png" alt="">
                                        <span>XRZC006-B</span>
                                    </div>
                                </el-col> -->
                                <el-col :span="4">
                                   <span class="textd">乐聪即刻行充电站(星瑞众创)</span>
                                </el-col>
                                <el-col :span="3"><span>XRZC006-B</span></el-col>
                                <el-col :span="4">
                                    <div class="nameflex textd">
                                        <span class="t1">蜂潮智行_hVnGT</span>
                                        <span class="t2">VIP1</span>
                                    </div>
                                </el-col>
                                <el-col :span="3"><span class="textd">2025-11-14 09:38</span></el-col>
                                <el-col :span="3"><span class="textd">充电时长：104 分钟</span></el-col>
                                <el-col :span="3"><span>040302</span></el-col>
                                <el-col :span="4">
                                    <div>
                                        <div v-if="i != 1">
                                            <span style="color: #7E7E7E;" @click="dialogTableVisible = true">查看详情</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                        </div>
                                        
                                        <template v-else>
                                            <div>
                                            <span style="color: #7E7E7E;">查看详情</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                            </div>
                                            
                                            <div class="openinfo">
                                                <span>充电时长：52分钟</span>
                                                <span>充电电量：14.27度</span>
                                                <span>开始充电：2025-11-14 14:08:27</span>
                                                <span>结束充电：2025-11-14 15:00:00</span>
                                                <span>充电单号：102511141</span>
                                                <span>挪车电话：15523562584</span>
                                            </div>
                                        </template>
                                    </div>
                                </el-col>
                            </el-row>
                        </div>
                    </div>
                </div>
                <div style="width: 100%;height: 45px;"></div>
                <div class="pagination">
                    <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination>
                </div>
            </div>
        </div>
       
    </div>
</template>

<script>

export default {
    name: 'realorder',
    dicts: ['charge_mode'],
    components: {
    },
    data() {
        return {
            show3: false,
            dialogTableVisible:false,
            dateRange: '',
            input: '',
            queryParams: {
                status: '1'
            }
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
            width: 12px;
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

.topheader {
    height: 52px;
    position: sticky;
    background: #ffffff;
    top: 0px;
    z-index: 1;

    .topheaderpos {
        height: 42px;
        background: #F5F5F5;
        border-radius: 8px 8px 0px 0px;
        border: 1px solid #F1F1F1;

        padding-left: 20px;
        padding-right: 20px;
        box-sizing: border-box;
    }

   
    .linerig{
    display: flex;
    height: 100%;
    width: 100%;
    align-items: center;    
    .t1{
        display: block;
        line-height: 42px;
        font-weight: 500;
        font-size: 14px;
        color: #000000;
        }
        .t2{
            width: 1px;
            height: 16px;
            display: block;
            background: #C2C3C5;
            margin-left: auto;
        }
    }
}

.pagination {
    width: 100%;
    position: fixed;
    right: 20px;
    bottom: 36px;
    background-color: #ffffff;
    height: 40px;
    align-items: center;
    display: flex;
    justify-content: flex-end;
}

.listboxstawm {
    .listboxsta {
        border-bottom: 1px solid #F2F2F2;
        border-left: 1px solid #F2F2F2;
        border-right: 1px solid #F2F2F2;
        
        box-sizing: border-box;
        cursor: pointer;
        font-weight: 500;
        font-size: 14px;
        line-height: 25px;
        color: #333333;
        .textd{
            overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
            width: 100%;
            display: block;
        }
        // background-color: red;
        >:nth-child(2n) {
            // background: linear-gradient(180deg, #FFFFFF, #FFF9F7);
        }
        .nameflex{
            display: flex;
            .t1{
            }
            .t2{
                font-weight: 500;
font-size: 14px;
color: #F56D1C; 
margin-left: 5px;
            }
        }
        .leftcode{
            display: flex;
            align-items: center;
            height: 25px;
            img{
                width: 16px;
                height: 16px;
                margin-right: 10px;
                margin-top: -4px;
            }
            span{
                display: block;
                line-height: 25px;
            }
        }
        .openinfo{
            span{
                display: block;
                border-bottom: 1px solid #F1F1F1;
                line-height: 25px;
                overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
            width: 100%;
            display: block;
            }
            :last-child{
                border-bottom: none;
            }
        }
        :hover {
            // background: red;
            background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
        }
    }
}

.occupyname{
    width: 100%;
    padding: 15px 19px;
    box-sizing: border-box;
    .occupynameleft{
        width: 100%;
        height: 143px;
        background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
        border-radius: 4px;
        border: 1px solid #F1F1F1;
        .t1{
            display: block;
            font-weight: 500;
            font-size: 14px;
            color: #333333;
            line-height: 62px;
            padding-left: 20px;
        }
        .t2{
            display: flex;
            justify-content: center;
            span{
                font-weight: 500;
                font-size: 30px;
                color: #333333;
                display: block;
                text-align: center;
            }
        }
    }
    .leftblue{
        background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
    }
}
.ordernum {
    width: 100%;
    height: 48px;
    margin-top: 10px;
    line-height: 48px;

    .t1 {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
    }

    .t2 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
        margin-left: 12px;
    }
}
</style>