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
        <div style="padding:18px 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>电价名称</span>
                        <el-input v-model="queryParams.pricename" class='el-input' placeholder="请输入电价名称">
                        </el-input>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>生效时间</span>
                        <el-date-picker v-model="queryParams.date" format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss" prefix-icon="1" type="datetime" placeholder="生效时间">开始时间">
                        </el-date-picker>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">价格类别</span>
                <span class="t2">价格时段最多可设置48个时段，价格费用最多只支持4组</span>
            </div>
            <div>
                <el-row :gutter="10" v-for="(item, index) in pricelist" :key="index">
                    <el-col :span="8">
                        <div class="searchboxlist">
                            <span>类别名称</span>
                            <el-input v-model="item.typeName" disabled class='el-input' placeholder="请输入"></el-input>
                        </div>
                    </el-col>
                    <el-col :span="8">
                        <div class="searchboxlist searchboxlist5">
                            <span>电费</span>
                            <el-input v-model="item.costElectricity" class='el-input' placeholder="请输入"></el-input>
                            <strong>元/度</strong>
                        </div>
                    </el-col>
                    <el-col :span="8">
                        <div class="searchboxlist searchboxlist6">
                            <span>服务费</span>
                            <el-input v-model="item.costService" class='el-input' placeholder="请输入"></el-input>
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
                <div class="pricesetbox" v-for="(item, index) in timedata" :key="index">
                    <div class="inputwid">
                        <div class="searchboxlistin">
                            <el-time-select v-model="item.startTime" :picker-options="{
                                start: '00:00',
                                step: '00:30',
                                end: '24:00'
                            }" placeholder="开始时间" :editable="false">
                            </el-time-select>
                        </div>
                    </div>
                    <span class="textst">至</span>
                    <div class="inputwid">
                        <div class="searchboxlistin">
                            <el-time-select v-model="item.endTime" :picker-options="{
                                start: item.startTime ? item.startTime : '00:00',
                                step: '00:30',
                                end: '24:00'
                            }" placeholder="结束时间" :editable="false">
                            </el-time-select>
                        </div>
                    </div>
                    <span style="width: 20px;display: block;"></span>
                    <div class="inputwid">
                        <div class="searchboxlistin">
                            <el-select v-model="item.type" placeholder="请选择" @change="gerprice(item.type,index)">
                                <el-option v-for="item in pricelist" :key="item.chargePriceId" :label="item.typeName+'：电费【'+item.costElectricity+'】服务费【'+item.costService+'】'"
                                    :value="item.type">
                                    <span style="float: left">{{ item.typeName }}：电费【{{ item.costElectricity }}】服务费【{{
                                        item.costService }}】</span>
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
                <div style="flex: 1;">
                    <el-checkbox-group v-model="checkList">
                        <el-checkbox v-for="city in checkboxGroup1" :label="city.stationId" :key="city.stationId">{{ city.name
                            }}</el-checkbox>
                    </el-checkbox-group>
                </div>
                <div class="btnbox">
                    <el-button type="primary" size="small" @click="editprice">保存</el-button>
                    <el-button size="small">取消</el-button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { stationList, charge_list, charge_price,charge_standardedit,charge_priceedit } from "@/api/order/index"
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
            input: null,
            checkList: [],
            checkboxGroup1: [],
            value1: '',
            pricelist: [],
            timedata: [
            ],
            stationId: null,
            staname:'-',
            queryParams: {
                pricename:null,
                date: null,
            }
        }
    },
    computed: {

    },
    mounted() {
        this.stationId = this.$route.params.id
        this.checkList=this.$route.params.id?[Number(this.$route.params.id)]:[]
        this.getcharge_price()
        this.getstationList()
    },
    methods: {
        getcharge_price() {
            let that = this
            charge_price({ stationId: this.stationId, pageNum: 1, pageSize: 30 }).then(response => {
                
                that.pricelist = response.data
                this.getcharge_list()
            })
        },
        addtimefun() {
            let startTime = null
            if (this.timedata.length) {
                startTime = this.timedata[this.timedata.length - 1].endTime
            }

            this.timedata.push({ startTime: startTime ? startTime : null, endTime: null, type: null })
        },
        delarr(index) {
            this.timedata.splice(index, 1)
        },
        getcharge_list() {
            let that = this
            charge_list({ stationId: this.stationId, pageNum: 1, pageSize: 300 }).then(response => {
                response.rows.forEach(e => {
                    if(e.endTime=='00:00'){
                        e.endTime='24:00'
                        e.periodTime    = e.startTime + '-' + e.endTime
                    }
                });
                that.timedata = response.rows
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
        gerprice(e,f){
            // let priceArr = this.pricelist.filter(f => f.type == e)
            // console.log(priceArr,f)
            // console.log({...priceArr[0],...this.timedata[f]})
            // this.timedata[f] = {...priceArr[0],...this.timedata[f],endTime:e.endTime?e.endTime:null,startTime:e.startTime?e.startTime:null}
            // console.log(this.timedata)
        },
        editprice() {
            let inputtrue = this.timedata.every(f => {
                return (
                    f.startTime && f.endTime && f.type
                )
            })
            if (!inputtrue) {
                this.$message({
                    message: '请完善时间段',
                    type: 'warning'
                });
                return
            }
            // let priceArr = this.pricelist.filter(f => f.type == e)
            // console.log(priceArr,f)
            // console.log({...priceArr[0],...this.timedata[f]})
            // this.timedata[f] = {...priceArr[0],...this.timedata[f],endTime:e.endTime?e.endTime:null,startTime:e.startTime?e.startTime:null}
            // console.log(this.timedata)
            let inputtrue1 = this.timedata.every(e => {
                return this.time_to_sec(e.endTime) - this.time_to_sec(e.startTime) > 0
            })
            console.log(inputtrue1)
            if (!inputtrue1) {
                this.$message({
                    message: '开始时间不得大于结束时间',
                    type: 'warning'
                });
                return
            }
            
            let dateAr = this.timedata
            function Fn() {
                for (let k in dateAr) {
                    if (!judege(k)) {
                        return false
                    }
                }
                return true
            }
            function judege(idx) {
                for (let k in dateAr) {
                    if (idx !== k) {
                        if (dateAr[k].s <= dateAr[idx].s && dateAr[k].e > dateAr[idx].s) {
                            return false
                        }
                        if (dateAr[k].s < dateAr[idx].e && dateAr[k].e >= dateAr[idx].e) {
                            return false
                        }
                    }
                }
                return true
            }
            if(!Fn()){
                this.$message({
                    message: '时间段有重叠',
                    type: 'warning'
                });
                return
            }//true的话表示没有重叠，false表示有重叠
            this.editpricefun()
        },
        editpricefun() {
            // timedata
            if(this.queryParams.pricename==''){
                this.$message({
                    message: '请输入电价名称',
                    type: 'warning'
                });
                return
            }
            if(this.queryParams.date==''){
                this.$message({
                    message: '请选择生效时间',
                    type: 'warning'
                });
                return
            }
            if(this.checkList.length==0){
                this.$message({
                    message: '请勾选设置站点',
                    type: 'warning'
                });
                return
            }
            let that = this
            let pricelist = this.pricelist.map((f,index) => {
                return {
                    ...f,
                    stationIds:this.checkList.join(','),
                    // chargePrice:f.chargePrice?f.chargePrice:f.costElectricity+f.costService,
                    sort:index+1
                }
            })
            // pricelist
            // charge_priceedit(pricelist).then(response => {
            // })
            let timedata = this.timedata.map((f,index) => {
                let priceArr = this.pricelist.filter(d => d.type == f.type)
                return {
                    ...f,
                    ...priceArr[0],
                    // chargePrice:f.chargePrice?f.chargePrice:f.costElectricity+f.costService,
                    periodTime:f.startTime+'-' + f.endTime,
                    addtime:new Date().getTime(),
                    typeName:this.queryParams.pricename,
                    validtime:this.queryParams.date,
                    stationIds:this.checkList.join(','),
                    startTime:f.startTime,
                    endTime:f.endTime,
                    sort:index+1
                }
            })
            charge_standardedit({chargeStandardList:timedata,chargePriceList:pricelist} ).then(response => {
              
                that.$message({
                    message: '保存成功',
                    type: 'success'
              })
            })
        },
        time_to_sec(time) {
            if (time !== null) {
                var s = "";
                var hour = time.split(":")[0];
                var min = time.split(":")[1];
                var sec = '00';
                s = Number(hour * 3600) + Number(min * 60) + Number(sec);
                return s;
            }
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}

.cheackbox {
    display: flex;
    align-items: center;
    padding: 0px 20px;
    padding-top: 10px;
    box-sizing: border-box;

    .t1 {
        font-weight: 500;
        font-size: 14px;
        margin-right: 30px;
        color: #F56D1C;
    }

    .btnbox {
        margin-left: auto;
    }
}

.addbtn {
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

    span {
        font-weight: 500;
        font-size: 14px;
        color: #F56D1C;
    }
}

.pricesetbox {
    width: 100%;
    display: flex;
    margin-bottom: 16px;
    align-items: center;

    .inputwid {
        width: calc(33.3% - 40px);
        // width: 33%;
    }

    .textst {
        width: 40px;
        font-weight: 500;
        font-size: 14px;
        color: #8D8F92;
        text-align: center;
    }

    .delbox {
        width: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;

        img {
            width: 14px;
        }

        span {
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

    .shouicon {
        width: 14px;
        display: block;
        position: absolute;
        right: 12px;
        top: 0px;
        z-index: 1;
    }

    strong {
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

::v-deep .searchboxlist5 .el-input__inner {
    padding-left: 50px !important;
}

::v-deep .searchboxlist6 .el-input__inner {
    padding-left: 66px !important;
}

::v-deep .searchboxlistin .el-date-editor {
    width: 100% !important;
}

::v-deep .searchboxlistin .el-select--medium {
    width: 100% !important;
}
</style>