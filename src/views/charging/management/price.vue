
<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">{{staname}}</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">电价信息</span>
                <span class="t2">即用户来场站充电走当前电价计费，如通过APP或小程序个人支付的订单</span>
            </div>
            <div>
                <priceitem :tabledata="pricelist"></priceitem>
            </div>

        </div>
    </div>
</template>

<script>
import { stationList,charge_price,charge_list } from "@/api/order/index"
import priceitem from '../components/priceitem'
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
        priceitem
    },
    data() {
        return {
            show3: false,
            pricelist: [],
            //服务费/充电时长/充电次数/平台补贴/平台扣费
            selday: [{ value: 1, label: '电量' }, { value: 2, label: '电费' }, { value: 3, label: '服务费' },{ value: 4, label: '充电时长' },{ value: 5, label: '充电次数' },{ value: 6, label: '平台补贴' },{ value: 7, label: '平台扣费' }],
            queryParams: {
                stationId: null
            },
            staname:'-',
            stationId:null,
            seldayId: 'daterange',
            inputaccount: '',
            radio: 1,
            dialogTableVisible: false,
            dateRange: '',
            dateRange1: '',
            input: '',
            queryParams: {
                status: '1',
                type:1
            }
        }
    },
    computed: {

    },
    mounted() {
        this.stationId = this.$route.params.id
        // this.getcharge_price()
        this.getcharge_list()
        this.getstationList()
    },
    methods: {
        timetype() {
            this.dateRange = null
            this.dateRange1 = null
        },
        
        getcharge_price() {
            let that = this
            charge_price({stationId:this.stationId,pageNum: 1,pageSize: 30}).then(response => {
                
                that.pricelist = response.rows
            })
        },
        getcharge_list() {
            let that = this
            charge_list({stationId:this.stationId,pageNum: 1,pageSize: 30}).then(response => {
                let pricelist = {
                    typeName:'-',
                    periodTime:'-',
                    costElectricity:'-',
                    costService:'-',
                    chargePrice:'-'
                }
                if(response.rows.length>0){
                    that.pricelist = response.rows
                }else{
                    that.pricelist.push(pricelist)
                }
                


                
            })
        },
        getstationList() {
            let that = this
            stationList().then(response => {
                
                this.checkboxGroup1 = response.rows
                let arr = this.checkboxGroup1.filter(f => f.stationId == this.stationId)
                this.staname = arr[0]?arr[0].name:'-'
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

</style>