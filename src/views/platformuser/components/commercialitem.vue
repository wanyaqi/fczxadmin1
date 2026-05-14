<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table  v-loading="loadingtype" :data.sync="tabledata" @sort-change="sortchange" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <!-- <el-table-column label="电站信息" min-width="260" prop="addtime"></el-table-column> -->
            <el-table-column label="用户ID" width="70" prop="merchantId">
            </el-table-column>
            <el-table-column label="添加时间" min-width="180">
                <template slot-scope="scope">
                    <span>{{ scope.row.addtime?parseTime(scope.row.addtime):'-' }}</span>
                </template>
            </el-table-column>
            <el-table-column label="商户类型" width="100" prop="type">
                <template slot-scope="scope">
                    <span v-if="scope.row.type == 2" style="color: #F56D1C;">商城</span>
                    <span v-else-if="scope.row.type == 3" style="color: #F56D1C;">租车</span>
                    <span v-else style="color: #03BF8F;">电站</span>
                </template>
            </el-table-column>
            <el-table-column label="商户名称" width="280">
                <template slot-scope="scope">
                    <div  style="display: flex;">
                    <span>{{scope.row.name}}</span>
                    <span v-if="scope.row.merchantType=='5100'" style="color: #03BF8F;margin-left: 10px;display: block;">自营</span>
                    <span v-if="scope.row.merchantType=='5200'" style="color: #F56D1C;margin-left: 10px;display: block;">加盟</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="保证金" width="80">
                <template>
                    <span>0.00</span>
                </template>
            </el-table-column>
            <el-table-column label="登录账号" width="140" prop="userName">
            </el-table-column>
            <el-table-column label="联系人" width="100" prop="legalName">
            </el-table-column>
            <el-table-column label="手机号码" width="140" prop="phone">
            </el-table-column>
            <el-table-column label="电站数量" width="100"  prop="stationCount">
            </el-table-column>
            <el-table-column label="终端数量" width="100"  prop="gunCount">
            </el-table-column>
            <el-table-column label="商品数量" width="100" prop="productCount">
            </el-table-column>
            <el-table-column label="状态" width="80" prop="state">
                <template slot-scope="scope">
                    <span style="color: red" v-if=" scope.row.state == 100">禁用</span>
                    <span style="color: #03BF8F;" v-if=" scope.row.state == 110">启用</span>
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="详情" width="160">
                <template  slot-scope="scope">
                    <el-button type="text" size="small" @click="toedit(scope.row)">编辑</el-button>
                    <el-button type="text" size="small" @click="todetail(scope.row)">查看详情</el-button>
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
        todetail(data){
            this.$router.push({ path: "/platformusers/user-commercial/detail/"+data.merchantId});
        },
        toedit(data){
            this.$router.push({ path: "/platformusers/add-commercial/add?id="+data.merchantId});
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