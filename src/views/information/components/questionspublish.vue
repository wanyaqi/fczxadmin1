<template>
    <div class="content">
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="userinfo">
            <div class="usertop">
                <img src="../../../assets/images/profile.jpg" alt="">
                <span class="t1">蜂潮智行-TK2D</span>
                <span class="t2">提问者 2026-01-12 15:46:32</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div class="contentm">
            <div class="artitle">
                <p>充电枪跳枪怎么办?  </p>
            </div>
            <div class="contentbox">
                <div>这里是内容</div>
            </div>
        </div>
        <div class="sendinfo">
            <div class="">
                <div style="border: 1px solid #ccc;">
                    <Toolbar style="border-bottom: 1px solid #ccc" :editor="editor" :default-config="toolbarConfig"
                        mode="default" />
                    <Editor v-model="html" style="height: 480px; overflow-y: hidden;" :default-config="editorConfig"
                        mode="default" @onCreated="onCreated" />
                </div>
            </div>
            <div style="display: flex;margin: 20px 0px;align-items: center;">
                <span style="margin-right: auto;display: block;"></span>
                <el-button type="primary">回复</el-button>
                <el-button>预览</el-button>
            </div>
        </div>
    </div>
</template>

<script>
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import { getToken } from "@/utils/auth"
import '@wangeditor/editor/dist/css/style.css'
export default {
    name: 'realorder',
    components: { Editor, Toolbar },
    data() {
        return {
            addtopic: false,
            
            dialogVisible:false,
            dialogImageUrl: '',
            options: [{
                value: 'HTML',
                label: 'HTML'
            }, {
                value: 'CSS',
                label: 'CSS'
            }, {
                value: 'JavaScript',
                label: 'JavaScript'
            }],
            value: [],
            imageUrl: null,
            tags: [
                { name: '标签一', type: '' },
                { name: '标签二', type: 'success' },
                { name: '标签三', type: 'info' },
                { name: '标签四', type: 'warning' },
                { name: '标签五', type: 'danger' }
            ],
            radio1: 1,
            headers: {
                Authorization: "Bearer " + getToken()
            },
            textarea: null,
            radio: 1,
            editor: null,
            html: '',
            toolbarConfig: {
                excludeKeys: ['fullScreen']
            },
            editorConfig: {
                placeholder: '请输入内容...',
                MENU_CONF: {
                    uploadImage: {
                        // 1. 你的图片上传接口地址（改成你后端的真实地址）
                        server: 'https://operator.api.sxfczx.com/upload/uploadFile',

                        // 2. 后端接收的文件字段名（前后端要一致）
                        fieldName: 'file',

                        // 3. 上传时附带的请求头（如token）
                        headers: {
                            Authorization: "Bearer " + getToken()
                        },

                        // 4. 上传成功后，把返回的url插入编辑器
                        customInsert(res, insertFn) {
                            // res 是后端返回的数据，根据你接口格式改
                            const url = res.data.fullName
                            insertFn(url) // 插入图片到编辑器
                        }
                    }
                }
            }
        }
    },
    mounted() {
    },
    methods: {
        onCreated(editor) {
            this.editor = editor
        },
        handleAvatarSuccess(res, file) {
            this.imageUrl = URL.createObjectURL(file.raw);

        },
        beforeAvatarUpload(file) {
            const isJPG = file.type === 'image/jpeg' || file.type === 'image/png';
            const isLt2M = file.size / 1024 / 1024 < 2;

            if (!isJPG) {
                this.$message.error('上传头像图片只能是 JPG 格式!');
            }
            if (!isLt2M) {
                this.$message.error('上传头像图片大小不能超过 2MB!');
            }
            return isJPG && isLt2M;
        },
        
    handleRemove(file, fileList) {
        console.log(file, fileList);
      },
      handlePictureCardPreview(file) {
        this.dialogImageUrl = file.url;
        this.dialogVisible = true;
      }
    },
    beforeDestroy() {
        if (this.editor) {
            this.editor.destroy()
        }
    },
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
    box-sizing: border-box;
}
.sendinfo{
    padding: 20px;
    box-sizing: border-box;
    background-color: #F5F5F5;
}
.userinfo {
    padding: 20px;
    overflow: hidden;
}
.huidastyle{
    font-size: 14px;
color: #333333;
font-weight: 500;
width: 34px;
text-align: center;
border-bottom: 2px solid #EC6615;
}

.usertop {
    display: flex;
    align-items: center;

    img {
        width: 40px;
        height: 40px;
        border-radius: 20px;
    }

    .t1 {
        font-weight: 500;
        font-size: 14px;
        color: #333333;
        margin: 0px 10px;
    }

    .t2 {
        font-weight: 500;
        font-size: 14px;
        color: #7E7E7E;
    }
}


.contentm {
    padding: 0px 20px 20px 20px;

    .artitle {
        border-bottom: 1px solid #CDCDCD;

        p {
            font-weight: 500;
            font-size: 14px;
            color: #000000;
        }
    }

    .contentbox {
        margin-top: 20px;

        div {
            font-weight: 500;
            font-size: 16px;
            color: #000000;
        }
    }

}
</style>