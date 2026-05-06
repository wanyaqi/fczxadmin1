<template>
    <div class="content">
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
                            <el-form-item label="登录账号" prop="name">
                                <el-input v-model="ruleForm.name" placeholder="请输入登录账号"></el-input>
                            </el-form-item>
                            <el-form-item label="登录密码" prop="password">
                                <el-input v-model="ruleForm.password" placeholder="请输入登录密码" type="password"></el-input>
                            </el-form-item>
                            <el-form-item label="确认密码" prop="confirmpassword">
                                <el-input v-model="ruleForm.confirmpassword" placeholder="请再次输入登录密码"
                                    type="password"></el-input>
                            </el-form-item>
                            <el-form-item label="店铺名称" prop="operator">
                                <el-input v-model="ruleForm.operator" placeholder="请输入运营商名称"></el-input>
                            </el-form-item>
                            <el-form-item label="归属地区" prop="region">
                                <el-select v-model="ruleForm.region" placeholder="请选择归属地区" style="width: 100%;">
                                    <el-option label="区域一" value="shanghai"></el-option>
                                    <el-option label="区域二" value="beijing"></el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="联系人" prop="username">
                                <el-input v-model="ruleForm.username" placeholder="请输入联系人姓名"></el-input>
                            </el-form-item>
                            <el-form-item label="联系电话" prop="telephone">
                                <el-input v-model="ruleForm.telephone" placeholder="请输入联系人电话"></el-input>
                            </el-form-item>
                            <el-form-item label="加盟属性*" prop="resource">
                                <el-radio-group v-model="ruleForm.resource">
                                    <el-radio label="加盟" value="1"></el-radio>
                                    <el-radio label="自营" value="2"></el-radio>
                                    <el-radio label="联营" value="3"></el-radio>
                                </el-radio-group>
                            </el-form-item>
                            <el-form-item label="抽佣比例" prop="brokerage">
                                <el-input v-model="ruleForm.brokerage" placeholder="请输入抽佣比例">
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
                        <el-form :model="rulesinfoForm" :rules="rulesinfo" ref="rulesinfoForm" label-width="100px"
                            class="demo-ruleForm">
                            <el-form-item label="主营类别" prop="region">
                                <el-select v-model="rulesinfoForm.region" placeholder="请选择公司地区" style="width: 100%;">
                                    <el-option label="区域一" value="shanghai"></el-option>
                                    <el-option label="区域二" value="beijing"></el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="详细地址" prop="address">
                                <el-input v-model="rulesinfoForm.address" type="textarea"
                                    placeholder="请输入公司详情地址"></el-input>
                            </el-form-item>
                            <el-form-item label="地图定位" prop="creditcode">
                                <el-input v-model="rulesinfoForm.creditcode" placeholder="请输入地图定位">
                                    <el-button class="input-append-button" slot="append"
                                        @click.native="handAddress">选择位置</el-button>
                                </el-input>
                            </el-form-item>
                            <div style="display: flex;">
                                <el-form-item label="经度" prop="longitude" style="width: 50%;" label-width="100px">
                                    <el-input v-model="rulesinfoForm.longitude" placeholder="请输入经度"></el-input>
                                </el-form-item>
                                <el-form-item label="纬度" prop="latitude" style="width: 50%;" label-width="80px">
                                    <el-input v-model="rulesinfoForm.latitude" placeholder="请输入纬度"></el-input>
                                </el-form-item>
                            </div>
                        </el-form>
                    </div>
                </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="boxstyle" style="min-height: 770px;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/order/useradd001.png" alt="">
                        <span>店铺信息</span>
                    </div>

                    <div>
                        <el-form :model="rulesfrForm" :rules="rulesfr" ref="rulesfrForm" label-width="130px"
                            class="demo-ruleForm">
                            <el-form-item label="门店logo" prop="img">
                                <div>
                                    <el-upload action="https://jsonplaceholder.typicode.com/posts/"
                                        list-type="picture-card" :on-preview="handlePictureCardPreview"
                                        :on-remove="handleRemove">
                                        <i class="el-icon-plus"></i>
                                    </el-upload>
                                    <el-dialog :visible.sync="dialogVisible">
                                        <img width="100%" :src="dialogImageUrl" alt="">
                                    </el-dialog>
                                </div>
                            </el-form-item>
                            <el-form-item label="店铺简介" prop="detail">
                                <el-input v-model="rulesfrForm.detail" placeholder="请输入店铺简介" type="textarea"></el-input>
                            </el-form-item>
                            <el-form-item label="法人姓名" prop="name">
                                <el-input v-model="rulesfrForm.name" placeholder="请输入法人姓名"></el-input>
                            </el-form-item>
                            <el-form-item label="法人身份证号" prop="code">
                                <el-input v-model="rulesfrForm.code" placeholder="请输入法人身份证号"></el-input>
                            </el-form-item>
                            <el-form-item label="法人证件类型" prop="type">
                                <el-select v-model="ruleskhForm.type" placeholder="请选择法人证件类型" style="width: 100%;">
                                    <el-option label="身份证" value="shanghai"></el-option>
                                    <el-option label="护照" value="beijing"></el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="法人身份证正背" prop="img">
                                <div>
                                    <el-upload action="https://jsonplaceholder.typicode.com/posts/"
                                        list-type="picture-card" :on-preview="handlePictureCardPreview"
                                        :on-remove="handleRemove">
                                        <i class="el-icon-plus"></i>
                                    </el-upload>
                                    <el-dialog :visible.sync="dialogVisible">
                                        <img width="100%" :src="dialogImageUrl" alt="">
                                    </el-dialog>
                                </div>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </el-col>

            <el-col :xs="24" :sm="24" :md="24" :lg="12" :xl="12">
                <div class="boxstyle" style="height: 770px;">
                    <div class="usertitle">
                        <img src="../../../../../assets/images/order/useradd002.png" alt="">
                        <span>商户账号</span>
                    </div>

                    <div>
                        <el-form :model="ruleskhForm" :rules="ruleskh" ref="ruleskhForm" label-width="140px"
                            class="demo-ruleForm">
                            <el-form-item label="营业执照" prop="img">
                                <div>
                                    <el-upload action="https://jsonplaceholder.typicode.com/posts/"
                                        list-type="picture-card" :on-preview="handlePictureCardPreview"
                                        :on-remove="handleRemove">
                                        <i class="el-icon-plus"></i>
                                    </el-upload>
                                    <el-dialog :visible.sync="dialogVisible">
                                        <img width="100%" :src="dialogImageUrl" alt="">
                                    </el-dialog>
                                </div>
                            </el-form-item>
                            <el-form-item label="运营商名称" prop="name">
                                <el-input v-model="ruleskhForm.name" placeholder="请输入运营商名称"></el-input>
                            </el-form-item>
                            <el-form-item label="统一社会信用代码" prop="code">
                                <el-input v-model="ruleskhForm.code" placeholder="请输入统一社会信用代码"></el-input>
                            </el-form-item>
                            <el-form-item label="企业对公收款户名" prop="account">
                                <el-input v-model="ruleskhForm.account" placeholder="请输入企业对公收款户名"></el-input>
                                <span style="font-size: 12px;color: #EF001E;">温馨提示：企业性质必须绑定对公账户，若绑定对私账户，将开户失败。</span>
                            </el-form-item>
                            <el-form-item label="开户行名称*" prop="bank">
                                <el-input v-model="ruleskhForm.bank" placeholder="请输入企业开户行名称*"></el-input>
                            </el-form-item>
                            <el-form-item label="开户行所在地" prop="region">
                                <el-select v-model="ruleskhForm.region" placeholder="请选择开户行所在地" style="width: 100%;">
                                    <el-option label="区域一" value="shanghai"></el-option>
                                    <el-option label="区域二" value="beijing"></el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="企业对公收款卡号" prop="card">
                                <el-input v-model="ruleskhForm.card" placeholder="请输入企业对公收款卡号"></el-input>
                                <span style="font-size: 12px;color: #EF001E;">户名需要跟平台商户名称以及营业执照名称一致，否则开户可能会失败</span>
                            </el-form-item>
                            <el-form-item>
                                <div style="display: flex;justify-content: flex-end;margin-top: 60px;">
                                    <el-button type="primary"
                                        @click="submitForm('ruleForm'), submitForm('rulesinfoForm'), submitForm('rulesfrForm'), submitForm('ruleskhForm')">立即创建</el-button>
                                    <el-button @click="resetForm('ruleForm')">重置</el-button>
                                </div>
                            </el-form-item>
                        </el-form>
                    </div>
                </div>
            </el-col>
        </el-row>
        <Amap v-if="showAmapDialog" :visible.sync="showAmapDialog" :defaultMarker="defaultMarker"
            @onMarker="onMarker" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            ruleForm: {
                name: '',
                confirmpassword: '',
                password: '',
                operator: '',
                region: '',
                username: '',
                telephone: '',
                resource: '',
                brokerage: 30
            },
            dialogForm: {
                address: '',
                latitude: '',
                longitude: '',
            },
            showAmapDialog: false,
            defaultMarker: null,
            dialogImageUrl: '',
            dialogVisible: false,
            rulesinfoForm: {
                address: '',
                region: '',
                creditcode: '',
                license: '',
                longitude: '',
                latitude: '',
            },
            rulesfrForm: {
                name: '',
                type: '',
                code: '',
                img: '',
                img1: '',
                detail: '',
            },
            ruleskhForm: {
                account: '',
                bank: '',
                region: '',
                card: '',
                name: '',
                code: '',

            },
            ruleskh: {
                account: [
                    { required: true, message: '请输入企业对公收款户名', trigger: 'blur' },
                ],
                bank: [
                    { required: true, message: '请输入开户行名称', trigger: 'change' }
                ],
                region: [
                    { required: true, message: '请输入开户行所在地', trigger: 'change' }
                ],
                card: [
                    { required: true, message: '请输入企业对公收款卡号', trigger: 'change' }
                ],
                name: [
                    { required: true, message: '请输入运营商名称', trigger: 'change' }
                ],
                code: [
                    { required: true, message: '请输入统一社会信用代码', trigger: 'change' }
                ],
            },
            rulesfr: {
                name: [
                    { required: true, message: '请输入法人姓名', trigger: 'blur' },
                ],
                detail: [
                    { required: true, message: '请输入店铺简介', trigger: 'blur' },
                ],
                type: [
                    { required: true, message: '请选择法人证件类型', trigger: 'change' }
                ],
                code: [
                    { required: true, message: '请输入证件号', trigger: 'change' }
                ],
                img: [
                    { required: true, message: '请上传法人证件照片', trigger: 'change' }
                ],
            },
            rules: {
                name: [
                    { required: true, message: '请输入登录账号', trigger: 'blur' },
                    // { min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur' }
                ],
                password: [
                    { required: true, message: '请输入登录密码', trigger: 'blur' },
                ],
                confirmpassword: [
                    { required: true, message: '请再次输入登录密码', trigger: 'blur' },
                ],
                operator: [
                    { required: true, message: '请输入运营商名称', trigger: 'blur' },
                ],
                region: [
                    { required: true, message: '请选择归属地区', trigger: 'change' }
                ],
                username: [
                    { required: true, message: '请输入联系人姓名', trigger: 'blur' },
                ],
                telephone: [
                    { required: true, message: '请输入联系人电话', trigger: 'blur' },
                ],
                brokerage: [
                    { required: true, message: '请输入抽佣比例', trigger: 'blur' },
                    { type: 'number', min: 10, max: 100, message: '抽佣比例必须在 10 ~ 100 之间', trigger: 'blur' }
                ],
            },
            rulesinfo: {
                address: [
                    { required: true, message: '请输入公司详细地址', trigger: 'blur' },
                ],
                region: [
                    { required: true, message: '请输入公司地区', trigger: 'blur' },
                ],
                creditcode: [
                    { required: true, message: '请输入公司统一社会信用代码', trigger: 'blur' },
                ],
                license: [
                    { required: true, message: '请上传公司营业执照', trigger: 'blur' },
                ],
                longitude: [
                    { required: true, message: '请输入公司经度', trigger: 'blur' },
                ],
                latitude: [
                    { required: true, message: '请输入公司纬度', trigger: 'blur' },
                ],
            }
        }
    },
    methods: {
        submitForm(formName) {
            this.$refs[formName].validate((valid) => {
                if (valid) {
                    alert('submit!');
                } else {
                    console.log('error submit!!');
                    return false;
                }
            });
        },
        handleRemove(file, fileList) {
            console.log(file, fileList);
        },
        handlePictureCardPreview(file) {
            this.dialogImageUrl = file.url;
            this.dialogVisible = true;
        },
        resetForm(formName) {
            this.$refs[formName].resetFields();
        },
        handAddress() {
            // 判断是否已经选择了位置，已经选择了就回显位置
            let defaultMarker = null
            if (this.dialogForm.address && this.dialogForm.latitude && this.dialogForm.longitude) {
                defaultMarker = {
                    address: this.dialogForm.address,
                    location: {
                        lng: this.dialogForm.longitude,
                        lat: this.dialogForm.latitude,
                    },
                }
            }
            this.defaultMarker = defaultMarker
            this.showAmapDialog = true
        },

        // 地址回调
        onMarker(e) {
            this.dialogForm.address = e?.address ?? ''
            this.dialogForm.latitude = e?.location?.lat ?? ''
            this.dialogForm.longitude = e?.location?.lng ?? ''

            this.rulesinfoForm.creditcode = e?.address ?? ''
            this.rulesinfoForm.longitude = e?.location?.lng ?? ''
            this.rulesinfoForm.latitude = e?.location?.lat ?? ''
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