<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata" @sort-change="sortChange" sortable="custom"  :min-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">ax-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <!-- <el-table-column label="电站信息" min-width="260" prop="addtime"></el-table-column> -->
            <el-table-column label="用户ID" prop="customerId">
               
            </el-table-column>
            <el-table-column label="登录账号" width="140" prop="user">
            </el-table-column>
            <el-table-column label="用户昵称" width="160" prop="nickname">
            </el-table-column>
            <el-table-column label="性别">
                <template slot-scope="scope">
                    <span>{{ scope.row.sex == 0?'保密': scope.row.sex == 1?'男':scope.row.sex == 2?'女':'未知' }}</span>
                </template>
            </el-table-column>
            <el-table-column label="手机号码" width="140" prop="phone"></el-table-column>
            <el-table-column label="用户星级">
                <template slot-scope="scope">
                    <span style="color: #F56D1C;" v-if="scope.row.level!=0">VIP {{scope.row.level}}</span>
                    <span v-else>-</span>
                </template>
            </el-table-column>
            <el-table-column label="用户头衔" width="140" prop="title">
                <template slot-scope="scope">
                    <span v-if="scope.row.title">{{scope.row.title}}</span>
                    <span v-else>-</span>
                </template>
            </el-table-column>
            <el-table-column label="首次来源" width="140">
                <template slot-scope="scope">
                    <span v-if="scope.row.source==40001">微信小程序</span>
                    <span v-else-if="scope.row.source==40002">APP</span>
                    <span v-else>-</span>
                </template>
            </el-table-column>
            <el-table-column label="系统属性" width="100">
                <template slot-scope="scope">
                    <span v-if="scope.row.systemSource==41002">Android</span>
                    <span v-else-if="scope.row.systemSource==41001">IOS</span>
                    <span v-else>-</span>
                </template>
            </el-table-column>
            <el-table-column label="余额" width="100" prop="balance" sortable>
            </el-table-column>
            <el-table-column label="米豆" width="100" prop="integral" sortable>
            </el-table-column>
            <el-table-column label="E值" width="100" prop="evalue" sortable>
            </el-table-column>
            <el-table-column fixed="right" label="详情" width="160">
                <template slot-scope="scope">
                    <el-button type="text" size="small" @click="showtopupfun">充值</el-button>
                    <el-button type="text" size="small" @click="todetail(scope.row.customerId)">查看详情</el-button>
                    <el-popconfirm
                        confirm-button-text='确定'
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
        todetail(id){            
            // this.$router.push({ path: "/platformusers/user/detail/100" });
            
            this.$router.push({ path: "/platformusers/user-data/detail/"+id});
        },
        showtopupfun(){
            this.$emit('showtopupfun',true)
        },
        sortChange(column, prop, order ){
            console.log(column, prop, order )
        },
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
        let rowBackground = {};
        
        rowBackground.background = "#f5f5f5";
        if(columnIndex != 5){
            rowBackground.borderRight = "1px solid #EBEEF5";
        }
        return rowBackground;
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