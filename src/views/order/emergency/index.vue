<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">告警中心</div>
            <span class="toplable">温馨提示：针对部分重大故障问题进行通知预警，建议联系平台运维或点击报修进行处理！</span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>故障时间</span>
                        <el-date-picker v-model="dateRange" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>故障设备</span>
                        <el-select v-model="queryParams.gunName" placeholder="请选择" clearable>
                                    <el-option v-for="dict in gunlist" :key="dict.gunId" :label="dict.name"
                                        :value="dict.name" />
                                </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>故障等级</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in dict.type.charge_mode" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>所属电站</span>
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                            <el-option v-for="(item,index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>维修状态</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in wxlist" :key="dict.value" :label="dict.name"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
            </el-row>

            <div class="filtratebox">
                <el-button type="primary" size="small">查询</el-button>
                <el-button size="small">重置</el-button>
                <el-button size="small">导出订单</el-button>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 0px;">
           
            <div class="ordernum">
                <span class="t1">订单列表</span>
                <span class="t2">共{{total}}条信息</span>
            </div>
            <div>
                <div class="sticktop0"></div>
                <emergencyitem :loadingtype="loading" :tabledata="tabledata"></emergencyitem>
               
                <div style="width: 100%;height: 10px;"></div>
                <!-- <div class="pagination">
                    <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination>
                </div> -->
            </div>
        </div>
        <el-dialog :visible.sync="dialogTableVisible"  top="calc(50vh - 150px) !important" custom-class="dialogclass" width="300px">
            <div slot="title" style="padding-bottom: 12px;">
                <div  class="diatitle">2024-11-14 11:08</div>
                <div class="infolist">
                    <div>
                        <strong style="color: #000;font-weight: 600;">故障提醒：</strong>
                        <span style="color: #000;font-weight: 600;">XRZC006-B发生故障！</span>
                    </div>
                    <div>
                        <strong>故障名称：</strong>
                        <span>桩体内部环境温度过高故障</span>
                    </div>
                    <div>
                        <strong>故障时间：</strong>
                        <span>2025-11-14 09:38</span>
                    </div>
                    <div>
                        <strong>故障等级：</strong>
                        <span>严重</span>
                    </div>
                    <div>
                        <strong>所属电站：</strong>
                        <span>乐聪即刻行充电站(星瑞众创)</span>
                    </div>
                </div>
                <div class="btn">一键上报</div>
            </div>
</el-dialog>
    </div>
</template>

<script>

import emergencyitem from '../components/emergencyitem'
import { stationList,gunList,reportcentre } from "@/api/order/index"
export default {
    
    name: 'emergency',
    dicts: ['charge_mode'],
    components: {
        emergencyitem
    },
    data() {
        return {
            show3: false,
            dialogTableVisible:false,
            dateRange: '',
            gunlist:[],
            tabledata:[],
            total:0,
            loading:false,
            stationlist:[],
            input: '',
            wxlist:[
                {name:'待维修',value:'1'},
                {name:'维修中',value:'2'},
                {name:'已完成',value:'3'},
            ],
            gzlist:[
                {name:'待维修',value:'1'},
                {name:'维修中',value:'2'},
                {name:'已完成',value:'3'},
            ],
            queryParams: {
                status: null,
                gunName:null,
                stationId:null,
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getgunList()
        this.getstationList()
        this.reportcentre()
    },
    methods: {
        
        //获取电枪列表
        getgunList(){
            let that = this
            gunList().then(response => {
                
                that.gunlist = response.data
            })
        },
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                
                that.stationlist = response.rows
            })
        },
        
        reportcentre() {
            let that = this
            this.loading = true
            reportcentre(this.queryParams).then(response => {
                that.tabledata=[]
                
                that.loading = false
                that.total = response.total
                that.tabledata = response.rows
            })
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
            width: 12px;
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
    height: 48px;
    margin-top: 10px;
    line-height: 48px;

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
.diatitle{
    height: 36px;
    width: 100%;
    background: #F5F5F5;
    font-weight: 500;
    font-size: 14px;
    color: #7E7E7E;
    line-height: 36px;
    text-align: center;
}
.infolist{
    padding: 10px 19px;
    box-sizing: border-box;
    border-bottom: 1px solid #F1F1F1;
    >div{
        display: flex;
        padding: 3px 0px;
    }
    strong{
        display: block;
        font-weight: 500;
font-size: 14px;
color: #333333;
    }
    span{
        flex: 1;
        display: block;
        font-weight: 500;
font-size: 14px;
color: #333333;
    }
}
.btn{
    width: 116px;
height: 30px;
background: #F56D1C;
border-radius: 4px;
    line-height: 30px;
    text-align: center;
    background: #F56D1C;
    border-radius: 4px;
    font-weight: 500;
    font-size: 16px;
    color: #FFFFFF;
    cursor: pointer;
    margin: 12px auto 0px auto;
}
</style>