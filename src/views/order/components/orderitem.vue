<template>
    <div class="content" style="width: 100%;">
        <el-row :gutter="10">
            <el-col :span="5">
                <div class="listflexbox">
                    <div>
                        <strong>订单状态：</strong>
                        <!-- <span style="color: #F56D1C;">进行中</span> -->
                        <span style="color: red;margin-right: 5px;" class="actsta">进行中-异常订单</span>
                        <el-tooltip class="item" popper-class="listtooltip" :toopstyle="toopstyle" content="当前订单在[实时订单]已超过5个小时未结束" placement="top"  effect="light">
                            <i class="el-icon-question" style="color: #F56D1C;"></i>
                        </el-tooltip>
                        
                    </div>
                    <div>
                        <strong>充电单号：</strong>
                        <span>2411041103589601</span>
                    </div>
                    <div>
                        <strong>登录账号：</strong>
                        <span>176****3504</span>
                    </div>
                    <div>
                        <strong>充电方式：</strong>
                        <span>蜂潮智行-APP</span>
                    </div>
                </div>
            </el-col>

            <el-col :span="5">                   
                <div class="listflexbox">
                    <div>
                        <strong>电站名称：</strong>
                        <span>乐聪即刻行充电站(星瑞众创)</span>
                    </div>
                    <div>
                        <strong>运营商：</strong>
                        <span>乐聪（山西）智能科技有限公司</span>
                    </div>
                    <div>
                        <strong>终端名称：</strong>
                        <span>XRZC006-B</span>
                    </div>
                    <div>
                        <strong>设备类型：</strong>
                        <span>直流</span>
                    </div>
                </div>
            </el-col>
            <el-col :span="4">
                <div class="listflexbox">
                    <div>
                        <strong>企业名称：</strong>
                        <span>-</span>
                    </div>
                    <div>
                        <strong>用户昵称：</strong>
                        <span>蜂潮智行_bR7Ho</span>
                        <span style="color: #F56D1C;margin-left: 5px;">VIP 1</span>
                    </div>
                    <div>
                        <strong>车牌号：</strong>
                        <span>晋ADU1230</span>
                    </div>
                    <div>
                        <strong>VIN码：</strong>
                        <span>-</span>
                    </div>
                </div>
            </el-col>
               
            <el-col :span="4">
                <div class="listflexbox">
                    <div>
                        <strong>充电已充：</strong>
                        <span>65 分钟</span>
                    </div>
                    <div>
                        <strong>起始SOC：</strong>
                        <span>21%</span>
                    </div>
                    <div>
                        <strong>结束SOC：</strong>
                        <span>99%</span>
                    </div>
                    <div>
                        <strong>开始充电：</strong>
                        <span>2025-11-12 17:43:15</span>
                    </div>
                </div>
            </el-col>
               
            <el-col :span="4">
                <div class="listflexbox">
                    <div>
                        <strong>订单金额：</strong>
                        <span>50.00</span>
                    </div>
                    <div>
                        <strong>订单折扣：</strong>
                        <span>9折</span>
                    </div>
                    <div>
                        <strong>支付时间：</strong>
                        <span>2025-11-11 17:43:15</span>
                    </div>
                    <div>
                        <strong>支付方式：</strong>
                        <span>微信支付</span>
                    </div>
                </div>
            </el-col>
            <el-col :span="2">
                <span class="btnstyle">订单详情</span>
            </el-col>
        </el-row>
    </div>
</template>

<script>

export default {
    name: 'realorder',
    data() {
        return {
            toopstyle:{color:'red'}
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
.content{
    padding: 15px 20px;
    box-sizing: border-box;
   
}
.listflexbox{
    >div{
        display: flex;
        width: 100%;
        align-items: center;
        strong{
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
            line-height: 28px;
        }
        span{
            font-weight: 500;
            font-size: 14px;
            line-height: 28px;
            color: #333333;
            flex: 1;
            overflow: hidden;/*超出部分隐藏*/
            white-space: nowrap;/*不换行*/
            text-overflow:ellipsis;/*超出部分文字以...显示*/
        }
        .actsta{
  flex-grow: 0;      /* 不允许增长 */
  flex-shrink: 0;    /* 不允许缩小 */
  flex-basis: auto;  /* 使用默认的基础大小 */

        }
    }
}
.btnstyle{
    font-size: 14px;
color: #F56D1C;
cursor: pointer;
}
</style>