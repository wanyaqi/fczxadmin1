<template>
    <div class="content">

        <div class="topflextitle">
            <div class="titlename">平台攻略</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding-left: 20px;overflow: hidden;">
            <div class="titlenames">平台使用攻略</div>
            <div class="nopagebox">
                <img src="../../../assets/images/nopage.png" alt="">
                <span>暂无数据</span>
            </div>
            <!-- <div class="listbox"  v-for="(item,index) in tableData" :key="index" @click="topage">
                <div class="topimg">
                    <img src="../../../assets/images/syicon.png" alt="">
                    <span>使用指南</span>
                </div>
                <span class="t1">{{item.title}}</span>
                <span class="t2">{{item.addtime?parseTime(item.addtime):'-'}}</span>
            </div> -->
        </div>
        <div style="padding-left: 20px;overflow: hidden;">
            <div class="titlenames">电站活动推广</div>
            <div class="nopagebox">
                <img src="../../../assets/images/nopage.png" alt="">
                <span>暂无数据</span>
            </div>
            <!-- <div class="listbox" v-for="item in 13" :key="item">
                <div class="topimg">
                    <img src="../../../assets/images/syicon.png" alt="">
                    <span>使用指南</span>
                </div>
                <span class="t1">订单管理使用攻略</span>
                <span class="t2">2025-09-29 17:56:01</span>
            </div> -->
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
            queryParams: {
                pageNum: 1,
                pageSize: 100,
                type: 10,
                isRead: null
            },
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
        topage(){
            this.$router.push({ path: "/admin/strategy-data/detail/100", query: {id: "1", name: "若依"} });
        },
        getnotice_list(){
            let that = this
            notice_list(this.queryParams).then(response => {
                this.tableData = response.rows
                // console.log(this.tableData)
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}
.titlenames{
    font-weight: 500;
        font-size: 16px;
        color: #000000;
        line-height: 50px;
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
.listbox{
    width: calc(20% - 20px);
    float: left;
    padding: 10px 15px;
    box-sizing: border-box;
    background: #FAFAFA;
    cursor: pointer;
        border-radius: 4px;
        margin-right: 20px;
        margin-bottom: 20px;
    .topimg{
        display: flex;
        align-items: center;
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
    .t1{
        font-weight: 500;
font-size: 16px;
color: #333333;
display: block;
margin: 10px 0px;
padding-left: 24px;
white-space: nowrap; /* 不换行 */
  overflow: hidden; /* 隐藏超出的内容 */
  text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
  width: 100%;
  display: block;
    }
    .t2{
        display: block;
        font-weight: 500;
font-size: 12px;
color: #333333;
text-align: right;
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