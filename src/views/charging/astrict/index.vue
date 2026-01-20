
<template>
    <div class="content">
        
        <div class="topflextitle">
            <div class="titlename">充电限制</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="padding: 20px;">
            <div class="inputbox">
            <span class="toptitle">充电限制功能开发需求</span>
            <div class="t1">
                <span class="t2">功能反馈</span>
                <span class="t3">功能被采纳者平台会奖励500元商城好物抵扣券</span>
            </div>
            <div class="t4">
                <span class="t5">Hi，请输入您对 <strong style="color: #F56D1C;">充电限制</strong> 的功能反馈或建议吧～</span>
            </div>
            <div class="t6">
                <el-input  type="textarea" v-model="form.feedback" :rows="6" placeholder="请输入您的功能反馈或建议"></el-input>
            </div>
            <div class="t4">
                <span class="t5">上传“其他平台此功能后台截图”，可以让<strong style="color: #F56D1C;">功能优先被发现</strong> 哦!</span>
                <span class="t3">最多可以上传5张截图</span>
            </div>
            <div class="uploadfile">
                <div>
                    <el-upload
                        class="upload-demo"
                        drag
                        :limit="5"
                        :headers="headers"
                        :action="uploadUrl"
                        :on-success="handleUploadSuccess"
                        :file-list="fileList"
                        :on-error="handleUploadError"
                        :before-upload="handleBeforeUpload"
                        :on-remove="handleRemove"
                        multiple>
                        <i class="el-icon-upload"></i>
                        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
                        <!-- <div class="el-upload__tip" slot="tip">只能上传jpg/png文件，且不超过500kb</div> -->
                    </el-upload>
                </div>
            </div>
            
            <div class="t4">
                <span class="t5">希望此功能还体现在页面位置</span>
            </div>
            <div class="sellist">
                <span :class="form.type == 1?'active':''" @click="form.type = 1">后台</span>
                <span :class="form.type == 2?'active':''" @click="form.type = 2">APP</span>
                <span :class="form.type == 3?'active':''" @click="form.type = 3">小程序</span>
                <span :class="form.type == 4?'active':''" @click="form.type = 4">充电页面</span>
            </div>
            
            <div class="t1">
                <span class="t2">联系电话</span>
                <span class="t3">方便我们更好的与您沟通需求</span>
            </div>
            <div style="max-width: 500px;margin-top: 15px;">

                <el-input  v-model="form.phone" placeholder="请输入联系电话"></el-input>
            </div>      
            <div style="display: flex;align-items: center;justify-content: center;margin-top: 40px;">
                
                <el-button type="primary" @click="getcharge_limitadd">提交</el-button>
            </div>      
        </div>
        </div>
    </div>
</template>

<script>
    
import { charge_limitadd } from "@/api/order/index"
import { getToken } from "@/utils/auth"
export default {
    name: 'astrict',
    components: {
    },
    data() {
        return {
            uploadUrl: process.env.VUE_APP_BASE_API + "/upload/uploadFile", // 上传的图片服务器地址
            headers: {
                Authorization: "Bearer " + getToken()
            },
            fileList:[],
            form:{
                feedback: '',
                phone:null,
                type:1,
                url:null
            }
        }
    },
    computed: {

    },
    mounted() {
    },
    methods: {
         // 上传前校检格式和大小
    handleBeforeUpload(file) {
    //   const type = ["image/jpeg", "image/jpg", "image/png", "image/svg"]
    //   const isJPG = type.includes(file.type)
    //   // 检验文件格式
    //   if (!isJPG) {
    //     this.$message.error(`图片格式错误!`)
    //     return false
    //   }
      // 校检文件大小
      if (this.fileSize) {
        const isLt = file.size / 1024 / 1024 < 10
        if (!isLt) {
          this.$message.error(`上传文件大小不能超过10MB!`)
          return false
        }
      }
      return true
    },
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
      console.log(file, fileList)
    },
    handleUploadError(err, file, fileList) {
        this.fileList = fileList
      this.$message.error("图片上传失败")
    },
        getcharge_limitadd() {
            if(!this.form.feedback){
                this.$message.error("请输入建议")
                return
            }
            let imglist = this.fileList.map(item => {
                let a= null
                if(item.response.code == 200){
                    a = item.response.data.fullName
                }
                return a
            })
            this.form.url = imglist.join(',')
            charge_limitadd(this.form).then(response => {
                if (response.code == 200) {
                    this.$message.success("提交成功")
                    this.$router.push({ path: '/index' })
                }
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}
.inputbox{
    width: 100%;
    max-width: 860px;
    background: #FAFAFA;
    border-radius: 4px;
    padding: 0px 30px;
    box-sizing: border-box;
    padding-bottom: 30px;
    .toptitle{
        width: 100%;
        font-weight: 500;
        font-size: 20px;
        color: #333333;
        line-height: 50px;
        text-align: center;
        display: block;
        border-bottom: 1px solid #D4D9D7;
    }
    .t1{
        display: flex;
        margin-top: 20px;
        align-items: flex-end;
        .t2{
            font-weight: 500;
            font-size: 16px;
            color: #000000;
        }
        .t3{
            margin-left: 8px;
            font-weight: 500;
            font-size: 12px;
            color: #8D8F92;
        }
    }
    .t4{
        display: flex;
        margin-top: 20px;
        margin-bottom: 20px;
        .t5{
            font-weight: 500;
font-size: 14px;
color: #000000;
        }
    }
    .t6{

    }
}
.uploadfile{
    display: flex;
    img{
        height: 180px;
        margin-left: 10px;
    }
}
.sellist{
    display: flex;
    span{
        display: block;
        height: 32px;
background: #FFFFFF;
border-radius: 4px;
padding: 0px 10px;
font-weight: 500;
font-size: 14px;
line-height: 32px;
cursor: pointer;
margin-right: 12px;
border: 1px solid #606266;
color: #606266;
    }
    .active{
        
border: 1px solid #F56D1C;
color: #F56D1C;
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