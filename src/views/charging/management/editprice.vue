<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">乐聪即刻行充电站(星瑞众创)</div>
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
                        <span>电价名称</span>
                        <el-input v-model="input" class='el-input' placeholder="请输入电价名称">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>生效时间</span>
                        <el-date-picker
                            v-model="value1"
                            prefix-icon="1"
                            type="datetime"
                            placeholder="开始时间">
                            </el-date-picker>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">价格类别</span>
                <span class="t2">价格时段最多可设置48个时段，价格费用最多只支持4组 拷贝</span>
            </div>
            <div>
                <el-row :gutter="10" v-for="(item,index) in PriceList" :key="index">
                    <el-col :span="8">
                        <div class="searchboxlist">
                        <span>类别名称</span>
                            <el-input v-model="item.name" disabled class='el-input' placeholder="请输入"></el-input>
                        </div>
                    </el-col>
                    <el-col :span="8">
                        <div class="searchboxlist searchboxlist5">
                        <span>电费</span>
                            <el-input v-model="item.price" class='el-input' placeholder="请输入"></el-input>
                            <strong>元/度</strong>
                        </div>
                    </el-col>
                    <el-col :span="8">
                        <div class="searchboxlist searchboxlist6">
                        <span>服务费</span>
                            <el-input v-model="item.serve" class='el-input' placeholder="请输入"></el-input>
                            <strong>元/度</strong>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">价格设置</span>
            </div>
            <div>
                <div class="pricesetbox" v-for="(item,index) in timedata" :key="index">
                    <div class="inputwid">
                        <div class="searchboxlistin">
                            <el-time-select
                                v-model="item.statime"
                                :picker-options="{
                                start: '00:00',
                                step: '00:30',
                                end: '23:59'
                                }"
                                placeholder="开始时间">
                            </el-time-select>
                        </div>
                    </div>
                    <span class="textst">至</span>
                    <div class="inputwid"> 
                        <div class="searchboxlistin">                            
                            <el-time-select
                                v-model="item.endtime"
                                :picker-options="{
                                start: item.statime?item.statime:'00:00',
                                step: '00:30',
                                end: '23:59'
                                }"
                                placeholder="结束时间">
                            </el-time-select>
                        </div>
                    </div>
                    <span style="width: 20px;display: block;"></span>
                    <div class="inputwid">
                        <div class="searchboxlistin">
                            <el-select v-model="item.setprice" placeholder="请选择">
                                <el-option
                                v-for="item in PriceList"
                                :key="item.id"
                                :label="item.name"
                                :value="item.id">
                                <span style="float: left">{{ item.name }}：电费【{{ item.price }}】服务费【{{ item.serve }}】</span>
                                </el-option>
                            </el-select>
                        </div>
                    </div>
                    <div class="delbox" @click="delarr(index)">
                        <img src="../../../assets//images/order/accdel.png" alt="">
                        <span>删除</span>
                    </div>
                </div>
            </div>
            <div>
                <div class="addbtn" @click="addtimefun">
                    <span>+</span>
                    <span>添加时间段</span>
                </div>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div>
            <div class="cheackbox">
                <span class="t1">同步其他电站</span>
                <div>
                    <el-checkbox-group v-model="checkList">
                        <el-checkbox v-for="city in checkboxGroup1" :label="city.id" :key="city.id">{{city.name}}</el-checkbox>
                    </el-checkbox-group>
                </div>
                <div class="btnbox">
                    <el-button type="primary" size="small">保存</el-button>
                    <el-button size="small">取消</el-button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { stationList } from "@/api/order/index"
import managementitem from '../components/managementitem'
import Price from "./price.vue";
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
        managementitem
    },
    data() {
        return {
            input:null,
            checkList:[],
            checkboxGroup1: [{name:'乐聪即刻行充电站(星瑞众创)',id:1},{name:'乐聪即刻行充电站(掌合天下)',id:2},{name:'乐聪即刻行充电站(沁县一号)',id:3},],
            value1: '',
            PriceList: [
                {name:'尖',price:'0.2000',serve:'0.4500',id:1},
                {name:'峰',price:'0.4000',serve:'0.4500',id:2},
                {name:'平',price:'0.6000',serve:'0.4500',id:3},
                {name:'谷',price:'0.8000',serve:'0.4500',id:4}
            ],
            timedata:[
                {statime:null,endtime:null,setprice:null},
                {statime:null,endtime:null,setprice:null},
                {statime:null,endtime:null,setprice:null},
                {statime:null,endtime:null,setprice:null},
                {statime:null,endtime:null,setprice:null},
            ],
            queryParams: {
                stationId: null,
            }
        }
    },
    computed: {

    },
    mounted() {
    },
    methods: {
        addtimefun(){
            this.timedata.push({statime:null,endtime:null,setprice:null})
        },
        delarr(index){
            this.timedata.splice(index,1)
        },  
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}
.cheackbox{
    display: flex;
    align-items: center;
    padding: 0px 20px;
    padding-top: 10px;
    box-sizing: border-box;
    .t1{
        font-weight: 500;
font-size: 14px;
margin-right: 30px;
color: #F56D1C;
    }
    .btnbox{
        margin-left: auto;
    }
}
.addbtn{
    width: calc(33.3% - 40px);
    height: 36px;
    border-radius: 4px;
    border: 1px solid #F56D1C;
    box-sizing: border-box;
    text-align: center;
    line-height: 34px;
    cursor: pointer;
    margin-left: auto;
    margin-right: 60px;
    span{
        font-weight: 500;
font-size: 14px;
color: #F56D1C;
    }
}
.pricesetbox{
    width: 100%;
    display: flex;    
    margin-bottom: 16px;
    align-items: center;
    .inputwid{
        width: calc(33.3% - 40px);
        // width: 33%;
    }
    .textst{
        width: 40px;
        font-weight: 500;
        font-size: 14px;
        color: #8D8F92;
        text-align: center;
    }
    .delbox{
        width: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        img{
            width: 14px;
        }
        span{
            font-weight: 500;
            font-size: 14px;
            color: #333333;
            margin-left: 7px;
        }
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
    .shouicon{
        width: 14px;
        display: block;
        position: absolute;
        right: 12px;
        top: 0px;
        z-index: 1;
    }
    strong{
        display: inline-block;
        line-height: 34px;
        position: absolute;
        right: 12px;
        top: 0px;
        z-index: 1;
        font-weight: 500;
        font-size: 14px;
        color: #333333;
    }

}
.ordernum {
    width: 100%;
    height: 64px;
    line-height: 64px;

    .t1 {
        font-weight: 500;
font-size: 14px;
color: #F56D1C;
    }

    .t2 {
        font-weight: 500;
        font-size: 12px;
        color: #7E7E7E;
        margin-left: 12px;
    }
}
::v-deep .searchboxlist5 .el-input__inner{
    padding-left: 50px !important;
}
::v-deep .searchboxlist6 .el-input__inner{
    padding-left: 66px !important;
}
::v-deep .searchboxlistin .el-date-editor{
width: 100% !important;
}
::v-deep .searchboxlistin .el-select--medium{
width: 100% !important;
}
</style>