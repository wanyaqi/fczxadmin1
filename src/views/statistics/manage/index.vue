
<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">经营总览</div>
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
                    <div class="searchboxlist1">
                        <!-- <span>支付时间</span> -->
                        <el-date-picker v-model="queryParams.tiem" style="width: 100%;height: 32px;" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="paytimefun"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                            <div class="searchboxlist">
                                <span>电站名称</span>
                                <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                                    <el-option v-for="(item,index) in stationlist" :key="index" :label="item.name"
                                        :value="item.stationId" />
                                </el-select>
                            </div>
                        </el-col>
                <el-col :span="8">
                    <div class="filtratebox">
                <el-button type="primary" size="small" @click="sendfun">查询</el-button>
                <el-button size="small" @click="reshdata">重置</el-button>
            </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 6px;">
            <el-row :gutter="14">
            <el-col  :xs="12" :sm="8" :md="8" :lg="8">
                <div class="stanamebox">
                    <div class="titletop"><span>电桩数量（个）</span></div>
                    <div class="contentnum">
                        <img src="../../../assets/images/order/men01.png" alt="">
                        <span>{{topview.pileNumber}}</span>
                    </div>
                </div>
            </el-col>
            <el-col  :xs="12" :sm="8" :md="8" :lg="8">
                <div class="stanamebox">
                    <div class="titletop"><span>电枪数量（个）</span><span>直流：{{topview.zhiLiuPileNumber}}</span><span style="margin-left: 8px;">交流：{{topview.jiaoLiuPileNumber}}</span></div>
                    <div class="contentnum">
                        <img src="../../../assets/images/order/men02.png" alt="">
                        <span>{{topview.gunNumber}}</span>
                    </div>  
                </div>
            </el-col>
            <el-col  :xs="12" :sm="8" :md="8" :lg="8">
                <div class="stanamebox">
                    <div class="titletop"><span>总充电金额（元 ）</span></div>
                    <div class="contentnum">
                        <img src="../../../assets/images/order/men03.png" alt="">
                        <span>{{topview.price}}</span>
                    </div>
                </div>
            </el-col>
        </el-row>
        </div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 6px;">
            <el-row :gutter="14">
                <el-col :xs="12" :sm="8" :md="8" :lg="5"  v-for="(item,index) in list" :key="index" >
                    <div class="topbpx" v-if="item.name"> 
                        <div class="topboxtitle" v-if="item.name">
                            <span>{{item.name}}</span>
                            <span>TOP</span>
                        </div>
                        <div class="contentnum" v-if="item.listchil" :class="'contentnum'+(index+1)">
                           <div class="rankinglist" v-for="(item1,index1) in item.listchil" :key="index1">
                                <img v-if="index1 == 0" src="../../../assets/images/order/ranking1.png" alt="">
                                <img v-else-if="index1 == 1" src="../../../assets/images/order/ranking2.png" alt="">
                                <img v-else src="../../../assets/images/order/ranking3.png" alt="">
                                <div class="rankingname" :class="'rankingname'+(index1+1)">
                                    <span>{{item1.type}}</span>
                                    <div class="rankingnum" v-if="item.id == 'channel'">
                                        <span>电量：{{item1.object}} 度</span>
                                        <span>占比：{{item1.number}}</span>
                                    </div>
                                    <div class="rankingnum" v-else-if="item.id == 'degreeCount'">
                                        <span>电量：{{item1.object}} 度</span>
                                        <span>占比：{{item1.number}}</span>
                                    </div>
                                    <div class="rankingnum" v-else-if="item.id == 'degreeRank'">
                                        <span>次数：{{item1.object}} 度</span>
                                        <span>占比：{{item1.number}}</span>
                                    </div>
                                    <div class="rankingnum" v-else-if="item.id == 'gunCount'">
                                        <span>终端：{{item1.object}} 度</span>
                                        <span>次数：{{item1.number}}</span>
                                    </div>
                                    <div class="rankingnum" v-else-if="item.id == 'water'">
                                        <span>总流水：{{item1.object}} 度</span>
                                        <span>占比：{{item1.number}}</span>
                                    </div>
                                </div>
                           </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">周期保养</span>
                <span class="t2">共{{total}}条信息</span>
            </div>
            <div>
                <div class="listboxstawm">
                    <!-- <div v-for="i in 10" :key="i" class="listboxsta"> -->
                        <manageitem :loadingtype="loading" :tabledata="tabledata" type="1"></manageitem>
                    <!-- </div> -->
                </div>
                <div style="width: 100%;height: 10px;"></div>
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
import { stationList,busheader,bustop,buslist } from "@/api/order/index"
import manageitem from '../components/manageitem'
export default {
    name: 'manage',
    dicts: ['charge_mode'],
    components: {
        manageitem
    },
    data() {
        return {
            show3: false,
            stationlist:[],
            queryParams:{
                stationId:null,
                endTime:null,
                startTime:null,
                time:null,
                pageNum:1,
                pageSize:20
            },
            loading: false,
            total:0,
            topview:{},
            tabledata:[],
            list:[
                {'name':'渠道电量','listchil':[],id:'channel'}, {'name':'电量排名','listchil':[],id:'degreeCount'}, {'name':'充电次数','listchil':[],id:'degreeRank'}, {'name':'终端排行','listchil':[],id:'gunCount'}, {'name':'总流水排名','listchil':[],id:'water'},
            ],
            inputaccount:'',
            radio:1,
            dialogTableVisible:false,
            dateRange: '',
            input: '',
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList()
        this.getbusheader()
        this.getbustop()
        this.getbuslist()
    },
    methods: {
        sendfun(){
            this.getbusheader()
        this.getbustop()
        this.getbuslist()
        },
        reshdata(){
            this.queryParams={
                stationId:null,
                endTime:null,
                startTime:null,
                time:null,
                pageNum:1,
                pageSize:20
            }
            this.getbusheader()
            this.getbustop()
            this.getbuslist()
        },
        //获取经营头部数据        
        getbusheader(){
            let that = this
            busheader(this.queryParams).then(response => {
                console.log(response)
                this.topview = response.data
            })
        },     
        getbustop(){
            let that = this
            bustop(this.queryParams).then(response => {
                console.log(response)
                this.list[0].listchil = response.data.channel
                this.list[1].listchil = response.data.degreeCount
                this.list[2].listchil = response.data.degreeRank
                this.list[3].listchil = response.data.gunCount
                this.list[4].listchil = response.data.water
            })
        },     
        getbuslist(){
            this.loading = true
            let that = this
            buslist(this.queryParams).then(response => {
                console.log(response)
                that.tabledata=[]
                console.log(response)
                that.loading = false
                that.total = response.total
                that.tabledata = response.rows
            })
        },
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                console.log(response)
                that.stationlist = response.rows
            })
        },
        
        paytimefun(val){
            console.log(val)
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
            this.getbuslist()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getbuslist()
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
.stanamebox{
    width: 100%;
    background: rgba(251,245,233,0.99);
    border-radius: 4px;
    border: 1px solid #EEEEEE;
    padding-bottom: 18px;
    margin-top: 14px;
    .titletop{
        display: flex;
        align-items: center;
        height: 40px;
        padding: 0px 20px;
        box-sizing: border-box;
        span{
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
        }
        span:nth-child(1){
            font-weight: 500;
            font-size: 14px;
            color: #333333;
        }
    }
    .contentnum{
        display: flex;
        align-items: center;
        justify-content: center;
        img{
            width: 19px;
            height: 20px;
        }
        span{
            font-weight: 500;
            font-size: 24px;
            color: #333333;
            margin-left: 14px;
        }
    }
}
.topbpx{
    width: 100%;
    .topboxtitle{
        display: flex;
        align-items: center;
        height: 50px;
        span{
            font-weight: 500;
            font-size: 14px;
            color: #333333;
        }
        span:nth-child(2){
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
            margin-left: 7px;
        }
    }
    .contentnum{
        background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
        border-radius: 30px 30px 4px 4px;
        border: 1px solid #F1F1F1;
        .rankinglist{
            display: flex;
            padding: 0px 16px 0px 11px;
            box-sizing: border-box;
            align-items: flex-end;
            margin-top: 28px;
            position: relative;
            img{
                position: absolute;
                width: 62px;
                height: 63px;
                bottom: 0px;
                left: 11px;
            }
            .rankingname{
                width: 100%;        
                background: #FBF5E9;
                    border-radius: 0px 20px 4px 0px;
                    padding-left: 70px;
                    box-sizing: border-box;
                    padding-bottom: 3px;
                >span{
                    font-weight: 500;
                    font-size: 14px;
                    color: #D6A855;
                    padding-top: 10px;
                    padding-bottom: 5px;
                    display: block;
                    width: 100%;
                    overflow:hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                    -o-text-overflow:ellipsis;
                }
                .rankingnum{
                    display: flex;
                    
                    width: 100%;
                    overflow:hidden;
                    white-space: nowrap;
                    text-overflow: ellipsis;
                    -o-text-overflow:ellipsis;
                    span{
                        font-weight: 500;
                        font-size: 12px;
                        color: #7E7E7E;
                    }
                }
            }
            .rankingname2{
                background: #F4F4F5;
            }
            .rankingname3{
                background: #FDF7EF;
            }
        }
    }
    .contentnum2,.contentnum4{
        background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
    }
}
.el-col-5 {
    width: 20%;
  }
  @media only screen and (min-width: 1200px) {
    .el-col-lg-5 {
        width: 20%;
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

.pagination {
    width: 100%;
    position: fixed;
    right: 50px;
    bottom: 36px;
    background-color: #ffffff;
    height: 40px;
    align-items: center;
    display: flex;
    justify-content: flex-end;
    z-index: 10;
}
</style>