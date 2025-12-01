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
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>终端编号</span>
                        <el-select v-model="queryParams.stationId" placeholder="请选择" clearable>
                            <el-option v-for="(item, index) in stationlist" :key="index" :label="item.name"
                                :value="item.stationId" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="filtratebox">
                        <el-button type="primary" size="small">查询</el-button>
                        <el-button size="small">重置</el-button>
                        <el-button size="small">导出订单</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="numboxlist">
            <div>
                <span>设备总数</span>
                <strong>54</strong>
            </div>
            <div>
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
            <div>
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
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;box-sizing: border-box;padding-top: 0px;">
            <div class="ordernum">
                <span class="t1">设备列表</span>
            </div>
            <div>
                <div>
                    <span>终端编号:LCSX001-A</span>
                    <div>
                        <span>01</span>
                        <span>充电中</span>
                        <div>
                            <span>60%</span>
                            <span></span>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div style="width: 100%; height: 10px"></div>
                <div class="pagination">
                    <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
import { stationList } from "@/api/order/index"
export default {
    name: 'period',
    dicts: ['charge_mode'],
    components: {
    },
    data() {
        return {
            show3: false,
            stationlist: [],
            selday: [{ value: 'daterange', label: '日' }, { value: 'monthrange', label: '月' }, { value: 'year', label: '年' },],
            queryParams: {
                stationId: null
            },
            seldayId: 'daterange',
            inputaccount: '',
            radio: 1,
            dialogTableVisible: false,
            dateRange: '',
            dateRange1: '',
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
        timetype() {
            this.dateRange = null
            this.dateRange1 = null
        },
        //获取电站列表
        getstationList() {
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
    display: flex;
    padding: 14px 19px 19px 19px;
    box-sizing: border-box;
    justify-content: space-between;
    >div {
        width: 9%;
        cursor: pointer;
        height: 74px;
        background: #FFFFFF;
        border-radius: 4px;
        border: 1px solid #D4D9D7;
        padding-left: 12px;
        box-sizing: border-box;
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