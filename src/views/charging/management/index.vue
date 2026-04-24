<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">电站管理</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="6">
                    <div class="searchboxlist">
                        <span>智能搜索</span>
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable @change="getgunList()">
                            <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="searchboxlist">
                        <span>终端编号</span>
                        <el-select v-model="queryParams.statype" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in stalist" :key="index" :label="item.name"
                                :value="item.type" />
                        </el-select>
                    </div>
                </el-col>
                <!-- <el-col :span="8">
                    <div class="searchboxlist">
                        <span>终端编号</span>
                        <el-select v-model="queryParams.gunId" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in gunlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col> -->
                <el-col :span="8">
                    <div class="filtratebox">
                        <el-button type="primary" size="small" @click="getstationList1">查询</el-button>
                        <el-button size="small" @click="rushfun">重置</el-button>
                        <el-button size="small" @click="historyexportfun">导出列表</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">电站列表</span>
                <span class="t2">共{{total || tabledata.length}}条信息</span>
            </div>
            <div>
                <managementitem :loadingtype="loading" :tabledata="tabledata"></managementitem>
                <div style="width: 100%; height: 10px"></div>
                <div class="pagination">
                    <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination> -->
                    <el-pagination
                    background
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :hide-on-single-page="true"
                        :current-page="queryParams.pageNum"
                        :page-sizes="[10, 20, 50, 100]"
                        :page-size="queryParams.pageSize"
                        layout="total, sizes, prev, pager, next, jumper"
                        :total="total">
                    </el-pagination>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
import { stationList ,gunList,station_list} from "@/api/order/index"
import managementitem from '../components/managementitem'
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
        managementitem
    },
    data() {
        return {
            show3: false,
            stationlist: [],
            tabledata:[],
            gunlist:[],
            seldayId: 'daterange',
            inputaccount: '',
            radio: 1,
            dialogTableVisible: false,
            dateRange: '',
            dateRange1: '',
            input: '',
            stalist:[{ type:1,name:'启用'},{ type:2,name:'停用'},{ type:3,name:'测试'}],
            loading:false,
            queryParams: {
                stationId:null,
                statype:null,
                gunId:null,
                pageNum:1,
                pageSize:20
            },
            total:0,
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList1()
        this.getgunList()
        this.getstationList2()
    },
    methods: {
        timetype() {
            this.dateRange = null
            this.dateRange1 = null
        },
        getstationList2(){
            let that = this
            stationList().then(response => {
                
                that.stationlist = response.rows
            })
        },
        historyexportfun(){
            let that = this
            this.download('/station/export', this.queryParams, `电站管理_${new Date().getTime()}.xlsx`)
        },
        rushfun() {
            this.queryParams={
                stationId:null,
                gunId:null,
                pageNum:1,
                statype:null,
                pageSize:20,
            }
            this.getstationList1()
        },
        
        //获取电站列表
        getstationList1() {
            let that = this
            station_list(this.queryParams).then(response => {
                
                that.tabledata=[]
                
                that.loading = false
                that.serloading = false
                that.total = response.total
                that.tabledata = response.rows
            })
        },
        //获取电枪列表
        getgunList(){
            let that = this
            gunList({stationId:this.queryParams.stationId}).then(response => {
                
                that.gunlist = response.data
            })
        },
        
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getstationList1()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getstationList1()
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