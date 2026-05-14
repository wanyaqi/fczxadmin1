<template>
  <div id="app">
    <router-view />
    <theme-picker />
  </div>
</template>

<script>
import ThemePicker from "@/components/ThemePicker"

export default {
  name: "App",
  components: { ThemePicker }
}
</script>
<style scoped>
#app .theme-picker {
  display: none;
}
</style>
<style lang="scss">
	@font-face {
			font-family: 'PingFang SC';
			src: url('https://img.sxfczx.com/PINGFANG%20MEDIUM_DOWNCC.OTF') format('truetype');
			font-weight: normal;
			font-style: normal;
		}
  *{font-family: PingFang SC, PingFang SC;}
.searchboxlist .el-input__inner {
    padding-left: 80px !important;
}
.searchboxlist .searchbox {
  border-left: 1px solid #DCDFE6;
  border-right: 1px solid #DCDFE6;
}
.searchboxlist .searchbox .el-input__inner {
    padding-left: 0px !important;
    border: none;
    height: 34px;
    margin-top: 1px;
    text-align: center;
    border-radius: 0px;
    outline: none;
    
}
.searchboxlist2 .el-input__inner {
    padding-left: 150px !important;
}
.searchboxlist3 .el-input__inner {
    padding-left: 110px !important;
}
.searchboxlist .el-select--medium,.searchboxlist .el-date-editor{
  width: 100% !important;
}
.listtooltip{
  color: red !important;
  box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.29);
}
/* 修改提示信息的背景色 */
.listtooltip{
  background: #ffffff !important; /* 自定义背景颜色 */
  border-color: #f5f5f5 !important; /* 自定义边框颜色 */
  color: red !important;
}

/* 修改提示信息的文字颜色 */
.listtooltip .popper__arrow, /* 箭头颜色 */
.listtooltip .popper__arrow::after {
  border-top-color: #f5f5f5 !important; /* 箭头颜色 */
}

.listtooltip .el-tooltip__popper__content {
  color: red !important; /* 自定义文字颜色 */
}

.dialogclass{
    padding: 0px;
    width: 292px;
    border-radius: 4px !important;
    overflow: hidden;
    .el-dialog__header{
        padding: 0px !important;
    }
    .el-dialog__body{
        padding: 0px;
    }
    .el-dialog__headerbtn{
        display: none;
    }
}
.inforight .el-radio{
  margin-right: 15px;
}
.loadingbox{
  width: 100%;
  img{
    width: 300px;
    margin: 100px auto;
    margin-left: calc(50% - 150px);
  }
}
.el-table__body tr .current-row > td {

background: #1890FF !important;

color: #ffffff !important;

}
.tablestyle .el-table__body tr.current-row>td.el-table__cell{
  background: linear-gradient(0deg, #FFFFFF, #FFF9F7) !important;
}
.tablestyle .el-table__body tr.hover-row>td.el-table__cell{
  background: linear-gradient(0deg, #FFFFFF, #FFF9F7) !important;
}
.tablestyle .el-table__fixed-right-patch{background-color: #f5f5f5;}
</style>
