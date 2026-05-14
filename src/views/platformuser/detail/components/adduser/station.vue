<template>
    <div class="content">
        <!-- <div style="padding: 20px">
            <p>当前选中的行政区划编码为： {{ regionCodeList }}</p>
            
        </div> -->
        <el-row :gutter="10">
            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="boxstyle">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/usericon.png" alt="">
                        <span>基本信息</span>
                    </div>
                    <div>
                        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px"
                            class="demo-ruleForm">
                            <el-form-item label="登录账号" prop="userName">
                                <el-input v-model="ruleForm.userName" placeholder="请输入登录账号"></el-input>
                            </el-form-item>
                            <el-form-item label="登录密码" prop="password">
                                <el-input v-model="ruleForm.password" placeholder="请输入登录密码" type="password"></el-input>
                            </el-form-item>
                            <el-form-item label="确认密码" prop="confirmpassword">
                                <el-input v-model="ruleForm.confirmpassword" placeholder="请再次输入登录密码"
                                    type="password"></el-input>
                            </el-form-item>
                            <el-form-item label="运营商名称" prop="operatorName">
                                <el-input v-model="ruleForm.operatorName" placeholder="请输入运营商名称"></el-input>
                            </el-form-item>
                            <el-form-item label="归属地区" prop="address">
                                <el-cascader v-model="ruleForm.address" :props="props"
                                    style="width: 100%;"></el-cascader>
                            </el-form-item>
                            <el-form-item label="联系人" prop="contacts">
                                <el-input v-model="ruleForm.contacts" placeholder="请输入联系人姓名"></el-input>
                            </el-form-item>
                            <el-form-item label="联系电话" prop="phone">
                                <el-input v-model="ruleForm.phone" placeholder="请输入联系人电话"></el-input>
                            </el-form-item>
                            <el-form-item label="加盟属性" prop="merchantType">
                                <el-radio-group v-model="ruleForm.merchantType">
                                    <el-radio :label="5100" :value="5100">加盟</el-radio>
                                    <el-radio :label="5200" :value="5200">自营</el-radio>
                                    <!-- <el-radio label="联营" value="3"></el-radio> -->
                                </el-radio-group>
                            </el-form-item>
                            <el-form-item label="抽佣比例" prop="commissionRate">
                                <el-input v-model="ruleForm.commissionRate" placeholder="请输入抽佣比例">
                                    <template slot="append">%</template>
                                </el-input>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="boxstyle" style="height: 586px;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/order/useradd000.png" alt="">
                        <span>商户信息</span>
                    </div>

                    <div>
                        <el-form :model="rulesinfoForm" :rules="rulesinfo" ref="rulesinfoForm" label-width="140px"
                            class="demo-ruleForm">

                            <el-form-item label="归属地区" prop="companyAdd">
                                <el-cascader v-model="rulesinfoForm.companyAdd" :props="props"
                                    style="width: 100%;"></el-cascader>
                            </el-form-item>
                            <el-form-item label="详细地址" prop="companyAddress">
                                <el-input v-model="rulesinfoForm.companyAddress" type="textarea"
                                    placeholder="请输入公司详情地址"></el-input>
                            </el-form-item>
                            <el-form-item label="统一社会信用代码" prop="creditCode">
                                <el-input v-model="rulesinfoForm.creditCode" placeholder="请输入统一社会信用代码"></el-input>
                            </el-form-item>
                            <!-- prop="businessLicense" -->
                            <el-form-item label="营业执照">
                                <div style="display: flex;">
                                    <div>
                                        <el-upload :headers="headers" ref="AvatarUpload" :action="uploadUrl" :limit="1"
                                            list-type="picture-card" :on-preview="handlePictureCardPreview1" :file-list="fileList1"
                                            :on-remove="handleRemove1" :on-progress="progressfun">
                                            <i class="el-icon-plus"></i>
                                        </el-upload>
                                        <!-- <el-dialog :visible.sync="dialogVisible1">
                                            <img width="100%" :src="rulesinfoForm.businessLicense" alt="">
                                        </el-dialog> -->
                                    </div>
                                    <div class="tipsbox">
                                        <span>温馨提示：</span>
                                        <span>只能上传jpg/jpeg/png文件，且不超过2M</span>
                                        <span style="color: #EF001E;">若为复印件需要加盖公章、若为电子营业执照直接上传即可</span>
                                    </div>
                                </div>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="boxstyle" style="height: 586px;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/order/useradd001.png" alt="">
                        <span>商户法人</span>
                    </div>

                    <div>
                        <el-form :model="rulesfrForm" :rules="rulesfr" ref="rulesfrForm" label-width="130px"
                            class="demo-ruleForm">

                            <el-form-item label="法人姓名" prop="legalName">
                                <el-input v-model="rulesfrForm.legalName" placeholder="请输入法人姓名"></el-input>
                            </el-form-item>
                            <el-form-item label="法人证件类型" prop="type">
                                <el-select v-model="rulesfrForm.type" placeholder="请选择法人证件类型" style="width: 100%;">
                                    <el-option label="身份证" value="1"></el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="法人身份证号" prop="card">
                                <el-input v-model="rulesfrForm.card" placeholder="请输入法人身份证号"></el-input>
                            </el-form-item>
                            <!-- prop="img" -->
                            <el-form-item label="法人身份证正背">
                                <div style="display: flex;">
                                    <el-upload :limit="2" list-type="picture-card" :headers="headers"
                                        :action="uploadUrl" :on-success="handleUploadSuccess" :file-list="fileList"
                                        :on-error="handleUploadError" :before-upload="handleBeforeUpload"
                                        :on-remove="handleRemove">
                                        <i class="el-icon-plus" v-if="fileList.length < 2"></i>
                                    </el-upload>
                                    <!-- <el-upload action="https://jsonplaceholder.typicode.com/posts/"
                                        :limit="1"
                                        list-type="picture-card" :on-preview="handlePictureCardPreview"
                                        :on-remove="handleRemove" style="margin-left: 5px;">
                                        <i class="el-icon-plus"></i>
                                    </el-upload> -->
                                    <!-- <el-dialog :visible.sync="dialogVisible">
                                        <img width="100%" :src="dialogImageUrl" alt="">
                                    </el-dialog>
                                    <el-dialog :visible.sync="dialogVisible">
                                        <img width="100%" :src="dialogImageUrl" alt="">
                                    </el-dialog> -->
                                </div>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </el-col>

            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="boxstyle" style="height: 586px;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/order/useradd002.png" alt="">
                        <span>商户法人</span>
                    </div>

                    <div>
                        <el-form :model="ruleskhForm" :rules="ruleskh" ref="ruleskhForm" label-width="140px"
                            class="demo-ruleForm">

                            <el-form-item label="企业对公收款户名" prop="corporatePaymentAccountName">
                                <el-input v-model="ruleskhForm.corporatePaymentAccountName"
                                    placeholder="请输入企业对公收款户名"></el-input>
                                <span style="font-size: 12px;color: #EF001E;">温馨提示：企业性质必须绑定对公账户，若绑定对私账户，将开户失败。</span>
                            </el-form-item>
                            <el-form-item label="开户行名称*" prop="bankName">
                                <el-input v-model="ruleskhForm.bankName" placeholder="请输入企业开户行名称*"></el-input>
                            </el-form-item>
                            <el-form-item label="开户行所在地" prop="bankAddress">
                                <el-cascader v-model="ruleskhForm.bankAddress" :props="props"
                                    style="width: 100%;"></el-cascader>
                            </el-form-item>
                            <el-form-item label="企业对公收款卡号" prop="bankCode">
                                <el-input v-model="ruleskhForm.bankCode" placeholder="请输入企业对公收款卡号"></el-input>
                                <span style="font-size: 12px;color: #EF001E;">户名需要跟平台商户名称以及营业执照名称一致，否则开户可能会失败</span>
                            </el-form-item>
                            <el-form-item>
                                <div style="display: flex;justify-content: flex-end;margin-top: 60px;">
                                    <el-button type="primary" @click="btnsubmitForm">立即创建</el-button>
                                    <el-button
                                        @click="resetForm('ruleForm'), resetForm('rulesinfoForm'), resetForm('rulesfrForm'), resetForm('ruleskhForm')">重置</el-button>
                                </div>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import axios from 'axios'
import { getToken } from "@/utils/auth"

import { franchiseadd, userfranchiseDetail } from "@/api/order/index"
export default {
    data() {
        let that = this
        return {
            uploadUrl: "https://operator.api.sxfczx.com/upload/uploadFile", // 上传的图片服务器地址
            headers: {
                Authorization: "Bearer " + getToken()
            },
            fileList1:[],
            franchisedata: {},
            showUploadBox: true,
            regionCodeList: [],
            props: {
                // 单选
                checkStrictly: false,
                // 懒加载
                lazy: true,
                lazyLoad(node, resolve) {
                    axios({
                        method: "get",
                        url: "https://restapi.amap.com/v3/config/district",
                        params: {
                            keywords: node.value || "",
                            subdistrict: 1,
                            key: "593c455ca7456d1e11e675a6da92fe9f"
                        }
                    }).then(res => {
                        const districts = res.data?.districts?.[0]?.districts || []
                        const nodes = districts.map(item => {
                            // 1. 不再只靠 hasChildren 判断，而是结合 level
                            // 2. 只有当 level 是 "district"（区/县） 或 "street"（街道）时，才视为叶子节点
                            const isLeaf = item.level === "district" || item.level === "street"
                            return {
                                // value: item.adcode,
                                value: item.name,
                                label: item.name,
                                leaf: isLeaf
                            }
                        })
                        resolve(nodes)
                    }).catch(() => {
                        resolve([])
                    })
                }
            },
            ruleForm: {
                userName: '',
                confirmpassword: '',
                password: '',
                operatorName: '',
                address: [],
                contacts: '',
                phone: '',
                merchantType: 5100,
                commissionRate: 30
            },
            fileList: [],
            dialogImageUrl: '',
            dialogVisible: false,
            dialogVisible1: false,
            rulesinfoForm: {
                companyAdd: [],
                companyAddress: '',
                creditCode: '',
                businessLicense: 'https://img.sxfczx.com/0/20250219/avatar.png'
            },
            rulesfrForm: {
                legalName: '',
                type: '1',
                card: '',
                legalCardStraight: 'https://img.sxfczx.com/0/20250219/avatar.png',
                legalCardReverse: 'https://img.sxfczx.com/0/20250219/avatar.png',
            },
            ruleskhForm: {
                corporatePaymentAccountName: '',
                bankName: '',
                bankAddress: [],
                bankCode: '',
            },
            ruleskh: {
                corporatePaymentAccountName: [
                    { required: true, message: '请输入企业对公收款户名', trigger: 'blur' },
                ],
                bankName: [
                    { required: true, message: '请输入开户行名称', trigger: 'change' }
                ],
                bankAddress: [
                    { required: true, message: '请输入开户行所在地', trigger: 'change' }
                ],
                bankCode: [
                    { required: true, message: '请输入企业对公收款卡号', trigger: 'change' }
                ],
            },
            rulesfr: {
                legalName: [
                    { required: true, message: '请输入法人姓名', trigger: 'blur' },
                ],
                type: [
                    { required: true, message: '请选择法人证件类型', trigger: 'change' }
                ],
                card: [
                    { required: true, message: '请输入证件号', trigger: 'change' }
                ],
                img: [
                    { required: true, message: '请上传法人证件照片', trigger: 'change' }
                ],
            },
            rules: {
                userName: [
                    { required: true, message: '请输入登录账号', trigger: 'blur' },
                    // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
                ],
                password: [
                    { required: true, message: '请输入登录密码', trigger: 'blur' },
                    { min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur' }
                ],
                confirmpassword: [
                    { required: true, message: '请再次输入登录密码', trigger: 'blur' },
                    {
                        validator: (rule, value, callback) => {
                            if (value !== this.ruleForm.password) {
                                callback(new Error('两次输入密码不一致'))
                            } else {
                                callback()
                            }
                        },
                        trigger: 'blur'
                    }
                ],
                operatorName: [
                    { required: true, message: '请输入运营商名称', trigger: 'blur' },
                ],
                address: [
                    { required: true, message: '请选择归属地区', trigger: 'change' }
                ],
                contacts: [
                    { required: true, message: '请输入联系人姓名', trigger: 'blur' },
                ],
                phone: [
                    { required: true, message: '请输入联系人电话', trigger: 'blur' },
                ],
                merchantType: [
                    { required: true, message: '请选择加盟属性', trigger: 'blur' },
                ],
                commissionRate: [
                    { required: true, message: '请输入抽佣比例', trigger: 'blur' },
                    { type: 'number', min: 10, max: 100, message: '抽佣比例必须在 10 ~ 100 之间', trigger: 'blur' }
                ],
            },
            rulesinfo: {
                companyAdd: [
                    { required: true, message: '请选择公司地区', trigger: 'blur' },
                ],
                companyAddress: [
                    { required: true, message: '请输入公司详细地址', trigger: 'blur' },
                ],
                creditCode: [
                    { required: true, message: '请输入公司统一社会信用代码', trigger: 'blur' },
                ],
                businessLicense: [
                    { required: true, message: '请上传公司营业执照', trigger: 'blur' },
                ],
            }
        }
    },
    mounted() {
        console.log()
        if (this.$route.query.id) {
            this.merchantId = this.$route.query.id
            this.getuserfranchiseDetailfun(this.merchantId)
        }
    },
    methods: {
        //获取用户详情
        getuserfranchiseDetailfun(id) {
            userfranchiseDetail({ Id: id }).then(res => {
                this.franchisedata = res.data
                this.ruleForm = {
                    userName: res.data.userName,
                    password: res.data.password,
                    confirmpassword: res.data.password,
                    operatorName: res.data.operatorName,
                    address: res.data.address?res.data.address.split('-'):[],
                    contacts: res.data.contacts,
                    phone: res.data.phone,
                    merchantType: res.data.merchantType,
                    commissionRate: res.data.commissionRate,
                }
                this.rulesinfoForm = {
                    companyAdd: res.data.companyAdd?res.data.companyAdd.split('-'):[],
                    companyAddress: res.data.companyAddress,
                    creditCode: res.data.creditCode,
                    businessLicense: res.data.businessLicense,                    
                }
                this.rulesfrForm = {
                    legalName: res.data.legalName,
                    type: res.data.type.toString(),
                    card: res.data.card,
                    legalCardStraight: res.data.legalCardStraight,
                    legalCardReverse: res.data.legalCardReverse,
                }
                this.ruleskhForm = {
                    corporatePaymentAccountName: res.data.corporatePaymentAccountName,
                    bankName: res.data.bankName,
                    bankCode: res.data.bankCode,
                    bankAddress: res.data.bankAddress?res.data.bankAddress.split('-'):[],
                }
            }).catch((err) => {
                console.log(err)
            })
        },
        async btnsubmitForm() {
            let that = this
            try {
                // 重点：同时校验多个表单
                await Promise.all([
                    that.$refs.ruleForm.validate(),
                    that.$refs.rulesinfoForm.validate(),
                    that.$refs.rulesfrForm.validate(),
                    that.$refs.ruleskhForm.validate()
                ])

                // 所有表单校验通过！
                console.log('✅ 全部校验通过')
                console.log({ ...that.ruleForm, ...that.rulesinfoForm, ...that.rulesfrForm, ...that.ruleskhForm })
                that.franchiseaddFun()
                // 这里写提交接口
            } catch (error) {
                // 任意一个表单不通过
                console.log('❌ 有表单校验失败')
            }
        },
        franchiseaddFun() {
            let addquery = { ...this.franchisedata,...this.ruleForm, ...this.rulesinfoForm, ...this.rulesfrForm, ...this.ruleskhForm }
            addquery.address = addquery.address.join('-')
            addquery.bankAddress = addquery.bankAddress.join('-')
            addquery.companyAdd = addquery.companyAdd.join('-')
            // addquery.name = addquery.operatorName
            franchiseadd(addquery).then(res => {
                console.log(res)
                if (res.code == 200) {
                    this.$message({
                        message: '恭喜你，商户添加成功',
                        type: 'success'
                    });
                    this.resetForm('ruleForm')
                    this.resetForm('rulesinfoForm')
                    this.resetForm('rulesfrForm')
                    this.resetForm('ruleskhForm')
                    this.$router.push({ path: '/platformusers/commercial' })
                } else {
                    this.$message.error(res.msg);
                }
            }).catch((err) => {
                console.log(err)
            })
        },
        submitForm(formName) {
            let that = this
            this.$refs[formName].validate((valid) => {
                if (valid) {
                    console.log('success submit!!');
                    return true
                } else {
                    console.log('error submit!!');
                    return false;
                }
            });
        },
        progressfun() {
            this.$refs.AvatarUpload.$children[1].$el.style.display = 'none'
        },
        handleExceed(files, fileList) {
            this.$message.warning(`最多只能上传 2 个文件`);
        },
        //上传成功
        handleSuccess(res, file) {
            this.showUploadBox = false
        },
        handleRemove1(file, fileList) {
            console.log(file, fileList);
        },
        handlePictureCardPreview1(file) {
            this.rulesinfoForm.businessLicense = file.url;
            this.dialogVisible1 = true;
        },
        handlePictureCardPreview(file) {
            this.dialogImageUrl = file.url;
            this.dialogVisible = true;
        },
        resetForm(formName) {
            this.$refs[formName].resetFields();
        },
        //图片上传

        handleUploadSuccess(res, file, fileList) {

            this.fileList = fileList
            // 如果上传成功
            if (res.code == 200) {
                // this.fullName = [...this.fullName,res.data.fullName]
            } else {
                this.$message.error("图片上传失败")
            }
        },
        handleRemove(file, fileList) {
            this.fileList = fileList

        },
        handleUploadError(err, file, fileList) {
            this.fileList = fileList
            this.$message.error("图片上传失败")
        },
        // 上传前校检格式和大小
        handleBeforeUpload(file) {
            if (this.fileSize) {
                const isLt = file.size / 1024 / 1024 < 10
                if (!isLt) {
                    this.$message.error(`上传文件大小不能超过10MB!`)
                    return false
                }
            }
            return true
        },
    }
}
</script>
<style lang="scss" scoped>
.content {
    background: #f5f5f5;
}

.boxstyle {
    padding: 0px 15px 15px 20px;
    box-sizing: border-box;
    background: #ffffff;
    margin-bottom: 10px;
}

.tipsbox {
    padding-left: 16px;

    span {
        display: block;
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
    }
}

.usertitle {
    height: 49px;
    display: flex;
    align-items: center;

    img {
        width: 17px;
    }

    span {
        display: block;
        font-weight: 600;
        font-size: 14px;
        margin-left: 8px;
        color: #333333;
    }
}
</style>