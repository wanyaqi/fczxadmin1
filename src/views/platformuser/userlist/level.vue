<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">星级用户</div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>登录账号</span>
                        <el-input v-model="queryParams.user" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>用户昵称</span>
                        <el-input v-model="queryParams.nickname" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>手机号码</span>
                        <el-input v-model="queryParams.phone" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>

                </el-col>

                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>用户星级</span>
                        <el-select v-model="queryParams.level" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.user_level" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>用户ID</span>
                        <el-input v-model="queryParams.customerId" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>升级渠道</span>
                        <el-select v-model="queryParams.levelId1" placeholder="请选择" clearable>
                            <el-option v-for="dict in usersx" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>

                <el-col :span="24">
                    <div class="filtratebox">
                        <el-button type="primary" size="small" @click="sendtime">查询</el-button>
                        <el-button size="small" @click="reshdata">重置</el-button>
                        <el-button size="small" @click="exportfun">导出列表</el-button>
                    </div>
                </el-col>
            </el-row>

        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="topflextitle" style="display: block;height: auto;padding-bottom: 0px;background: linear-gradient(180deg, #FFFFFF, #FFF9F7);border-radius: 4px;
border: 1px solid #D4D9D7;width: calc(100% - 40px);margin: 20px 20px 0px 20px;padding: 10px 0px;">
            <div class="flexdatastyle">
                <div class="datastyle">
                    <span class="t1">星级用户总数</span>
                    <span class="t2">{{ leveltotal }}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle">
                    <span class="t1">一星级</span>
                    <span class="t2">{{ levelList[0].userCount }}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle">
                    <span class="t1">二星级</span>
                    <span class="t2">{{ levelList[1].userCount }}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle">
                    <span class="t1">三星级</span>
                    <span class="t2">{{ levelList[2].userCount }}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle">
                    <span class="t1">四星级</span>
                    <span class="t2">{{ levelList[3].userCount }}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle">
                    <span class="t1">五星级</span>
                    <span class="t2">{{ levelList[4].userCount }}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle" style="border-right: 0px;">
                    <span class="t1">黄金会员</span>
                    <span class="t2">0</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
            </div>
        </div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">用户列表</span>
                <span class="t2">共{{ total }}条信息</span>
            </div>
            <div>
                <levelitem :loadingtype="loading" :tabledata="tabledata"></levelitem>
                <div style="width: 100%; height: 10px"></div>
                <div class="pagination">
                    <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination> -->
                    <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
                        :hide-on-single-page="true" :current-page="queryParams.pageNum" :page-sizes="[10, 20, 50, 100]"
                        :page-size="queryParams.pageSize" layout="total, sizes, prev, pager, next, jumper"
                        :total="total">
                    </el-pagination>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
import { stationList, statistics_hourStatistics, patronlist, patronlevelusers } from "@/api/order/index"
import levelitem from "../components/levelitem";
export default {
    name: 'period',
    dicts: ['charge_mode', 'user_level'],
    components: {
        levelitem
    },
    data() {
        return {
            inputaccount: '',
            radio: 1,
            leveltotal: 0,
            dialogTableVisible: false,
            tabledata: [],
            levelList: [{
                userCount: 0,
                starLevel: "一级"
            },
            {
                userCount: 0,
                starLevel: "二级"
            },
            {
                userCount: 0,
                starLevel: "三级"
            },
            {
                userCount: 0,
                starLevel: "四级"
            },
            {
                userCount: 0,
                starLevel: "五级"
            }],
            totalPrice: null,
            dateRange: '',
            dateRange1: '',
            input: '',
            loading: false,
            show3: false,
            usertx: [{ value: 0, label: '先锋体验官' }, { value: 1, label: '答疑解惑小助手' }, { value: 2, label: '即刻行能源站长' }],
            userly: [{ value: 0, label: 'APP' }, { value: 1, label: '小程序' }],
            usersx: [{ value: 0, label: '消费升级' }, { value: 1, label: '商城购买' }],
            queryParams: {
                user: null,
                nickname: null,
                userType: 3,
                phone: null,
                level: null,
                customerId: null,
                pageNum: 1,
                pageSize: 20
            },
            total: 0,
        }
    },
    computed: {

    },

    mounted() {
        this.getstatistics()
    },
    methods: {
        exportfun() {
            let that = this
            this.download('/statistics/hourStatistics/export', {
                ...this.queryParams
            }, `小时统计_${new Date().getTime()}.xlsx`)
        },
        reshdata() {
            this.queryParams = {
                user: null,
                nickname: null,
                userType: 3,
                phone: null,
                level: null,
                customerId: null,
                pageNum: 1,
                pageSize: 20
            }
            this.dateRange = null
            this.getstatistics()
        },
        sendtime() {
            this.getstatistics()
        },
        //获取数据

        getstatistics() {
            this.loading = true
            let that = this
            patronlist(this.queryParams).then(response => {

                that.tabledata = []

                that.loading = false
                that.total = response.total
                that.totalPrice = response.totalPrice
                that.tabledata = response.rows
            })
            patronlevelusers(this.queryParams).then(response => {
                console.log(response.data)
                const total = response.data.reduce((sum, item) => sum + item.userCount, 0);
                this.levelList = response.data
                this.leveltotal = total
            })
        },
        paytimefun(val) {

            if (val) {
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            } else {
                this.queryParams.startTime = null
                this.queryParams.endTime = null
            }
        },

        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getstatistics()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getstatistics()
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

    .titlename {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
        line-height: 50px;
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

.flexdatastyle {
    display: flex;
    justify-content: space-around;
}

.datastyle {
    padding: 10px 20px;
    width: 14%;
    border-right: 1px solid #e3e3e3;
    box-sizing: border-box;

    .t1 {
        display: block;
        font-size: 14px;
        color: #333333;
    }

    .t2 {
        font-weight: 500;
        display: block;
        margin-top: 10px;
        font-size: 24px;
        color: #333333;
    }

    .t3 {
        font-weight: 500;
        font-size: 12px;
        color: #7E7E7E;

        .t4 {
            margin-left: 5px;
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