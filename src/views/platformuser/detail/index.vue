<template>
    <div class="content">
        <topuser :userdata="userdata.patronInfo"></topuser>
        <useraccount :userdata="userdata.patronInfo" :boundDebitList="userdata.boundDebitList[0]" :vehicleList="userdata.vehicleList[0]" :addressList="userdata.addressList"></useraccount>
        <usertable :userdata="userdata.patronInfo" :chargeOrderStatistics="userdata.chargeOrderStatistics" :shopOrderStatistics="userdata.shopOrderStatistics" ></usertable>
        <div class="tabmenu">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="电站明细" name="first">
                    <div style="padding: 10px 0px 0px 0px;">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="searchboxlist searchboxlist1">
                                    <span>支付时间</span>
                                    <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;"
                                        value-format="yyyy-MM-dd" type="daterange" range-separator="-"
                                        start-placeholder="开始日期" end-placeholder="结束日期"
                                        @change="timeChange"></el-date-picker>
                                </div>
                            </el-col>
                            <el-col :span="18">
                                <div class="filtratebox">
                                    <el-button type="primary" size="small" @click="getfinanceData">查询</el-button>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="ordernum">
                        <span class="t1">明细列表</span>
                        <span class="t2">共200条信息</span>
                    </div>
                    <electricity></electricity>
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination background layout="prev, pager, next" :total="1000">
                        </el-pagination>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="商城明细" name="second">
                    <div style="padding: 10px 0px 0px 0px;">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="searchboxlist searchboxlist1">
                                    <span>支付时间</span>
                                    <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;"
                                        value-format="yyyy-MM-dd" type="daterange" range-separator="-"
                                        start-placeholder="开始日期" end-placeholder="结束日期"
                                        @change="timeChange"></el-date-picker>
                                </div>
                            </el-col>
                            <el-col :span="18">
                                <div class="filtratebox">
                                    <el-button type="primary" size="small" @click="getfinanceData">查询</el-button>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="ordernum">
                        <span class="t1">明细列表</span>
                        <span class="t2">共200条信息</span>
                    </div>
                    <commerce></commerce>
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination background layout="prev, pager, next" :total="1000">
                        </el-pagination>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="余额明细" name="third">
                    <div style="padding: 10px 0px 0px 0px;">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="searchboxlist searchboxlist1">
                                    <span>支付时间</span>
                                    <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;"
                                        value-format="yyyy-MM-dd" type="daterange" range-separator="-"
                                        start-placeholder="开始日期" end-placeholder="结束日期"
                                        @change="timeChange"></el-date-picker>
                                </div>
                            </el-col>
                            <el-col :span="18">
                                <div class="filtratebox">
                                    <el-button type="primary" size="small" @click="getfinanceData">查询</el-button>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="ordernum">
                        <span class="t1">明细列表</span>
                        <span class="t2">共200条信息</span>
                    </div>
                    <balance></balance>
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination background layout="prev, pager, next" :total="1000">
                        </el-pagination>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="文章详情" name="fourth">
                    <div style="padding: 10px 0px 0px 0px;">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="searchboxlist searchboxlist1">
                                    <span>支付时间</span>
                                    <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;"
                                        value-format="yyyy-MM-dd" type="daterange" range-separator="-"
                                        start-placeholder="开始日期" end-placeholder="结束日期"
                                        @change="timeChange"></el-date-picker>
                                </div>
                            </el-col>
                            <el-col :span="18">
                                <div class="filtratebox">
                                    <el-button type="primary" size="small" @click="getfinanceData">查询</el-button>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="ordernum">
                        <span class="t1">明细列表</span>
                        <span class="t2">共200条信息</span>
                    </div>
                    <articleitem></articleitem>
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination background layout="prev, pager, next" :total="1000">
                        </el-pagination>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="米豆明细" name="fourth1">
                    <div style="padding: 10px 0px 0px 0px;">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="searchboxlist searchboxlist1">
                                    <span>支付时间</span>
                                    <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;"
                                        value-format="yyyy-MM-dd" type="daterange" range-separator="-"
                                        start-placeholder="开始日期" end-placeholder="结束日期"
                                        @change="timeChange"></el-date-picker>
                                </div>
                            </el-col>
                            <el-col :span="18">
                                <div class="filtratebox">
                                    <el-button type="primary" size="small" @click="getfinanceData">查询</el-button>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="ordernum">
                        <span class="t1">明细列表</span>
                        <span class="t2">共200条信息</span>
                    </div>
                    <midou></midou>
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination background layout="prev, pager, next" :total="1000">
                        </el-pagination>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="E值明细" name="fourth2">
                    <div style="padding: 10px 0px 0px 0px;">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="searchboxlist searchboxlist1">
                                    <span>支付时间</span>
                                    <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;"
                                        value-format="yyyy-MM-dd" type="daterange" range-separator="-"
                                        start-placeholder="开始日期" end-placeholder="结束日期"
                                        @change="timeChange"></el-date-picker>
                                </div>
                            </el-col>
                            <el-col :span="18">
                                <div class="filtratebox">
                                    <el-button type="primary" size="small" @click="getfinanceData">查询</el-button>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="ordernum">
                        <span class="t1">明细列表</span>
                        <span class="t2">共200条信息</span>
                    </div>
                    <balancee></balancee>
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination background layout="prev, pager, next" :total="1000">
                        </el-pagination>
                    </div>
                </el-tab-pane>
            </el-tabs>
        </div>
    </div>
</template>

<script>

import topuser from "./components/topuser";
import useraccount from "./components/useraccount";
import usertable from "./components/usertable";
import electricity from "./components/electricity";
import commerce from "./components/commerce";
import balance from "./components/balance";
import midou from "./components/midou";
import balancee from "./components/balancee";
import articleitem from "./components/articleitem";

import { usercustomerDetail,historyList } from "@/api/order/index"
export default {
    name: 'realorder',
    data() {
        return {
            activeName: 'second',
            dateRange: [],
            userdata: {
                addressList:[],
                boundDebitList: [],
                chargeOrderStatistics: [],
                gradeLogList: [],
                patronInfo:{},
                shopOrderStatistics:[],
                vehicleList:[]
            },
            querycharge:{
                pageNum:1,
                pageSize:20,
            }
        }
    },
    components: {
        topuser,
        useraccount,
        usertable,
        electricity,
        commerce,
        balance,
        balancee,
        midou,
        articleitem
    },
    computed: {
    },
    props: {
    },
    mounted() {
        let id = this.$route.params&&this.$route.params.id
        this.customerDetail(id)
        // chargeOrderDetail
    },
    methods: {
        handleClick(tab, event) {
            console.log(tab, event);
        },
        historyListfun(){
            historyList({user:this.userdata.patronInfo.user,...this.querycharge}).then(response => {
                console.log('永不定单')
               console.log(response)
            })
        },
        customerDetail(id){
            let that = this
            usercustomerDetail({Id:id}).then(response => {
                // 当前秒级时间戳
                const nowTime = Math.floor(Date.now() / 1000);
                // 目标时间戳
                const targetTime = response.data.patronInfo.addtime;
                // 相差秒数
                const diffSec = nowTime - targetTime;
                // 换算成天数
                const diffDay = diffSec / (24 * 60 * 60);

                console.log('相差天数：', Math.ceil(diffDay));
                response.data.patronInfo.diffDay = Math.ceil(diffDay)
                this.userdata = response.data
                this.historyListfun()
            })
        },
        
        timeChange() {

        },
        getfinanceData(){
            
        }
    }
}
</script>

<style lang="scss" scoped>
.content {
    padding: 0px;
    box-sizing: border-box;
}

.tabmenu {
    padding: 20px;
    box-sizing: border-box;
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

.ordernum {
    width: 100%;
    height: 64px;
    line-height: 64px;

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