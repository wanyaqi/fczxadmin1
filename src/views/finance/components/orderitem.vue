<template>
    <div class="content" style="width: 100%;">
        <el-row :gutter="10">
            <el-col :span="6">
                <div class="listflexbox">
                    <div>
                        <strong>提现状态：</strong>
                        <!-- <span style="color: #F56D1C;">进行中</span> -->
                        <span style="color: #F56D1C;margin-right: 5px;" class="actsta">提现中</span>
                        <!-- <el-tooltip class="item" popper-class="listtooltip" :toopstyle="toopstyle" content="当前订单在[实时订单]已超过5个小时未结束" placement="top"  effect="light">
                            <i class="el-icon-question" style="color: #F56D1C;"></i>
                        </el-tooltip>
                         -->
                    </div>
                    <div>
                        <strong>提现时间：</strong>
                        <span>2025-11-25 09:43:48</span>
                    </div>
                    <div>
                        <strong>提现单号：</strong>
                        <span>4121545613245487</span>
                    </div>
                </div>
            </el-col>

            <el-col :span="5">                   
                <div class="listflexbox">
                    <div>
                         
                        <strong>申请提现金额：</strong>
                        <strong class="pricedw">￥</strong>
                        <span>100.00</span>
                    </div>
                    <div>
                        <strong>提现手续费：</strong>
                        <strong class="pricedw">￥</strong>
                        <span>10.00</span>
                    </div>
                    <div>
                        <strong>实到账金额：</strong>
                        <strong class="pricedw">￥</strong>
                        <span>90.00</span>
                    </div>
                </div>
            </el-col>
            <el-col :span="6">
                  
                <div class="listflexbox">
                    <div>
                        <strong>收款户名：</strong>
                        <span>乐聪（山西）智能科技有限公司</span>
                    </div>
                    <div>
                        <strong>收款卡号：</strong>
                        <span>457171250011681207</span>
                    </div>
                    <div>
                        <strong>预留手机号：</strong>
                        <span>15234567521</span>
                    </div>
                </div>
            </el-col>
               
            <el-col :span="5">
                <div class="listflexbox">
                    <div>
                        <strong>申请账号：</strong>
                        <strong style="color: #333333;">183****5061</strong>
                        <span style="color: #F56D1C;margin-left: 5px;">主账号</span>
                    </div>
                </div>
            </el-col>
            <el-col :span="2">
                <span class="btnstyle">
                    <el-image 
    style="width: 80px; height: 80px"
    :src="url" 
    fit="cover"
    :preview-src-list="srcList">
  </el-image>
                    <!-- <img src="../../../assets/logo/logo96.png" alt="" fit> -->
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
img{
    width: 80px;
    height: 80px;
}
}
</style>