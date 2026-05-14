<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">用户列表</div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>登录账号</span>
                        <el-input v-model="queryParams.user" class='el-input' placeholder="请输入" clearable>
                        </el-input>
                    </div>  
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>用户昵称</span>
                        <el-input v-model="queryParams.nickname" class='el-input' placeholder="请输入" clearable>
                        </el-input>
                    </div>  
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>手机号码</span>
                        <el-input v-model="queryParams.phone" class='el-input' placeholder="请输入" clearable>
                        </el-input>
                    </div>  
                </el-col>
            </el-row>
            
            <el-collapse-transition>
                <div v-show="show3">
                    <el-row :gutter="10">
                    
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>用户头衔</span>
                        <el-select v-model="queryParams.type" placeholder="请选择" clearable>
                            <el-option v-for="dict in usertx" :key="dict.value"
                                :label="dict.label" :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>用户星级</span>
                        <el-select v-model="queryParams.level" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.user_level" :key="dict.value"
                                :label="dict.label" :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>用户ID</span>
                        <el-input v-model="queryParams.customerId" class='el-input' placeholder="请输入" clearable>
                        </el-input>
                    </div>  
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>首次来源</span>
                        <el-select v-model="queryParams.source" placeholder="请选择" clearable>
                            <el-option v-for="dict in userly" :key="dict.value"
                                :label="dict.label" :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>系统属性</span>
                        <el-select v-model="queryParams.systemSource" placeholder="请选择" clearable>
                            <el-option v-for="dict in usersx" :key="dict.value"
                                :label="dict.label" :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
            </el-row>
                </div>
        </el-collapse-transition>
                <div class="filtratebox">
                        <el-button type="primary" size="small" @click="sendtime">查询</el-button>
                <el-button size="small" @click="reshdata">重置</el-button>
                        <el-button size="small" @click="exportfun">导出列表</el-button>
                        <div class="filtratetext" @click="show3 = !show3">
                    <span>更多筛选</span>
                    <i :class="show3 ? 'el-icon-arrow-up' : 'el-icon-arrow-down'" style="font-size: 14px;"></i>
                </div>
                    </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">用户列表</span>
                <span class="t2">共{{total}}条信息</span>
            </div>
            <div> 
                <useritem :loadingtype="loading" :tabledata="tabledata" @showtopupfun="showtopupfun"></useritem>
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
        <topup :showtopup="showtopup" @showtopupfun="showtopupfun"></topup>
    </div>
</template>

<script>
import { stationList,patronlist } from "@/api/order/index"
import useritem from "../components/useritem";
import topup from "../components/topup";

export default {
    name: 'period',
    dicts: ['charge_mode','user_level'],
    components: {
        useritem,topup
    },
    data() {
        return {
            showtopup:false,
            inputaccount: '',
            radio: 1,
            dialogTableVisible: false,
            tabledata:[],
            totalPrice:null,
            dateRange: '',
            dateRange1: '',
            input: '',
            loading:false,
            show3:false,
            usertx:[{value:0,label:'普通用户'},{value:1,label:'联盟'},{value:2,label:'达人'}],
            userly:[{value:40002,label:'APP'},{value:40001,label:'小程序'}],
            usersx:[{value:41001,label:'iOS'},{value:41002,label:'Android'}],
            queryParams: {
                customerId:null,
                nickname:null,
                user:null,
                level:null,
                type:null,
                source:null,
                systemSource:null,
                phone:null,
                stationId:null,
                endTime:null,
                startTime:null,
                time:null,
                pageNum:1,
                pageSize:20
            },
            total:0,
        }
    },
    computed: {

    },
    
    mounted() {
        this.getstatistics()
    },
    methods: {
        showtopupfun(val){
            this.showtopup = val
        },
        exportfun(){
            let that = this
            this.download('/statistics/hourStatistics/export', {
                ...this.queryParams
            }, `小时统计_${new Date().getTime()}.xlsx`)
        },
        reshdata(){
            this.queryParams = {
                customerId:null,
                nickname:null,
                user:null,
                level:null,
                type:null,
                source:null,
                systemSource:null,
                phone:null,
                stationId:null,
                endTime:null,
                startTime:null,
                time:null,
                pageNum:1,
                pageSize:20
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
            patronlist(this.queryParams).then(response => {
                
                that.tabledata=[]
                
                that.loading = false
                that.total = response.total
                that.totalPrice = response.totalPrice
                that.tabledata = response.rows
            })
        },
        paytimefun(val){
            
            if(val){
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            }else{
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