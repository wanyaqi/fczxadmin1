
<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">账户总览</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0rem;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist1">
                        <!-- <span>支付时间</span> -->
                        <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="timeChange"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="16">
                    <div class="filtratebox">
                <el-button type="primary" size="small" @click="getfinanceData">查询</el-button>
                <el-button size="small" @click="reshfun">重置</el-button>
                <!-- <el-button size="small">导出订单</el-button> -->
            </div>
                </el-col>
            </el-row>
        </div>
        <div class="occupyname">
            <el-row :gutter="10">
                <el-col :span="12">
                    <span class="nametitle">待开票</span>
                    <div class="occupynameleft">
                       <div>
                        <span class="t1">给用户开票(笔)</span><div class="t2"> <span>{{viewdata.userInvoice}}</span></div>
                       </div>
                       <div>
                        <span class="t1">待给平台开票金额(笔)</span><div class="t2"><span>{{viewdata.platformInvoice}}</span></div>
                       </div>
                    </div>
                </el-col>
                <el-col :span="12">
                    <span class="nametitle">税费列表</span>
                    <div class="occupynameleft leftblue">
                        <div>
                        <span class="t1">开票总金额(元)</span><div class="t2"><span>{{viewdata.invoiceTotalPrice}}</span></div>
                       </div>
                       <div>
                        <span class="t1">税点总金额(元)</span><div class="t2"> <span>{{viewdata.tax}}</span></div>
                       </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="occupyname">
            <el-row :gutter="10">
                <el-col :xs="24" :sm="24" :md="12" :lg="8">
                    <span class="nametitle">提现总额</span>
                    <div class="occupynameleft">
                       <div style="width: 60%;">
                        <span class="t1">已到卡金额(元)</span><div class="t2"> <span>{{viewdata.withdrawalBalance}}</span></div>
                       </div>
                       <div style="width: 40%;">
                        <span class="t1">提现手续费(元)</span><div class="t2"><span>{{viewdata.commissionAmount}}</span></div>
                       </div>
                    </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="8">
                    <span class="nametitle">账户余额</span>
                    <div class="occupynameleft leftblue">
                        <div style="width: 60%;">
                            <div class="t1 iconbox">
                                <span>账户余额(元)</span>                               
                                <el-tooltip class="item" effect="dark" content="用户通过米豆、余额、微信和支付宝完成结算的订单金额会统一归到此账户中。" placement="top">
                                    <img src="../../../assets/images/order/ywicon.png" alt="">
                                </el-tooltip>
                            </div>
                            <div class="t2 withdrawbox">
                                <span>{{viewdata.balance}}</span>
                                <!-- <span class="withdraw">提现</span> -->
                                <el-button style="margin-left: 25px;" type="primary" size="small" @click="dialogTableVisible=true">提现</el-button>
                            </div>
                       </div>
                       <div style="width: 40%;">
                        <div class="t1"><span>待入账金额(元)</span></div><div class="t2"> <span>{{viewdata.totalWaitClearingAmount}}</span></div>
                       </div>
                       <div class="infolable">用户通过余额、支付宝、微信、米豆支付的订单将统一结算到聚合账户中。</div>
                    </div>
                </el-col>
                
                <el-col :xs="24" :sm="24" :md="12" :lg="8">
                    <span class="nametitle">提现中</span>
                    <div class="occupynameleft">
                       <div style="width: 60%;">
                        <span class="t1">应到卡金额(元)</span><div class="t2"> <span>{{viewdata.realityAmount}}</span></div>
                       </div>
                       <div style="width: 40%;">
                        <span class="t1">提现手续费(元)</span><div class="t2"><span>{{viewdata.commissionAmount}}</span></div>
                       </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0rem;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist1">
                        <!-- <span>支付时间</span> -->
                        <el-date-picker v-model="dateRange1" style="width: 100%;height: 32px;" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="timeChange1"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="16">
                    <div class="filtratebox">
                <el-button type="primary" size="small" @click="getfinanceData1">查询</el-button>
                <el-button size="small" @click="reshfun1">重置</el-button>
                <!-- <el-button size="small">导出订单</el-button> -->
            </div>
                </el-col>
            </el-row>
        </div>
        <div class="occupyname" style="padding-top: 10px;">
            <el-row :gutter="10">
                <el-col :xs="24" :sm="24" :md="12" :lg="8">
                    
                    <span class="nametitle">分润汇总</span>
                    <div class="bottomtotal">
                        <div class="bottomtotalhe">
                            <span style="width: 48%;">电站信息</span>
                            <span class="t6"></span>
                            <span style="padding-left: 5px;width: 26%;">分润方式</span>
                            <span class="t6"></span>
                            <div style="padding-left: 5px;width: 26%;">
                                <span style="margin-right: 4px;">分润汇总(元)</span>                                                        
                                <el-tooltip class="item" effect="dark" content="站点的服务费按分润比例结算汇总到此。" placement="top">
                                    <img src="../../../assets/images/order/ywicon.png" alt="">
                                </el-tooltip>
                            </div>
                        </div>
                        <div class="bottomtotalcon">
                            <div v-for="(item,index) in viewdata1.stations" :key="index">
                                <span>{{ item.name }}</span>
                                <span>-</span>
                                <!-- <span>{{item.sharingRate}}</span> -->
                                <span>{{item.sharingPrice}}</span>
                            </div>
                        </div>
                    </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="8">
                    <span class="nametitle">分润总和</span>
                    <div class="occupynamesh">
                        <span class="t1">分润总额度(元)</span>
                        <span class="t1 t2">{{viewdata1.sharingPrice}}</span>
                        <span class="t1 t3">分润费：若是固定抽成，按每笔结算订单进行抽成（含卡券收入抽成） </span>
                        <span class="t1 t3">已在结算服务费中进行扣除，可点击查看具体明细。</span>
                    </div>
                </el-col>
                
                <el-col :xs="24" :sm="24" :md="12" :lg="8">
                    <span class="nametitle">开户信息</span>
                    <div class="occupynamesh">
                        <span class="t1">运营商：{{viewdata1.merchantName}}</span>
                        <span class="t1">商家性质：加盟商</span>
                        <span class="t1">开户行名称：{{viewdata1.merchantInfo.bankName}}</span>
                        <span class="t1">收款卡号：{{viewdata1.merchantInfo.bankCode}}</span>
                        <span class="t1">预留手机号：{{viewdata1.merchantInfo.legalMobile}}</span>
                    </div>
                </el-col>
            </el-row>
        </div>
        <el-dialog :visible.sync="dialogTableVisible"  top="calc(50vh - 230px) !important" custom-class="dialogclass" width="510px" :show-close="false">
            <div slot="title" style="padding-bottom: 20px;">
                <div  class="diatitle">
                    <span class="t1">余额提现</span>
                    <span class="t2">可提现金额：{{viewdata.balance}}元</span>
                    <img @click="dialogTableVisible = false" src="../../../assets/images/order/disclose.png" alt="">
                </div>
                <div class="infolist">
                    <div class="selecttype" style="height: 40px;">
                        <div class="infoleft">
                            <img src="../../../assets/images/order/tx1.png" alt="">
                            <span>提现金额</span>
                        </div>
                        <div class="inforight">
                            <el-radio-group v-model="tcquery.withdrawalType">
                                <el-radio :label="1">全部</el-radio>
                                <el-radio :label="2">自定义</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="selecttype">
                        <div class="infoleft">
                            
                        </div>
                        <div class="inforight">
                            <el-input v-model="tcquery.withdrawalAmount" type="number" @blur="moneyblur" placeholder="请输入提现金额" v-if="tcquery.withdrawalType==2">
                                <template slot="prefix">
                                    <span style="font-weight: 500;color: #000;line-height: 36px;">￥</span>
                                </template>
                            </el-input>
                            <span class="infotx">预计后天24点前到账，可在提现记录查看到账情况</span>
                        </div>
                    </div>
                    <div class="selecttype" style="height: 40px;" v-if="tcquery.withdrawalType == 2">
                        <div class="infoleft">
                            <img src="../../../assets/images/order/tx2.png" alt="">
                            <span>到卡金额</span>
                        </div>
                        <div class="inforight">
                           <span class="pricesty">￥{{tcquery.actualAmount}}</span>
                        </div>
                    </div>
                    <div class="selecttype" style="height: 40px;" v-if="tcquery.withdrawalType == 2">
                        <div class="infoleft">
                            <img src="../../../assets/images/order/tx1.png" alt="">
                            <span style="padding-left: 16px;">手续费</span>
                        </div>
                        <div class="inforight">
                           <span class="pricesty">￥{{tcquery.commissionAmount}}</span>
                        </div>
                    </div>
                </div>
                <div class="infobankname">
                    <span>开户行名称：{{viewdata1.merchantInfo.bankName}}</span>
                    <span>收款卡号：{{viewdata1.merchantInfo.bankCode}}</span>
                </div>
                
                <div class="banknamebg">
                        <span>请确保银行卡的户名与卡号正确，如需修改，请前往</span>
                        <span class="t1" @click="tokaihu">开户信息变更</span>
                        <span>设置</span>
                    </div>
                <div class="btn">
                    <el-button type="primary" size="small" @click="towithdrawsq">提现</el-button>
                    <el-button size="small"  @click="dialogTableVisible = false">取消</el-button>
                </div>
            </div>
</el-dialog>
    </div>
</template>

<script>

import { financeData,withdrawsq,financeDatabottom } from "@/api/order/index"
export default {
    name: 'realorder',
    dicts: ['charge_mode'],
    components: {
    },
    data() {
        return {
            show3: false,
            inputaccount:'',
            radio:1,
            dialogTableVisible:false,
            dateRange: '',
            dateRange1: '',
            input: '',
            viewdata:{
                merchantInfo:{},
                stations:[],
            },
            viewdata1:{
                merchantInfo:{},
                stations:[],
            },
            queryParams: {
                endTime: null,
                startTime: null,
            },
            queryParams1: {
                endTime: null,
                startTime: null,
            },
            tcquery:{
                commissionAmount:'10.00',
                merchantId:null,
                actualAmount:'0.00',
                remark:'提现',
                withdrawalAmount:null,
                withdrawalType:1,
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getfinanceData()
        this.getfinanceData1()
    },
    methods: {
        tokaihu(){
            this.$router.push({ path: '/admin/account' })
        },
        reshfun(){
            this.dateRange = null
            this.queryParams.startTime = null
                this.queryParams.endTime = null
                this.getfinanceData()
        },  
        reshfun1   (){
            this.dateRange1 = null
            this.queryParams1.startTime = null
                this.queryParams1.endTime = null
                this.getfinanceData1()
        },   
        towithdrawsq(){
            let that = this
            if(this.tcquery.withdrawalAmount < 100 && this.tcquery.withdrawalType == 2){
                this.$modal.msgWarning("提示：最低提现金额100！");
                return
            }
            withdrawsq(this.tcquery).then(response => {
                
                if(response.code == 200){
                    this.$modal.msgSuccess("申请成功");
                    this.dialogTableVisible = false
                    this.getfinanceData()
                }else{
                    this.$modal.msgError(response.msg);
                }
            })
        },
        moneyblur(){
            if(this.tcquery.withdrawalType == 1){
                return
            }
            if(this.tcquery.withdrawalAmount < 100){
                this.$modal.msgWarning("提示：最低提现金额100！");
                // this.tcquery.withdrawalAmount = 0
            }else{
                this.tcquery.commissionAmount = '10.00'
                this.tcquery.actualAmount = this.tcquery.withdrawalAmount - this.tcquery.commissionAmount>0?(this.tcquery.withdrawalAmount - this.tcquery.commissionAmount).toFixed(2):0.00
            }
        },
        getfinanceData(){
            let that = this
            financeData(this.queryParams).then(response => {                
                this.viewdata = response.data
            })
        },
        getfinanceData1(){
            let that = this
            financeDatabottom(this.queryParams1).then(response => {
                
                this.viewdata1 = response.data
            })
        },
        timeChange(val) {
            if (val) {
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            }else {
                this.queryParams.startTime = null
                this.queryParams.endTime = null
            }
            
        },
        timeChange1(val) {
            if (val) {
                this.queryParams1.startTime = val[0]
                this.queryParams1.endTime = val[1]
            }else {
                this.queryParams1.startTime = null
                this.queryParams1.endTime = null
            }
            
        }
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
.occupyname{
    width: 100%;
    padding: 15px 19px;
    padding-top: 0px;
    box-sizing: border-box;
    .nametitle{
        font-weight: 500;
font-size: 14px;
color: #333333;
margin-bottom: 20px;
margin-top: 20px;
display: block;
    }
    .occupynameleft{
        width: 100%;
        height: 143px;
        background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
        border-radius: 4px;
        border: .1px solid #F1F1F1;
        display: flex;
        position: relative;
        .infolable{
            width: calc(100% - 30px);
            position: absolute;
            top: 105px;
            left: 20px;
            font-weight: 500;
font-size: 12px;
color: #7E7E7E;
        }
        >div{
            width: 50%;
        }
        .t1{
            display: block;
            font-weight: 500;
            font-size: 14px;
            color: #333333;
            line-height: 62px;
            padding-left: 20px;
            
        }
        .iconbox{
                display: flex;
                align-items: center;
                img{
                    width: 14px;
                    height: 14px;
                    margin-left: 5px;
                }
            }
        .t2{
            padding-left: 20px;
            span{
                font-weight: 500;
                font-size: 24px;
                color: #333333;
                display: block;
                text-align: left;
            }
        }
        .withdrawbox{
            display: flex;
           
        }
    }.leftblue{
        background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
    }
    .occupynamesh{
        display: block;
        width: 100%;
        min-height: 176px;
        background: #FFFFFF;
        border-radius: 4px;
        border: .1px solid #F1F1F1;
        .t1{
            display: block;
            font-weight: 500;
            font-size: 14px;
            color: #333333;
            padding:0px 20px;
            box-sizing: border-box;
            line-height: 31px;
            overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
        }
        .t2{
            font-weight: 500;
            font-size: 24px;
            line-height: 55px;
            color: #333333;
        }
        .t3{
            font-weight: 500;
            font-size: 12px;
            line-height: 24px;
            color: #7E7E7E;
        }
        :nth-child(1){
            margin-top: 10px;
        }
    }
}
.bottomtotal{
    display: block;
        width: 100%;
        min-height: 176px;
        background: #FFFFFF;
        border-radius: 4px;
        border: .1px solid #F1F1F1;
    .bottomtotalhe{
        height: 42px;
        background: #F5F5F5;
        padding: 0px 0px 0px 17px ;
        box-sizing: border-box;
        border-bottom: 1px solid #F1F1F1;
        display: flex;
        align-items: center;
        >span{
            display: block;
            line-height: 42px;
            font-weight: 500;
            font-size: 14px;
            color: #000000;
        }
        .t6{
            width: 1px;
            height: 16px;
            background: #C2C3C5;
        }
        >div{
            display: flex;
            align-items: center;
            img{
                width: 14px;
                height: 14px;
            }
            span{
                font-weight: 500;
                font-size: 14px;
                color: #000000;
            }
        }
    }
    .bottomtotalcon{
        width: 100%;
        padding: 0px 0px 0px 17px ;
       
        div{
            display: flex;
            width: 100%;
            height: 44px;
            span{
                font-weight: 500;
                font-size: 14px;
                line-height: 44px;
                color: #333333;
                overflow: hidden;/*超出部分隐藏*/
                white-space: nowrap;/*不换行*/
                text-overflow:ellipsis;/*超出部分文字以...显示*/
            }
            :nth-child(1){
                width: 48%;
            }
            :nth-child(2){
                padding-left: 6px;
                width: 26%;
            }
            :nth-child(3){
                padding-left: 6px;
                width: 26%;
            }
        }
    }
}
.diatitle{
    width: 100%;
    height: 60px;
    display: flex;
    background: #F5F5F5;
border: 1px solid #F1F1F1;
align-items: center;
padding:0px 16px;
box-sizing: border-box;
    .t1{
        font-weight: 600;
font-size: 16px;
color: #333333;
    }
    .t2{
        margin-left: 13px;
        font-weight: 500;
font-size: 14px;
color: #F56D1C;
    }
    img{
        margin-left: auto;
        width: 12px;
        cursor: pointer;
    }
}
.infolist{
    width: 477px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 10px 17px;
    margin-left: 16px;
    margin-top: 13px;
    box-sizing: border-box;
    border: 1px solid #F1F1F1;
        .selecttype{
            width: 100%;
            display: flex;
            // height: 40px;
            align-items: center;
            .infoleft{
                width: 94px;
                display: flex;
                align-items: center;
                img{
                    width: 14px;
                    height: 14px;
                }
                span{
                    font-weight: 500;
                    font-size: 14px;
                    margin-left: 5px;
                    color: #7E7E7E;
                }
            }
            .inforight{
                flex: 1;
                .infotx{
                    font-weight: 500;
                    font-size: 12px;
                    color: #7E7E7E;
                    line-height: 26px;
                }
                .pricesty{
                    font-weight: 500;
                    font-size: 14px;
                    color: #333333;
                    line-height: 26px;
                }
            }
        }
    }
    .infobankname{
        width: 477px;
        // height: 64px;
        background: #F5F5F5;
        border-radius: 4px;
        margin: 8px 16px;
        padding: 8px 0px;
        border: 1px solid #F1F1F1;
        span{
            font-weight: 500;
            font-size: 14px;
            padding-left: 17px;
            display: block;
            color: #7E7E7E;
            line-height: 29px;
        }
    }
    .banknamebg{
        display: flex;
        justify-content: flex-end;
        padding-right: 17px;
        span{
            font-weight: 500;
font-size: 12px;
color: #7E7E7E;
        }
        .t1{
            color: #F56D1C;
            cursor: pointer;
        }
    }
    .btn{
        padding-top: 20px;
        display: flex;
        justify-content: flex-end;
        padding-right: 17px;
    }
</style>