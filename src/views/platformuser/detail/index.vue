<template>
    <div class="content">
        <topuser></topuser>
        <useraccount></useraccount>
        <usertable></usertable>
        <div class="tabmenu">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="电站明细" name="first">
                    <div style="padding: 10px 0px;">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="searchboxlist searchboxlist1">
                                    <span>支付时间</span>
                                    <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;" value-format="yyyy-MM-dd"
                                        type="daterange" range-separator="-" start-placeholder="开始日期"
                                        end-placeholder="结束日期" @change="timeChange"></el-date-picker>
                                </div>
                            </el-col>
                            <el-col :span="18">
                                <div class="filtratebox">
                            <el-button type="primary" size="small" @click="getfinanceData">查询</el-button>
                            <el-button size="small" @click="reshfun">重置</el-button>
                            <!-- <el-button size="small">导出订单</el-button> -->
                        </div>
                            </el-col>
                        </el-row>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="商城明细" name="second">商城明细</el-tab-pane>
                <el-tab-pane label="余额明细" name="third">余额明细</el-tab-pane>
                <el-tab-pane label="文章详情" name="fourth">文章详情</el-tab-pane>
                <el-tab-pane label="米豆明细" name="fourth1">米豆明细</el-tab-pane>
                <el-tab-pane label="E值明细" name="fourth2">E值明细</el-tab-pane>
            </el-tabs>
        </div>
    </div>
</template>

<script>

import topuser from "./components/topuser";
import useraccount from "./components/useraccount";
import usertable from "./components/usertable";

export default {
    name: 'realorder',
    data() {
        return {
             activeName: 'second',
             dateRange: []
        }
    },
    components: {
        topuser,
        useraccount,
        usertable
    },
    computed: {
    },
    props: {
    },
    mounted() {
    },
    methods: {
        handleClick(tab, event) {
            console.log(tab, event);
        },
        timeChange(){
            
        }
    }
}
</script>

<style lang="scss" scoped>
.content{
    padding: 0px;
    box-sizing: border-box;
}
.tabmenu{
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
</style>