<template>
  <div class="navbar">
    <hamburger id="hamburger-container" :is-active="sidebar.opened" class="hamburger-container" @toggleClick="toggleSideBar" />
    <!-- <div style="width: 300px;float: left;padding-top: 7px;margin-left: 20px;">
      <el-input v-model="input" placeholder="请输入内容" size="small" readonly></el-input>
    </div> -->
    <breadcrumb v-if="!topNav" id="breadcrumb-container" class="breadcrumb-container" />
    <top-nav v-if="topNav" id="topmenu-container" class="topmenu-container" />

    <div class="right-menu">
      <template v-if="device!=='mobile'">
        <search id="header-search" class="right-menu-item" />
        <div class="right-menu-item">
            <i class="el-icon-s-comment" style="cursor: pointer;" @click="tomasg()"></i>
          </div>
        <!-- <el-tooltip content="源码地址" effect="dark" placement="bottom">
          <ruo-yi-git id="ruoyi-git" class="right-menu-item hover-effect" />
        </el-tooltip>

        <el-tooltip content="文档地址" effect="dark" placement="bottom">
          <ruo-yi-doc id="ruoyi-doc" class="right-menu-item hover-effect" />
        </el-tooltip>

        <screenfull id="screenfull" class="right-menu-item hover-effect" />

        <el-tooltip content="布局大小" effect="dark" placement="bottom">
          <size-select id="size-select" class="right-menu-item hover-effect" />
        </el-tooltip> -->

      </template>
      <div class="right-menu-item" style="padding-right: 0px;">
        <span style="font-size: 14px;color: #333333;line-height: 46px;">{{parseTime( new Date())}}，欢迎回来</span>
        <span style="margin-left: 8px;font-size: 14px;color: #333333;line-height: 50px;">|</span>
      </div>
      <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click" style="">
        <div class="avatar-wrapper">
          <!-- <img :src="avatar" class="user-avatar"> -->
          <!-- <span class="user-nickname"> {{ nickName }} </span> -->
          <span class="user-nickname">{{ userdatainfo?userdatainfo.name:'-' }} </span>
        </div>
        <el-dropdown-menu slot="dropdown">
          <!-- <router-link to="/user/profile"> -->
            <!-- <router-link> -->
            <!-- <el-dropdown-item>个人中心</el-dropdown-item> -->
            <div class="openuser">
              <img :src="avatar" class="user-avatar">
              <div>
                <span>{{userdatainfo?userdatainfo.name:'-'}}</span>
                <span>ID:{{userdatainfo?userdatainfo.merchantId:'-'}}</span>
              </div>
            </div>
          <!-- </router-link> -->
          <div class="frbox">
            <span>官方账号</span>
            <span>{{userdatainfo?userdatainfo.phone:'-'}}</span>
            <span class="t1">主账号</span>
          </div>
          <div class="companyinfo">
            <div class="t1">企业信息</div>
            <div class="t2">
              <span class="t3">法人(负责人)</span>
              <span class="t4">{{userdatainfo?userdatainfo.merchantInfo?userdatainfo.merchantInfo.legalName:'':'-'}}</span>
            </div>
            <div class="t2">
              <span class="t3">身份证/组织机构代码</span>
              <span class="t4">{{userdatainfo?userdatainfo.merchantInfo?userdatainfo.merchantInfo.creditCode:'':'-'}}</span>
            </div>
          </div>
          <!-- <el-dropdown-item @click.native="setLayout" v-if="setting">
            <span>布局设置</span>
          </el-dropdown-item> -->
          <el-dropdown-item divided @click.native="logout">
            <span style="text-align: center;display: block;">退出登录</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Breadcrumb from '@/components/Breadcrumb'
import TopNav from '@/components/TopNav'
import Hamburger from '@/components/Hamburger'
import Screenfull from '@/components/Screenfull'
import SizeSelect from '@/components/SizeSelect'
import Search from '@/components/HeaderSearch'
import RuoYiGit from '@/components/RuoYi/Git'
import RuoYiDoc from '@/components/RuoYi/Doc'

export default {
  emits: ['setLayout'],
  components: {
    Breadcrumb,
    TopNav,
    Hamburger,
    Screenfull,
    SizeSelect,
    Search,
    RuoYiGit,
    RuoYiDoc
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'avatar',
      'device',
      'nickName',
      'id',
      'userdatainfo'
    ]),
    setting: {
      get() {
        return this.$store.state.settings.showSettings
      }
    },
    topNav: {
      get() {
        return this.$store.state.settings.topNav
      }
    }
  },
  methods: {
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
    tomasg(){
      this.$router.push({ path: "/admin/information"});
    },
    setLayout(event) {
      this.$emit('setLayout')
    },
    logout() {
      this.$confirm('确定退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$store.dispatch('LogOut').then(() => {
          location.href = '/index'
        })
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  // box-shadow: 0 1px 4px rgba(0,21,41,.08);

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background .3s;
    -webkit-tap-highlight-color:transparent;

    &:hover {
      background: rgba(0, 0, 0, .025)
    }
  }

  .breadcrumb-container {
    float: left;
  }

  .topmenu-container {
    position: absolute;
    left: 50px;
  }

  .errLog-container {
    display: inline-block;
    vertical-align: top;
  }

  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      // vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background .3s;

        &:hover {
          background: rgba(0, 0, 0, .025)
        }
      }
    }

    .avatar-container {
      margin-right: 0px;
      padding-right: 20px;
      line-height: 50px;
      .avatar-wrapper {
        margin-top: 0px;
        right: 0px;
        position: relative;
        display: flex;
        align-items: center;
      line-height: 50px;
        .user-avatar {
          cursor: pointer;
          width: 30px;
          height: 30px;
          border-radius: 50%;
        }

        .user-nickname{
          position: relative;
          bottom: 0px;
          height: 50px;
          line-height: 50px;
          left: 2px;
          display: block;
          font-size: 14px;
          // font-weight: bold;
          font-size: 14px;
color: #333333;
        }

        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}
.welcome{
  display: inline-block;
  height: 50px;
  margin-top: 0px;
  span{
    // line-height: 50px;
    font-size: 14px;
    color: #333333;
  }
}
.openuser{
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 270px;
  height: 50px;
  background: #F5F5F5;
  padding: 6px 10px;
  box-sizing: border-box;
  img{
    width: 30px;
    height: 30px;
    border-radius: 50%;
    margin-right: 10px;
  }
  div{
    span{
      display: block;
      font-size: 14px;
      color: #333333;
    }
  }
}
.frbox{
  height: 42px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #EBEEF5;
  padding-left: 11px;
  box-sizing: border-box;
  span{
    font-size: 14px;
    color: #333333;
    margin-right: 13px;
  }
  .t1{
    display: inline-block;
    height: 19px;
    background: #F5F5F5;
    border-radius: 2px;
    font-size: 14px;
    color: #F56D1C;
    font-weight: 500;
    padding: 0px 5px;
    margin-right: 0px;
  }
}
.companyinfo{
  box-sizing: border-box;
  padding: 8px 11px 3px 11px;
  span{
    line-height: 30px;
  }
  .t1{
    font-size: 14px;
    font-weight: 500;
    color: #333333;
    line-height: 30px;
  }
  .t2{
    display: flex;
    .t3{     
      font-size: 14px;
      color: #898B8F;
    }
    .t4{
      flex: 1;
      font-size: 14px;
      margin-left: 10px;
      color: #333333;
    }
  }
}
</style>
