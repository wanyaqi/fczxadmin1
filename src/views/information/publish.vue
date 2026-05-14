<template>
    <div class="publishbox">
        <div class="typeselect">
            <el-radio-group v-model="radio">
                <el-radio :label="1">发文章</el-radio>
                <el-radio :label="2">发动态</el-radio>
                <el-radio :label="3">发问答</el-radio>
                <el-radio :label="4">发视频</el-radio>
            </el-radio-group>

        </div>
        <div class="editopbox">
            <div style="margin-bottom: 10px;">
                <el-input type="textarea" :rows="2" placeholder="请输入内容" v-model="textarea"> </el-input>
            </div>
            <div style="border: 1px solid #ccc;">
                <Toolbar style="border-bottom: 1px solid #ccc" :editor="editor" :default-config="toolbarConfig"
                    mode="default" />
                <Editor v-model="html" style="height: 480px; overflow-y: hidden;" :default-config="editorConfig"
                    mode="default" @onCreated="onCreated" />
            </div>
            <div class="topic" style="border-bottom: 0px;">
                <el-tag v-for="tag in tags" :key="tag.name" style="margin-right: 10px;" closable :type="tag.type">
                    {{ tag.name }}
                </el-tag>
            </div>
            <div class="topic">
                <el-upload action="https://jsonplaceholder.typicode.com/posts/" list-type="picture-card"
                    :on-preview="handlePictureCardPreview" :on-remove="handleRemove">
                    <i class="el-icon-plus"></i>
                </el-upload>
                <el-dialog :visible.sync="dialogVisible">
                    <img width="100%" :src="dialogImageUrl" alt="">
                </el-dialog>
            </div>
            <div class="topic">
                <span @click="addtopic = true">#话题</span>
            </div>
            <div class="articeinfo">
                <div class="btnlist">
                    <span class="t3">添加封面</span>
                    <div class="t4">
                        <el-upload class="avatar-uploader" action="https://operator.api.sxfczx.com/upload/uploadFile"
                            :headers="headers" :show-file-list="false" :on-success="handleAvatarSuccess"
                            :before-upload="beforeAvatarUpload">
                            <img v-if="imageUrl" :src="imageUrl" class="avatar">
                            <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                        </el-upload>
                        <span class="t5">建议尺寸750X750 格式支持JPEG、PNG</span>
                    </div>
                </div>
                <div class="btnlist">
                    <span class="t3">所属栏目</span>
                    <div class="t4">
                        <el-radio-group v-model="radio1">
                            <el-radio :label="1" style="margin-bottom:10px;">首页推荐</el-radio>
                            <el-radio :label="2" style="margin-bottom:10px;">广场文章</el-radio>
                            <el-radio :label="3" style="margin-bottom:10px;">转载资讯</el-radio>
                            <el-radio :label="4" style="margin-bottom:10px;">蜂潮News</el-radio>
                            <el-radio :label="5" style="margin-bottom:10px;">行业前沿</el-radio>
                            <el-radio :label="6" style="margin-bottom:10px;">蜂潮联盟</el-radio>
                            <el-radio :label="7" style="margin-bottom:10px;">蜂潮订阅</el-radio>
                            <el-radio :label="8" style="margin-bottom:10px;">玩转社区</el-radio>
                            <el-radio :label="9" style="margin-bottom:10px;">使用秘籍</el-radio>
                            <el-radio :label="10" style="margin-bottom:10px;">盟友故事</el-radio>
                        </el-radio-group>
                    </div>
                </div>
            </div>
        </div>
        <el-dialog title="添加话题" :visible.sync="addtopic" width="400px">
            <div style="width: 100%;height: 200px;">
                <span style="color: red;margin-bottom: 20px;display: block;">输入话题后按回车添加新标签</span>
                <el-select style="width: 100%;" v-model="value" multiple filterable allow-create default-first-option placeholder="请选择话题(可搜索)">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            </div>
            <span slot="footer" class="dialog-footer">
                <el-button @click="addtopic = false">取 消</el-button>
                <el-button type="primary" @click="addtopic = false">确 定</el-button>
            </span>
        </el-dialog>

        <div class="fixedbottom">
            <!-- <span>正文字数：</span>
            <span>0/1600</span> -->
            <div>
                <el-button>发表</el-button>
                <el-button type="primary">预览并发布</el-button>
            </div>
        </div>
    </div>
</template>

<script>

import { patronstatistics, stationList, monthchannel, monthchannelsort, patronsex, patronage, patronsystem } from "@/api/order/index"
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import { getToken } from "@/utils/auth"
import '@wangeditor/editor/dist/css/style.css'
export default {
    name: "Index",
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

<style scoped lang="scss">
.publishbox {
    padding-bottom: 70px;
    position: relative;
}

.fixedbottom {
    position: fixed;
    bottom: 50px;
    z-index: 1000;
    right: 30px;
    // padding: 0px 20px;
    // display: flex;
    // align-items: center;
    // .t3{
    //     font-size: 16px;
    //     color: #333333;
    // }
}

.typeselect {
    padding: 20px;
    box-sizing: border-box;
}

.editopbox {
    padding: 0px 20px;
    box-sizing: border-box;
}

.topic {
    width: 100%;
    border-bottom: 1px solid rgb(204, 204, 204);
    padding: 15px 0px;
    cursor: pointer;

    span {
        color: #F56D1C;
    }
}

.articeinfo {}

.btnlist {
    display: flex;
    padding-top: 30px;

    .t3 {
        width: 80px;
        font-weight: 500;
        font-size: 16px;
        color: #333333;
    }

    .t4 {
        flex: 1;
    }

    .t5 {
        font-weight: 500;
        margin-top: 10px;
        font-size: 16px;
        color: #7E7E7E;
        line-height: 16px;
        display: block;
    }
}

::v-deep .avatar-uploader .el-upload {
    border: 1px dashed rgb(204, 204, 204);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
}

.avatar-uploader .el-upload:hover {
    border-color: #409EFF;
}

.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    line-height: 178px;
    text-align: center;
}

.avatar {
    width: 178px;
    height: 178px;
    display: block;
}
::v-deep .publishbox .el-dialog__body{
    padding-top: 0px !important;
}
</style>