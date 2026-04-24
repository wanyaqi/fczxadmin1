<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">电站监控</div>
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
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable  @change="getgunList()">
                            <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>终端编号</span>
                        <el-select v-model="queryParams.gunId" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in gunlist" :key="index" :label="item.name"
                                :value="item.gunId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="filtratebox">
                        <el-button type="primary" size="small" @click="getmonitor_list">查询</el-button>
                        <el-button size="small" @click="rushfun">重置</el-button>
                        <el-button size="small" @click="historyexportfun">导出列表</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="numboxlist">
            <!-- <div>
                <span>设备总数</span>
                <strong>54</strong>
            </div> -->
            <div class="numboxlistbox">
                <div  class="listboxm" v-for="(item,index) in monitordatalist" :key="index" :class="item.operateState == stateactive?'active':''" @click="operateStatefun(item.operateState)">
                    <span>{{item.operateStateName}}</span>
                    <strong>{{item.quantity}}</strong>
                   </div>
                   <div style="width: 1px;height: 74px;background: #D4D9D7;padding: 0px;border: 0px;margin: 0px 1%;"></div>
                   <div  class="listboxm">
                    <span>即将充满</span>
                    <strong>0</strong>
                   </div>
                   <div  class="listboxm" >
                    <span>插枪未充</span>
                    <strong>0</strong>
                   </div>
                   <div  class="listboxm">
                    <span>充后占用</span>
                    <strong>0</strong>
                   </div>
            </div>
            <!-- <el-row :gutter="20">
                <el-col   :xs="6" :sm="4" :md="4" :lg="3" :xl="2" v-for="(item,index) in monitordatalist" :key="index">
                   <div  class="listboxm" :class="item.operateState == queryParams.operateState?'active':''" @click="operateStatefun(item.operateState)">
                    <span>{{item.operateStateName}}</span>
                    <strong>{{item.quantity}}</strong>
                   </div>
                </el-col>
                <el-col   :xs="6" :sm="4" :md="4" :lg="3" :xl="2" style="border-left: 1px solid #D4D9D7;">
                    
                   <div  class="listboxm">
                    <span>即将充满</span>
                    <strong>0</strong>
                   </div>
                </el-col>
                <el-col   :xs="6" :sm="4" :md="4" :lg="3" :xl="2">
                   <div  class="listboxm" >
                    <span>插枪未充</span>
                    <strong>0</strong>
                   </div>
                </el-col>
                <el-col   :xs="6" :sm="4" :md="4" :lg="3" :xl="2">
                   <div  class="listboxm">
                    <span>充后占用</span>
                    <strong>0</strong>
                   </div>
                </el-col>
            </el-row> -->
            <!-- <el-row :gutter="1">
                <el-col >
                    <span>{{item.operateStateName}}</span>
                    <strong>{{item.quantity}}</strong>
                </el-col>
            </el-row> -->
            <!-- <div>
                <span>充电中</span>
                <strong>54</strong>
            </div>
            <div>
                <span>空闲中</span>
                <strong>54</strong>
            </div>
            <div>
                <span>离线中</span>
                <strong>54</strong>
            </div>
            <div>
                <span>故障中</span>
                <strong>54</strong>
            </div>
            <div class="active">
                <span>停用中</span>
                <strong>54</strong>
            </div>
            <div style="width: 1px;height: 74px;background: #D4D9D7;padding: 0px;border: 0px;"></div>
            <div>
                <span>即将充满</span>
                <strong>54</strong>
            </div>
            <div>
                <span>插枪未冲</span>
                <strong>54</strong>
            </div>
            <div>
                <span>充后占用</span>
                <strong>54</strong>
            </div> -->
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">设备列表</span>
            </div>
            <div class="nopagebox" v-if="monitorlist.length==0">
                <img src="../../../assets/images/nopage.png" alt="">
                <span>暂无数据</span>
            </div>
            <div class="indexlist" v-loading="loading" style="min-height: 300px;">
                <el-row :gutter="10">
                    <!-- 0 离线   1故障   2空闲   3充电   4已插枪 -->
                    <el-col  :xs="12" :sm="8" :md="6" :lg="6" :xl="4" v-for="(item,index) in monitorlist" :key="index">
                        <div class="charlist">
                            <span class="title" :class="index%2==0?'titleactive':''">终端编号:{{item.code}}</span>
                            <template   v-if="item.state == 3">
                                <div class="typebox">
                                    <span class="t1">{{index<9?"0"+(index+1):index+1}}</span>
                                    <span class="t2">充电中</span>
                                    <div class="t3" v-if="item.soc!=0">
                                        <span>{{item.soc}}%</span>
                                        <div class="jindu">
                                            <span :style="{width:item.soc+`%`}"></span>
                                        </div>
                                    </div>
                                </div>
                                <div class="boxinfo">
                                    <span class="caname">{{item.name||'-'}}</span>
                                    <div>
                                        <span>登录账号：</span>                                         
                                        <strong>{{item.account}}</strong>
                                    </div>
                                    <div>
                                        <span>用户昵称：</span>
                                        <strong>{{item.nickName}}</strong>
                                    </div>
                                    <div>
                                        <span>需求功率：</span>
                                        <strong>{{item.demandCurrent|| '-'}}kw</strong>
                                    </div>
                                    <div>
                                        <span>实时功率：</span>
                                        <strong>{{item.actualCurrent|| '-'}}kw</strong>
                                    </div>
                                    <div>
                                        <span>充电电量：</span>
                                        <strong>{{item.electricityNumber|| '-'}}度</strong>
                                    </div>
                                    <div>
                                        <span>充电方式：</span>
                                        <strong>{{item.chargingMethod || '-'}}</strong>
                                    </div>
                                </div>
                            </template>
                            
                            <template  v-else-if="item.state == 0||item.state == 1||item.state == 2">
                                <div class="typebox"  v-if="item.state == 2">
                                    <span class="t1" style="background: #67C23A;">{{index<9?"0"+(index+1):index+1}}</span>
                                    <span class="t2" style="color: #67C23A;">空闲中</span>
                                
                                </div>
                                <div class="typebox"  v-else-if="item.state == 0">
                                    <span class="t1" style="background: #76747C;">{{index<9?"0"+(index+1):index+1}}</span>
                                    <span class="t2" style="color: #76747C;">离线中</span>
                                    
                                </div>
                                
                                <div class="typebox"  v-else-if="item.state == 1">
                                    <span class="t1" style="background: #0090FF;">{{index<9?"0"+(index+1):index+1}}</span>
                                    <span class="t2" style="color: #0090FF;">停用中</span>
                                
                                </div>
                                <div class="boxinfo">
                                    <span class="caname">{{item.name||'-'}}</span>                                
                                    <div>
                                        <span>上次充电：</span>
                                        <strong>{{ item.addtime?parseTime(item.addtime):'-' }}</strong>
                                    </div>
                                    <div>
                                        <span>停止原因：</span>
                                        <strong>-</strong>
                                    </div>
                                    <div>
                                        <span>持续时长：</span>
                                        <strong>{{item.freeMinutes||'-'}}分钟</strong>
                                </div>
                            </div>
                            </template>
                            <!-- <template  v-else-if="item.state == '故障'">
                                <div class="typebox">
                                    <span class="t1" style="background: #E55240;">{{index<9?"0"+(index+1):index+1}}</span>
                                    <span class="t2" style="color: #E55240;">故障中</span>
                                </div>
                                
                                <div class="boxinfo">
                                    <span class="caname">{{item.institution||'-'}}</span>                                
                                    <div>
                                        <span>故障等级：</span>
                                        <strong>中风险</strong>
                                    </div>
                                    <div>
                                        <span>故障名称：</span>
                                        <strong>温度过高</strong>
                                    </div>
                                    <div>
                                        <span>持续时长：</span>
                                        <strong>500天</strong>
                                    </div>
                                    <div>
                                        <span>故障状态：</span>
                                        <strong style="color: #03BF8F;">维修中</strong>
                                    </div>
                                </div>
                            </template> -->
                            
                            <template  v-else-if="item.state == 4">
                                <div class="typebox">
                                    <span class="t1">{{index<9?"0"+(index+1):index+1}}</span>
                                    <span class="t2">插枪未充</span>
                                    <!-- <div class="t4">
                                    <span class="t5">04</span>
                                    <span>:</span>
                                    <span class="t5">30</span>
                                    <span>:</span>
                                    <span class="t5">02</span>
                                    </div> -->
                                </div>
                                
                                <div class="boxinfo">
                                    <span class="caname">{{item.name||'-'}}</span>                                
                                    <div>
                                        <span>登录账号：</span>                                         
                                        <strong>{{item.account||'-'}}</strong>
                                    </div>
                                    <div>
                                        <span>用户昵称：</span>
                                        <strong>{{item.nickName||'-'}}</strong>
                                    </div>
                                    <div>
                                        <span>充电时长：</span>
                                        <strong>{{item.chargeMinutes||'-'}}分钟</strong>
                                    </div>
                                    <div>
                                        <span>充电电量：</span>
                                        <strong>{{item.electricityNumber||'-'}}度</strong>
                                    </div>
                                    <div>
                                        <span>充电单号</span>
                                        <strong>-</strong>
                                    </div>
                                    <div>
                                        <span>占位时长</span>
                                        <strong>-</strong>
                                    </div>
                                </div>
                            </template>                          
                            
                            <div class="bottombtn" v-if="item.state == 3" @click="topage(item)">查看详情</div>
                            <div class="bottombtn" v-else @click="deleteRow(item)">历史订单</div>
                        </div>
                    </el-col>
                </el-row>
            </div>
            <div>
                <div style="width: 100%; height: 10px"></div>
                <div class="pagination">
                    <el-pagination background layout="prev, pager, next" :total="total">
                    </el-pagination>
                </div>
                <div class="pagination">
                    <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination> -->
                    <el-pagination
                    background
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :hide-on-single-page="true"
                        :current-page="queryParams.pageNum"
                        :page-sizes="[24, 48, 96, 200]"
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
import { stationList,monitor_list,gunList,terminaldata } from "@/api/order/index"
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
    },
    data() {
        return {
            show3: false,
            stationlist: [],
            loading:true,
            monitordatalist:[],
            monitorlist:[],
            selday: [{ value: 'daterange', label: '日' }, { value: 'monthrange', label: '月' }, { value: 'year', label: '年' },],
            gunlist: [],
            seldayId: 'daterange',
            inputaccount: '',
            radio: 1,
            total:0,
            dialogTableVisible: false,
            dateRange: '',
            dateRange1: '',
            input: '',
            stateactive:-1,
            queryParams: {
                stationId:null,
                gunId:null,
                state:-1,
                spearCha:null,
                pageNum:1,
                pageSize:24
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList()
    },
    methods: {
        timetype() {
            this.dateRange = null
            this.dateRange1 = null
        },

        //去历史订单
        deleteRow(rows) {
            this.$router.push({ path: "/order/history", query: {stationId: rows.stationId, stationName: rows.name, gunName: rows.code} });
        },
        //查看详情
        
        topage(data){
            this.$router.push({ path: "/order/order-realorder/detail/"+data.orderId });
        },
        rushfun() {
            this.queryParams={
                stationId:null,
                gunId:null,
                pageNum:1,
                pageSize:24,
                state:-1,
            }
            this.stateactive=-1
            this.getmonitor_list()
        },
         //订单导出
         historyexportfun(){
            let that = this
            this.download('/gun/monitor/export', this.queryParams, `电站监控_${new Date().getTime()}.xlsx`)
        },
        operateStatefun(e){
            if(e==this.queryParams.state) return
            this.queryParams.state=e
            this.stateactive=e
            this.queryParams.pageNum=1
            if(e!=99){
                this.queryParams.spearCha=null
            }else{
                this.queryParams.spearCha='01'
                this.queryParams.state=null
            }
            this.getmonitor_list()
        },
        stationIdfun(e){
            if(e==this.queryParams.stationId) return
            this.queryParams.stationId=e
            this.getmonitor_list()
        },
        //获取电枪列表
        getgunList(){
            let that = this
            gunList({stationId:this.queryParams.stationId}).then(response => {
                that.gunlist = response.data

            })
        },
        //获取电站列表
        getstationList() {
            let that = this
            stationList().then(response => {
                
                that.stationlist = response.rows
                if(this.$route.query.id){
                        this.queryParams.stationId=Number(this.$route.query.id)
                    }
                    
        this.getmonitor_list()
        this.getgunList()
            })
        },
        //获取电站列表
        getmonitor_list() {
            let that = this
            this.loading=true
            let dataque = JSON.parse(JSON.stringify(this.queryParams));


            if(dataque.state == -1){
                dataque.state = null
            }
            monitor_list(dataque).then(response => {
                this.loading=false
                that.monitorlist = response.rows
                that.total=response.total
            })
            terminaldata(this.queryParams).then(response => {
                let lastElement = response.data.pop(); // 移除数组的最后一个元素
                response.data.unshift(lastElement); // 将这个元素添加到数组的开头

                that.monitordatalist = response.data
            })
        },
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getmonitor_list()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getmonitor_list()
        },
        
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}
.nopagebox{
    width: 100%;
    height: 400px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    img{
        width: 100px;
        height: 100px;
    }
    span{
        font-weight: 500;
        font-size: 14px;
        color: #999999;
        margin-top: 10px;
    }
}
.charlist{
    width: 100%;
    border-radius: 4px;
    border: 1px solid #D4D9D7;
    box-sizing: border-box;
    margin-bottom: 20px;
    .title{
        height: 38px;
        background: #EFF6FE;
        border-bottom: 1px solid #D4D9D7;
        display: block;
        line-height: 38px;
        font-weight: 600;
        text-align: left;
        margin-bottom: 0px;
font-size: 14px;
color: #333333;
padding-left: 13px;
box-sizing: border-box;
overflow: hidden; //超出的文本隐藏
text-overflow: ellipsis; //溢出用省略号显示
white-space: nowrap;  // 默认不换行；
    }
    .titleactive{
        background: #FFF9F7;
    }
    .typebox{
        height: 44px;
        padding: 0px 13px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        .t1{
            // width: 20px;
height: 20px;
background: #F56D1C;
border-radius: 4px;
font-size: 14px;
color: #FFFEFE;
line-height: 20px;
padding: 0px 3px;
text-align: center;
        }
        .t2{
            margin-left: 8px;
            font-weight: 500;
font-size: 14px;
color: #F56D1C;
        }
        .t4{
            display: flex;
            background: #F5F5F5;
            height: 100%;
            padding: 0px 4px;
            align-items: center;
            box-sizing: border-box;
            margin-left: 5px;
            span{
                color: #ABABAB;
                display: block;
                margin: 0px 2px;
            }
            .t5{
                display: block;
                width: 25px;
                height: 26px;
                background: #FFFFFF;
                font-weight: 500;
                font-size: 14px;
                color: #FF0101;
                line-height: 26px;
                text-align: center;
            }
        }
        .t3{
            flex: 1;
            padding: 0px 7px;
            box-sizing: border-box;
            span{
                display: block;
            }
            :nth-child(1){
                font-weight: 500;
                font-size: 14px;
                color: #F56D1C;
                text-align: center;
            }
            .jindu{
                width: 100%;
                height: 3px;
                margin-top: 3px;
                background: #EBECF0;
                position: relative;
                span{
                    position: absolute;
                    display: block;
                    left: 0px;
                    top: 0px;
                    height: 3px;
                    width: 60%;
                    background: #F56D1C;
                }
            }
        }
    }
    .boxinfo{
        padding: 0px 13px;
        box-sizing: border-box;
        height: 190px;
        .caname{
            font-weight: 600;
            font-size: 14px;
            display: block;
            color: #333333;
            line-height: 32px;
            width: 100%;
            overflow: hidden; //超出的文本隐藏
text-overflow: ellipsis; //溢出用省略号显示
white-space: nowrap;  // 默认不换行；
        }
        >div{
            margin-top: 6px;
            display: flex;
            span{
                font-weight: 500;
                font-size: 14px;
                display: block;
                color: #7E7E7E;
            }
            strong{
                font-weight: 500;
                font-size: 14px;
                color: #333333;
                display: block;
                flex: 1;
                overflow: hidden; //超出的文本隐藏
text-overflow: ellipsis; //溢出用省略号显示
white-space: nowrap;  // 默认不换行；
            }
        }
    }
    .bottombtn{
        width: 100%;
        height: 38px;
        margin-top: 15px;
        line-height: 38px;
        font-weight: 500;
        font-size: 14px;
        border-top: 1px solid #D4D9D7;
        color: #F56D1C;
        text-align: center;
        cursor: pointer;
    }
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
.numboxlist{
    // display: flex;
    // overflow: hidden;
    box-sizing: border-box;
    padding: 15px 10px 15px 10px;
    // justify-content: space-between;
    .numboxlistbox{
        display: flex;
    }
    .listboxm {
        flex-grow: 1; /* 使每个item等分容器空间 */
        margin-top: 15px;
        cursor: pointer;
        height: 74px;
        background: #FFFFFF;
        border-radius: 4px;
        border: 1px solid #D4D9D7;
        box-sizing: border-box;
        padding-left: 12px;
        margin: 0px 0.5%;
        span{
            display: block;
            line-height: 36px;
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
        }
        strong{
            font-weight: 500;
            font-size: 26px;
            line-height: 30px;
            color: #333333;
        }
    }
    .active{
        
        border: 1px solid #F56D1C;
        strong{            
            color: #F56D1C;
        }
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