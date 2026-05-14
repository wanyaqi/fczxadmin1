<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">充值统计 </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>选择时间</span>
                        <el-date-picker v-model="queryParams.time" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
                            @change="listtimefun"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">

                    <div class="searchboxlist">
                        <span>交易类型</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in statuslist" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">

                    <div class="searchboxlist">
                        <span>手机号码</span>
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
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 20px;">
            <div class="topmenu">
                <div class="topmenuchil">
                    <span class="t1">充值金额（元）</span>
                    <span class="t2">5900.00</span>
                </div>
                <div class="topmenuchil">
                    <span class="t1">充值次数（笔）</span>
                    <span class="t2">1110</span>
                </div>
                <div class="topmenuchil">
                    <span class="t1">赠送金额（元）</span>
                    <span class="t2">500.00</span>
                </div>
                <div class="topmenuchil">
                    <span class="t1">赠送米豆</span>
                    <span class="t2">51900.00</span>
                </div>
                <div style="width: 10px;height: 100px;background-color: #ffffff;"></div>
                <div class="topmenuchil">
                    <span class="t1">退款金额</span>
                    <span class="t2">51900.00</span>
                </div>
                <div class="topmenuchil">
                    <span class="t1">退款次数</span>
                    <span class="t2">30</span>
                </div>
            </div>
            <div class="ordernum">
                <span class="t1">充值列表</span>
                <span class="t2">共{{ total }}条信息条
                </span>
            </div>
            <div>
                <div class="listboxstawm">
                    <rechargeitem :loadingtype="loading" :tabledata="tabledata" @openInvoice="openInvoice"></rechargeitem>
                </div>
                <div style="width: 100%;height: 10px;"></div>
                <div class="pagination">
                    <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
                        :hide-on-single-page="true" :current-page="queryParams.pageNum" :page-sizes="[10, 20, 50, 100]"
                        :page-size="queryParams.pageSize" layout="total, sizes, prev, pager, next, jumper"
                        :total="total">
                    </el-pagination>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import { invoicestatics, invoicelist, invoicekp } from "@/api/order/index"
import rechargeitem from '../components/rechargeitem'
import { time } from "echarts";
import { getToken } from "@/utils/auth"
export default {
    name: 'realorder',
    dicts: ['v_invoice_type'],
    components: {
        rechargeitem,
        // itemllist
    },
    data() {
        return {
            fullName: null,
            uploadUrl: process.env.VUE_APP_BASE_API + "/upload/uploadFile", // 上传的图片服务器地址
            headers: {
                Authorization: "Bearer " + getToken()
            },
            invoiceitemdata: {},
            show3: false,
            dateRange: '',
            dialogTableVisible: false,
            input: '',
            waiteddata: {},
            total: 0,
            imageUrl: '',
            loading: true,
            tabledata: [],
            statuslist: [{ value: 0, label: '后台充值' }, { value: 1, label: '后台退款' }, { value: 2, label: '用户充值' }],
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
        reshlist() {
            this.queryParams = {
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
        getstatics() {
            let that = this
            invoicestatics(this.queryParams).then(response => {
                if (response.code == 200) {
                    this.waiteddata = response.data
                } else {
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
        openInvoice(e) {
            this.invoiceitemdata = e
            this.dialogTableVisible = true
        },

        exportfun() {
            let that = this
            this.download('/invoice/export', {
                ...this.queryParams
            }, `发票管理_${new Date().getTime()}.xlsx`)
        },
        getinvoicelist1() {
            this.queryParams.pageNum = 1
            this.getinvoicelist()
        },
        getinvoicelist() {
            let that = this
            invoicelist(this.queryParams).then(response => {
                that.tabledata = []
                that.loading = false
                that.total = response.total
                that.tabledata = response.rows
            })
        },
        handleSizeChange(val) {
            this.queryParams.pageNum = 1
            this.queryParams.pageSize = val
            this.getinvoicelist()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getinvoicelist()
        },
        listtimefun(val) {

            if (val) {
                this.queryParams.startTime = val[0]
                this.queryParams.endTime = val[1]
            } else {
                this.queryParams.startTime = null
                this.queryParams.endTime = null
            }
        },
        towithdrawsq() {
            let that = this
            if (!this.fullName) {
                this.$message.error('请上传发票')
                return
            }
            let data = {
                imageUpload: this.fullName,
                invoiceId: this.invoiceitemdata.invoiceId
            }
            invoicekp(data).then(response => {
                if (response.code == 200) {
                    this.$message({
                        message: '开票成功',
                        type: 'success'
                    });
                    this.dialogTableVisible = false
                    this.getinvoicelist()
                } else {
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
}

.btn {
    display: flex;
    justify-content: flex-end;
    padding-right: 17px;
}

.avatar-uploader {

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

.topmenu {
    display: flex;
    background: #FAFAFA;
    height: 100px;
    align-items: center;
    justify-content: space-around;
    .topmenuchil {
        // width: 17%;

        .t1 {
            display: block;
            font-weight: 500;
            font-size: 14px;
            color: #333333;
        }

        .t2 {
            display: block;
            font-weight: 500;
            font-size: 16px;
            margin-top: 10px;
            color: #333333;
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

.cpmpaninfo {
    border-right: 1px solid #f6f5f5;
    width: 100%;
    display: flex;
    margin-bottom: 20px;

    .stepsbox {
        display: flex;
        margin-top: 10px;
        align-items: center;

        .nameindex {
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

        .namesteps {
            margin-right: 20px;

            span {
                display: block;
                font-weight: 500;
                font-size: 12px;
                color: #333333;
            }
        }

        img {
            height: 2px;
            width: calc(30% - 190px);
            margin-right: 26px;
            object-fit: cover;
        }
    }

    >span {
        display: block;
        width: 100%;
        overflow: hidden;
        /*超出部分隐藏*/
        white-space: nowrap;
        /*不换行*/
        text-overflow: ellipsis;
        /*超出部分文字以...显示*/
    }

    .t1 {
        display: block;
        font-weight: 500;
        font-size: 14px;
        color: #333333;
        //height: 22px;
        line-height: 22px;
    }

    .t2 {
        font-weight: 500;
        font-size: 24px;
        color: #333333;
        line-height: 50px;
    }

    .t3 {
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

    .linerig {
        display: flex;
        height: 100%;
        width: 100%;
        align-items: center;

        .t1 {
            display: block;
            line-height: 42px;
            font-weight: 500;
            font-size: 14px;
            color: #000000;
        }

        .t2 {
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

.diatitle {
    width: 100%;
    height: 60px;
    display: flex;
    background: #F5F5F5;
    border: 1px solid #F1F1F1;
    align-items: center;
    padding: 0px 16px;
    box-sizing: border-box;

    .t1 {
        font-weight: 600;
        font-size: 16px;
        color: #333333;
    }

    img {
        margin-left: auto;
        width: 12px;
        cursor: pointer;
    }
}

.infolist {
    // width: 477px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 10px 17px;
    margin-left: 16px;
    margin-top: 13px;
    width: calc(100% - 32px);
    box-sizing: border-box;
    border: 1px solid #F1F1F1;

    .selecttype {
        width: 100%;
        display: flex;
        // height: 40px;
        align-items: center;

        .infoleft {
            width: 94px;
            display: flex;
            align-items: center;

            img {
                width: 14px;
                height: 14px;
            }

            span {
                font-weight: 500;
                font-size: 14px;
                margin-left: 5px;
                color: #7E7E7E;
            }
        }

        .inforight {
            flex: 1;

            .infotx {
                font-weight: 500;
                font-size: 12px;
                color: #7E7E7E;
                line-height: 26px;
            }

            .pricesty {
                font-weight: 500;
                font-size: 14px;
                color: #333333;
                line-height: 26px;
            }
        }
    }
}

.banknamebg {
    display: flex;
    padding: 16px;
    box-sizing: border-box;

    .t1 {
        font-weight: 500;
        font-size: 14px;
        color: #000000;
    }

    .t2 {
        font-weight: 500;
        font-size: 12px;
        color: #7E7E7E;
        flex: 1;
    }
}
</style>