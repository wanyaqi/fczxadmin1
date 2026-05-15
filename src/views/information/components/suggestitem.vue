<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table v-loading="loadingtype" :data="tabledata" :max-height="tableAotoHeight" style="width: 100%"
            highlight-current-row :header-cell-style="tableRowClassName">
            <el-table-column prop="gunName" label="文章信息" min-width="330">
                <template slot-scope="scope">
                    <div class="articebox">
                        <img style="width: 40px;height: 40px;border-radius: 20px;" src="../../../assets/images/profile.jpg" alt="">
                        <div class="articetitle">
                            <div class="t1">
                                <span>蜂潮联盟-F4C1</span>
                                <img src="../../../assets/images/lv1.png" alt="">
                                <span style="color: #7E7E7E;">发表了建议</span>
                                <span style="color: #4DC170;">其他建议</span>
                                <span style="color: #EF001E;">充电</span>
                            </div>
                            <span class="t2">2026-01-12 15:46:32</span>
                            <div class="t6">
                                <span>平台能不能给点充电优惠卷能不能？</span>
                            </div>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="stationName" label="内容类型">
                <template slot-scope="scope">
                    <span style="color: #F56D1C;">用户建议</span>
                </template>
            </el-table-column>
            <el-table-column prop="stationId" label="处理状态">
                <template slot-scope="scope">
                    <span style="color: red;">未处理</span>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="操作" width="180">
                <template slot-scope="scope">
                   <el-button type="text" size="small" @click="opendetail()">
                        去处理
                    </el-button>  
                    <el-button type="text" size="small">
                        删除
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
        <div class="openarticle">
            <el-drawer
                title="举报建议详情"
                :visible.sync="openarticleshow"
                :wrapperClosable="false"
                size="1000px"
                direction="rtl">
                <suggestdetail></suggestdetail>
                </el-drawer>
        </div>
       
    </div>
</template>

<script>

import suggestdetail from '../components/suggestdetail'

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
        suggestdetail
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

        .t6 {
            font-weight: 500;
            margin-top: 15px;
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

        .t1{
            display: flex;
            align-items: center;
            img{
                width: 48px;
                margin-right: 10px;
            }
            span{
                font-weight: 500;
                margin-right: 10px;
font-size: 14px;
color: #000000;
            }
        }

        .t2 {
            font-size: 14px;
            color: #7E7E7E;
            margin-top: 5px;
            line-height: 14px;
        }
    }
}

.textd {}
</style>