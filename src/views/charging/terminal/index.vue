
<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">终端管理</div>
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
                        <span>终端名称</span>
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>终端编码</span>
                        <el-input v-model="input" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="filtratebox">
                        <el-button type="primary" size="small" @click="getterminal_list">查询</el-button>
                        <el-button size="small" @click="rushfun">重置</el-button>
                        <el-button size="small" @click="historyexportfun">导出列表</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">终端列表</span>
                <span class="t2">共50条消息</span>
            </div>
            <div>
                <terminaitem :loadingtype="loading" :tabledata="tabledata"></terminaitem>
                <div style="width: 100%; height: 10px"></div>
                <div class="pagination">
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
import { stationList,terminal_list } from "@/api/order/index"
import terminaitem from '../components/terminaitem'
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
        terminaitem
    },
    data() {
        return {
            show3: false,
            stationlist: [],
            //服务费/充电时长/充电次数/平台补贴/平台扣费
            selday: [{ value: 1, label: '电量' }, { value: 2, label: '电费' }, { value: 3, label: '服务费' },{ value: 4, label: '充电时长' },{ value: 5, label: '充电次数' },{ value: 6, label: '平台补贴' },{ value: 7, label: '平台扣费' }],
            
            seldayId: 'daterange',
            inputaccount: '',
            radio: 1,
            loading:false,
            dialogTableVisible: false,
            dateRange: '',
            dateRange1: '',
            total:0,
            tabledata:[],
            input: '',
            queryParams: {
                stationId:null,
                gunId:null,
                pageNum:1,
                pageSize:20
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList()
        this.getterminal_list()
    },
    methods: {
        timetype() {
            this.dateRange = null
            this.dateRange1 = null
        },
        rushfun() {
            this.queryParams={
                stationId:null,
                gunId:null,
                pageNum:1,
                pageSize:20,
            }
            this.getterminal_list()
        },
        //获取电站列表
        getstationList() {
            let that = this
            stationList().then(response => {
                console.log(response)
                that.stationlist = response.data
            })
        },
        //获取电站列表
        getterminal_list() {
            let that = this
            this.loading = true
            terminal_list(this.queryParams).then(response => {
                that.tabledata=[]
            console.log(response)
            let arrdata = response.rows.map(item => {
                return {
                    ...item,
                    nameinput:false,
                    kwinput:false
                }
            })
            that.loading = false
            that.serloading = false
            that.total = response.total
            that.tabledata = arrdata
            })
        },
        //订单导出
        historyexportfun(){
            let that = this
            this.download('/gun/terminal/export', this.queryParams, `terminal_${new Date().getTime()}.xlsx`)
        },
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getterminal_list()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getterminal_list()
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
    img{
        width: 14px;
        height: 14px;
        margin-left: 5px;
    }
    .t2 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
        margin-left: 7px;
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