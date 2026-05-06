
<template>
    <div class="content">
        
        <div class="topflextitle">
            <div class="titlename">分润账单</div>
            <span class="toplable"></span>
            <div class="sybox" @click="addfenrun">
                <img src="../../../assets/images/order/addicon01.png" alt="">
                <span style="color: #F56D1C;font-weight: 500;">新增分润</span>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0rem;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>选择时间</span>
                        <el-date-picker v-model="queryParams.time" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="jstimefun"></el-date-picker>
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
                <el-button type="primary" size="small" @click="getplalist">查询</el-button>
                <el-button size="small" @click="reshdata()">重置</el-button>
                <el-button size="small">导出订单</el-button>
            </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="listbox">
            <div class="listboxtitle">
                <span class="t1">电站电量（度） </span>
                <div class="t2">
                    <span class="t3">{{ pricedata.powerStatisticsTotal>10000?((pricedata.powerStatisticsTotal)/10000).toFixed(2):pricedata.powerStatisticsTotal }}</span>
                    <strong class="t4">{{ pricedata.powerStatisticsTotal>10000?'万度':'度' }}</strong>
                </div>
            </div>
            <div class="listboxtitle">
                <span class="t1">支付金额（元） </span>
                <div class="t2">
                    <span class="t3">{{ pricedata.statisticsPrice>10000?((pricedata.statisticsPrice)/10000).toFixed(2):pricedata.statisticsPrice }}</span>
                    <strong class="t4">{{ pricedata.statisticsPrice>10000?'万元':'元' }}</strong>
                </div>
            </div>
            <div class="listboxtitle">
                <span class="t1">订单服务费（元） </span>
                <div class="t2">
                    <span class="t3">{{ pricedata.statisticsService }}</span>
                    <strong class="t4">元</strong>
                </div>
            </div>
            <div class="listboxtitle" style="border-right: 0px;">
                <span class="t1">股东个数（元） </span>
                <div class="t2">
                    <span class="t3">{{ pricedata.statisticsPeople }}</span>
                    <strong class="t4">个</strong>
                </div>
            </div>
            <!-- <div class="listboxtitle" style="border-right: 0px;">
                <span class="t1">分润占比 </span>
                <div class="t2" style="display: flex;align-items: center">
                    <strong class="t5">公司分红：</strong>
                    <span class="t6">2000.00</span>
                    <strong class="t5" style="margin: 0px 5px;">占</strong>
                    <span class="t6">20%</span>
                </div>
                <div class="t2" style="display: flex;align-items: center">
                    <strong class="t5">股东分红：</strong>
                    <span class="t6">2000.00</span>
                    <strong class="t5" style="margin: 0px 5px;">占</strong>
                    <span class="t6">80%</span>
                </div>
            </div> -->
        </div>
        <div class="occupyname" style="padding-top: 10px;">
            <div class="ordernum">
                <span class="t1">分润配置表</span>
                <span class="t2">共{{total}}条信息</span>
            </div>
            <div>
                <sharebenefititem :loadingtype="loading" :tabledata="tabledata" @editRow="editRow" @profitdel="profitdel"></sharebenefititem>
            </div>
            <div style="width: 100%;height: 15px;"></div>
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

        
        <el-dialog :visible.sync="dialogTableVisible"  top="calc(50vh - 310px) !important" custom-class="dialogclass" width="700px" :show-close="false">
            <div slot="title" style="padding-bottom: 20px;">
                <div  class="diatitle">
                    <span class="t1">新增分润</span>
                    <span class="t2">分润明细需要保证所有分润方比例之和为100%</span>
                    <img @click="dialogTableVisible = false" src="../../../assets/images/order/disclose.png" alt="">
                </div>
                <div class="infolist">
                    <div class="selecttype" style="height: 40px;margin-bottom: 10px;">
                        <div class="infoleft">
                            <img src="../../../assets/images/order/tx1.png" alt="">
                            <span>分润电站</span>
                        </div>
                        <div class="inforight">
                            <el-select v-model="frlist.stationId" placeholder="请选择" clearable style="width: 100%;">
                                    <el-option v-for="(item,index) in stationlist" :key="index" :label="item.name"
                                        :value="item.stationId" />
                                </el-select>
                        </div>
                    </div>
                    <div class="selecttype">
                        <div class="infoleft">
                            <img src="../../../assets/images/order/tx2.png" alt="">
                            <span>分润明细</span>
                        </div>
                        <div class="inforight">
                           <div class="infotable">
                                <div class="infotableitem" v-for="(item,index) in frlist.sharingList" :key="index">
                                    <img v-if="index == 0" src="../../../assets/images/fr01.png" alt="">
                                    <img v-else src="../../../assets/images/fr02.png" alt="" @click="deletelist(index)">
                                    <div class="infotableitemright">
                                        <el-input placeholder="请输入分润姓名" v-model="item.name">
                                            <template slot="prepend">分润方{{index + 1}}</template>
                                        </el-input>
                                    </div>
                                    <div class="infotableitemright">
                                        <el-input placeholder="请输入分润方比例" v-model="item.rate">
                                            <template slot="append">%</template>
                                        </el-input>
                                    </div>
                                </div>
                           </div>
                           <div class="infotable" v-if="frlist.sharingList.length < 5">
                                <div class="infotableitem" @click="addlist">
                                    <img src="../../../assets/images/fy03.png" alt="">
                                    <span class="addname">添加明细</span>
                                </div>
                           </div>
                        </div>
                    </div>
                </div>
                <div class="infobankname">
                    <span>即订单扣除抽成、活动成本等费用后，分账给您的结算金额。 </span>
                    <span>结算金额≠实际提现到账金额。</span>
                    <span>充电结算订单 = 已支付外部订单；（按T+1更新数据）</span>
                </div>
                
                <div class="btn">
                    <el-button type="primary" size="small" @click="btnclick">{{frlist.id?'修改':'新增'}}</el-button>
                    <el-button size="small"  @click="dialogTableVisible = false">取消</el-button>
                </div>
            </div>
</el-dialog>
    </div>
</template>

<script>
    
import { stationList,profitSharinglist,profitSharingupdate,profitSharingadd,profitSharingdelete ,profitstatistics} from "@/api/order/index"
import sharebenefititem from '../components/sharebenefititem'
export default {
    name: 'astrict',
    components: {
        sharebenefititem
    },
    data() {
        return {
            stationlist:[],
            pricedata:{},
            dialogTableVisible:false,
            tabledata:[
                // {name:'蜂潮智行-即刻行【掌合天下】',sta:'山西即刻行新能源科技有限公司',data1:'王总 70%',data2:'李总 30%',data3:'-',data4:'-',data5:'-'},
            ],
            frlist:{
                operatorName:null,
                stationId:null,
                sharingList:[
                    {
                        name:null,
                        rate:null
                    },
                    {
                        name:null,
                        rate:null
                    }
                ]
            },
            input1:null,
            disablebool:false,
            loading:true,
            total:1,
            stationId:null,
            queryParams:{
                stationId:null,
                endTime:null,
                startTime:null,
                time:null,
                pageNum: 1,
                pageSize: 20,
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstationList()
        this.getplalist()
    },
    methods: {
        //完成编辑
        btnclick(){
            let numbetDa = 0
            this.frlist.sharingList.forEach(item => {
                numbetDa += Number(item.rate)
            })
            if(numbetDa != 100){
                this.$message({
                    message: '分润比例之和必须为100%',
                    type: 'warning'
                });
                return
            }
            if(this.frlist.stationId == null){
                this.$message({
                    message: '请选择电站',
                    type: 'warning'
                });
                return
            }
            if(this.frlist.sharingList.length == 0){
                this.$message({
                    message: '请添加分润明细',
            })
            }
            const originalFormat = this.convertSharingList(this.frlist);
            if(!this.frlist.id){
                profitSharingadd(originalFormat).then(response => {
                    this.$message({
                        message: '修改成功',
                        type: 'success'
                    });
                    this.dialogTableVisible = false
                    this.getplalist()
                })
            }else{
                profitSharingupdate(originalFormat).then(response => {
                    this.$message({
                        message: '新增成功',
                        type: 'success'
                    })
                    this.dialogTableVisible = false
                    this.getplalist()
                })
            }
        },
        //删除·
        profitdel(id){
            profitSharingdelete({id:id}).then(response => {
                    this.$message({
                        message: '删除成功',
                        type: 'success'
                    })
                    this.getplalist()
            })
        },
        //编辑
        editRow(item){
            this.stationId = 19
            // 提取有效分润数据
                const sharingList = [];
                // 遍历 1-5 个分润项
                for (let i = 1; i <= 10; i++) {
                    const name = item[`sharingPart${i}`];
                    const rate = item[`sharingRate${i}`];
                    // 只保留 name 不为 null/undefined 的项
                    if (name != null) {
                        sharingList.push({
                            name: name,
                            rate: rate
                        });
                    }
                }
                // 返回包含站点信息 + 干净分润数组
                let result = {
                    operatorName: item.operatorName,
                    stationId: item.stationId,
                    id:item.id,
                    sharingList: sharingList
                };

            this.frlist=result
            this.dialogTableVisible = true
            this.disablebool = true
        },
        addfenrun(){
            this.stationId = null
            this.frlist={
                operatorName:null,
                stationId:null,
                sharingList:[
                    {
                        name:null,
                        rate:null
                    },
                    {
                        name:null,
                        rate:null
                    }
                ]
            }
            this.dialogTableVisible = true
            this.disablebool = false
        },
        //获取电站列表
        getstationList(){
            let that = this
            stationList().then(response => {
                                
                that.stationlist = response.rows
            })
        },
        
        //重置
        reshdata(){
            this.queryParams = {
                stationId:null,
                endTime:null,
                startTime:null,
                time:null,
                pageNum: 1,
                pageSize: 20,
            }
        },
        deletelist(index){
            this.frlist.sharingList.splice(index,1)
        },
        addlist(){
            this.frlist.sharingList.push({name: null,rate: null })
        },
        getplalist(){
            let that = this
            that.loading = false
            profitSharinglist(this.queryParams).then(response => {
                
                if(response.rows.length != 0){
                    that.tabledata=[]
                    that.loading = false
                    that.total = response.total
                    that.tabledata = response.rows
                }else{
                    that.tabledata=[]
                    that.loading = false
                    that.total = response.total
                }
            })
            profitstatistics(this.queryParams).then(response => {
                this.pricedata = response.rows[0]
            })
        },
        jstimefun(val){
            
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
            this.getplalist()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getplalist()
        },
        //格式转换
        // 转换为 sharingPart1~5 + sharingRate1~5 格式
        convertSharingList(obj) {
            // 复制基础字段
            const result = {
                operatorName: obj.operatorName,
                stationId: obj.stationId,
                id: obj.id
            };

            // 遍历 sharingList，最多支持 5 个
            const list = obj.sharingList || [];
            for (let i = 1; i <= 5; i++) {
                const item = list[i - 1]; // 数组从 0 开始
                if (item) {
                    result[`sharingPart${i}`] = item.name;
                    result[`sharingRate${i}`] = item.rate;
                } else {
                    // 没有数据则设为 null
                    result[`sharingPart${i}`] = null;
                    result[`sharingRate${i}`] = null;
                }
            }
            return result;
        }
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}
::v-deep .infotableitemright .el-input-group__prepend{
    padding: 0px 8px;
}
.infotableitem{
    width: 100%;
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    img{
        cursor: pointer;
        width: 20px;
    }
    .addname{
        display: block;
        margin-left: 10px;
        font-weight: 500;
font-size: 14px;
cursor: pointer;
color: #333333;
    }
    .infotableitemright{
        margin-left: 10px;
        width: calc(50% - 20px);
    }
}
.listbox{
    width: calc(100% - 40px);
    margin-top: 20px;
    margin-left: 20px;
    padding:10px 0px;
    box-sizing: border-box;
    background: #FEFAF4;
    border-radius: 4px;
    display: flex;
    align-items: center;
    .listboxtitle{
        width: 25%;
        box-sizing: border-box;
        border-right: 1px solid #f1f1f1;
        padding: 10px 0px;
        padding-left: 20px;
        .t1{
            font-weight: 500;
            font-size: 14px;
            color: #333333;
        }
        .t2{
            margin-top: 10px;
            .t3{
                font-size: 24px;
                color: #F56D1C;
            }
            .t4{
                font-size: 14px;
                font-weight: 500;
                margin-left: 10px;
                color: #333333;
            }
            .t5{
                font-weight: 500;
font-size: 14px;
color: #333333;
            }
            .t6{
                font-weight: 500;
font-size: 24px;
color: #F56D1C;
            }
        }
    }
}
.occupyname{
    width: 100%;
    padding: 15px 19px;
    padding-top: 0px;
    box-sizing: border-box;
}
.ordernum {
    width: 100%;
    height: 48px;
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
            width: 16px;
            // height: 14px;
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

.diatitle{
    width: 100%;
    height: 60px;
    display: flex;
    background: #F5F5F5;
border: 1px solid #F1F1F1;
align-items: center;
padding:0px 16px;
box-sizing: border-box;
    .t1{
        font-weight: 600;
font-size: 16px;
color: #333333;
    }
    .t2{
        margin-left: 13px;
        font-weight: 500;
font-size: 14px;
color: #F56D1C;
    }
    img{
        margin-left: auto;
        width: 12px;
        cursor: pointer;
    }
}
.infolist{
    width: 667px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 10px 17px;
    margin-left: 16px;
    margin-top: 13px;
    box-sizing: border-box;
    border: 1px solid #F1F1F1;
    // max-height: 300px;
    // overflow-y: scroll;
        .selecttype{
            width: 100%;
            display: flex;
            // height: 40px;
            align-items: center;
            align-items: flex-start;
            .infoleft{
                width: 94px;
                display: flex;
                align-items: center;
                height: 36px;
                img{
                    width: 14px;
                    height: 14px;
                }
                span{
                    font-weight: 500;
                    font-size: 14px;
                    margin-left: 5px;
                    color: #7E7E7E;
                }
            }
            .inforight{
                flex: 1;
                .infotx{
                    font-weight: 500;
                    font-size: 12px;
                    color: #7E7E7E;
                    line-height: 26px;
                }
                .pricesty{
                    font-weight: 500;
                    font-size: 14px;
                    color: #333333;
                    line-height: 26px;
                }
            }
        }
    }
    .infobankname{
        width: 667px;
        // height: 64px;
        background: #F5F5F5;
        border-radius: 4px;
        margin: 8px 16px;
        padding: 8px 0px;
        border: 1px solid #F1F1F1;
        span{
            font-weight: 500;
            font-size: 14px;
            padding-left: 17px;
            display: block;
            color: #7E7E7E;
            line-height: 29px;
        }
    }
    .banknamebg{
        display: flex;
        justify-content: flex-end;
        padding-right: 17px;
        span{
            font-weight: 500;
font-size: 12px;
color: #7E7E7E;
        }
        .t1{
            color: #F56D1C;
            cursor: pointer;
        }
    }
    .btn{
        padding-top: 20px;
        display: flex;
        justify-content: flex-end;
        padding-right: 17px;
    }
</style>