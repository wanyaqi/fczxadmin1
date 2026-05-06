<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata" @sort-change="sortchange" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <!-- <el-table-column label="电站信息" min-width="260" prop="addtime"></el-table-column> -->
            <el-table-column label="机构ID" min-width="70" prop="companyId">
              
            </el-table-column>
            <el-table-column label="添加时间" min-width="170">
                <template slot-scope="scope">
                    <span>{{ scope.row.addtime?parseTime(scope.row.addtime):'-' }}</span>
                </template>
            </el-table-column>
            <el-table-column label="机构名称" min-width="280">
                <template slot-scope="scope">
                    <div  style="display: flex;">
                    <span>{{scope.row.name}}</span>
                    <span style="color: #F56D1C;margin-left: 10px;display: block;" v-if="scope.row.type == 1">机构</span>
                    <span style="color: #03BF8F;margin-left: 10px;display: block;" v-else>个人</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="服务费折扣" width="120">
                <template slot-scope="scope">
                    <span v-if="scope.row.serviceDiscount == 100">无折扣</span>
                    <span v-else>{{scope.row.serviceDiscount}} 折</span>
                </template>
            </el-table-column>
            <el-table-column label="登录账号" min-width="140" prop="loginUser">
                <template slot-scope="scope">
                    <span v-if="scope.row.loginUser">{{scope.row.loginUser}}</span>
                    <span v-else>-</span>
                </template>
              
            </el-table-column>
            <el-table-column label="联系人" min-width="140" prop="contactName">
                <template slot-scope="scope">
                    <span v-if="scope.row.contactName">{{scope.row.contactName}}</span>
                    <span v-else>-</span>
                </template>
            </el-table-column>
            <el-table-column label="手机号码" min-width="140" prop="loginPhone">
                <template slot-scope="scope">
                    <span v-if="scope.row.loginPhone">{{scope.row.loginPhone}}</span>
                    <span v-else>-</span>
                </template>
            </el-table-column>
            <el-table-column label="成员数量" min-width="100" prop="memberCount">
                <template slot-scope="scope">
                    <span v-if="scope.row.memberCount">{{scope.row.memberCount}}</span>
                    <span v-else>-</span>
                </template>
            </el-table-column>
            <el-table-column label="余额(元)" min-width="100" prop="balance">
            </el-table-column>
            <el-table-column label="累积充值(元)" min-width="130" sortable="custom" prop="totalAccumulateBalance">
                <template slot-scope="scope">
                    <span v-if="scope.row.totalAccumulateBalance">{{scope.row.totalAccumulateBalance}}</span>
                    <span v-else>-</span>
                </template>
            </el-table-column>
            <el-table-column label="累积消费(元)" min-width="130" sortable="custom" prop="totalAccumulateConsumption">
                <template slot-scope="scope">
                    <span v-if="scope.row.totalAccumulateConsumption">{{scope.row.totalAccumulateConsumption}}</span>
                    <span v-else>-</span>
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