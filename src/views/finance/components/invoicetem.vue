<template>
    <div class="content" style="width: 100%;">
        <el-row :gutter="10">
            <el-col :span="6">
                <div class="listflexbox">
                    <div>
                        <strong>开票状态：</strong>
                        <!-- <span style="color: #F56D1C;">进行中</span> -->
                        <span style="color: #F56D1C;margin-right: 5px;" class="actsta">提现中</span>
                        <!-- <el-tooltip class="item" popper-class="listtooltip" :toopstyle="toopstyle" content="当前订单在[实时订单]已超过5个小时未结束" placement="top"  effect="light">
                            <i class="el-icon-question" style="color: #F56D1C;"></i>
                        </el-tooltip>
                         -->
                    </div>
                    <div>
                        <strong>申请时间：</strong>
                        <span>2025-11-25 09:43:48</span>
                    </div>
                    <div>
                        <strong>申请账号：</strong>
                        <span>18856235896</span>
                    </div>
                    <div>
                        <strong>充电单号：</strong>
                        <strong style="color: #333333;">7489465456</strong>
                        <img src="../../../assets/images/order/codecopy.png" alt="">
                    </div>
                    <div>
                        <strong>电站名称：</strong>
                        <span>即刻行充电站（沁县一号）</span>
                    </div>
                </div>
            </el-col>

            <el-col :span="5">    
                                  
                <div class="listflexbox">
                    <div>                         
                        <strong>发票类型：</strong>
                        <strong style="color: #333333;">电子发票</strong>
                        <img src="../../../assets/images/order/codecopy.png" alt="">
                    </div>
                    <div>
                        <strong>发票抬头：</strong>
                        <span>西安黄河智维数字技术有限公司</span>
                    </div>
                    <div>
                        <strong>企业税号：</strong>
                        <span>91610136MAEAHEG39G</span>
                    </div>
                    <div>
                        <strong>开户行名称：</strong>
                        <span>北京银行</span>
                    </div>
                </div>
            </el-col>
            <el-col :span="4">
                 
                <div class="listflexbox">
                    <div>
                        <strong>开票电量(度)：</strong>
                        <span>71.47</span>
                    </div>
                    <div>
                        <strong>电费(元)：</strong>
                        <span>26.73</span>
                    </div>
                    <div>
                        <strong>服务费(元)：</strong>
                        <span>32.16</span>
                    </div>
                    <div>
                        <strong>开票总额(元)：</strong>
                        <span>58.89</span>
                    </div>
                    <div>
                        <strong>税费(元)：</strong>
                        <span>0.00</span>
                    </div>
                </div>
            </el-col>
            <el-col :span="7">
                <div class="listflexbox">
                    <div>
                        <strong>开票主体：</strong>
                        <span>乐聪（山西）智能科技有限公司</span>
                    </div>
                    <div>
                        <strong>领取方式：</strong>
                        <span>电子邮箱</span>
                    </div>
                    <div>
                        <strong>电子邮箱：</strong>
                        <strong style="color: #333333;">616548723@qq.com</strong>
                        <img src="../../../assets/images/order/codecopy.png" alt="">
                    </div>
                    <div>
                        <strong>收件电话：</strong>
                        <span>1399458956</span>
                    </div>
                </div>
            </el-col>
            <el-col :span="2">
                <span class="btnstyle">
                    开具发票
                </span>
            </el-col>
        </el-row>
    </div>
</template>

<script>

export default {
    name: 'realorder',
    data() {
        return {
            toopstyle:{color:'red'},
            url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
            srcList: [
          'https://fuss10.elemecdn.com/8/27/f01c15bb73e1ef3793e64e6b7bbccjpeg.jpeg',
          'https://fuss10.elemecdn.com/1/8e/aeffeb4de74e2fde4bd74fc7b4486jpeg.jpeg'
        ]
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
        img{
            width: 14px;
            margin-left: 5px;
            height: 14px;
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
        .pricedw{
            color: #F56D1C;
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