<template>
    <div class="content tablestyle" style="width: 100%;">
        <!-- {{ tabledata }} -->
        <el-table  v-loading="loadingtype" :data.sync="tabledata" :max-height="tableAotoHeight" style="width: 100%"  highlight-current-row  :header-cell-style="tableRowClassName">
            <el-table-column  prop="addtime" label="电站名称"  width="230"> 
                <template slot-scope="scope">
                    <span style="color: #F56D1C;">{{scope.row.stationName}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="operatorName" label="归属运营商" width="220"> </el-table-column>
            <el-table-column prop="sharingPart1" label="分润方1">
                <template slot-scope="scope">
                    <span v-if="scope.row.sharingPart1">{{scope.row.sharingPart1}} {{scope.row.sharingRate1}}%</span>
                    <span v-else>-</span>
                </template> 
            </el-table-column>
            <el-table-column prop="sharingPart2" label="分润方2" >
                <template slot-scope="scope">
                    <span v-if="scope.row.sharingPart2">{{scope.row.sharingPart2}} {{scope.row.sharingRate2}}%</span>
                    <span v-else>-</span>
                </template> 
            </el-table-column>
            <el-table-column prop="sharingPart3" label="分润方3" >
                <template slot-scope="scope">
                    <span v-if="scope.row.sharingPart3">{{scope.row.sharingPart3}} {{scope.row.sharingRate3}}%</span>
                    <span v-else>-</span>
                </template> 
            </el-table-column>
            <el-table-column prop="sharingPart4" label="分润方4" >
                <template slot-scope="scope">
                    <span v-if="scope.row.sharingPart4">{{scope.row.sharingPart4}} {{scope.row.sharingRate4}}%</span>
                    <span v-else>-</span>
                </template> 
            </el-table-column>
            <el-table-column prop="sharingPart5" label="分润方5">
                <template slot-scope="scope">
                    <span v-if="scope.row.sharingPart5">{{scope.row.sharingPart5}} {{scope.row.sharingRate5}}%</span>
                    <span v-else>-</span>
                </template> 
            </el-table-column>
            
            <el-table-column fixed="right" label="操作" width="150">
                <template slot-scope="scope">
                    <el-button @click.native.prevent="editRow(scope.row)" type="text" size="small">
                        编辑
                    </el-button>
                    <el-button @click.native.prevent="deleteRow(scope.row)" type="text" size="small">
                        详情
                    </el-button>
                    <el-popconfirm
  title="确认删除该电站分润方式吗？"
  @confirm="profitdel(scope.row)"
>
  <el-button slot="reference" type="text" size="small" style="margin-left: 10px;">删除</el-button>
</el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
       
    </div>
</template>

<script>

export default {
    name: 'realorder',
    dicts: ['charging_method','merchant_type','pay_mode','deviceld_type','charge_newend'],
    data() {
        return {
            tableAotoHeight:0,
            toopstyle: { color: 'red' },
            url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
            srcList: [
          'https://fuss10.elemecdn.com/8/27/f01c15bb73e1ef3793e64e6b7bbccjpeg.jpeg',
          'https://fuss10.elemecdn.com/1/8e/aeffeb4de74e2fde4bd74fc7b4486jpeg.jpeg'
        ]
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
        //点击编辑
        editRow(row) {
            this.$emit('editRow', row)
        },
        profitdel(row) {
            this.$emit('profitdel', row.id)
        },
        //去详情
        deleteRow(row) {
            this.$router.push({ path: "/finance/sharebenefitdata/detail/"+row.id });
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
.listflexbox {
    >div {
        display: flex;
        width: 100%;
        align-items: center;

        strong {
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
            line-height: 28px;
        }

        span {
            font-weight: 500;
            font-size: 14px;
            line-height: 28px;
            color: #333333;
            flex: 1;
            overflow: hidden;
            /*超出部分隐藏*/
            white-space: nowrap;
            /*不换行*/
            text-overflow: ellipsis;
            /*超出部分文字以...显示*/
        }

        .pricedw{
            color: #F56D1C;
        }
        .actsta {
            flex-grow: 0;
            /* 不允许增长 */
            flex-shrink: 0;
            /* 不允许缩小 */
            flex-basis: auto;
            /* 使用默认的基础大小 */

        }
    }
}

.btnstyle {
    font-size: 14px;
    color: #F56D1C;
    cursor: pointer;
img{
    width: 80px;
    height: 80px;
}
}
</style>