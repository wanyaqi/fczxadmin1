<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">告警中心</div>
            <span class="toplable">温馨提示：针对部分重大故障问题进行通知预警，建议联系平台运维或点击报修进行处理！</span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>故障时间</span>
                        <el-date-picker v-model="dateRange" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>故障设备</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.charge_mode" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>故障等级</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.charge_mode" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>所属电站</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.charge_mode" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>维修状态</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.charge_mode" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
            </el-row>

            <div class="filtratebox">
                <el-button type="primary" size="small">查询</el-button>
                <el-button size="small">重置</el-button>
                <el-button size="small">导出订单</el-button>
            </div>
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
                                <div class="linerig"><span class="t1">故障提醒</span><span class="t2"></span></div></el-col>
                            <el-col :span="5">
                                <div class="linerig"><span class="t1">故障名称</span><span class="t2"></span></div></el-col>
                            <el-col :span="4">
                                <div class="linerig"><span class="t1">故障时间</span><span class="t2"></span></div></el-col>
                            <el-col :span="3">
                                <div class="linerig"><span class="t1">故障等级</span><span class="t2"></span></div></el-col>
                            <el-col :span="4">
                                <div class="linerig"><span class="t1">所属电站</span><span class="t2"></span></div></el-col>
                            <el-col :span="4">
                                <div class="linerig"><span class="t1">详情</span></div></el-col>
                        </el-row>
                    </div>
                </div>
                <div class="listboxstawm">
                    <div v-for="i in 10" :key="i" class="listboxsta">
                        <div style="padding: 9px 20px;">
                            <el-row :gutter="10">
                                <el-col :span="4">
                                    <div class="leftcode textd">
                                        <img src="../../../assets/images/order/emergency3.png" alt="">
                                        <span>XRZC006-B</span>
                                    </div>
                                </el-col>
                                <el-col :span="5"><span class="textd">桩体内部环境温度过高故障</span></el-col>
                                <el-col :span="4"><span class="textd">2025-11-14 09:38</span></el-col>
                                <el-col :span="3"><span class="textd">高风险</span></el-col>
                                <el-col :span="4"><span class="textd">乐聪即刻行充电站(星瑞众创)</span></el-col>
                                <el-col :span="4">
                                    <div>
                                        <div v-if="i == 1">
                                            <span style="color: #F56D1C;" @click="dialogTableVisible = true">设备一键报修</span>
                                        </div>
                                        <template v-else-if="i == 2">
                                            <div>
                                                <span style="color: #03BF8F;">维修中</span>
                                                <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                            </div>
                                            <div class="openinfo">
                                                <span>已派工</span>
                                                <span>维修人：王师傅</span>
                                                <span>电话：18335505085</span>
                                                <span>预估工时：3小时</span>
                                            </div>
                                        </template>
                                        
                                        <template v-else-if="i == 3">
                                            <div>
                                            <span style="color: #7E7E7E;">已完成</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                            </div>
                                            <div class="openinfo" >
                                                <span>维修人：王师傅</span>
                                                <span>电话：18335505085</span>
                                                <span>工时：3小时</span>
                                                <span>原因：有人按下急停按钮，已复位。</span>
                                            </div>
                                        </template>
                                        
                                        
                                        <div v-else>
                                            <span style="color: #7E7E7E;">已完成</span>
                                            <i class="el-icon-arrow-down" style="font-size: 16px;margin-left: 5px;"></i>
                                        </div>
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
        <el-dialog :visible.sync="dialogTableVisible"  top="calc(50vh - 150px) !important" custom-class="dialogclass" width="300px">
            <div slot="title" style="padding-bottom: 12px;">
                <div  class="diatitle">2024-11-14 11:08</div>
                <div class="infolist">
                    <div>
                        <strong style="color: #000;font-weight: 600;">故障提醒：</strong>
                        <span style="color: #000;font-weight: 600;">XRZC006-B发生故障！</span>
                    </div>
                    <div>
                        <strong>故障名称：</strong>
                        <span>桩体内部环境温度过高故障</span>
                    </div>
                    <div>
                        <strong>故障时间：</strong>
                        <span>2025-11-14 09:38</span>
                    </div>
                    <div>
                        <strong>故障等级：</strong>
                        <span>严重</span>
                    </div>
                    <div>
                        <strong>所属电站：</strong>
                        <span>乐聪即刻行充电站(星瑞众创)</span>
                    </div>
                </div>
                <div class="btn">一键上报</div>
            </div>
</el-dialog>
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
        // background-color: red;
        >:nth-child(2n) {
            // background: linear-gradient(180deg, #FFFFFF, #FFF9F7);
        }
        .textd{
            overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
            width: 100%;
            display: block;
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

.searchboxlist {
    display: flex;
    height: 34px;
    position: relative;
    margin-bottom: 16px;

    span {
        display: inline-block;
        line-height: 34px;
        position: absolute;
        left: 12px;
        top: 0px;
        z-index: 1;
        font-weight: 500;
        font-size: 14px;
        color: #8D8F92;
    }

}

.filtratebox {
    display: flex;
    align-content: center;

    .filtratetext {
        display: flex;
        align-items: center;
        margin-left: 20px;
        cursor: pointer;

        span {
            font-weight: 500;
            margin-right: 5px;
            font-size: 14px;
            color: #F56D1C;
        }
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
.diatitle{
    height: 36px;
    width: 100%;
    background: #F5F5F5;
    font-weight: 500;
    font-size: 14px;
    color: #7E7E7E;
    line-height: 36px;
    text-align: center;
}
.infolist{
    padding: 10px 19px;
    box-sizing: border-box;
    border-bottom: 1px solid #F1F1F1;
    >div{
        display: flex;
        padding: 3px 0px;
    }
    strong{
        display: block;
        font-weight: 500;
font-size: 14px;
color: #333333;
    }
    span{
        flex: 1;
        display: block;
        font-weight: 500;
font-size: 14px;
color: #333333;
    }
}
.btn{
    width: 116px;
height: 30px;
background: #F56D1C;
border-radius: 4px;
    line-height: 30px;
    text-align: center;
    background: #F56D1C;
    border-radius: 4px;
    font-weight: 500;
    font-size: 16px;
    color: #FFFFFF;
    cursor: pointer;
    margin: 12px auto 0px auto;
}
</style>