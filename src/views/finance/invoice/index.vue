<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">开票流程说明</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0px;">           
            <div class="cpmpaninfo">
                <div style="width: 100%;">
                    <span class="t1">开票规则：拒开发票或超时未开发票，店铺将面临平台处罚；消费者提交开票申请后，最多可修改1次开票信息；开票完成后，消费者仍可申请</span>
                    <span class="t1" style="color: #F56D1C;margin-top: 10px;">开票流程</span>
                    <div class="stepsbox">
                        <span class="nameindex">1</span>
                        <div class="namesteps">
                            <span>消费者申请</span>
                            <span>填写开票信息</span>
                        </div>
                        <img src="../../../assets/images/order/linecolor.png" alt="">                        
                        <span class="nameindex">2</span>
                        <div class="namesteps">
                            <span>运营商开具发票</span>
                            <span>根据信息开具发票</span>
                        </div>
                        <img src="../../../assets/images/order/linecolor.png" alt="">
                        <span class="nameindex">3</span>
                        <div class="namesteps">
                            <span>运营商回传发票</span>
                            <span>可通过接口上传</span>
                        </div>
                        <img src="../../../assets/images/order/linecolor.png" alt="">
                        <span class="nameindex">4</span>
                        <div class="namesteps">
                            <span>消费者查看</span>
                            <span>通过预留邮箱查看发票</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>申请日期</span>
                        <el-date-picker v-model="dateRange" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    
                    <div class="searchboxlist">
                        <span>开票状态</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.v_invoice_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    
                    <div class="searchboxlist">
                        <span>联系方式</span>
                        <el-input v-model="input" class='el-input' placeholder="请输入">
                        </el-input>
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
            <div class="topmenu">
                <el-row :gutter="10" >
                    <el-col :span="5">
                        <itemllist styletype="2" title="充电电量（度）" :num="860.43" :ratio="0"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="1" title="充电次数（单）" :num="45" :ratio="-28"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="2" title="订单总金额（元）" :num="733.14" :ratio="100"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="1" title="订单总电费（元）" :num="400.52" :ratio="-28"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="2" title="订单总服务费（元）" :num="332.62" :ratio="-28"></itemllist>
                    </el-col>
                </el-row>
                
            </div>
            <div class="ordernum">
                <span class="t1">订单列表</span>
                <span class="t2">共50条信息 | 待开票 1 条 | 已完成 100 条 </span>
            </div>
            <div>
                <div class="topheader">
                    <div style="width: 100%;height: 10px;background-color: #ffffff;"></div>
                    <div class="topheaderpos">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="linerig"><span class="t1">申请信息</span><span class="t2"></span></div>
                            </el-col>
                            <el-col :span="5">
                                <div class="linerig"><span class="t1">抬头信息</span><span class="t2"></span></div></el-col>
                            <el-col :span="4">
                                <div class="linerig"><span class="t1">开票金额</span><span class="t2"></span></div></el-col>
                            <el-col :span="7">
                                <div class="linerig"><span class="t1">收件信息</span><span class="t2"></span></div></el-col>
                            <el-col :span="2">
                                <div class="linerig"><span class="t1">操作</span></div></el-col>
                        </el-row>
                    </div>
                </div>
                <div class="listboxstawm">
                    <div v-for="i in 10" :key="i" class="listboxsta">
                        <invoicetem></invoicetem>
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

import invoicetem from '../components/invoicetem'
export default {
    name: 'realorder',
    dicts: ['v_invoice_type'],
    components: {
        invoicetem,
        // itemllist
    },
    data() {
        return {
            show3: false,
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
.topmenu .el-col-5{
	width: 20%;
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
.cpmpaninfo{
    border-right: 1px solid #f6f5f5;
    width: 100%;
    display: flex;
    margin-bottom: 20px;
   .stepsbox{
    display: flex;
    margin-top: 10px;
    align-items: center;
    .nameindex{
        width: 30px;
        height: 30px;
        background: #FFF9F7;
        border-radius: 50%;
        border: 1px solid #F8F8F8;
        text-align: center;
        font-weight: 500;
        font-size: 18px;
        color: #F56D1C;
        line-height: 30px;
        margin-right: 8px;
    }
    .namesteps{
        margin-right: 20px;
        span{
            display: block;
            font-weight: 500;
            font-size: 12px;
            color: #333333;
        }
    }
    img{
        height: 2px;
        width: calc(30% - 190px);
        margin-right: 26px;
        object-fit: cover;
    }
   }
    >span{
        display: block;
       width: 100%;
       overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
    }
    .t1{
        display: block;
            font-weight: 500;
            font-size: 14px;
            color: #333333;
            height: 22px;
            line-height: 22px;
        }
        .t2{
            font-weight: 500;
            font-size: 24px;
            color: #333333;
            line-height: 50px;
        }
        .t3{
            font-weight: 500;
            font-size: 12px;
            color: #7E7E7E;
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
        // padding: 15px 20px;
        box-sizing: border-box;
        cursor: pointer;

        // background-color: red;
        >:nth-child(2n) {
            // background: linear-gradient(180deg, #FFFFFF, #FFF9F7);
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
</style>