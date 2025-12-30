<template>
    <div class="content tablestyle" style="width: 100%;">
        <el-table :data="tabledata" :max-height="tableAotoHeight" border style="width: 100%" highlight-current-row
            :header-cell-style="tableRowClassName" :span-method="objectSpanMethod">
            <el-table-column prop="name2" label="电价名称" width="220">
                <template>
                    <span>尖峰平谷模式</span>
                </template>
            </el-table-column>
            <el-table-column prop="name3" label="生效时间" width="250">
                <template>
                    <span>默认长期</span>
                </template>
            </el-table-column>
            <el-table-column prop="typeName" label="电价类型" min-width="120">
                <!-- <template  slot-scope="scope">
                    <span v-if="scope.row.type == 0">尖</span>                    
                    <span v-else-if="scope.row.type == 1">峰</span>
                    <span v-else-if="scope.row.type == 2">平</span>
                    <span v-else-if="scope.row.type == 3">谷</span>
                    <span v-else>未设置</span>
                </template> -->
            </el-table-column>
            <el-table-column prop="periodTime" label="电价时段" min-width="120">
            </el-table-column>
            <el-table-column prop="costElectricity" label="基础电价" min-width="120">
            </el-table-column>
            <el-table-column prop="costService" label="服务费" min-width="120">
            </el-table-column>
            <el-table-column prop="chargePrice" label="用户充电单价" min-width="120">
            </el-table-column>
            <el-table-column prop="sta" label="状态" min-width="150">
                <template slot-scope="scope">
                    <div class="typebox">
                        <span class="t2">使用中</span>
                    </div>
                </template>
            </el-table-column>

            <el-table-column fixed="right" label="操作" width="150">
                <template slot-scope="scope">
                    <router-link :to="'/charging/editprice/detail/' + stationId" class="link-type">
                        <el-button type="text" style="margin-right: 10px;" size="small">
                        编辑
                    </el-button>
                    </router-link>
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
            tableAotoHeight: 0,
            value: true,
            openshow: false,
            input: null,
            stationId:null,
            toopstyle: { color: 'red' },
            // tableData: [{
            //     name2: '尖峰平谷模式',
            //     name3: '默认长期',
            //     name:'尖',
            //     name1:'00.00-07.00',
            //     name4:'0.6523',
            //     name5:'0.4500',
            //     name6:'1.2563',
            //     sta:'使用中',
            //     id:1
            // }, {
            //     name2: '尖峰平谷模式',
            //     name3: '默认长期',
            //     name:'谷',
            //     name1:'00.00-07.00',
            //     name4:'0.6523',
            //     name5:'0.4500',
            //     name6:'1.2563',
            //     sta:'使用中',
            //     id:1
            // },{
            //     name2: '尖峰平谷模式',
            //     name3: '默认长期',
            //     name:'峰',
            //     name1:'00.00-07.00',
            //     name4:'0.6523',
            //     name5:'0.4500',
            //     name6:'1.2563',
            //     sta:'使用中',
            //     id:1
            // },{
            //     name2: '尖峰平谷模式',
            //     name3: '默认长期',
            //     name:'平',
            //     name1:'00.00-07.00',
            //     name4:'0.6523',
            //     name5:'0.4500',
            //     name6:'1.2563',
            //     sta:'使用中',
            //     id:1
            // }]
        }
    },
    computed: {

    },
    mounted() {
        this.stationId = this.$route.params.id
        this.$nextTick(() => {
            var windowHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
            console.log(windowHeight)
            this.tableAotoHeight = windowHeight - 206
        })

    },
    props: {
        tabledata: {
            default: []
        }
    },
    methods: {

        tableRowClassName({ row, column, rowIndex, columnIndex }) {
            let rowBackground = {};
            if (rowIndex == 0) {
                if (columnIndex % 2 == 0) {
                    rowBackground.background = "#EFF6FE";
                } else {
                    rowBackground.background = "#FFF9F7";
                }
            }
            return rowBackground;
        },
        objectSpanMethod({ row, column, rowIndex, columnIndex }) {
            let a = this.tabledata.length
        if (columnIndex === 0||columnIndex === 1||columnIndex === 7||columnIndex === 8) {
          if (rowIndex % a === 0) {
            return {
              rowspan: a,
              colspan: 1
            };
          } else {
            return {
              rowspan: 0,
              colspan: 0
            };
          }
        }
      }
    }
}
</script>

<style lang="scss" scoped>
.editname {
    display: flex;
    align-items: center;

    input {
        flex: 1;
    }

    span {
        display: block;
        flex: 1;
    }

    img {
        cursor: pointer;
        width: 12px;
        height: 12px;
        margin-left: 5px;
    }
}

.textd {
    overflow: hidden;
    /*超出部分隐藏*/
    white-space: nowrap;
    /*不换行*/
    text-overflow: ellipsis;
    /*超出部分文字以...显示*/
    width: 100%;
    display: block;
}

.leftcode {
    display: flex;
    align-items: center;
    height: 25px;

    img {
        width: 16px;
        height: 16px;
        margin-right: 10px;
        margin-top: -4px;
    }

    span {
        display: block;
        line-height: 25px;
    }
}

.openinfo {
    span {
        display: block;
        border-bottom: 1px solid #F1F1F1;
        line-height: 25px;
        overflow: hidden;
        /*超出部分隐藏*/
        white-space: nowrap;
        /*不换行*/
        text-overflow: ellipsis;
        /*超出部分文字以...显示*/
        width: 100%;
        display: block;
    }

    :last-child {
        border-bottom: none;
    }
}

.btnstyle {
    font-size: 14px;
    color: #F56D1C;
    cursor: pointer;
}
.typebox{
        height: 36px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        .t2{
            font-weight: 500;
font-size: 14px;
color: #F56D1C;
        }
        .t4{
            display: flex;
            background: #F5F5F5;
            height: 100%;
            padding: 0px 4px;
            align-items: center;
            box-sizing: border-box;
            margin-left: 5px;
            span{
                color: #ABABAB;
                display: block;
                margin: 0px 2px;
            }
            .t5{
                display: block;
                width: 25px;
                height: 26px;
                background: #FFFFFF;
                font-weight: 500;
                font-size: 14px;
                color: #FF0101;
                line-height: 26px;
                text-align: center;
            }
        }
        .t3{
            flex: 1;
            padding: 0px 7px;
            box-sizing: border-box;
            span{
                display: block;
            }
            :nth-child(1){
                font-weight: 500;
                font-size: 14px;
                color: #F56D1C;
                text-align: center;
            }
            .jindu{
                width: 100%;
                height: 3px;
                margin-top: 3px;
                background: #EBECF0;
                position: relative;
                span{
                    position: absolute;
                    display: block;
                    left: 0px;
                    top: 0px;
                    height: 3px;
                    width: 60%;
                    background: #F56D1C;
                }
            }
        }
    }
</style>