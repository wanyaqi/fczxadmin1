<template>
    <div class="content">
        <topuser :franchisedata="franchisedata"></topuser>
        <useraccount :franchisedata="franchisedata"></useraccount>
       <!--  <usertable></usertable> -->
        <div class="tabmenu" style="padding-top: 20px;">
            {{ franchisedata.type }}
            <div class="numbox" v-if="franchisedata.type != 2">
                <div class="numboxitem">
                    <div class="numtop">
                        <span>电站数量（个）</span>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/icon07.png" alt="">
                        <span>2</span>
                    </div>
                </div>
                <div class="numboxitem">
                    <div class="numtop">
                        <span>电桩数量（个）</span>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/order/men01.png" alt="">
                        <span>{{statistics.pileCount}}</span>
                    </div>
                </div>
                <div class="numboxitem">
                    <div class="numtop">
                        <span>电枪数量（个）</span>
                        <strong>直流：{{statistics.gunDcCount}} 交流：{{statistics.gunAcCount}}</strong>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/order/men02.png" alt="">
                        <span>{{ statistics.gunTotal }}</span>
                    </div>
                </div>
                <div class="numboxitem">
                    <div class="numtop">
                        <span>总充电金额（元 ）</span>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/order/men03.png" alt="">
                        <span>{{ statistics.totalChargeAmount }}</span>
                    </div>
                </div>
            </div>
            
            <div class="numbox" v-else>
                <div class="numboxitem numboxitem1">
                    <div class="numtop">
                        <span>在售商品（件）</span>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/shopico01.png" alt="">
                        <span>2456</span>
                    </div>
                </div>
                <div class="numboxitem numboxitem1">
                    <div class="numtop">
                        <span>用户支付金额（元）</span>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/shopico02.png" alt="">
                        <span>25556.33</span>
                    </div>
                </div>
                <div class="numboxitem numboxitem1">
                    <div class="numtop">
                        <span>成交订单量（单）</span>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/shopico03.png" alt="">
                        <span>50</span>
                    </div>
                </div>
                <div class="numboxitem numboxitem1">
                    <div class="numtop">
                        <span>客单价（元）</span>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/shopico04.png" alt="">
                        <span>743.54</span>
                    </div>
                </div>
                <div class="numboxitem numboxitem1">
                    <div class="numtop">
                        <span>成交人数</span>
                    </div>
                    <div class="numcontent">
                        <img src="../../../assets/images/shopico05.png" alt="">
                        <span>562</span>
                    </div>
                </div>
            </div>
            <div class="ordernum">
                <span class="t1">电站数据</span>
                <span class="t2">共200条信息</span>
            </div>
            <div class="ordernum">
                <span class="t1">商品数据</span>
                <span class="t2">共200条信息</span>
            </div>
            <commerce :stationList="stationList"></commerce>
            <shopcommerce></shopcommerce>
            <div style="display: flex;justify-content: center;align-items: center;padding-top: 20px;">
                <el-pagination background layout="prev, pager, next" :total="1000">
                </el-pagination>
            </div>
        </div>
    </div>
</template>

<script>

import topuser from "./components/commercial/topuser";
import useraccount from "./components/commercial/useraccount";
import commerce from "./components/commercial/commerce";
import shopcommerce from "./components/commercial/shopcommerce";
import { userfranchiseDetail,userfranchisestatistics } from "@/api/order/index"

export default {
    name: 'realorder',
    data() {
        return {
            activeName: 'second',
            dateRange: [],
            franchisedata: {
                stationList: [],
            },         
            statistics:{},  
            stationList: [],
        }
    },
    components: {
        topuser,
        useraccount,
        commerce,
        shopcommerce
    },
    computed: {
    },
    props: {
    },
    mounted() {
        let id = this.$route.params&&this.$route.params.id
        this.getuserfranchiseDetailfun(id)
    },
    methods: {
        handleClick(tab, event) {
            console.log(tab, event);
        },
        timeChange() {

        },
        //获取用户详情
        getuserfranchiseDetailfun(id){
            userfranchiseDetail({Id:id}).then(res=>{
                const nowTime = Math.floor(Date.now() / 1000);
                // 目标时间戳
                const targetTime = res.data.addtime;
                // 相差秒数
                const diffSec = nowTime - targetTime;
                // 换算成天数
                const diffDay = diffSec / (24 * 60 * 60);

                res.data.diffDay = Math.ceil(diffDay)
                this.franchisedata= res.data
                this.stationList = res.data.stationList
                console.log(res)
            })
            userfranchisestatistics({Id:id}).then(res=>{
                console.log('电站数量的')
                console.log(res)
                this.statistics = res.data
            })
        }
    }
}
</script>

<style lang="scss" scoped>
.content {
    padding: 0px;
    box-sizing: border-box;
}
.numbox{
    display: flex;
    justify-content: space-between;
    box-sizing: border-box;
    .numboxitem{
        width: calc(25% - 10px);
        background-color: #FAFAFA;
        border-radius: 4px;
        padding:10px 14px;
        box-sizing: border-box;
        .numtop{
            height: 24px;
            line-height: 24px;
            span{
                font-weight: 500;
                font-size: 14px;
                color: #333333;
            }
            strong{
                font-weight: 500;
                font-size: 12px;
                color: #7E7E7E;
                margin-left: 10px;
            }
        }
        .numcontent{
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 10px 0px;
            img{
                width: 22px;
            }
            span{
                font-weight: 500;
                font-size: 24px;
                color: #333333;
                margin-left: 13px;
            }
        }
    }
    .numboxitem1{
        width: calc(20% - 10px);
    }
}

.tabmenu {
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
</style>