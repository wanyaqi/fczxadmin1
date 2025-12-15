<template>
    <div>
        <div class="echart" id="mychart7" :style="myChartStyle"></div>
        <span style="display: block;text-align: center;font-size: 14px;color: #333333;">电压（V）</span>
    </div>
</template>

<script>

import * as echarts from "echarts";
export default {
    name: 'realorder',
    data() {
        return {
            mychart3: {},
            myChartStyle: { float: "left", width: '100%', height: "400px" },
        };
    },
    props: {
        datatime:{
            type: Array,
            default: []
        },
        data1:{
            type: Array,
            default: []            
        },
        data2:{
            type: Array,
            default: []            
        }
    },
    watch: {
        datatime: {
            handler(newVal, oldVal) {
                // 当someProp变化时，执行的操作
                
                this.$nextTick(() => {
                    this.initEcharts()
                })
            },
            immediate: true, // 组件创建时立即触发一次handler
            deep: true // 深度监听，适用于对象或数组类型的数据结构
        }
  },
    computed: {

    },
    mounted() {
    },
    methods: {

        initEcharts() {
            let that = this;
            // 饼图
            const option = {
                tooltip: {
                    trigger: 'axis',
                    //  formatter: '{b}: ￥{c} <br/>({d}%)'
                },
                legend: {
                    data: ['需求电压', '实际电压']
                },
                grid: {
                    left: '10px',
                    right: '30px',
                    bottom: '20px',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data:that.datatime
                },
                yAxis: {
                    type: 'value'
                },

                dataZoom: [{
                    type: 'slider', // 这个 dataZoom 组件是滑动条
                    start: 10,      // 左边在 10% 的位置
                    end: 90         // 右边在 90% 的位置
                }, {
                    type: 'inside', // 这个 dataZoom 组件是内置型 dataZoom 组件，跟鼠标的滚轮配合，实现数据区域缩放，可以跟手的缩放联系起来的。
                    start: 10,
                    end: 90
                }],
                series: [
                    {
                        name: '需求电压',
                        type: 'line',
                        itemStyle: {
                            color: '#F56D1C' // 设置线条颜色
                        },
                        stack: 'Total',
                        data: that.data1
                    },
                    {
                        name: '实际电压',
                        type: 'line',
                        itemStyle: {
                            color: '#49C034' // 设置线条颜色
                        },
                        stack: 'Total',
                        data: that.data2
                    }
                ]
            };
            console.log(this.seriesData);
            this.mychart3 = echarts.init(document.getElementById("mychart7"));
            this.mychart3.setOption(option);
            //随着屏幕大小调节图表
            // window.addEventListener("resize", () => {
            this.mychart3.resize();
            // });
        },
    }
}
</script>

<style lang="scss" scoped></style>