<template>
    <div class="opencz">
        <el-dialog title="提示" :visible.sync="showtopup" width="500px" :close-on-click-modal="false" :close-on-press-escape="false" :show-close="false"  top="30%">
           <div>
            <el-form ref="form" :model="form" label-width="80px">
                <el-form-item label="充值金额">
                    <el-input v-model="form.name"></el-input>
                </el-form-item>
                <el-form-item label="赠送金额">
                    <el-input v-model="form.name"></el-input>
                </el-form-item>
                <el-form-item label="充值方式">
                    <el-input v-model="form.name"></el-input>
                </el-form-item>
            </el-form>
           </div>
            <span slot="footer" class="dialog-footer">
                <el-button @click="showtopupfun">取 消</el-button>
                <el-button type="primary" @click="showtopupfun">确 定</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>

export default {
    name: 'realorder',
    data() {
        return {
            openshow: false,
            form: {
                name: '',
            }
        }
    },
    computed: {

    },
    props: {
        showtopup: {
            type: Boolean,
            default: false
        },
    },
    mounted() {


    },
    methods: {
        handleClose(done) {
            
        },
        showtopupfun() {
            this.$emit('showtopupfun', false)
        }
    }
}
</script>

<style lang="scss" scoped>

</style>