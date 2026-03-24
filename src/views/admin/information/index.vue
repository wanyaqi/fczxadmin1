<template>
    <div class="content">

        <div class="topflextitle">
            <div class="titlename">消息中心</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>

        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="msgcontent">
            <div class="leftbox">
                <div :class="queryParams.type == 8 ? 'active' : ''" @click="getmsg(8)">
                    <span>平台公告</span>
                    <!-- <strong>1</strong> -->
                </div>
                <div :class="queryParams.type == 1 ? 'active' : ''" @click="getmsg(1)">
                    <span>系统通知</span>
                    <!-- <strong>1</strong> -->
                </div>
                <div :class="queryParams.type == 9 ? 'active' : ''" @click="getmsg(9)">
                    <span>商家资讯</span>
                    <!-- <strong>1</strong> -->
                </div>
            </div>
            <div class="rightbox">
                <div class="top">
                    <span class="t1">全部消息</span>
                    <el-checkbox v-model="checked" @change="getchange">只看未读</el-checkbox>
                </div>
                <div class="maglistdata">
                    <div class="nopagebox">
                    <img src="../../../assets/images/nopage.png" alt="">
                    <span>暂无消息</span>
                </div>
                    <!-- <div class="maglistdatach" v-for="(item,index) in tableData" :key="index">
                        <div>
                            <strong v-if="item.isRead ==0"></strong>
                            <span>{{item.title}}</span>
                        </div>
                        <span>{{item.tag}}</span>
                        <span>{{ item.addtime?parseTime(item.addtime):'-' }}</span>
                    </div> -->
                </div>
                <div class="pagination">
                    <!-- <el-pagination background layout="prev, pager, next" :total="1000">
                    </el-pagination> -->
                    <!-- <el-pagination
                    background
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :hide-on-single-page="true"
                        :current-page="queryParams.pageNum"
                        :page-sizes="[10, 20, 50, 100]"
                        :page-size="queryParams.pageSize"
                        layout="total, sizes, prev, pager, next, jumper"
                        :total="total">
                    </el-pagination> -->
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    
import { notice_list } from "@/api/order/index"
export default {
    name: 'astrict',
    components: {
    },
    data() {
        return {
            form: {
                desc: '',
                
            },
            total:0,
            queryParams: {
                pageNum: 1,
                pageSize: 20,
                type: 1,
                isRead: null
            },
            type:1,
            tableData:[],
            checked:false
        }
    },
    computed: {

    },
    mounted() {
        this.getnotice_list()
    },
    methods: {
        getnotice_list(){
            let that = this
            notice_list(this.queryParams).then(response => {
                
                this.tableData = response.rows
                this.total = response.total
            })
        },
        getmsg(type){
            this.queryParams.type = type
            this.queryParams.pageNum = 1
            this.getnotice_list()
        },
        getchange(val){
            
            if(val){
                this.queryParams.isRead = 0
                this.queryParams.pageNum = 1
                this.getnotice_list()
            }else{
                this.queryParams.isRead == null
                this.queryParams.pageNum = 1
                this.getnotice_list()
            }
        },
        handleSizeChange(val) {
            this.queryParams.pageSize = val
            this.getnotice_list()
        },
        handleCurrentChange(val) {
            this.queryParams.pageNum = val
            this.getnotice_list()
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
    height: calc(100% - 90px);
}
.pagination {
    width: 100%;
    // position: fixed;
    // right: 20px;
    // bottom: 36px;
    background-color: #ffffff;
    height: 40px;
    align-items: center;
    display: flex;
    justify-content: flex-end;
    z-index: 10;
}
.nopagebox{
    width: 100%;
    height: 400px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    img{
        width: 100px;
        height: 100px;
    }
    span{
        font-weight: 500;
        font-size: 14px;
        color: #999999;
        margin-top: 10px;
    }
}
.msgcontent{
    width: calc(100% - 40px);
    margin-left: 20px;
    margin-top: 20px;
    height: 100%;
    box-sizing: border-box;
    border: 1px solid #F1F1F1;
    border-radius: 4px;
    display: flex;
    .leftbox{
        height: 100%;
        width: 170px;
        border-right: 1px solid #F1F1F1;
        box-sizing: border-box;
        div{
            width: 169px;
            height: 42px;
            cursor: pointer;
            background: #FFFFFF;
            border-bottom: 1px solid #F1F1F1;
            display: flex;
            align-items: center;
            justify-content: center;
            span{
                font-weight: 500;
                font-size: 14px;
                color: #333333;
            }
            strong{
                width: 14px;
                height: 14px;
                display: block;
                background: #FF0000;
                border-radius: 50%;
                font-weight: 500;
                font-size: 12px;
                margin-left: 12px;
                color: #FFFFFF;
                line-height: 14px;
                text-align: center;
            }
        }
        .active{
            background: #F9F8F8;
            span{
                color: #F56D1C; 
            }
        }
    }
    .rightbox{
        flex: 1;
        padding: 0px 15px;
        .top{
            width: 100%;
            height: 42px;
            align-items: center;
            display: flex;
            border-bottom: 1px solid #F1F1F1;
            .t1{
                font-weight: 500;
font-size: 14px;
color: #333333;
margin-right: 15px;
            }
        }
        .maglistdata{
            height: calc(100% - 82px);
            overflow-y: scroll;
        }
        .maglistdatach{
            padding: 15px 0px;
            width: 100%;
            border-bottom: 1px solid #F1F1F1;
            border-bottom: 1px solid #F1F1F1;
            div{
                display: flex;
                align-items: center;
                strong{
                    width: 4px;
                    height: 4px;
                    background: #FF0000;
                    border-radius: 50%;
                    display: block;
                    margin-right: 10px;
                }
                span{
                    font-weight: 600;
font-size: 16px;
color: #333333;
                }
            }
            
            span{
                    font-weight: 500;
                    display: block;
                    font-size: 14px;
                    color: #333333;
                    line-height: 26px;
                }
        }
    }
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

    .toplable {
        font-weight: 500;
        font-size: 12px;
        color: #F56D1C;
        margin-left: 10px;
    }

    .titlename {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
        line-height: 50px;
    }

    .sybox {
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
            margin-left: 10px;
            font-size: 14px;
            color: #333333;
        }
    }
}
</style>