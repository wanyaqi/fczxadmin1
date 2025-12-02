<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">电站监控</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>电站名称</span>
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>终端编号</span>
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="filtratebox">
                        <el-button type="primary" size="small">查询</el-button>
                        <el-button size="small">重置</el-button>
                        <el-button size="small">导出订单</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="numboxlist">
            <div>
                <span>设备总数</span>
                <strong>54</strong>
            </div>
            <div>
                <span>充电中</span>
                <strong>54</strong>
            </div>
            <div>
                <span>空闲中</span>
                <strong>54</strong>
            </div>
            <div>
                <span>离线中</span>
                <strong>54</strong>
            </div>
            <div>
                <span>故障中</span>
                <strong>54</strong>
            </div>
            <div class="active">
                <span>停用中</span>
                <strong>54</strong>
            </div>
            <div style="width: 1px;height: 74px;background: #D4D9D7;padding: 0px;border: 0px;"></div>
            <div>
                <span>即将充满</span>
                <strong>54</strong>
            </div>
            <div>
                <span>插枪未冲</span>
                <strong>54</strong>
            </div>
            <div>
                <span>充后占用</span>
                <strong>54</strong>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">设备列表</span>
            </div>
            <div class="indexlist">
                <el-row :gutter="10">
                    <el-col  :xs="12" :sm="8" :md="6" :lg="4" :xl="4" v-for="(index) in 20" :key="index">
                        <div class="charlist">
                            <span class="title">终端编号:LCSX001-A</span>
                            <div class="typebox" v-if="index == 10">
                                <span class="t1">01</span>
                                <span class="t2">充电中</span>
                                <div class="t3">
                                    <span>60%</span>
                                    <div class="jindu">
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                            <div class="typebox"  v-else-if="index == 1">
                                <span class="t1" style="background: #67C23A;">01</span>
                                <span class="t2" style="color: #67C23A;">空闲中</span>
                               
                            </div>
                            <div class="typebox"  v-else-if="index == 2">
                                <span class="t1" style="background: #76747C;">01</span>
                                <span class="t2" style="color: #76747C;">离线中</span>
                               
                            </div>
                            <div class="typebox"  v-else-if="index == 3">
                                <span class="t1" style="background: #E55240;">01</span>
                                <span class="t2" style="color: #E55240;">故障中</span>
                               
                            </div>
                            <div class="typebox"  v-else-if="index == 4">
                                <span class="t1" style="background: #0090FF;">01</span>
                                <span class="t2" style="color: #0090FF;">停用中</span>
                               
                            </div>
                            <div class="typebox"  v-else>
                                <span class="t1">01</span>
                                <span class="t2">插枪未充</span>
                                <div class="t4">
                                   <span class="t5">04</span>
                                   <span>:</span>
                                   <span class="t5">30</span>
                                   <span>:</span>
                                   <span class="t5">02</span>
                                </div>
                            </div>
                            <div class="boxinfo">
                                <span class="caname">乐聪即刻行充电站(沁县一号)</span>
                                <div>
                                    <span>登录账号：</span>                                         
                                    <strong>176****3504</strong>
                                </div>
                                <div>
                                    <span>用户昵称：</span>
                                    <strong>蜂潮智行_sMkp</strong>
                                </div>
                                <div>
                                    <span>需求功率：</span>
                                    <strong>26.7kw</strong>
                                </div>
                                <div>
                                    <span>实时功率：</span>
                                    <strong>26.63kw</strong>
                                </div>
                                <div>
                                    <span>充电电量：</span>
                                    <strong>3.992度</strong>
                                </div>
                                <div>
                                    <span>充电方式：</span>
                                    <strong>蜂潮智行-APP</strong>
                                </div>
                                <div>
                                    <span>上次充电：</span>
                                    <strong>2025-12-2 08:54:17</strong>
                                </div>
                                <div>
                                    <span>停止原因：</span>
                                    <strong>-</strong>
                                </div>
                                <div>
                                    <span>持续时长：</span>
                                    <strong>500天</strong>
                                </div>
                            </div>
                            <div class="bottombtn">查看详情</div>
                        </div>
                    </el-col>
                </el-row>
            </div>
            <div>
                <div style="width: 100%; height: 10px"></div>
                <div class="pagination">
                    <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination>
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
            show3: false,
            stationlist: [],
            selday: [{ value: 'daterange', label: '日' }, { value: 'monthrange', label: '月' }, { value: 'year', label: '年' },],
            queryParams: {
                stationId: null
            },
            seldayId: 'daterange',
            inputaccount: '',
            radio: 1,
            dialogTableVisible: false,
            dateRange: '',
            dateRange1: '',
            input: '',
            queryParams: {
                status: '1'
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList()
    },
    methods: {
        timetype() {
            this.dateRange = null
            this.dateRange1 = null
        },
        //获取电站列表
        getstationList() {
            let that = this
            stationList().then(response => {
                console.log(response)
                that.stationlist = response.data
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}
.charlist{
    width: 100%;
    border-radius: 4px;
    border: 1px solid #D4D9D7;
    box-sizing: border-box;
    margin-bottom: 20px;
    .title{
        height: 38px;
        background: #EFF6FE;
        border-bottom: 1px solid #D4D9D7;
        display: block;
        line-height: 38px;
        font-weight: 600;
font-size: 14px;
color: #333333;
padding-left: 13px;
box-sizing: border-box;
    }
    .typebox{
        height: 44px;
        padding: 0px 13px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        .t1{
            width: 20px;
height: 20px;
background: #F56D1C;
border-radius: 4px;
font-size: 14px;
color: #FFFEFE;
line-height: 20px;
text-align: center;
        }
        .t2{
            margin-left: 8px;
            font-weight: 500;
font-size: 14px;
color: #F56D1C;
        }
        .t4{
            display: flex;
            background: #F5F5F5;
            height: 100%;
            padding: 0px 4px;
            align-items: center;
            box-sizing: border-box;
            margin-left: 5px;
            span{
                color: #ABABAB;
                display: block;
                margin: 0px 2px;
            }
            .t5{
                display: block;
                width: 25px;
                height: 26px;
                background: #FFFFFF;
                font-weight: 500;
                font-size: 14px;
                color: #FF0101;
                line-height: 26px;
                text-align: center;
            }
        }
        .t3{
            flex: 1;
            padding: 0px 7px;
            box-sizing: border-box;
            span{
                display: block;
            }
            :nth-child(1){
                font-weight: 500;
                font-size: 14px;
                color: #F56D1C;
                text-align: center;
            }
            .jindu{
                width: 100%;
                height: 3px;
                margin-top: 3px;
                background: #EBECF0;
                position: relative;
                span{
                    position: absolute;
                    display: block;
                    left: 0px;
                    top: 0px;
                    height: 3px;
                    width: 60%;
                    background: #F56D1C;
                }
            }
        }
    }
    .boxinfo{
        padding: 0px 13px;
        box-sizing: border-box;
        .caname{
            font-weight: 600;
            font-size: 14px;
            color: #333333;
            line-height: 32px;
        }
        >div{
            margin-top: 6px;
            display: flex;
            span{
                font-weight: 500;
                font-size: 14px;
                display: block;
                color: #7E7E7E;
            }
            strong{
                font-weight: 500;
                font-size: 14px;
                color: #333333;
                display: block;
                flex: 1;
                overflow: hidden; //超出的文本隐藏
text-overflow: ellipsis; //溢出用省略号显示
white-space: nowrap;  // 默认不换行；
            }
        }
    }
    .bottombtn{
        width: 100%;
        height: 38px;
        margin-top: 15px;
        line-height: 38px;
        font-weight: 500;
        font-size: 14px;
        border-top: 1px solid #D4D9D7;
        color: #F56D1C;
        text-align: center;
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

    .searchbox {
        position: absolute;
        top: 0px;
        left: 80px;
        z-index: 10;
        width: 60px;
    }

}


.searchboxlist1 {
    display: flex;
    height: 34px;
    position: relative;
    // margin-bottom: 16px;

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
.numboxlist{
    display: flex;
    padding: 14px 19px 19px 19px;
    box-sizing: border-box;
    justify-content: space-between;
    >div {
        width: 9%;
        cursor: pointer;
        height: 74px;
        background: #FFFFFF;
        border-radius: 4px;
        border: 1px solid #D4D9D7;
        padding-left: 12px;
        box-sizing: border-box;
        span{
            display: block;
            line-height: 36px;
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
        }
        strong{
            font-weight: 500;
            font-size: 26px;
            line-height: 30px;
            color: #333333;
        }
    }
    .active{
        
        border: 1px solid #F56D1C;
        strong{            
            color: #F56D1C;
        }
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
    height: 64px;
    line-height: 64px;
    display: flex;
    align-items: center;
    .t1 {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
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
    z-index: 10;
}
</style>