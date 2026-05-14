<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename" style="margin-right: auto;">商户用户</div>
            <el-button type="primary" size="small" @click="adduser">新增商户</el-button>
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
                        <span>商户名称</span>
                        <el-input v-model="queryParams.nickName" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>手机号码</span>
                        <el-input v-model="queryParams.nickName" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>

                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>商户类型</span>
                        <el-select v-model="queryParams.levelId1" placeholder="请选择" clearable>
                            <el-option v-for="dict in usersx" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>加盟属性</span>
                        <el-select v-model="queryParams.levelId1" placeholder="请选择" clearable>
                            <el-option v-for="dict in usertx" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>运营状态</span>
                        <el-select v-model="queryParams.levelId1" placeholder="请选择" clearable>
                            <el-option v-for="dict in userly" :key="dict.value" :label="dict.label"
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
        <div class="topflextitle"
            style="display: block;height: auto;padding-bottom: 0px;margin-top: 20px;display: flex;">
            <div class="flexdatastyle" style="width: 40%;">
                <div class="datastyle" style="width: 35%;">
                    <span class="t1">电站商户总数</span>
                    <span class="t2">{{userdata.franchiseType.stationCount}}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle" style="width: 35%;">
                    <span class="t1">电站数量</span>
                    <span class="t2">{{userdata.stations.total}}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle" style="width: 30%;border-left: 1px solid #f5f5f5;">
                    <span class="t1">终端数量</span>
                    <span class="t2">{{userdata.guns.total}}</span>
                    <div class="t3">
                        <span>直流{{ userdata.guns.acCount }}</span>
                        <span class="t4">交流{{ userdata.guns.dcCount }}</span>
                    </div>
                </div>


            </div>
            <div class="flexdatastyle" style="width: 30%;border-left: 15px solid #ffffff;box-sizing: border-box;">
                <div class="datastyle" style="width: 50%;">
                    <span class="t1">商城商户总数</span>
                    <span class="t2">{{userdata.franchiseType.mallCount}}</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle" style="width: 50%;">
                    <span class="t1">商品数量</span>
                    <span class="t2">{{userdata.products.total}}</span>
                    <div class="t3">
                        <span>出售中{{userdata.products.inSale}}</span>
                        <span class="t4">仓库中{{userdata.products.inWarehouse}}</span>
                    </div>
                </div>
            </div>
            <div class="flexdatastyle" style="width: 30%;border-left: 15px solid #ffffff;box-sizing: border-box;">
                <div class="datastyle" style="width: 50%;">
                    <span class="t1">租车商户总数</span>
                    <span class="t2">0</span>
                    <div class="t3">
                        <span>较上月同时段</span>
                        <span class="t4">持平</span>
                    </div>
                </div>
                <div class="datastyle" style="border-right: 0px;width: 50%;">
                    <span class="t1">车辆数量</span>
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
                <span class="t1">商户列表</span>
                <span class="t2">共{{ total }}条信息</span>
            </div>
            <div>
                <commercialitem :loadingtype="loading" :tabledata="tabledata"></commercialitem>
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
import { stationList, franchiselist, franchiseview, franchiseviewtype } from "@/api/order/index"
import commercialitem from "../components/commercialitem";
export default {
    name: 'period',
    dicts: ['charge_mode', 'user_level'],
    components: {
        commercialitem
    },
    data() {
        return {
            inputaccount: '',
            radio: 1,
            dialogTableVisible: false,
            tabledata: [],
            totalPrice: null,
            dateRange: '',
            dateRange1: '',
            input: '',
            loading: false,
            show3: false,
            usertx: [{ value: 0, label: '加盟' }, { value: 1, label: '联营' }, { value: 2, label: '自营' }],
            userly: [{ value: 0, label: '运营中' }, { value: 1, label: '禁用中' }],
            usersx: [{ value: 0, label: '电站商户' }, { value: 1, label: '商城商户' }, { value: 2, label: '租车商户' }],
            queryParams: {
                stationId: null,
                merchantId: null,
                endTime: null,
                startTime: null,
                time: null,
                pageNum: 1,
                pageSize: 20
            },
            total: 0,
            userdata: {
                guns: {
                    total: 0,
                    dcCount: 0,
                    acCount: 0
                },
                stations: {
                    total: 0
                },
                franchiseType: {
                    unknownCount: 0,
                    stationCount: 0,
                    rentalCount: 0,
                    totalCount: 0,
                    mallCount: 0
                },
                products: {
                    total: 0,
                    inWarehouse: 0,
                    inSale: 0
                }
            }
        }
    },
        computed: {

        },

        mounted() {
            this.getstatistics()
        },
        methods: {
            exportfun(){
                let that = this
                this.download('/statistics/hourStatistics/export', {
                    ...this.queryParams
                }, `小时统计_${new Date().getTime()}.xlsx`)
            },
            adduser(){

                this.$router.push({ path: "/platformusers/add-commercial/add" });
            },
            reshdata(){
                this.queryParams = {
                    stationId: null,
                    endTime: null,
                    startTime: null,
                    merchantId: null,
                    time: null,
                    pageNum: 1,
                    pageSize: 20
                }
                this.dateRange = null
                this.getstatistics()
            },
            sendtime(){
                this.getstatistics()
            },
            //获取数据

            getstatistics(){
                this.loading = true
                let that = this
                franchiselist(this.queryParams).then(response => {

                    that.tabledata = []

                    that.loading = false
                    that.total = response.total
                    that.totalPrice = response.totalPrice
                    that.tabledata = response.rows
                })
                franchiseviewtype(this.queryParams).then(response => {
                    // this.overviewdata.
                    this.userdata = response.data
                })
            },
            paytimefun(val){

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
    border-radius: 4px;
    width: calc(100% - 40px);
    padding: 10px 0px;
    background-color: #FAFAFA;
}

.datastyle {
    padding: 10px 20px;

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