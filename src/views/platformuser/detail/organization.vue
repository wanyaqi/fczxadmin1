<template>
    <div class="content">
        <topuser :usertenant="usertenant"></topuser>
        <useraccount :usertenant="usertenant"></useraccount>
        <!--  <usertable></usertable> -->
        <div class="tabmenu" style="padding: 20px;padding-bottom: 0px;">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="成员管理" name="first">
                    <div class="ordernum">
                        <span class="t1">成员列表</span>
                        <span class="t2">共{{usertotal}}条信息</span>
                    </div>
                    <user :companylistdata="companylistdata" :loadingtype="loading"></user>
                    <!-- <shopcommerce></shopcommerce> -->
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination
                            background
                                @size-change="handleSizeChange"
                                @current-change="handleCurrentChange"
                                :hide-on-single-page="true"
                                :current-page="queryParams.pageNum"
                                :page-sizes="[10, 20, 50, 100]"
                                :page-size="queryParams.pageSize"
                                layout="total, sizes, prev, pager, next, jumper"
                                :total="usertotal">
                            </el-pagination>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="余额明细" name="second">
                    <el-row :gutter="10">
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>查询时间</span>
                                <el-date-picker  v-model="queryParams.payTime" style="width: 100%" value-format="yyyy-MM-dd"
                                    type="daterange" range-separator="-" start-placeholder="开始日期"
                                    end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
                            </div>
                        </el-col>
                        <el-col :span="8">
                            <div class="searchboxlist">
                                <span>选择成员</span>
                                <el-select v-model="queryParams.levelId1" placeholder="请选择" clearable>
                                    <el-option v-for="dict in usersx" :key="dict.value" :label="dict.label"
                                        :value="dict.value" />
                                </el-select>
                            </div>
                        </el-col>

                        <el-col :span="8">
                            <div class="filtratebox">
                                <el-button type="primary" size="small">查询</el-button>
                                <el-button size="small">重置</el-button>
                            </div>
                        </el-col>
                    </el-row>
                    <div class="ordernum">
                        <span class="t1">明细列表</span>
                        <span class="t2">共{{usertotal1}}条信息</span>
                    </div>
                    <particulars :tenantbalancedata="tenantbalancedata" :loadingtype="loading1"></particulars>
                    <!-- <shopcommerce></shopcommerce> -->
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination
                            background
                                @size-change="handleSizeChange"
                                @current-change="handleCurrentChange"
                                :hide-on-single-page="true"
                                :current-page="queryParamsuser1.pageNum"
                                :page-sizes="[10, 20, 50, 100]"
                                :page-size="queryParamsuser1.pageSize"
                                layout="total, sizes, prev, pager, next, jumper"
                                :total="usertotal1">
                            </el-pagination>
                    </div>
                </el-tab-pane>
            </el-tabs>

        </div>
    </div>
</template>

<script>

import topuser from "./components/organizationuser/topuser";
import useraccount from "./components/organizationuser/useraccount";
import user from "./components/organizationuser/user";
import particulars from "./components/organizationuser/particulars";
import User from "./components/organizationuser/user.vue";

import { usertenantDetail,patroncompanylist,tenantbalance } from "@/api/order/index"
export default {
    name: 'realorder',
    data() {
        return {
            usertenant:{},
            total:0,
            loading:false,
            loading1:false,
            tenantbalancedata:[],
            activeName: 'first',
            dateRange: [],
            usertotal1:0,
            usersx:[{value:0,label:'张三'},{value:1,label:'李四'}],
            queryParams:{
                payTime:'',
                levelId1:''
            },
            companylistdata:[],
            queryParamsuser:{
                pageNum:1,
                pageSize:20
            },
            queryParamsuser1:{
                pageNum:1,
                pageSize:20
            },
            usertotal:0,
        }
    },
    components: {
        topuser,
        useraccount,
        user,
        particulars
    },
    computed: {
    },
    props: {
    },
    mounted() {
        let id = this.$route.params&&this.$route.params.id
        this.customerDetail(id)
        this.patroncompanylistfun(id)
        this.tenantbalancefun(id)
    },
    methods: {
        customerDetail(id){
            usertenantDetail({Id:id}).then(res=>{
                 // 当前秒级时间戳
                 const nowTime = Math.floor(Date.now() / 1000);
                // 目标时间戳
                const targetTime = res.data.addtime;
                // 相差秒数
                const diffSec = nowTime - targetTime;
                // 换算成天数
                const diffDay = diffSec / (24 * 60 * 60);

                console.log('相差天数：', Math.ceil(diffDay));
                res.data.diffDay = Math.ceil(diffDay)
                this.usertenant = res.data
            })
        },
        tenantbalancefun(id){
            this.loading1 = true
            tenantbalance({...this.queryParamsuser1,companyId:id}).then(res=>{
                this.loading1 = false
                this.tenantbalancedata=[]
                this.tenantbalancedata = res.rows
                this.usertotal1 = res.total
            })
        },
        patroncompanylistfun(id){
            this.loading = true
            patroncompanylist({...this.queryParamsuser,companyId:id}).then(res=>{
                this.loading = false
                this.companylistdata=[]
                this.companylistdata = res.rows
                this.usertotal = res.total
            })
            
        },
        paytimefun(){

        },
        handleClick(tab, event) {
            console.log(tab, event);
        },
        timeChange() {

        },
        handleSizeChange(val) {
            this.queryParamsuser.pageSize = val
            this.patroncompanylistfun()
        },
        handleCurrentChange(val) {
            this.queryParamsuser.pageNum = val
            this.patroncompanylistfun()
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    padding: 0px;
    box-sizing: border-box;
}
::v-deep .tabmenu .el-tabs__nav-wrap::after {
  height: 0 !important;
  display: none !important;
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