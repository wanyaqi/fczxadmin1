<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">文章列表</div>
            <div class="opartice" @click="topublish()">
                <img src="../../../assets/images/fy03.png" alt="">
                <span>发布文章</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0px;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>起始时间</span>
                        <el-date-picker v-model="queryParams.time" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期" @change="listtimefun"></el-date-picker>
                    </div>
                </el-col>
                <el-col :span="8">

                    <div class="searchboxlist">
                        <span>搜索关键词</span>
                        <el-input v-model="queryParams.user" class='el-input' placeholder="请输入">
                        </el-input>
                    </div>
                </el-col>
                
                <el-col :span="8">

                    <div class="searchboxlist">
                        <span>文章排序</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in statuslist" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">

                    <div class="searchboxlist">
                        <span>内容类型</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in statuslist1" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">

                    <div class="searchboxlist">
                        <span>审核状态</span>
                        <el-select v-model="queryParams.status" placeholder="请选择" clearable>
                            <el-option v-for="dict in statuslist2" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="filtratebox">
                <el-button type="primary" size="small">查询</el-button>
                <el-button size="small" @click="reshlist">重置</el-button>
                <el-button size="small">导出订单</el-button>
            </div>
                </el-col>
            </el-row>


            
        </div>

        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-top: 20px;">
            <div class="ordernum">
                <span class="t1">文章列表</span>
                <span class="t2">共{{ total }}条信息条
                </span>
            </div>
            <div>
                <div class="listboxstawm">
                    <articleitem :loadingtype="loading" :tabledata="tabledata"></articleitem>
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
import articleitem from '../components/articleitem'
import { time } from "echarts";
import { getToken } from "@/utils/auth"
export default {
    name: 'realorder',
    dicts: ['v_invoice_type'],
    components: {
        articleitem,
        // itemllist
    },
    data() {
        return {
            total: 0,
            loading: true,
            tabledata: [],
            statuslist: [{ value: 0, label: '默认排序' }, { value: 1, label: '点击量' }, { value: 2, label: '点赞量' }, { value: 3, label: '收藏量' }, { value: 4, label: '转发数' }, { value: 5, label: '评论数' }],
            statuslist1: [{ value: 0, label: '推荐文章' }, { value: 1, label: '一级精华帖' }, { value: 2, label: '二级精华帖' }, { value: 3, label: '三级精华帖' }],
            statuslist2: [{ value: 0, label: '待审核' }, { value: 1, label: '审核通过' }, { value: 2, label: '审核驳回' }],
            queryParams: {
                startTime: '',
                endTime: '',
                time: '',
                status: '',
                phone: '',
                user: '',
                userId: '',
                pageNum: 1,
                pageSize: 10
            }
        }
    },
    computed: {

    },
    mounted() {
        this.getinvoicelist()
    },
    methods: {
        topublish() {
            this.$router.push({ path: '/information/publish/article' })
            // this.$router.push({ path: '/information/publish/add' })
        },
        reshlist() {
            this.queryParams = {
                startTime: '',
                endTime: '',
                status: '',
                phone: '',
                user: '',
                userId: '',
                pageNum: 1,
                pageSize: 10
            }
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
            this.queryParams.startTime = val[0]
            this.queryParams.endTime = val[1]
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

.topflextitle {
    height: 50px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 0px 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    width: 100%;

    .titlename {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
        line-height: 50px;
    }

    .opartice {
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
            margin-left: 8px;
            font-size: 14px;
            color: #F56D1C;
        }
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


</style>