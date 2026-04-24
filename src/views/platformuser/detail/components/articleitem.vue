<template>
  <div>
    <div class="listarc" v-for="item in 10" :key="item">
    <img class="articleimg" src="../../../../assets/images/profile.jpg" alt="">
    <div>
      <div class="articletitle">
        <span class="t1">跳枪问题不可怕，找准方案解决它跳枪问题不可怕，找准方案解决它找准方案解决它找准方案解决它</span>
        <span class="t2">2023-12-11 20:39</span>
        <span class="t3">文章</span>
      </div>
      <div class="articleorder">
        <span>ID：989</span>
        <img src="../../../../assets/images/copyucon.png" alt="">
      </div>
      <div class="articlenum">
        <span>点击量 5667 · 点赞量 20 · 收藏量 20 · 转发数 20 · 评论数 20</span>
      </div>
    </div>
    <div class="todetail">查看详情</div>
  </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
    }
  }
}
</script>
<style lang="scss" scoped>
.todetail{
  width: 120px;
  font-weight: 500;
font-size: 14px;
text-align: right;
line-height: 62px;
margin-left: auto;
color: #F56D1C;
cursor: pointer;
}
.listarc {
  width: 100%;
  border: 1px solid #F2F2F2;
  display: flex;
  padding: 14px 15px;
  box-sizing: border-box;
  border-bottom: 0px;
  .articleimg {
    width: 72px;
    height: 72px;
    margin-right: 24px;
  }
  .articlenum{
    margin-top: 5px;
    span{
      font-weight: 500;
      font-size: 14px;
      color: #999999;
    }
  }
  .articleorder {
    display: flex;
    align-items: center;
    margin-top: 5px;
    span {
      font-weight: 500;
      font-size: 14px;
      color: #333333;
    }
    img {
      width: 16px;
      height: 16px;
      margin-left: 10px;
    }
  }
  .articletitle {
    display: flex;

    .t1 {
      font-weight: 500;
      font-size: 14px;
      color: #000000;
      flex: 1;
      white-space:nowrap;
    overflow:hidden;
    text-overflow:ellipsis;
    }

    .t2 {
      font-weight: 500;
      font-size: 14px;
      color: #333333;
      margin-left: 30px;
    }

    .t3 {
      font-weight: 500;
      font-size: 14px;
      color: #F56D1C;
      margin-left: 30px;
    }
  }
}
</style>