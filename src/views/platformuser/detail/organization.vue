<template>
    <div class="content">
        <topuser></topuser>
        <useraccount></useraccount>
        <!--  <usertable></usertable> -->
        <div class="tabmenu" style="padding: 20px;padding-bottom: 0px;">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="成员管理" name="first">
                    <div class="ordernum">
                        <span class="t1">成员列表</span>
                        <span class="t2">共2条信息</span>
                    </div>
                    <user></user>
                    <!-- <shopcommerce></shopcommerce> -->
                    <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                        <el-pagination background layout="prev, pager, next" :total="1000">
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
                        <span class="t2">共200条信息</span>
                    </div>
                    <particulars></particulars>
                    <!-- <shopcommerce></shopcommerce> -->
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

import topuser from "./components/organizationuser/topuser";
import useraccount from "./components/organizationuser/useraccount";
import user from "./components/organizationuser/user";
import particulars from "./components/organizationuser/particulars";
import User from "./components/organizationuser/user.vue";

export default {
    name: 'realorder',
    data() {
        return {
            activeName: 'second',
            dateRange: [],
            usersx:[{value:0,label:'张三'},{value:1,label:'李四'}],
            queryParams:{
                payTime:'',
                levelId1:''
            }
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
    },
    methods: {
        paytimefun(){

        },
        handleClick(tab, event) {
            console.log(tab, event);
        },
        timeChange() {

        }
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