<template>
    <div class="content">

        <div class="topflextitle">
            <div class="titlename">平台充电站运营商户基本操作规范</div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding-top: 15px;">
           <div class="msgbox">
            <span class="t1">平台充电站运营商户基本操作规范</span>
            <div class="t2">
                <span>作者：补能小助手</span>
                <span>2025-09-29 17:56:01</span>
            </div>
            <div style="padding: 20px 0px;">
                手上少时诵诗书洒洒水打撒
            </div>
            <div class="dzbox">
                <img src="../../../assets/images/order/msgdz0.png"  alt="">
                <span>100</span>
            </div>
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
            form: {
                desc: '',
                
            },
            checked:false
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
.dzbox{
    width: 100%;
    margin-top: 20px;
    img{
        width: 32px;
        display: block;
        margin: 0 auto;
    }
    span{
        display: block;
        text-align: center;
        font-weight: 500;
font-size: 14px;
color: #696969;
    }
}
.msgbox{
    width: 100%;
    background: #FFFFFF;
    border-radius: 4px;
    max-width: 860px;
    margin: 0 auto;
    padding: 10px 50px 40px 50px;
    box-sizing: border-box;
    background: #FAFAFA;
border-radius: 40px 40px 4px 4px;
.t1{
    font-weight: 600;
font-size: 20px;
color: #333333;
display: block;
text-align: center;
}
.t2{
    display: flex;
    height: 40px;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #CDCDCD;
    span{
        font-weight: 500;
font-size: 14px;
color: #7E7E7E;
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