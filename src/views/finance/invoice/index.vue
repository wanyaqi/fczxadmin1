<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">开票流程说明</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0px;">           
            <div class="cpmpaninfo">
                <div style="width: 100%;">
                    <span class="t1">开票规则：拒开发票或超时未开发票，店铺将面临平台处罚；消费者提交开票申请后，最多可修改1次开票信息；开票完成后，消费者仍可申请</span>
                    <span class="t1" style="color: #F56D1C;margin-top: 10px;">开票流程</span>
                    <div class="stepsbox">
                        <span class="nameindex">1</span>
                        <div class="namesteps">
                            <span>消费者申请</span>
                            <span>填写开票信息</span>
                        </div>
                        <img src="../../../assets/images/order/linecolor.png" alt="">                        
                        <span class="nameindex">2</span>
                        <div class="namesteps">
                            <span>运营商开具发票</span>
                            <span>根据信息开具发票</span>
                        </div>
                        <img src="../../../assets/images/order/linecolor.png" alt="">
                        <span class="nameindex">3</span>
                        <div class="namesteps">
                            <span>运营商回传发票</span>
                            <span>可通过接口上传</span>
                        </div>
                        <img src="../../../assets/images/order/linecolor.png" alt="">
                        <span class="nameindex">4</span>
                        <div class="namesteps">
                            <span>消费者查看</span>
                            <span>通过预留邮箱查看发票</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>申请日期</span>
                        <el-date-picker v-model="queryParams.time" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="listtimefun"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">
                    
                    <div class="searchboxlist">
                        <span>开票状态</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in statuslist" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    
                    <div class="searchboxlist">
                        <span>联系方式</span>
                        <el-input v-model="queryParams.user" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
            </el-row>
            

            <div class="filtratebox">
                <el-button type="primary" size="small" @click="getinvoicelist1">查询</el-button>
                <el-button size="small" @click="reshlist">重置</el-button>
                <el-button size="small" @click="exportfun">导出订单</el-button>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 0px;">
            <!-- <div class="topmenu">
                <el-row :gutter="10" >
                    <el-col :span="5">
                        <itemllist styletype="2" title="充电电量（度）" :num="860.43" :ratio="0"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="1" title="充电次数（单）" :num="45" :ratio="-28"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="2" title="订单总金额（元）" :num="733.14" :ratio="100"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="1" title="订单总电费（元）" :num="400.52" :ratio="-28"></itemllist>
                    </el-col>
                    <el-col :span="5">
                        <itemllist styletype="2" title="订单总服务费（元）" :num="332.62" :ratio="-28"></itemllist>
                    </el-col>
                </el-row>
                
            </div> -->
            <div class="ordernum">
                <span class="t1">订单列表</span>
                <span class="t2">共{{total}}条信息 | 待开票 {{waiteddata.waitingNumber}} 条 | 已完成 {{waiteddata.waitedNumber}} 条 </span>
            </div>
            <div>
                <!-- <div class="topheader">
                    <div style="width: 100%;height: 10px;background-color: #ffffff;"></div>
                    <div class="topheaderpos">
                        <el-row :gutter="10">
                            <el-col :span="6">
                                <div class="linerig"><span class="t1">申请信息</span><span class="t2"></span></div>
                            </el-col>
                            <el-col :span="5">
                                <div class="linerig"><span class="t1">抬头信息</span><span class="t2"></span></div></el-col>
                            <el-col :span="4">
                                <div class="linerig"><span class="t1">开票金额</span><span class="t2"></span></div></el-col>
                            <el-col :span="7">
                                <div class="linerig"><span class="t1">收件信息</span><span class="t2"></span></div></el-col>
                            <el-col :span="2">
                                <div class="linerig"><span class="t1">操作</span></div></el-col>
                        </el-row>
                    </div>
                </div> -->
                <div class="listboxstawm">
                    <!-- <div v-for="i in 10" :key="i" class="listboxsta"> -->
                        <invoiceitem :loadingtype="loading" :tabledata="tabledata" @openInvoice="openInvoice"></invoiceitem>
                    <!-- </div> -->
                </div>
                <div style="width: 100%;height: 10px;"></div>
                <div class="pagination">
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

        <el-dialog :visible.sync="dialogTableVisible"  top="calc(50vh - 230px) !important" custom-class="dialogclass" width="400px" :show-close="false">
            <div slot="title" style="padding-bottom: 20px;">
                <div  class="diatitle">
                    <span class="t1">开具发票</span>
                    <img @click="dialogTableVisible = false" src="../../../assets/images/order/disclose.png" alt="">
                </div>
                <div class="infolist">
                    <div class="selecttype" style="height: 40px;">
                        <div class="infoleft">
                            <img src="../../../assets/images/order/tx1.png" alt="">
                            <span>开票总额</span>
                        </div>
                        <div class="inforight">
                           <span class="pricesty">{{invoiceitemdata.amount}}元</span>
                        </div>
                    </div>
                    <div class="selecttype" style="height: 40px;">
                        <div class="infoleft">
                            <img src="../../../assets/images/order/tx2.png" alt="">
                            <span>申请账号</span>
                        </div>
                        <div class="inforight">
                           <span class="pricesty">{{invoiceitemdata.user}}</span>
                        </div>
                    </div>
                    <div class="selecttype" style="height: 40px;">
                        <div class="infoleft">
                            <img src="../../../assets/images/order/tx3.png" alt="">
                            <span>电子邮箱</span>
                        </div>
                        <div class="inforight">
                           <span class="pricesty">{{invoiceitemdata.email}}</span>
                        </div>
                    </div>
                </div>
                
                <div class="banknamebg">
                    <span class="t1">发票链接<i style="color: red;">*</i></span>
                    <el-upload
                        class="avatar-uploader"
                        :headers="headers"
                        :action="uploadUrl"
                        :show-file-list="false"
                        :on-success="handleUploadSuccess"
                        :on-error="handleUploadError"
                        :before-upload="handleBeforeUpload">
                        <img v-if="fullName" :src="fullName" class="avatar">
                        <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                        </el-upload>
                        
                    <span class="t2">发票将以邮件 形式发送给用户 请仔细核对</span>
                </div>
                <div class="btn">
                    <el-button type="primary" size="small" @click="towithdrawsq">保存</el-button>
                    <el-button size="small"  @click="dialogTableVisible = false,fullName=null">取消</el-button>
                </div>
            </div>
</el-dialog>
    </div>
</template>

<script>

import {invoicestatics,invoicelist,invoicekp} from "@/api/order/index"
import invoiceitem from '../components/invoiceitem'
import { time } from "echarts";
import { getToken } from "@/utils/auth"
export default {
    name: 'realorder',
    dicts: ['v_invoice_type'],
    components: {
        invoiceitem,
        // itemllist
    },
    data() {
        return {
            fullName:null,
            uploadUrl: process.env.VUE_APP_BASE_API + "/upload/uploadFile", // 上传的图片服务器地址
            headers: {
                Authorization: "Bearer " + getToken()
            },
            invoiceitemdata:{},
            show3: false,
            dateRange: '',
            dialogTableVisible:false,
            input: '',
            waiteddata:{},
            total:0,
            imageUrl: '',
            loading:true,
            tabledata:[],
            statuslist:[{value:0,label:'待开票'},{value:1,label:'已开票'},{value:2,label:'拒绝开票'},{value:3,label:'申请退票'},{value:4,label:'已退票'},{value:5,label:'取消开票'}],
            queryParams: {
                startTime: '',
                endTime: '',
                status: '',
                user: '',
                time: '',
                pageNum: 1,
                pageSize: 10
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getstatics()
        this.getinvoicelist()
    },
    methods: {
        reshlist(){
            this.queryParams= {
                startTime: '',
                endTime: '',
                status: '',
                user: '',
                time: '',
                pageNum: 1,
                pageSize: 10
            }
            this.getinvoicelist()
        },
        getstatics(){
            let that = this
            invoicestatics(this.queryParams).then(response => {
               if(response.code == 200){
                this.waiteddata = response.data
               }else{
                this.$message.error(response.msg)
               }
            })
        },
        
    // 上传前校检格式和大小
    handleBeforeUpload(file) {
    //   const type = ["image/jpeg", "image/jpg", "image/png", "image/svg"]
    //   const isJPG = type.includes(file.type)
    //   // 检验文件格式
    //   if (!isJPG) {
    //     this.$message.error(`图片格式错误!`)
    //     return false
    //   }
      // 校检文件大小
      if (this.fileSize) {
        const isLt = file.size / 1024 / 1024 < 10
        if (!isLt) {
          this.$message.error(`上传文件大小不能超过10MB!`)
          return false
        }
      }
      return true
    },
    handleUploadSuccess(res, file) {
        console.log(res)
      // 如果上传成功
      if (res.code == 200) {
        this.fullName = res.data.fullName
      } else {
        this.$message.error("发票上传失败")
      }
    },
    handleUploadError() {
      this.$message.error("发票上传失败")
    },
        openInvoice(e){
            console.log(e)
            this.invoiceitemdata = e
            this.dialogTableVisible = true
        },
        
        exportfun(){
            let that = this
            this.download('/invoice/export', {
                ...this.queryParams
            }, `invoice_${new Date().getTime()}.xlsx`)
        },
        getinvoicelist1(){
            this.queryParams.pageNum = 1
            this.getinvoicelist()
        },
        getinvoicelist(){
            let that = this
            invoicelist(this.queryParams).then(response => {
                that.tabledata=[]
                that.loading = false
                that.total = response.total
                that.tabledata = response.rows
            })
        },
        handleSizeChange(val) {
            this.querylistParams.pageSize = val
            this.getplalist()
        },
        handleCurrentChange(val) {
            this.querylistParams.pageNum = val
            this.getplalist()
        },
        listtimefun(val){
            console.log(val)
            if(val){
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            }else{
                this.queryParams.startTime = null
                this.queryParams.endTime = null
            }
        },
        towithdrawsq(){
            let that = this
            if(!this.fullName){
                this.$message.error('请上传发票')
                return
            }
            let data = {
                imageUpload:this.fullName,
                invoiceId :this.invoiceitemdata.invoiceId
            }
            invoicekp(data).then(response => {
                if(response.code == 200){
                    this.$message({
                        message: '开票成功',
                        type: 'success'
                    });
                    this.dialogTableVisible =false
                this.getinvoicelist()
               }else{
                this.$message.error(response.msg)
               }
                // this.waiteddata = response.data
            })
            
        },
        handleAvatarSuccess(res, file) {
        this.imageUrl = URL.createObjectURL(file.raw);
      },
      beforeAvatarUpload(file) {
       
        const isLt2M = file.size / 1024 / 1024 < 2;

        if (!isLt2M) {
          this.$message.error('上传头像图片大小不能超过 2MB!');
        }
        return isLt2M;
      }
    }
}
</script>

<style lang="scss" scoped>
.content {

    width: 100%;
} .btn{
        display: flex;
        justify-content: flex-end;
        padding-right: 17px;
    }
.avatar-uploader{
    
    // border: 1px dashed #333333;
    border-radius: 6px;
    margin: 0px 10px;
    background-color: #F1F1F1;
}
.avatar-uploader .el-upload {
    cursor: pointer;
    position: relative;
    overflow: hidden;
    background-color: #F1F1F1;
  }
  .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 100px;
    height: 100px;
    line-height: 100px;
    text-align: center;
  }
  .avatar {
    width: 100px;
    height: 100px;
    display: block;
  }
.topmenu .el-col-5{
	width: 20%;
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
            width: 12px;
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
.cpmpaninfo{
    border-right: 1px solid #f6f5f5;
    width: 100%;
    display: flex;
    margin-bottom: 20px;
   .stepsbox{
    display: flex;
    margin-top: 10px;
    align-items: center;
    .nameindex{
        width: 30px;
        height: 30px;
        background: #FFF9F7;
        border-radius: 50%;
        border: 1px solid #F8F8F8;
        text-align: center;
        font-weight: 500;
        font-size: 18px;
        color: #F56D1C;
        line-height: 30px;
        margin-right: 8px;
    }
    .namesteps{
        margin-right: 20px;
        span{
            display: block;
            font-weight: 500;
            font-size: 12px;
            color: #333333;
        }
    }
    img{
        height: 2px;
        width: calc(30% - 190px);
        margin-right: 26px;
        object-fit: cover;
    }
   }
    >span{
        display: block;
       width: 100%;
       overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
    }
    .t1{
        display: block;
            font-weight: 500;
            font-size: 14px;
            color: #333333;
            //height: 22px;
            line-height: 22px;
        }
        .t2{
            font-weight: 500;
            font-size: 24px;
            color: #333333;
            line-height: 50px;
        }
        .t3{
            font-weight: 500;
            font-size: 12px;
            color: #7E7E7E;
        }
}
.topheader {
    height: 52px;
    position: sticky;
    background: #ffffff;
    top: 0px;
    z-index: 1;

    .topheaderpos {
        height: 42px;
        background: #F5F5F5;
        border-radius: 8px 8px 0px 0px;
        border: 1px solid #F1F1F1;

        padding-left: 20px;
        padding-right: 20px;
        box-sizing: border-box;
    }
    .linerig{
    display: flex;
    height: 100%;
    width: 100%;
    align-items: center;    
    .t1{
        display: block;
        line-height: 42px;
        font-weight: 500;
        font-size: 14px;
        color: #000000;
        }
        .t2{
            width: 1px;
            height: 16px;
            display: block;
            background: #C2C3C5;
            margin-left: auto;
        }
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

.listboxstawm {
    .listboxsta {
        border-bottom: 1px solid #F2F2F2;
        border-left: 1px solid #F2F2F2;
        border-right: 1px solid #F2F2F2;
        // padding: 15px 20px;
        box-sizing: border-box;
        cursor: pointer;

        // background-color: red;
        >:nth-child(2n) {
            // background: linear-gradient(180deg, #FFFFFF, #FFF9F7);
        }

        :hover {
            // background: red;
            background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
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
    img{
        margin-left: auto;
        width: 12px;
        cursor: pointer;
    }
}
.infolist{
    // width: 477px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 10px 17px;
    margin-left: 16px;
    margin-top: 13px;
    width: calc(100% - 32px);
    box-sizing: border-box;
    border: 1px solid #F1F1F1;
        .selecttype{
            width: 100%;
            display: flex;
            // height: 40px;
            align-items: center;
            .infoleft{
                width: 94px;
                display: flex;
                align-items: center;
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
    .banknamebg{
        display: flex;
        padding: 16px;
        box-sizing: border-box;
        .t1{
            font-weight: 500;
font-size: 14px;
color: #000000;
        }
        .t2{
            font-weight: 500;
font-size: 12px;
color: #7E7E7E;
flex: 1;
        }
    }
</style>