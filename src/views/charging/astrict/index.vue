
<template>
    <div class="content">
        <div class="inputbox">
            <span class="toptitle">充电限制功能开发需求</span>
            <div class="t1">
                <span class="t2">功能反馈</span>
                <span class="t3">功能被采纳者平台会奖励500元商城好物抵扣券</span>
            </div>
            <div class="t4">
                <span class="t5">Hi，请输入您对 <strong style="color: #F56D1C;">充电限制</strong> 的功能反馈或建议吧～</span>
            </div>
            <div class="t6">
                <el-input type="textarea" v-model="form.desc" style="height: 100px;"></el-input>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'astrict',
    components: {
    },
    data() {
        return {
            form:{
                desc: ''
            }
        }
    },
    computed: {

    },
    mounted() {
    },
    methods: {
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}
.inputbox{
    width: 100%;
    max-width: 860px;
    background: #FAFAFA;
    border-radius: 4px;
    padding: 0px 30px;
    box-sizing: border-box;
    .toptitle{
        width: 100%;
        font-weight: 500;
        font-size: 20px;
        color: #333333;
        line-height: 50px;
        text-align: center;
        display: block;
        border-bottom: 1px solid #D4D9D7;
    }
    .t1{
        display: flex;
        margin-top: 20px;
        align-items: flex-end;
        .t2{
            font-weight: 500;
            font-size: 16px;
            color: #000000;
        }
        .t3{
            margin-left: 8px;
            font-weight: 500;
            font-size: 12px;
            color: #8D8F92;
        }
    }
    .t4{
        display: flex;
        margin-top: 20px;
        margin-bottom: 20px;
        .t5{
            font-weight: 500;
font-size: 14px;
color: #000000;
        }
    }
    .t6{

    }
}
</style>