<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table v-loading="loadingtype" :data="tabledata" :max-height="tableAotoHeight" style="width: 100%"
            highlight-current-row :header-cell-style="tableRowClassName">
            <el-table-column prop="gunName" label="文章信息" min-width="530">
                <template slot-scope="scope">
                    <div class="articebox">
                        <img style="width: 100px;height: 100px;" src="../../../assets/images/profile.jpg" alt="">
                        <div class="articetitle">
                            <span class="t1">跳枪问题不可怕，找准方案解决它跳枪问题不可怕，找准方案解决它</span>
                            <div class="t2">
                                <span class="t3">充电</span>
                                <span class="t4">社区</span>
                                <span class="t4">联盟</span>
                                <span class="t4">权益</span>
                                <span class="t4">其他</span>
                            </div>
                            <div class="t5">
                                <span>ID:915</span>
                                <img src="../../../assets/images/copyucon.png" alt="" style="width: 14px;height: 14px;">
                            </div>
                            <div class="t6">
                                <span>点击量 5667 · 点赞量 20 · 收藏量 20 · 转发数 20 · 评论数 20</span>
                            </div>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="stationName" label="发布者" min-width="180">
                <template slot-scope="scope">
                    <span>蜂潮智行_2A8MH</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="发布时间" min-width="180">
                <template slot-scope="scope">
                    <span>2026-01-12 15:46:32</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="审核状态">
                <template slot-scope="scope">
                    <span style="color: #F56D1C;">审核通过</span>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="操作" width="180">
                <template slot-scope="scope">
                   <el-button type="text" size="small" @click="opendetail()">
                        查看详情
                    </el-button>  
                    <el-button type="text" size="small">
                        删除
                    </el-button>
                    <el-button type="text" size="small" @click="openpublish()">
                        回复
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
        <div class="openarticle">
            <el-drawer
                title="问答详情"
                :visible.sync="openarticleshow"
                :wrapperClosable="false"
                size="1000px"
                direction="rtl">
                <questionsdetail></questionsdetail>
                </el-drawer>
        </div>
        <div class="openarticle">
            <el-drawer
                title="问答详情"
                :wrapperClosable="false"
                :visible.sync="openarticlepbulish"
                size="1000px"
                direction="rtl">
                <questionspublish></questionspublish>
                </el-drawer>
        </div>
    </div>
</template>

<script>

import questionsdetail from '../components/questionsdetail'
import questionspublish from '../components/questionspublish'

export default {
    name: 'realorder',
    data() {
        return {
            tableAotoHeight: 0,
            openshow: false,
            openarticlepbulish:false,
            openarticleshow:false,
            toopstyle: { color: 'red' },
        }
    },
    components: {
        questionsdetail,
        questionspublish
    },
    computed: {

    },
    props: {
        loadingtype: {
            type: Boolean,
            default: false
        },
        type: {
            type: String,
            default: '2'
        },
        tabledata: {
            default: []
        }
    },
    mounted() {

        this.$nextTick(() => {
            var windowHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;

            this.tableAotoHeight = windowHeight - 206
        })

    },
    methods: {
        openpublish() {
            this.openarticlepbulish = true
        },
        opendetail() {
            this.openarticleshow = true
        },
        handleClose(done) {
            
        },
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
            let rowBackground = {};
            // if (rowIndex == 0) {
            //     if (columnIndex % 2 == 0) {
            //         rowBackground.background = "#EFF6FE";
            //     } else {
            //         rowBackground.background = "#FFF9F7";
            //     }
            // }
            rowBackground.background = "#F5F5F5";
            return rowBackground;
        },
    }
}
</script>

<style lang="scss" scoped>
.content {}
::v-deep .openarticle .el-drawer__header{
    margin-bottom: 20px;
}
.articebox {
    width: 100%;
    display: flex;

    .articetitle {
        flex: 1;
        padding-left: 10px;

        .t1 {
            font-weight: 500;
            font-size: 14px;
            color: #000000;
            overflow: hidden;
            /*超出部分隐藏*/
            white-space: nowrap;
            /*不换行*/
            text-overflow: ellipsis;
            /*超出部分文字以...显示*/
            width: 100%;
            display: block;
        }

        .t2 {
            display: flex;
            margin-top: 5px;

            .t3 {
                height: 22px;
                background: #F56D1C;
                padding: 0px 10px;
                font-size: 14px;
                color: #EC6615;
                display: block;
                text-align: center;
                line-height: 22px;
                margin-right: 10px;
                background: rgba(236, 102, 21, 0.1);
                border-radius: 4px 4px 4px 4px;
                border: 1px solid #EC6615;
            }

            .t4 {
                height: 22px;
                padding: 0px 10px;
                font-size: 14px;
                color: #1890FF;
                display: block;
                text-align: center;
                line-height: 22px;
                margin-right: 10px;
                background: rgba(24, 144, 255, 0.1);
                border-radius: 4px 4px 4px 4px;
                border: 1px solid #1890FF;
            }
        }

        .t5 {
            display: flex;
            margin-top: 5px;
            align-items: center;

            span {
                font-size: 14px;
                color: #7E7E7E;
                margin-right: 5px;
            }
        }

        .t6 {
            font-weight: 500;
            margin-top: 5px;
            font-size: 14px;
            color: #333333;
            line-height: 14px;
        }
    }
}

.textd {}
</style>