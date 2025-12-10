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
    computed: {

    },
    mounted() {
        this.initEcharts()


    },
    methods: {

        initEcharts() {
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
                    left: '0px',
                    right: '20px',
                    bottom: '20px',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: ['1.00', '1.10', '1.20', '1.30', '1.40', '1.50', '1.60']
                },
                yAxis: {
                    type: 'value'
                },

                series: [
                    {
                        name: '需求电压',
                        type: 'line',
                        itemStyle: {
                            color: '#F56D1C' // 设置线条颜色
                        },
                        stack: 'Total',
                        data: [320, 102, 320, 134, 90, 230, 210]
                    },
                    {
                        name: '实际电压',
                        type: 'line',
                        itemStyle: {
                            color: '#49C034' // 设置线条颜色
                        },
                        stack: 'Total',
                        data: [220, 182, 191, 234, 290, 330, 310]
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