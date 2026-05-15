<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">话题列表</div>
            <div class="opartice" @click="openshowadd = true">
                <img src="../../../assets/images/fy03.png" alt="">
                <span>新增话题</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;background-color: #ffffff;box-sizing: border-box;padding-bottom: 0px;">
            <el-row :gutter="10">
                <el-col :span="8">
                    <div class="searchboxlist">
                        <span>起始时间</span>
                        <el-date-picker v-model="queryParams.time" style="width: 100%" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
                            @change="listtimefun"></el-date-picker>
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
                        <span>话题排序</span>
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
                <span class="t1">话题列表</span>
                <span class="t2">共{{ total }}条信息条
                </span>
            </div>
            <div>
                <div class="listboxstawm">
                    <div>
                        <el-row :gutter="10">
                            <el-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
                                <div class="listboxthree">
                                    <div class="topname">
                                        <span class="t2">我充电补能</span>
                                        <span class="t3">奖</span>
                                        <span class="t3 t4">热</span>
                                        <span class="t34">NEW</span>
                                        <span class="t5">奖金金额</span>
                                        <span class="t6">500米豆</span>
                                    </div>
                                    <span class="t7">2026-12-07</span>
                                    <span
                                        class="t8">公发布内容仅限【文章】形式公发布内容仅限形式公发布内容仅限形式公发布内容仅限形式公发布内容仅限【文章】形式公发布内容仅限【文章】形式公发布内容仅。</span>
                                    <div class="t9">
                                        <div class="t10">
                                            <img src="../../../assets/images/profile.jpg" alt="">
                                            <img src="../../../assets/images/profile.jpg" alt="">
                                            <img src="../../../assets/images/profile.jpg" alt="">
                                            <img src="../../../assets/images/profile.jpg" alt="">
                                        </div>
                                        <span class="t11">333人参与</span>
                                        <span class="t12" @click="openshow = true">详情</span>
                                        <span class="t13">删除</span>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>

                    </div>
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
        <div class="openarticle">
            <el-drawer title="话题详情" :wrapperClosable="false" :visible.sync="openshow" size="800px" direction="rtl">
                <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
                <div class="topicinfo">
                    <span class="t4">基本信息</span>
                    <div class="t3">
                        <div class="t5">
                            <span class="t1">话题名称：</span>
                            <span class="t2">话题标题</span>
                        </div>
                        <div class="t5">
                            <span class="t1">话题内容：</span>
                            <span
                                class="t2">话题公发布内容仅限【文章】形式公发布内容仅限形式公发布内容仅限形式公发布内容仅限【文章】形式公发布内容仅形式公发布内容仅形式公发布话题公发布内容仅限【文章】形式公发布内容仅限形式公发布内容仅限形式公发布内容仅限话题公发布内容仅限【文章】形式公发布内容仅限形式公发布内容仅限形式公发布内容仅限【文章】形式公发布内容仅形式公发布内容仅形式公发布话题公发布内容仅限【文章】形式公发布内容仅限形式公发布内容仅限形式公发布内容仅限</span>
                        </div>
                        <div class="t5">
                            <span class="t1">活动时间：</span>
                            <span class="t2">2025年12月28日至2026年05月08日</span>
                        </div>
                        <div class="t5">
                            <span class="t1">活动对象：</span>
                            <span class="t2">蜂潮智行C端用户</span>
                        </div>
                        <div class="t5">
                            <span class="t1">奖励类型：</span>
                            <span class="t2">米豆奖励</span>
                        </div>
                        <div class="t5">
                            <span class="t1">奖励类型：</span>
                            <span class="t2">瓜分20000米豆</span>
                        </div>
                        <div class="t5" style="align-items: center;">
                            <span class="t1">参与人数：</span>
                            <div class="t2" style="display: flex;align-items: center;">
                                <div class="t10">
                                    <img src="../../../assets/images/profile.jpg" alt="">
                                    <img src="../../../assets/images/profile.jpg" alt="">
                                    <img src="../../../assets/images/profile.jpg" alt="">
                                    <img src="../../../assets/images/profile.jpg" alt="">
                                </div>
                                <span style="color: #333333;margin-left: 10px;">15w人参与</span>
                            </div>
                        </div>
                    </div>
                </div>
            </el-drawer>
        </div>

        <div class="openarticle">
            <el-drawer title="新增话题" :wrapperClosable="false" :visible.sync="openshowadd" size="800px" direction="rtl">
                <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
                <div class="topicinfo">
                    <span class="t4">基本信息</span>
                    <div style="background-color: #f5f5f5;padding: 20px;box-sizing: border-box;">
                        <el-form ref="form" :model="form" label-width="80px">
                            <el-form-item label="话题名称">
                                <el-input v-model="form.name" placeholder="请输入话题名称"></el-input>
                            </el-form-item>
                            <el-form-item label="话题内容">
                                <el-input v-model="form.name1" placeholder="请输入话题内容" type="textarea" :rows="5"></el-input>
                            </el-form-item>
                           
                            <el-form-item label="活动时间">
                                <el-col :span="11">
                                    <el-date-picker type="date" placeholder="选择日期" v-model="form.date1"
                                        style="width: 100%;"></el-date-picker>
                                </el-col>
                                <el-col class="line" :span="2">-</el-col>
                                <el-col :span="11">
                                    <el-time-picker placeholder="选择时间" v-model="form.date2"
                                        style="width: 100%;"></el-time-picker>
                                </el-col>
                            </el-form-item>
                            <el-form-item label="活动对象">
                                <el-radio-group v-model="form.resource">
                                    <el-radio label="蜂潮智行C端用户"></el-radio>
                                    <el-radio label="星级用户"></el-radio>
                                    <el-radio label="全网用户"></el-radio>
                                </el-radio-group>
                            </el-form-item>
                            <el-form-item label="奖励类型">
                                <el-radio-group v-model="form.resource">
                                    <el-radio label="否"></el-radio>
                                    <el-radio label="米豆奖励"></el-radio>
                                    <el-radio label="红包奖励"></el-radio>
                                </el-radio-group>
                            </el-form-item>
                            <el-form-item label="奖励数量">
                                <el-input  v-model="form.desc" placeholder="请输入奖励米豆数量"></el-input>
                            </el-form-item>
                            <el-form-item>
                                <el-button type="primary" @click="onSubmit">创建</el-button>
                                <el-button @click="openshowadd = false">取消</el-button>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </el-drawer>
        </div>
    </div>
</template>

<script>

import { invoicestatics, invoicelist, invoicekp } from "@/api/order/index"
import { time } from "echarts";
import { getToken } from "@/utils/auth"
export default {
    name: 'realorder',
    dicts: ['v_invoice_type'],
    components: {
        // itemllist
    },
    data() {
        return {
            total: 0,
            loading: true,
            tabledata: [],
            openshow: false,
            openshowadd: false,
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
            },
            form: {
                name: '',
                name1: '',
                region: '',
                date1: '',
                date2: '',
                delivery: false,
                type: [],
                resource: '',
                desc: ''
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
        onSubmit() {
            console.log('submit!');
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

.topicinfo {
    padding: 0px 20px;

    .t4 {
        height: 54px;
        font-weight: 500;
        font-size: 14px;
        color: #333333;
        display: block;
        line-height: 54px;
    }

    .t3 {
        background: #FAFAFA;
        border-radius: 4px 4px 4px 4px;
        padding: 20px;
        box-sizing: border-box;

        .t5 {
            display: flex;
            margin-bottom: 14px;

            .t1 {
                font-weight: 500;
                font-size: 14px;
                color: #7E7E7E;
            }

            .t2 {
                flex: 1;
                font-weight: 500;
                font-size: 14px;
                color: #333333;

                .t10 {
                    display: flex;
                    padding-left: 15px;

                    img {
                        width: 30px;
                        height: 30px;
                        margin-left: -15px;
                        border-radius: 15px;
                        border: 2px solid #ffffff;
                    }
                }
            }
        }
    }
}

.listboxthree {
    border: 1px solid #DDDDDD;
    background: linear-gradient(0deg, #FFFFFF 0%, #FFF9F7 100%);
    padding: 20px;
    box-sizing: border-box;

    .topname {

        display: flex;
        align-items: center;

        .t2 {
            font-weight: 500;
            font-size: 16px;
            color: #333333;
        }

        .t3 {
            width: 20px;
            height: 20px;
            background: #E60012;
            border-radius: 4px 4px 4px 4px;
            text-align: center;
            color: #ffffff;
            margin-left: 10px;
            font-size: 12px;
            line-height: 20px;
            display: block;
        }

        .t34 {
            font-weight: 500;
            font-size: 16px;
            color: #E60012;
            margin-left: 10px;
        }

        .t4 {
            background: #F56D1C;
        }

        .t5 {
            font-weight: 500;
            font-size: 14px;
            color: #333333;
            margin-left: auto;
        }

        .t6 {
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
            margin-left: 14px;
        }
    }

    .t7 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
        margin: 10px 0px;
        display: block;
    }

    .t8 {
        display: block;
        width: 100%;
        overflow: hidden;
        /* 隐藏超出部分 */
        text-overflow: ellipsis;
        /* 显示省略号 */
        display: -webkit-box;
        /* 弹性盒子 */
        -webkit-line-clamp: 2;
        /* 限制显示 2 行 */
        -webkit-box-orient: vertical;
        /* 垂直方向排列 */
        white-space: normal;
        /* 允许换行 */
        word-break: break-all;
        line-height: 20px;
        font-weight: 500;
        font-size: 14px;
        height: 40px;
        color: #333333;
    }

    .t9 {
        display: flex;
        align-items: center;
        padding-top: 14px;

        .t10 {
            display: flex;
            padding-left: 15px;

            img {
                width: 30px;
                height: 30px;
                margin-left: -15px;
                border-radius: 15px;
                border: 2px solid #ffffff;
            }
        }

        .t11 {
            font-weight: 500;
            font-size: 14px;
            margin-left: 10px;
            color: #333333;
        }

        .t12 {
            margin-left: auto;
            font-weight: 500;
            font-size: 14px;
            color: #F56D1C;
            cursor: pointer;
        }

        .t13 {
            font-weight: 500;
            font-size: 14px;
            color: #FE0000;
            margin-left: 20px;
            cursor: pointer;
        }
    }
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

::v-deep .openarticle .el-drawer__header {
    margin-bottom: 20px;
}
</style>