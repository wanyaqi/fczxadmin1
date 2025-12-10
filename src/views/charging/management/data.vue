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
        <div>
            <div class="editboxleft">
                <span class="toptitle">基本信息</span>
                <div class="infobox">
                    <div class="toprdit">
                        <strong>基本信息</strong>
                        <span @click="iseditshow = !iseditshow">{{!iseditshow?'编辑':'完成'}}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站头图：</strong>
                        <img class="t3" src="../../../assets/images/order/listback.png" alt="">
                    </div>    
                    <div class="liststyle">
                        <strong class="t1">电站名称：</strong>
                        <span class="t2">乐聪即刻行充电站(星瑞众创)</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">分润模式：</strong>
                        <span class="t2">服务费分润</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">分润比例：</strong>
                        <span class="t2">20%</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">运营状态：</strong>
                        <span class="t2">经营中</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站地址：</strong>
                        <div class="tright" v-if="!iseditshow">
                            <span class="t2">山西省长治市体育路职业高级中学</span>
                            <div class="mapbox">
                                <div>
                                    <img style="width: 400px;" src="../../../assets/images/order/backmap.png" alt="">
                                </div>
                                <div class="spanbox">
                                    <span>E 113.0843 , N 36.222937</span>
                                    <span class="colorsty">1250KV·A</span>
                                    <span>可用电容(增容)</span>
                                    <span class="colorsty">1200KW</span>
                                    <span>电桩总功率</span>
                                </div>
                            </div>
                        </div>
                        <div class="tright" v-else>
                            <div class="elinputbox">
                                <div>
                                    <span class="elname">所在地区</span>
                                    <el-cascader
                                v-model="cavalue"
                                :options="options"
                                @change="handleChange"></el-cascader></div>
                                <div>
                                    <span class="elname">详细地址</span>
                                    <el-input v-model="input" placeholder="请输入内容">
                                        <template slot="append"><span class="mapbtn">地图定位</span></template>
                                    </el-input></div>
                            </div>
                            <div class="elinputbox" style="margin-top: 10px;">
                                <div>
                                    <span class="elname">经度</span>
                                    <el-input v-model="input" placeholder="请输入内容">
                                    </el-input>
                                </div>
                                <div>
                                    <span class="elname">纬度</span>
                                    <el-input v-model="input" placeholder="请输入内容">
                                    </el-input>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站ID：</strong>
                        <span class="t2">4564</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">运营商：</strong>
                        <span class="t2">山西即刻行新能源科技有限公司</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">代运营：</strong>
                        <span class="t2">-</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站位置：</strong>
                        <span class="t2"  v-if="!iseditshow">地上电站</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">地上电站</el-radio>
                                <el-radio :label="6">地下电站</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">独立増容：</strong>
                        <span class="t2"  v-if="!iseditshow">增容</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">增容</el-radio>
                                <el-radio :label="6">不增容</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">可用电容：</strong>
                        <span class="t2"  v-if="!iseditshow">2000kw</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                    <el-input v-model="input" placeholder="请输入内容">
                                        <template slot="append"><span class="mapbtn">KV.A</span></template>
                                    </el-input></div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">场站道闸：</strong>
                        <span class="t2"  v-if="!iseditshow">有道闸</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">有道闸</el-radio>
                                <el-radio :label="6">无道闸</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">车位地锁：</strong>
                        <span class="t2"  v-if="!iseditshow">无地锁</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">有地锁</el-radio>
                                <el-radio :label="6">无地锁</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">特殊车位：</strong>
                        <span class="t2" v-if="!iseditshow">无</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">有</el-radio>
                                <el-radio :label="6">无</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">停车收费类型：</strong>
                        <span class="t2" v-if="!iseditshow">限时免费</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">停车说明：</strong>
                        <span class="t2" v-if="!iseditshow">两小时免费，充值用户服务费最低75折，充满电请及时挪车，禁止占用车位！</span>
                        <div class="tright" v-else>
                            <div >
                                <el-input v-model="input" placeholder="请输入内容" type="textarea" :rows="4">
                                    </el-input>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">开放时间说明：</strong>
                        <span class="t2" v-if="!iseditshow">全天开放</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">营业时间：</strong>
                        <span class="t2" v-if="!iseditshow">00:00-24:00</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-time-picker
                                    is-range
                                    v-model="value1"
                                    range-separator="至"
                                    start-placeholder="开始时间"
                                    end-placeholder="结束时间"
                                    placeholder="选择时间范围">
                                </el-time-picker>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">创建时间：</strong>
                        <span class="t2">2023-03-08 00:14:37</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">创建人：</strong>
                        <span class="t2">张三</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">审核人：</strong>
                        <span class="t2">李四</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">审核时间：</strong>
                        <span class="t2">2025-12-10 09:21:24</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">场地属性：</strong>
                        <span class="t2"  v-if="!iseditshow">独立场站</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">独立场站</el-radio>
                                <el-radio :label="6">混合场站</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站类型：</strong>
                        <span class="t2" v-if="!iseditshow">公共</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站子类型：</strong>
                        <span class="t2" v-if="!iseditshow">公共对外运营</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">建设场所：</strong>
                        <span class="t2" v-if="!iseditshow">交通枢纽</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">站点服务设施：</strong>
                        <span class="t2"  v-if="!iseditshow">空调休息室</span>
                        <div class="tright" v-else>
                            <el-checkbox-group v-model="checkList">
                                <el-checkbox label="空调休息室"></el-checkbox>
                                <el-checkbox label="饮用水"></el-checkbox>
                                <el-checkbox label="免费WiFi"></el-checkbox>
                                <el-checkbox label="雨棚"></el-checkbox>
                            </el-checkbox-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">周边基础设施：</strong>
                        <span class="t2"  v-if="!iseditshow">近学校</span>
                        <div class="tright" v-else>
                            <el-checkbox-group v-model="checkList">
                                <el-checkbox label="近学校"></el-checkbox>
                                <el-checkbox label="4S店"></el-checkbox>
                                <el-checkbox label="火车站"></el-checkbox>
                                <el-checkbox label="大商场"></el-checkbox>
                            </el-checkbox-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">值守电站人数：</strong>
                        <span class="t2">0</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">备注说明：</strong>
                        <span class="t2 tright" v-if="!iseditshow">本充电站只提供车辆充电服务，不承担车辆和财产的保管责任，车辆在本站停车期间如有剐蹭、损伤、贵重物品丢失等，本站概不负责；禁止非充电车辆占用充电车位，如因占位或其他事件对本站造成损失的，依法造价赔偿或追究法律责任；充电中车主离开请预留联系方式，充满电请及时挪车！</span>
                        <div class="tright" v-else>
                            <div >
                                <el-input v-model="input" placeholder="请输入内容" type="textarea" :rows="4">
                                    </el-input>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="showleftbox">
                
            </div>
        </div>
    </div>
</template>

<script>
import { stationList } from "@/api/order/index"
export default {
    name: 'period',
    dicts: ['order_day_type'],
    components: {
    },
    data() {
        return {
            cavalue:null,
            checkList:[],
            input: '',
            iseditshow:false,
            options: [{
            value: 'zhinan',
            label: '指南',
            children: [{
                value: 'shejiyuanze',
                label: '设计原则',
                children: [{
                value: 'yizhi',
                label: '一致'
                }, {
                value: 'fankui',
                label: '反馈'
                }, {
                value: 'xiaolv',
                label: '效率'
                }, {
                value: 'kekong',
                label: '可控'
                }]
            }]
            }]
        }
    },
    computed: {

    },
    mounted() {
    },
    methods: {
        handleChange(value) {
            console.log(value);
        }
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}

.editboxleft {
    padding: 0px 20px;

    .toptitle {
        font-weight: 500;
        font-size: 16px;
        color: #F56D1C;
        line-height: 50px;
    }

    .infobox {
        width: 1000px;
        border-radius: 4px;
        border: 1px solid #C9C9C9;
        padding: 0px 27px;
        box-sizing: border-box;
        padding-bottom: 20px;
        .toprdit {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 50px;

            strong {
                font-weight: 500;
                font-size: 14px;
                color: #333333;
            }

            span {
                height: 28px;
                padding: 0px 10px;
                border-radius: 4px;
                font-size: 14px;
                line-height: 28px;
                display: block;
                margin-left: auto;
                color: #F56D1C;
                cursor: pointer;
                border: 1px solid #F56D1C;
            }
        }
        .liststyle{
            display: flex;
            margin-top: 13px;
            .t1{
                font-weight: 500;
                font-size: 14px;
                color: #7E7E7E;
                width: 108px;
            }
            .tright{
                flex: 1;
            }
            .mapbox{
                display: flex;
                .spanbox{
                    display: block;
                    margin-left: 15px;
                    span{
                        display: block;
                        font-weight: 500;
font-size: 14px;
color: #333333;
line-height: 30px;
                    }
                    .colorsty{
                        color: #F56D1C;
                        margin-top: 20px;
                    }
                }
            }
            .t3{
                width: 102px;
            }
            .t2{
                font-weight: 500;
font-size: 14px;
color: #333333;
            }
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
.elinputbox{
    width: 100%;
    display: flex;
    >div{
        width: 50%;
        padding-right: 10px;
        box-sizing: border-box;
        position: relative;
        .elname{
            position: absolute;
            left:8px;
            top: 0px;
            z-index: 1;
            display: block;
            width: 64px;
            line-height: 36px;
            font-weight: 500;
font-size: 14px;
color: #7E7E7E;
        }
        .mapbtn{
            font-weight: 500;
font-size: 14px;
cursor: pointer;
color: #F56D1C;
        }
    }
}
.el-cascader--medium{
    width: 100%;
}
.el-select,.el-date-editor{
    width: 100%;
}
::v-deep .elinputbox .el-input__inner{
    padding-left: 72px !important;
}
</style>