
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
                        <el-date-picker v-model="dateRange" style="width: 100%;height: 32px;" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期"></el-date-picker>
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
                <el-button type="primary" size="small">查询</el-button>
                <el-button size="small">重置</el-button>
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
                        <span>25</span>
                    </div>
                </div>
            </el-col>
            <el-col  :xs="12" :sm="8" :md="8" :lg="8">
                <div class="stanamebox">
                    <div class="titletop"><span>电枪数量（个）</span><span>直流：48</span><span>交流：02</span></div>
                    <div class="contentnum">
                        <img src="../../../assets/images/order/men02.png" alt="">
                        <span>50</span>
                    </div>
                </div>
            </el-col>
            <el-col  :xs="12" :sm="8" :md="8" :lg="8">
                <div class="stanamebox">
                    <div class="titletop"><span>总充电金额（元 ）</span></div>
                    <div class="contentnum">
                        <img src="../../../assets/images/order/men03.png" alt="">
                        <span>1143.54</span>
                    </div>
                </div>
            </el-col>
        </el-row>
        </div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 6px;">
            <el-row :gutter="14">
                <el-col :xs="12" :sm="8" :md="8" :lg="5"  v-for="(item,index) in list" :key="index">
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
                                    <span>{{item1.name}}</span>
                                    <div class="rankingnum">
                                        <span>电量：{{item1.num}} 度</span>
                                        <span>占比：{{item1.percent}}</span>
                                    </div>
                                </div>
                           </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
import { stationList} from "@/api/order/index"
export default {
    name: 'manage',
    dicts: ['charge_mode'],
    components: {
    },
    data() {
        return {
            show3: false,
            stationlist:[],
            queryParams:{
                stationId:null
            },
            list:[
                {'name':'渠道电量','listchil':[{
                    'name':'蜂潮智行-微信小程序',
                    'num':'544.89',
                    'percent':'60%'
                },{
                    'name':'蜂潮智行-APP',
                    'num':'544.89',
                    'percent':'20%'
                },{
                    'name':'其他渠道',
                    'num':'544.89',
                    'percent':'20%'
                }
                ]}, {'name':'电量排名','listchil':[{
                    'name':'乐聪即刻行充电站(掌合天下)',
                    'num':'544.89',
                    'percent':'60%'
                },{
                    'name':'乐聪即刻行充电站(星瑞众创)',
                    'num':'544.89',
                    'percent':'20%'
                },{
                    'name':'乐聪即刻行充电站(沁县一号)',
                    'num':'544.89',
                    'percent':'20%'
                }
                ]}, {'name':'充电次数','listchil':[{
                    'name':'乐聪即刻行充电站(掌合天下)',
                    'num':'544.89',
                    'percent':'60%'
                },{
                    'name':'乐聪即刻行充电站(星瑞众创)',
                    'num':'544.89',
                    'percent':'20%'
                },{
                    'name':'乐聪即刻行充电站(沁县一号)',
                    'num':'544.89',
                    'percent':'20%'
                }
                ]}, {'name':'终端排行','listchil':[{
                    'name':'乐聪即刻行充电站(掌合天下)',
                    'num':'544.89',
                    'percent':'60%'
                },{
                    'name':'乐聪即刻行充电站(星瑞众创)',
                    'num':'544.89',
                    'percent':'20%'
                },{
                    'name':'乐聪即刻行充电站(沁县一号)',
                    'num':'544.89',
                    'percent':'20%'
                }
                ]}, {'name':'总流水排名','listchil':[{
                    'name':'乐聪即刻行充电站(掌合天下)',
                    'num':'544.89',
                    'percent':'60%'
                },{
                    'name':'乐聪即刻行充电站(星瑞众创)',
                    'num':'544.89',
                    'percent':'20%'
                },{
                    'name':'乐聪即刻行充电站(沁县一号)',
                    'num':'544.89',
                    'percent':'20%'
                }
                ]},
            ],
            inputaccount:'',
            radio:1,
            dialogTableVisible:false,
            dateRange: '',
            input: '',
            queryParams: {
                status: '1'
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList()
    },
    methods: {
        
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                console.log(response)
                that.stationlist = response.data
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
</style>