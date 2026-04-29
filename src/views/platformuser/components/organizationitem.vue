<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata" @sort-change="sortchange" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <!-- <el-table-column label="电站信息" min-width="260" prop="addtime"></el-table-column> -->
            <el-table-column label="机构ID" width="70">
                <template>
                    <span>0001</span>
                </template>
            </el-table-column>
            <el-table-column label="添加时间" width="160">
                <template>
                    <span>2026-04-20 10:09</span>
                </template>
            </el-table-column>
            <el-table-column label="机构名称" width="280">
                <template>
                    <div  style="display: flex;">
                    <span>长治市春意浓商贸有限公司</span>
                    <span style="color: #F56D1C;margin-left: 10px;display: block;">机构</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="服务费折扣" width="120">
                <template>
                    <span>85 折</span>
                </template>
            </el-table-column>
            <el-table-column label="登录账号" width="140">
                <template>
                    <span>CYN001</span>
                </template>
            </el-table-column>
            <el-table-column label="联系人" width="100">
                <template>
                    <span>张丹微</span>
                </template>
            </el-table-column>
            <el-table-column label="手机号码" width="140">
                <template>
                    <span>15234567521</span>
                </template>
            </el-table-column>
            <el-table-column label="成员数量" width="100">
                <template>
                    <span>2</span>
                </template>
            </el-table-column>
            <el-table-column label="余额(元)" width="100">
                <template>
                    <span>200</span>
                </template>
            </el-table-column>
            <el-table-column label="累积充值(元)" width="130" sortable="custom" prop="topup">
                <template>
                    <span>3000</span>
                </template>
            </el-table-column>
            <el-table-column label="累积消费(元)" width="130" sortable="custom" prop="consumption">
                <template>
                    <span>3000</span>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="详情" width="160">
                <!-- consumption -->
                <template>
                    <el-button type="text" size="small">充值</el-button>
                    <el-button type="text" size="small" @click="todetail">查看详情</el-button>
                    <el-popconfirm
                        confirm-button-text='确定'
                        cancel-button-text='取消'
                        icon="el-icon-info"
                        icon-color="red"
                        title="确定禁用该用户吗？"
                    >
                    <el-button slot="reference"  type="text" size="small" style="color: red;margin-left: 10px;">禁用</el-button>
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
        
        todetail(){
            this.$router.push({ path: "/platformusers/user-organization/detail/"+20});
        },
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