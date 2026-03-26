<template>
    <div class="content">

        <div class="topflextitle">
            <div class="titlename">账号管理</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>

        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div>
            <img style="width: 100%;" src="../../../assets/images/accback.png" alt="">
            <div class="companbox">
                <span class="companname">{{viewdata.operatorName}}</span>
                <el-row :gutter="10">
                    <el-col :xs="12" :sm="12" :md="8" :lg="8">
                        <div class="chaillist">
                            <div>
                                <strong>企业类型：</strong>
                                <span>{{viewdata.enterpriseNature == 1 ? '企业' : '个人'}}</span>
                            </div>
                            <div style="margin-top: 30px;">
                                <strong>企业地址：</strong>
                                <span>{{viewdata.address}}</span>
                            </div>
                        </div>
                    </el-col>
                    <el-col :xs="12" :sm="12" :md="8" :lg="7">
                        <div class="chaillist">
                            <div>
                                <strong>法人（负责人）： </strong>
                                <span>{{viewdata.legalName}}</span>
                            </div>
                            <div style="margin-top: 30px;">
                                <strong>身份证/统一社会信用代码：</strong>
                                <span>{{viewdata.creditCode}}</span>
                            </div>
                        </div>
                    </el-col>
                    <el-col :xs="12" :sm="12" :md="8" :lg="5">
                        <div class="chaillist">
                            <div>
                                <strong>管理员姓名：</strong>
                                <span>{{viewdata.nickName}}</span>
                                <!-- <img src="../../../assets/images/order/tran2.png" alt=""> -->
                            </div>
                            <div style="margin-top: 30px;">
                                <strong>管理员账号：</strong>
                                <span>{{viewdata.userName}}</span>
                                <!-- <img src="../../../assets/images/order/tran2.png" alt=""> -->
                            </div>
                        </div>
                    </el-col>
                    <el-col :xs="12" :sm="12" :md="8" :lg="4">
                        <div class="chaillistimg">
                            <el-image 
    style="height: 90px;width: 280px;"
    :src="viewdata.businessLicense" 
    :preview-src-list="[viewdata.businessLicense]">
  </el-image>
                            <span>尺寸：1600*1200px 格式：JPG/PNG图片 大小：不超过5M</span>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:20px;position: relative;">
            <span class="usertitle">账户信息</span>
            <div>
                <el-row :gutter="20">
                    <el-col :xs="12" :sm="12" :md="8" :lg="8" v-if="viewdata.bankName">
                        <div class="useraccbox">
                            <div class="useraccedit">
                                <img src="../../../assets/images/order/accdel.png" alt="" @click="delfun()">
                                <img src="../../../assets/images/order/accedit.png" alt="" @click="editfun()">
                            </div>
                            <div class="useraccinfo">
                                <div>
                                    <strong class="t1">开户行名称：</strong>
                                    <span class="t2">{{viewdata.bankName}}</span>
                                    <span class="t3">默认</span>
                                </div>
                                <div>
                                    <strong class="t1">收款卡号：</strong>
                                    <span class="t2">{{viewdata.bankCode}}</span>
                                </div>
                                <div>
                                    <strong class="t1">预留手机：</strong>
                                    <span class="t2">{{viewdata.legalMobile}}</span>
                                </div>
                            </div>
                        </div>
                    </el-col>
                    <el-col :xs="12" :sm="12" :md="8" :lg="8"  v-if="!viewdata.bankName">
                        <div class="useraccbox" @click="dialogTableVisible = true" style="cursor: pointer;">
                            <div class="useraccedit" style="height: 16px;">
                            </div>
                            <div class="useraccicon">
                                <img src="../../../assets/images/order/addicon1.png" alt="">
                                <span>新建银行账户</span>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>

        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding:0px 20px;">
            <div class="ordernum">
                <span class="t1">员工管理</span>
                <span class="t2">共{{total}}条信息</span>
                   <div style="margin-left: auto;">
                    <el-button type="primary"   size="small" @click="handleAdd">新增员工</el-button>
                   </div>
            </div>
            <div>
                <el-table
      :data="tableData"
      style="width: 100%"  :header-cell-style="tableRowClassName">
      <el-table-column
        prop="userName"
        label="员工账号"
        width="140">
      </el-table-column>
      <el-table-column
        prop="nickName"
        label="员工姓名"
        width="100">
      </el-table-column>
      <el-table-column
        prop="address"
        label="所属部门">        
        <template slot-scope="scope">
            {{ scope.row.dept?scope.row.dept.deptName?scope.row.dept.deptName:'-':'-' }}
        </template>
      </el-table-column>
      <el-table-column
        prop="createTime"
        label="创建时间">
      </el-table-column>
      <el-table-column
        prop="createBy"
        label="创建人">
      </el-table-column>
      <el-table-column
        prop="status"
        label="状态">
        <template slot-scope="scope">
            {{ scope.row.status?scope.row.status == 0?'正常':'停用':'-' }}
        </template>
      </el-table-column>
      <el-table-column
        prop="address"
         fixed="right"
        label="操作">
        <template slot-scope="scope">
        <el-button
          @click.native.prevent="opendetail(scope.row),disabled=true"
          type="text"
          size="small">
          详情
        </el-button>
        <el-button
          @click.native.prevent="opendetail(scope.row),disabled=false"
          type="text"
          size="small">
          编辑
        </el-button>
        <el-button
          @click.native.prevent="opendetail(scope.row),disabled=false"
          type="text"
          size="small">
          修改资料
        </el-button>
        <el-popconfirm title="确认删除该账号？" @confirm="deleteRow(scope.row)">
            <el-button slot="reference" type="text" size="small" style="padding-left: 10px;">删除</el-button>
        </el-popconfirm>

        <!-- <el-button
          @click.native.prevent="deleteRow(scope.$index, tableData)"
          type="text"
          size="small">
          删除
        </el-button> -->
      </template>
      </el-table-column>
    </el-table>
            </div>
        </div>
        <el-dialog :visible.sync="dialogTableVisible"  top="calc(50vh - 230px) !important" custom-class="dialogclass" width="510px" :show-close="false">
            <div slot="title" style="padding-bottom: 20px;">
                <div  class="diatitle">
                    <span class="t1">账户信息</span>
                    <!-- <span class="t2">可提现金额：{{viewdata.balance}}元</span> -->
                    <img @click="dialogTableVisible = false" src="../../../assets/images/order/disclose.png" alt="">
                </div>
                <div class="infolist">
                    <div class="selecttype">
                        <div class="infoleft">
                            <!-- <img src="../../../assets/images/order/tx1.png" alt=""> -->
                            <span>开户行名称</span>
                        </div>
                        <div class="inforight">
                            <el-input v-model="qudata.bankName" type="text" placeholder="请输入开户行名称">
                               
                            </el-input>
                            <!-- <span class="infotx">预计后天24点前到账，可在提现记录查看到账情况</span> -->
                        </div>
                    </div>
                    <div class="selecttype" style="height: 40px;">
                        <div class="infoleft">
                            <!-- <img src="../../../assets/images/order/tx2.png" alt=""> -->
                            <span>收款卡号</span>
                        </div>
                        <div class="inforight">
                            <el-input v-model="qudata.bankCode" type="text" placeholder="请输入收款卡号">
                                
                            </el-input>
                            <!-- <span class="infotx">预计后天24点前到账，可在提现记录查看到账情况</span> -->
                        </div>
                    </div>
                    <div class="selecttype" style="height: 40px;">
                        <div class="infoleft">
                            <!-- <img src="../../../assets/images/order/tx1.png" alt=""> -->
                            <span>预留手机号</span>
                        </div>
                        
                        <div class="inforight">
                            <el-input v-model="qudata.legalMobile" type="text" placeholder="请输入预留手机号">
                               
                            </el-input>
                            <!-- <span class="infotx">预计后天24点前到账，可在提现记录查看到账情况</span> -->
                        </div>
                    </div>
                </div>
                <!-- <div class="infobankname">
                    <span>开户行名称：11</span>
                    <span>收款卡号：222</span>
                </div> -->
                
                <!-- <div class="banknamebg">
                        <span>请确保银行卡的户名与卡号正确，如需修改，请前往</span>
                        <span class="t1" @click="tokaihu">开户信息变更</span>
                        <span>设置</span>
                    </div> -->
                <div class="btn">
                    <el-button type="primary" size="small" @click="towithdrawsq">确定</el-button>
                    <el-button size="small"  @click="dialogTableVisible = false">取消</el-button>
                </div>
            </div>
</el-dialog>
<!-- 员工编辑 -->
<el-dialog :visible.sync="dialogTableVisible1"  top="calc(50vh - 230px) !important" custom-class="dialogclass" width="510px" :show-close="false">
            <div slot="title" style="padding-bottom: 20px;">
                <div  class="diatitle">
                    <span class="t1">用户信息</span>
                    <!-- <span class="t2">可提现金额：{{viewdata.balance}}元</span> -->
                    <img @click="dialogTableVisible1 = false" src="../../../assets/images/order/disclose.png" alt="">
                </div>
                <div class="infolist">
                    <div class="selecttype">
                        <div class="infoleft">
                            <!-- <img src="../../../assets/images/order/tx1.png" alt=""> -->
                            <span>员工账号</span>
                        </div>
                        <div class="inforight">
                            <el-input v-model="ygdata.userName" :disabled="disabled" type="text" placeholder="请输入员工账号">
                               
                            </el-input>
                            <!-- <span class="infotx">预计后天24点前到账，可在提现记录查看到账情况</span> -->
                        </div>
                    </div>
                    <div class="selecttype" style="height: 40px;">
                        <div class="infoleft">
                            <!-- <img src="../../../assets/images/order/tx2.png" alt=""> -->
                            <span>员工姓名</span>
                        </div>
                        <div class="inforight">
                            <el-input v-model="ygdata.nickName" :disabled="disabled" type="text" placeholder="请输入员工姓名">
                                
                            </el-input>
                            <!-- <span class="infotx">预计后天24点前到账，可在提现记录查看到账情况</span> -->
                        </div>
                    </div>
                    <div class="selecttype" style="height: 40px;">
                        <div class="infoleft">
                            <!-- <img src="../../../assets/images/order/tx1.png" alt=""> -->
                            <span>状态</span>
                        </div>
                        
                        <div class="inforight">
                            <el-select v-model="ygdata.status" :disabled="disabled" placeholder="请选择账号状态" style="width: 100%;">
                                <el-option key="0" label="正常" value="0"></el-option>
                                <el-option key="1" label="禁用" value="1"></el-option>
                            </el-select>
                            <!-- <el-input v-model="ygdata.status" type="text" placeholder="请输入账号状态">
                               
                            </el-input> -->
                        </div>
                    </div>
                </div>
                <div class="btn">
                    <el-button type="primary" size="small" @click="towithdrawsq">确定</el-button>
                    <el-button size="small"  @click="dialogTableVisible1 = false">取消</el-button>
                </div>
            </div>
</el-dialog>
<el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
      <el-form ref="form" :model="form" label-width="80px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="用户昵称" prop="nickName">
              <el-input v-model="form.nickName" placeholder="请输入用户昵称" maxlength="30" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号码" prop="phonenumber">
              <el-input v-model="form.phonenumber" placeholder="请输入手机号码" maxlength="11" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="form.email" placeholder="请输入邮箱" maxlength="50" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item v-if="form.userId == undefined" label="用户账号" prop="userName">
              <el-input v-model="form.userName" placeholder="请输入用户登录账号" maxlength="30" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item v-if="form.userId == undefined" label="用户密码" prop="password">
              <el-input v-model="form.password" placeholder="请输入用户密码" type="password" maxlength="20" show-password />
            </el-form-item>
          </el-col><el-col :span="12">
            <el-form-item label="状态">
              <el-radio-group v-model="form.status">
                <el-radio v-for="dict in dict.type.sys_normal_disable" :key="dict.value" :label="dict.value">{{ dict.label }}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
    </div>
</template>

<script>
    
import { account_index,account_userlist,accountuserdel,accountedit,accountdelete,accountuseradd } from "@/api/order/index"
import { listUser, getUser, delUser, addUser, updateUser, resetUserPwd, changeUserStatus, deptTreeSelect } from "@/api/system/user"
export default {
    name: 'astrict',
    dicts: ['sys_normal_disable', 'sys_user_sex'],
    components: {
    },
    data() {
        return {
            dialogTableVisible:false,
            disabled:false,
            dialogTableVisible1:false,
            form: {
                userId: undefined,
                deptId: undefined,
                userName: undefined,
                nickName: undefined,
                password: undefined,
                phonenumber: undefined,
                email: undefined,
                sex: undefined,
                status: "0",
                remark: undefined,
                postIds: []
            },
            total:0,
            qudata:{
                bankName:'',
                bankCode:'',
                legalMobile:'',
            },            
            open:false,
            title:null,
            // 岗位选项
            postOptions: [],
            // 角色选项
            roleOptions: [],
            ygdata:{},
            tcquery:{},
            viewdata:{
            },
            tableData: []
        }
    },
    computed: {

    },
    mounted() {
        this.getaccount_index()
        this.getaccount_userlist()
    },
    methods: {
        getaccount_index(){
            let that = this
            account_index().then(response => {
                
                this.viewdata = response.data
            })
        },
        // 表单重置
        reset() {
        this.form = {
            userId: undefined,
            deptId: undefined,
            userName: undefined,
            nickName: undefined,
            password: undefined,
            phonenumber: undefined,
            email: undefined,
            sex: undefined,
            status: "0",
            remark: undefined,
            postIds: []
        }
        this.resetForm("form")
        },
        handleAdd() {
            this.reset()
            // getUser().then(response => {
            //     this.postOptions = response.posts
            //     this.roleOptions = response.roles
                this.open = true
                this.title = "添加用户"
                // this.form.password = this.initPassword
            // })
        },
        cancel(){
            this.open = false
            this.reset()
        },
        submitForm(){
            if(this.form.nickName&&this.form.userName&&this.form.password&&this.form.phonenumber){
                accountuseradd(this.form).then(response => {
                this.$modal.msgSuccess("新增成功")
                this.open = false
                this.getaccount_userlist()
            })
            }else{
                this.$message({
                    message: '请填写完整信息',
                    type: 'error'
                });
            }
           
        },
        getaccount_userlist(){
            let that = this
            account_userlist().then(response => {
                
                this.tableData = response.rows
                this.total = response.total
            })
        },
        opendetail(data){
            this.dialogTableVisible1 = true
            this.ygdata = data
        },
        //删除
        deleteRow(data){
            accountuserdel(data).then(response => {
                
                this.tableData = response.rows
                this.total = response.total
            })
        },
        tableRowClassName({ row, column, rowIndex, columnIndex }) {
        let rowBackground = {};
        rowBackground.background = "#f5f5f5";
        if(columnIndex != 5){
            rowBackground.borderRight = "1px solid #EBEEF5";
        }
        return rowBackground;
        },
        towithdrawsq(){
            accountedit({...this.viewdata,...this.qudata}).then(response => {
                if(response.code == 200){
                    this.$message({
                        message: '修改成功',
                        type: 'success'
                    });
                    this.dialogTableVisible = false
                    this.getaccount_index()
                }else{
                    this.$message({
                        message: response.msg,
                        type: 'error'
                    });
                }
            })
        },
        accountdel(){
            accountdelete(this.viewdata).then(response => {
                if(response.code == 200){
                    this.$message({
                        message: '删除成功',
                        type: 'success'
                    });
                    this.dialogTableVisible = false
                    this.getaccount_index()
                }else{
                    this.$message({
                        message: response.msg,
                        type: 'error'
                    });
                }
            })
        },
        editfun(){
            this.dialogTableVisible = true
            this.qudata.bankName = this.viewdata.bankName
            this.qudata.bankCode = this.viewdata.bankCode
            this.qudata.legalMobile = this.viewdata.legalMobile
        },
        delfun(){
            this.$confirm('此操作将永久删除该数据, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.accountdel()
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        }); 
        },
        tokaihu(){}
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}

.companname {
    font-weight: 500;
    font-size: 16px;
    color: #000000;
    line-height: 50px;
}

.usertitle {
    font-weight: 500;
    font-size: 14px;
    color: #000000;
    line-height: 50px;
    position: absolute;
    left: 20px;
    top: 0px;
    width: 150px;
}

.usertitle1 {
    font-weight: 500;
    font-size: 14px;
    color: #000000;
    line-height: 50px;
}

.ordernum {
    width: 100%;
    height: 48px;
    margin-top: 10px;
    line-height: 48px;
    display: flex;
    .t1 {
        font-weight: 500;
        font-size: 16px;
        color: #000000;
    }

    .t2 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
        margin-left: 12px;
    }
}

.useraccbox {
    .useraccedit {
        display: flex;
        justify-content: flex-end;
        margin-bottom: 15px;

        img {
            width: 16px;
            height: 16px;
            margin-left: 20px;
            cursor: pointer;
        }
    }

    .useraccicon {
        border: 1px solid #D4D9D7;
        height: 116px;
        border-radius: 4px;
        padding-top: 25px;
        box-sizing: border-box;

        img {
            width: 32px;
            display: block;
            margin: 0 auto;
        }

        span {
            font-weight: 500;
            font-size: 14px;
            color: #7E7E7E;
            line-height: 40px;
            display: block;
            text-align: center;
        }
    }

    .useraccinfo {
        background: #FFFFFF;
        border-radius: 4px;
        border: 1px solid #F56D1C;
        padding: 12px;
        box-sizing: border-box;

        div {
            display: flex;
            align-items: center;

            .t1 {
                font-weight: 500;
                font-size: 14px;
                color: #7E7E7E;
                line-height: 30px;
                white-space: nowrap;
                width: 90px;
            }

            .t2 {
                font-weight: 500;
                font-size: 14px;
                color: #333333;
                line-height: 30px;
                overflow: hidden; //超出的文本隐藏
                text-overflow: ellipsis; //溢出用省略号显示
                white-space: nowrap;
            }

            .t3 {
                width: 48px;
                height: 19px;
                background: #F5F5F5;
                border-radius: 2px;
                font-weight: 500;
                font-size: 14px;
                color: #F56D1C;
                text-align: center;
            }
        }
    }
}

.companbox {
    padding: 0px 20px;

    .chaillist {
        margin-top: 20px;
        padding-bottom: 20px;

        div {
            display: flex;
            align-items: center;

            strong {
                font-weight: 500;
                font-size: 14px;
                color: #7E7E7E;
                white-space: nowrap;
            }

            span {
                font-weight: 500;
                font-size: 14px;
                color: #333333;

                overflow: hidden; //超出的文本隐藏
                text-overflow: ellipsis; //溢出用省略号显示
                white-space: nowrap; // 默认不换行；
            }

            img {
                width: 12px;
                margin-left: 5px;
                cursor: pointer;
            }
        }

    }

    .chaillistimg {
        display: flex;
        align-items: flex-end;
        padding-bottom: 20px;

        img {
            height: 90px;
        }

        span {
            font-weight: 500;
            font-size: 12px;
            color: #7E7E7E;
            line-height: 18px;
            margin-left: 5px;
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



.diatitle{
    width: 100%;
    height: 60px;
    display: flex;
    background: #F5F5F5;
border: 1px solid #F1F1F1;
align-items: center;
padding:0px 16px;
box-sizing: border-box;
    .t1{
        font-weight: 600;
font-size: 16px;
color: #333333;
    }
    .t2{
        margin-left: 13px;
        font-weight: 500;
font-size: 14px;
color: #F56D1C;
    }
    img{
        margin-left: auto;
        width: 12px;
        cursor: pointer;
    }
}
.infolist{
    width: 477px;
    background: #FFFFFF;
    border-radius: 4px;
    padding: 10px 17px;
    margin-left: 16px;
    margin-top: 13px;
    box-sizing: border-box;
    border: 1px solid #F1F1F1;
        .selecttype{
            width: 100%;
            display: flex;
            margin-bottom: 10px;
            // height: 40px;
            align-items: center;
            .infoleft{
                width: 114px;
                display: flex;
                align-items: center;
                img{
                    width: 14px;
                    height: 14px;
                }
                span{
                    font-weight: 500;
                    font-size: 14px;
                    margin-left: 5px;
                    color: #7E7E7E;
                }
            }
            .inforight{
                flex: 1;
                .infotx{
                    font-weight: 500;
                    font-size: 12px;
                    color: #7E7E7E;
                    line-height: 26px;
                }
                .pricesty{
                    font-weight: 500;
                    font-size: 14px;
                    color: #333333;
                    line-height: 26px;
                }
            }
        }
    }
    .infobankname{
        width: 477px;
        // height: 64px;
        background: #F5F5F5;
        border-radius: 4px;
        margin: 8px 16px;
        padding: 8px 0px;
        border: 1px solid #F1F1F1;
        span{
            font-weight: 500;
            font-size: 14px;
            padding-left: 17px;
            display: block;
            color: #7E7E7E;
            line-height: 29px;
        }
    }
    .banknamebg{
        display: flex;
        justify-content: flex-end;
        padding-right: 17px;
        span{
            font-weight: 500;
font-size: 12px;
color: #7E7E7E;
        }
        .t1{
            color: #F56D1C;
            cursor: pointer;
        }
    }
    .btn{
        padding-top: 20px;
        display: flex;
        justify-content: flex-end;
        padding-right: 17px;
    }
</style>