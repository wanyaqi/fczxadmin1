<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata" @sort-change="sortchange" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <!-- <el-table-column label="电站信息" min-width="260" prop="addtime"></el-table-column> -->
            <el-table-column label="用户ID" min-width="70">
                <template>
                    <span>0001</span>
                </template>
            </el-table-column>
            <el-table-column label="登录账号" min-width="140">
                <template>
                    <span>15536101000</span>
                </template>
            </el-table-column>
            <el-table-column label="用户昵称" min-width="160">
                <template>
                    <span>蜂潮智行_2A8MH</span>
                </template>
            </el-table-column>
            <el-table-column label="性别" min-width="80">
                <template>
                    <span>女</span>
                </template>
            </el-table-column>
            <el-table-column label="手机号码" min-width="140">
                <template>
                    <span>15536101000</span>
                </template>
            </el-table-column>
            <el-table-column label="用户星级" min-width="100">
                <template>
                    <span style="color: #F56D1C;">VIP 1</span>
                </template>
            </el-table-column>
            <el-table-column label="用户头衔" min-width="140">
                <template>
                    <span style="color: #F56D1C;">先锋体验官</span>
                </template>
            </el-table-column>
            <el-table-column label="首次来源" min-width="120">
                <template>
                    <span>微信小程序</span>
                </template>
            </el-table-column>
            <el-table-column label="系统属性" min-width="100">
                <template>
                    <span>Android</span>
                </template>
            </el-table-column>
            <el-table-column label="余额" min-width="100" sortable="custom" prop="banla">
                <template>
                    <span>3000</span>
                </template>
            </el-table-column>
            <el-table-column label="米豆" min-width="100" sortable="custom" prop="topup">
                <template>
                    <span>3000</span>
                </template>
            </el-table-column>
            <el-table-column label="E值" min-width="100" sortable="custom" prop="consumption">
                <template>
                    <span>3000</span>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="详情" width="180">
                <!-- consumption -->
                <template>
                    <el-button type="text" size="small">充值</el-button>
                    <el-button type="text" size="small">查看详情</el-button>
                    <el-popconfirm
                        confirm-button-text='确定删除'
                        cancel-button-text='取消'
                        icon="el-icon-info"
                        icon-color="red"
                        title="确定删除该用户吗？"
                    >
                    <el-button slot="reference"  type="text" size="small" style="color: red;margin-left: 10px;">删除</el-button>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        
    </div>
</template>

<script>

export default {
    name: 'realorder',
    data() {
        return {
            openshow:false,
            tableAotoHeight:0,
            toopstyle: { color: 'red' },
        }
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
        },100)
       
    },
    methods: {
        
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
        let rowBackground = {};
        
        rowBackground.background = "#f5f5f5";
        if(columnIndex != 5){
            rowBackground.borderRight = "1px solid #EBEEF5";
        }
        return rowBackground;
        },
        sortchange(val){
            console.log(val)
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    box-sizing: border-box;
    border: 1px solid #EBEEF5;
    border-bottom: 0px;
    border-radius: 4px;
    overflow: hidden;
}

        .textd{
            overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
            width: 100%;
            display: block;
        }
        .leftcode{
            display: flex;
            align-items: center;
            height: 25px;
            img{
                width: 16px;
                height: 16px;
                margin-right: 10px;
                margin-top: -4px;
            }
            span{
                display: block;
                line-height: 25px;
            }
        }
        .openinfo{
            span{
                display: block;
                border-bottom: 1px solid #F1F1F1;
                line-height: 25px;
                overflow: hidden;/*超出部分隐藏*/
                white-space: nowrap;/*不换行*/
                text-overflow:ellipsis;/*超出部分文字以...显示*/
                width: 100%;
                display: block;
            }
            :last-child{
                border-bottom: none;
            }
        }
.btnstyle {
    font-size: 14px;
    color: #F56D1C;
    cursor: pointer;
}
</style>