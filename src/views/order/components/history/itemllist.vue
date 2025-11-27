<template>
    <div class="content1" :class="styletype == 2 ? 'bgcolor2' : 'bgcolor1'">
        <span class="t1">{{title}}</span>
        <span class="t2">{{num ||'-'}}</span>
        <div class="t3">
            <span>较{{timeType==1?'昨日':timeType==2?'前天':timeType==3?'上周':timeType==4?'上月':'昨日'}}同时段</span>
            <span v-if="ratio === 0">持平</span>
            <span class="t4" v-else-if="ratio > 0">+{{ratio}}</span>
            <span class="t5" v-else-if="ratio<0">{{ratio}}</span>
            <span v-else>-</span>
        </div>
    </div>
</template>

<script>

export default {
    name: 'itemllist',
    data() {
        return {

        }
    },
    props: {
        styletype: {
            type: String,
            default: '1'
        },
        timeType:{

        },
        title: {
            type: String,
        },
        
        num: {
            default: '-'
        },
        ratio: {
        }
    },
    computed: {

    },
    mounted() {
    },
    methods: {
    }
}
</script>

<style lang="scss" scoped>
.content1 {
    width: 100%;
    height: 120px;
    border-radius: 4px;
    box-sizing: border-box;
    border: 1px solid #D4D9D7;
    padding: 16px;
    .t1 {
        font-weight: 500;
        font-size: 14px;
        display: block;
        color: #333333;
        line-height: 26px;
    }

    .t2 {
        font-weight: 500;
        font-size: 16px;
        color: #333333;
        display: block;
        line-height: 38px;
    }

    .t3 {
        font-weight: 500;
        font-size: 12px;
        color: #8D8F92;
        display: block;
        line-height: 26px;
        span{
            margin-right: 10px;
        }
        .t4 {
            color: #03BF8F;
        }

        .t5 {
            color: #F56D1C;
        }
    }
}

.bgcolor2 {
    background: linear-gradient(0deg, #FFFFFF, #FFF9F7);
}

.bgcolor1 {
    background: linear-gradient(0deg, #FFFFFF, #EFF6FE);
}
</style>