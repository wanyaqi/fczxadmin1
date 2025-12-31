<template>
    <div class="content">
        <div class="topflextitle">
            <div class="titlename">{{ station.name }}</div>
            <span class="toplable"></span>
            <div class="sybox">
                <img src="../../../assets/images/syicon.png" alt="">
                <span>使用指南</span>
            </div>
        </div>
        <div style="width: 100%;height: 10px;background-color: #f5f5f5;"></div>
        <div style="display: flex; padding: 20px; box-sizing: border-box;">
            <div class="editboxleft">
                <span class="toptitle">基本信息</span>
                <div class="infobox">
                    <div class="toprdit">
                        <strong>基本信息</strong>
                        <span @click="toggleEdit">{{!iseditshow?'编辑':'完成'}}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站头图：</strong>
                        <div v-for="(photo, index) in station.coverPhoto ? station.coverPhoto.split(',') : []" :key="index" class="photo-container">
                            <img class="t3" :src="photo.trim()" >
                        </div>
                    </div>    
                    <div class="liststyle">
                        <strong class="t1">电站名称：</strong>
                        <span class="t2">{{ station.name }}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">分润模式：</strong>
                        <span class="t2">{{ sharingTypeText }}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">分润比例：</strong>
                        <span class="t2">{{ station.sharingValue }}%</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">运营状态：</strong>
                        <span class="t2">{{ operateStateText }}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站地址：</strong>
                        <div class="tright" v-if="!iseditshow">
                            <span class="t2">{{ station.address }}</span>
                            <div class="mapbox">
                                <div id="map-container" style="width: 400px; height: 200px;"></div>
                                <div class="spanbox">
                                    <span>E {{ station.longitude }} , N {{ station.latitude }}</span>
                                    <span class="colorsty">{{ station.availableCapacitors }}</span>
                                    <span>可用电容(增容)</span>
                                    <span class="colorsty">{{ station.voltage }}</span>
                                    <span>电桩总功率</span>
                                </div>
                            </div>
                        </div>
                        <div class="tright" v-else>
                            <div class="elinputbox">
                                <div>
                                    <span class="elname">所在地区</span>
                                    <el-cascader
                                v-model="cavalue"
                                :options="options"
                                @change="handleChange"></el-cascader></div>
                                <div>
                                    <span class="elname">详细地址</span>
                                    <el-input v-model="input" placeholder="请输入内容">
                                        <template slot="append"><span class="mapbtn">地图定位</span></template>
                                    </el-input></div>
                            </div>
                            <div class="elinputbox" style="margin-top: 10px;">
                                <div>
                                    <span class="elname">经度</span>
                                    <el-input v-model="longitude" placeholder="请输入内容">
                                    </el-input>
                                </div>
                                <div>
                                    <span class="elname">纬度</span>
                                    <el-input v-model="latitude" placeholder="请输入内容">
                                    </el-input>
                                </div>
                            </div>
                            <div id="edit-map-container" style="width: 400px; height: 200px; margin-top: 10px;"></div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站ID：</strong>
                        <span class="t2">{{ station.stationId }}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">运营商：</strong>
                        <span class="t2">{{ station.merchantName }}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">代运营：</strong>
                        <span class="t2">{{ station.sMerchantName || '-' }}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站位置：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ stationModeText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">地上电站</el-radio>
                                <el-radio :label="6">地下电站</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">独立増容：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ independenceText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">增容</el-radio>
                                <el-radio :label="6">不增容</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">可用电容：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ station.availableCapacitors }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                    <el-input v-model="input" placeholder="请输入内容">
                                        <template slot="append"><span class="mapbtn">KV.A</span></template>
                                    </el-input></div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">场站道闸：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ stationBarrierGateText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">有道闸</el-radio>
                                <el-radio :label="6">无道闸</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">车位地锁：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ stationGroundLockText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">有地锁</el-radio>
                                <el-radio :label="6">无地锁</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">特殊车位：</strong>
                        <span class="t2" v-if="!iseditshow">{{ specialParkingText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">有</el-radio>
                                <el-radio :label="6">无</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">停车收费类型：</strong>
                        <span class="t2" v-if="!iseditshow">{{ parkFeeText }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">停车说明：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.parkInfo }}</span>
                        <div class="tright" v-else>
                            <div >
                                <el-input v-model="input" placeholder="请输入内容" type="textarea" :rows="4">
                                    </el-input>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">开放时间说明：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.stationOpenTime }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">营业时间：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.businessHours }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-time-picker
                                    is-range
                                    v-model="value1"
                                    range-separator="至"
                                    start-placeholder="开始时间"
                                    end-placeholder="结束时间"
                                    placeholder="选择时间范围">
                                </el-time-picker>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">创建时间：</strong>
                        <span class="t2">{{ station.addtime }}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">场地属性：</strong>
                        <span class="t2" v-if="!iseditshow">{{ venueAttributesText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="radio">
                                <el-radio :label="3">独立场站</el-radio>
                                <el-radio :label="6">混合场站</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站类型：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.stationType }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站子类型：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.subStationType }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">建设场所：</strong>
                        <span class="t2" v-if="!iseditshow">{{ constructionSiteText }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="radio" placeholder="请选择">
                                <el-option v-for="dict in dict.type.order_day_type" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">站点服务设施：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ station.serviceContent }}</span>
                        <div class="tright" v-else>
                            <el-checkbox-group v-model="checkList">
                                <el-checkbox label="空调休息室"></el-checkbox>
                                <el-checkbox label="饮用水"></el-checkbox>
                                <el-checkbox label="免费WiFi"></el-checkbox>
                                <el-checkbox label="雨棚"></el-checkbox>
                            </el-checkbox-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">周边基础设施：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ station.surroundingFacilities }}</span>
                        <div class="tright" v-else>
                            <el-checkbox-group v-model="checkList">
                                <el-checkbox label="近学校"></el-checkbox>
                                <el-checkbox label="4S店"></el-checkbox>
                                <el-checkbox label="火车站"></el-checkbox>
                                <el-checkbox label="大商场"></el-checkbox>
                            </el-checkbox-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">值守电站人数：</strong>
                        <span class="t2">{{ station.dutyNum }}</span>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">备注说明：</strong>
                        <span class="t2 tright" v-if="!iseditshow">{{ station.introduce || station.remarks }}</span>
                        <div class="tright" v-else>
                            <div >
                                <el-input v-model="input" placeholder="请输入内容" type="textarea" :rows="4">
                                    </el-input>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="ops-section">
                    <div class="ops-header">
                        <strong>经营数据</strong>
                        <span class="ops-detail-link">查看详情 ></span>
                    </div>
                    <div class="ops-energy">
                        <span class="ops-energy-label">充电电量</span>
                        <span class="ops-energy-value">1157.17</span>
                        <span class="ops-energy-unit">度</span>
                    </div>
                    <div class="ops-metrics">
                        <div class="ops-item">
                            <div class="ops-item-title">用户支付金额</div>
                            <div class="ops-item-value">
                                100.00 <div class="ops-item-sub"><span class="dot"></span>构成</div>
                            </div>
                            <div class="ops-item-sub-gray">软甲日 持平</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">成交订单数</div>
                            <div class="ops-item-value">
                                89<div class="ops-item-sub"><span class="dot"></span>构成</div>
                            </div>
                            <div class="ops-item-sub-gray">软甲日 - 62.50%</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">平均客单价</div>
                            <div class="ops-item-value">17.28</div>
                            <div class="ops-item-sub-gray">软甲日 + 2.50%</div>
                            <div class="ops-item-sub-gray">同比基准值 2.3</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">分润比例</div>
                            <div class="ops-item-value">20%</div>
                            <div class="ops-item-sub-gray">分润方式 服务费分润</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">订单电费</div>
                            <div class="ops-item-value">100.00</div>
                            <div class="ops-item-sub-gray">软甲日 + 2.50%</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">订单服务费</div>
                            <div class="ops-item-value">89</div>
                            <div class="ops-item-sub-gray">+ 2.50%</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">分润金额</div>
                            <div class="ops-item-value">17.28</div>
                        </div>
                    </div>
                </div>
                <div class="terminal-section">
                    <div class="terminal-header">
                        <strong>终端管理</strong>
                        <span class="monitor-title">电站监控</span>
                    </div>
                    <div class="terminal-grid">
                        <div class="terminal-block">
                            <div class="terminal-title">直流</div>
                            <div class="terminal-status-row">
                                <span class="terminal-status-label">充电中</span>
                                <span class="terminal-status-label">空闲中</span>
                                <span class="terminal-status-label">离线中</span>
                                <span class="terminal-status-label">故障中</span>
                                <span class="terminal-status-label">已插枪</span>
                            </div>
                            <div class="terminal-count-row">
                                <span class="terminal-count">3</span>
                                <span class="terminal-count">47</span>
                                <span class="terminal-count">4</span>
                                <span class="terminal-count">0</span>
                                <span class="terminal-count">0</span>
                            </div>
                        </div>
                        <div class="terminal-block">
                            <div class="terminal-title">交流</div>
                            <div class="terminal-status-row">
                                <span class="terminal-status-label">充电中</span>
                                <span class="terminal-status-label">空闲中</span>
                                <span class="terminal-status-label">离线中</span>
                                <span class="terminal-status-label">故障中</span>
                                <span class="terminal-status-label">已插枪</span>
                            </div>
                            <div class="terminal-count-row">
                                <span class="terminal-count">0</span>
                                <span class="terminal-count">0</span>
                                <span class="terminal-count">0</span>
                                <span class="terminal-count">0</span>
                                <span class="terminal-count">0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="showleftbox">
                <span class="toptitle">信息展示示例</span>
                <div class="showleftbox-content">
                    <div class="info-display infobox">
                    <!-- 充电站图片 -->
                        <div class="station-image-container">
                            <img 
                                v-if="station.coverPhoto" 
                                :src="station.coverPhoto.split(',')[0].trim()" 
                                alt="充电站图片"
                                class="station-image"
                            />
                            <div v-else class="station-image-placeholder">暂无图片</div>
                        </div>
                        
                        <!-- 电站标题和位置卡片 -->
                        <div class="info-card station-header-card">
                            <div class="station-title-row">
                                <h3 class="station-title">{{ station.name }}</h3>
                                <span class="star-icon">⭐</span>
                            </div>
                            <div class="station-location-type">{{ stationModeText }}</div>
                            <hr style="border: none; border-top: 1px solid rgb(237 236 237);"/>
                            <!-- 服务图标 -->
                            <div class="service-icons">
                                <div class="service-icon-item" v-if="hasService('免费WiFi')">
                                    <span class="service-icon">📶</span>
                                    <span class="service-text">免费WiFi</span>
                                </div>
                                <div class="service-icon-item" v-if="hasService('空调休息室')">
                                    <span class="service-icon">🪑</span>
                                    <span class="service-text">休息室</span>
                                </div>
                                <div class="service-icon-item" v-if="hasService('饮用水')">
                                    <span class="service-icon">☕</span>
                                    <span class="service-text">饮用水</span>
                                </div>
                                <div class="service-icon-item" v-if="hasService('雨棚')">
                                    <span class="service-icon">☂️</span>
                                    <span class="service-text">雨棚</span>
                                </div>
                                <div class="service-icon-item">
                                    <span class="service-icon">🚻</span>
                                    <span class="service-text">卫生间</span>
                                </div>
                                <div class="service-icon-item" v-if="station.dutyNum > 0">
                                    <span class="service-icon">👤</span>
                                    <span class="service-text">专人值守</span>
                                </div>
                                <div class="service-icon-item">
                                    <span class="service-icon">🍽️</span>
                                    <span class="service-text">餐厅</span>
                                </div>
                            </div>
                            <hr style="border: none; border-top: 1px solid rgb(237 236 237);"/>
                            <!-- 地址信息 -->
                            <div class="address-info">
                                <span class="address-text">{{ station.address }}</span>
                                <div style="background-color: #343434; border-radius: 4px; padding: 1px; display: flex; align-items: center;">
                                    <i class="el-icon-position" style="color: #FFFFFF; padding: 0px 2px; font-size: 20px;"></i>
                                    <span class="distance-badge">1.20 KM</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- 费用信息卡片 -->
                        <div class="info-card">
                            <div class="section-header">
                                <span class="section-title">费用信息</span>
                                <span class="price-detail-link" @click="viewPriceDetail">价格详情<i class="el-icon-arrow-right"></i></span>
                            </div>
                            <div class="fee-content">
                                <div class="current-period">当前计费时段 {{ getCurrentPeriod() }}</div>
                                <div style="display: flex; align-items: center;margin-bottom: 6px;">
                                    <div class="price-row">
                                        <span class="price-main">1.01<span style="font-size: 11px;color: rgb(145,145,146);margin: 0px 8px;">元/度</span></span>
                                    </div>
                                    <div class="vip-info">
                                        <span class="vip-badge">VIP</span>
                                        <span class="vip-content">开通会员享<span class="vip-price">0.85</span><span class="vip-unit">元/度</span></span>
                                    </div>
                                </div>
                                
                                <div class="free-info">
                                    <div class="current-period">{{ parkFeeText }}</div>
                                    <div class="free-detail">{{ station.parkInfo }}</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- 终端明细卡片 -->
                        <div class="info-card">
                            <div class="section-title">终端明细</div>
                            <div class="terminal-content">
                                <div class="terminal-type">
                                    <span class="terminal-label">直流</span>
                                    <span class="terminal-status">
                                        <span class="available-count" style="font-size: 14px;font-weight: bold;margin-right: 4px;">18</span>
                                        <span class="total-count" style="font-size: 10px;font-weight: bold;">空闲/20总</span>
                                    </span>
                                    <i class="el-icon-arrow-right"></i>
                                </div>
                            </div>
                        </div>
                        
                        <!-- 基本信息卡片 -->
                        <div class="info-card">
                            <div class="section-title">基本信息</div>
                            <div class="basic-info-content">
                                <div class="info-item">
                                    <span class="info-label">服务提供方</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-value">{{ station.merchantName }}</span>
                                    <span class="license-link" @click="viewLicense">营业执照</span>
                                    <i class="el-icon-arrow-right"></i>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">营业时间</span>
                                </div>
                                <div class="info-item">
                                    <!-- <span class="info-value">{{ station.businessHours || station.stationOpenTime || '全天开放' }}</span> -->
                                    <span class="info-value">全天开放</span>
                                </div>
                                <hr style="margin: 12px 0; border: none; border-top: 1px solid rgb(237 236 237);"/>
                                <div class="info-item">
                                    <span class="info-label">发票服务</span>
                                    <span class="info-value" style="text-align: right;">{{ station.merchantName }}</span>
                                </div>
                                <div class="info-item" style="align-items: flex-start;">
                                    <span class="info-label">备注信息</span>
                                    <!-- <div class="info-value">{{ station.introduce || station.remarks || '' }}</div> -->
                                     <div class="info-value" style="text-align: right;">本充电站只提供车辆充电服务，不承担车辆和财产的保管责任，车辆在本站停车期间如有划痕、剐蹭、损伤、贵重物品丢失，充电站概不负责;禁止非新能源车车辆占位，如因占位导致充电站或充电车辆造成损失的，依法造价赔偿或追究法律责任;充电中车主离开请预留联系方式，充满电请及时挪车!</div>
                                </div>
                                <!-- 客服热线卡片 -->
                                 <div class="info-item">
                                    <div class="info-label">客服热线</div>
                                    <div class="info-value" style="text-align: right;">0355 2033755</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- 充电记录卡片 -->
                        <div class="info-card">
                            <div class="section-title">充电记录</div>
                            <div class="basic-info-content">
                                <div class="info-item">
                                    <span class="info-label">上次充电时间：</span>
                                    <span class="info-value" style="text-align: right;">2024-05-13 09:16</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- 底部固定栏 -->
                        <div class="bottom-action-bar">
                            <div class="action-left">
                                <div style="display: flex;flex-direction: column;align-items: center;font-size: 20px;">
                                    <i class="el-icon-headset"></i>
                                    <span class="service-text-small">客服</span>
                                </div>
                                <div class="price-info">
                                    <span class="current-price">1.12 
                                        <span style="font-size: 12px;color: #515151;">元/度 </span>
                                        <span class="original-price" style="text-decoration: line-through;">优惠前1.01元/度</span>
                                    </span>
                                    
                                </div>
                            </div>
                            <el-button type="primary" class="scan-button" @click="scanToCharge">
                                扫码充电
                            </el-button>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
</template>

<script>
import { stationList,stationDetail } from "@/api/order/index"
export default {
    name: 'period',
    dicts: ['order_day_type'],
    components: {
    },
    data() {
        return {
            cavalue:null,
            checkList:[],
            input: '',
            longitude: '',
            latitude: '',
            iseditshow:false,
            map: null, // 高德地图实例
            editMap: null, // 编辑模式地图实例
            options: [{
                value: 'zhinan',
                label: '指南',
                children: [{
                    value: 'shejiyuanze',
                    label: '设计原则',
                    children: [{
                    value: 'yizhi',
                    label: '一致'
                    }, {
                    value: 'fankui',
                    label: '反馈'
                    }, {
                    value: 'xiaolv',
                    label: '效率'
                    }, {
                    value: 'kekong',
                    label: '可控'
                    }]
                }]
            }],
            station: {},
            currentTime: '4:21 PM',
            timeInterval: null
        }
    },
    computed: {
        operateStateText() {
            const map = { 0: '关停', 1: '正常', 2: '运维中' };
            return map[this.station.operateState] || '';
        },
        stationModeText() {
            const map = { 301: '地上电站', 311: '地下电站' };
            return map[this.station.stationMode] || '';
        },
        independenceText() {
            const map = { '411': '增容', '412': '不增容' };
            return map[this.station.independence] || '';
        },
        stationBarrierGateText() {
            const map = { 421: '无道闸', 422: '有道闸' };
            return map[this.station.stationBarrierGate] || '';
        },
        stationGroundLockText() {
            const map = { 431: '无地锁', 432: '有地锁' };
            return map[this.station.stationGroundLock] || '';
        },
        specialParkingText() {
            const map = { 510: '无', 511: '有' };
            return map[this.station.specialParking] || '';
        },
        parkFeeText() {
            const map = { 1: '停车收费', 2: '停车免费', 3: '限时免费', 4: '充电限免' };
            return map[this.station.parkFee] || '';
        },
        venueAttributesText() {
            const map = { 401: '独立场站', 402: '混合场站' };
            return map[this.station.venueAttributes] || '';
        },
        constructionSiteText() {
            const map = {
                601: '居民区', 602: '公共机构', 603: '企事业单位', 604: '写字楼', 605: '工业园区',
                606: '交通枢纽', 607: '大型文体设施', 608: '城市绿地', 609: '大型建筑配件停车场',
                610: '路边停车位', 611: '城际高速服务区', 612: '风景区', 613: '公交场站',
                614: '加油汽车站', 615: '车租车', 616: '其他'
            };
            return map[this.station.constructionSite] || '';
        },
        sharingTypeText() {
            const map = { 1: '服务费分润' }; // 根据实际调整
            return map[this.station.sharingType] || '';
        }
    },
    mounted() {
        stationDetail({stationId: this.$route.params.id})
        .then(res => {
            this.station = res.data
            console.log(this.station)
            this.initMap()
        })
        this.updateTime()
        // 每分钟更新时间
        this.timeInterval = setInterval(() => {
            this.updateTime()
        }, 60000)
    },
    beforeDestroy() {
        if (this.timeInterval) {
            clearInterval(this.timeInterval)
        }
    },
    methods: {
        handleChange(value) {
            console.log(value);
        },
        toggleEdit() {
            this.iseditshow = !this.iseditshow;
            if (this.iseditshow) {
                // 切换到编辑模式时，初始化经纬度
                this.longitude = this.station.longitude || '';
                this.latitude = this.station.latitude || '';
                // 初始化编辑地图
                this.$nextTick(() => {
                    this.initMap();
                });
            }
        },
        initMap() {
            if (this.station.longitude && this.station.latitude && !this.map) {
                // 设置安全密钥
                window._AMapSecurityConfig = {
                    securityJsCode: 'b9fd3ca08a3ff1ce4f8167dd86e64f0a' // 请替换为实际安全密钥
                };
                // 动态加载高德地图脚本
                const script = document.createElement('script');
                script.src = 'https://webapi.amap.com/maps?v=1.4.15&key=28209b20f10a921b9b40116f242d5f7e'; // 请替换为实际key
                script.onload = () => {
                    // 显示模式地图
                    this.map = new AMap.Map('map-container', {
                        zoom: 13,
                        center: [parseFloat(this.station.longitude), parseFloat(this.station.latitude)]
                    });
                    const marker = new AMap.Marker({
                        position: [parseFloat(this.station.longitude), parseFloat(this.station.latitude)]
                    });
                    this.map.add(marker);

                    // 编辑模式地图
                    if (this.iseditshow) {
                        this.initEditMap();
                    }
                };
                document.head.appendChild(script);
            } else if (this.iseditshow && !this.editMap) {
                this.initEditMap();
            }
        },
        initEditMap() {
            this.editMap = new AMap.Map('edit-map-container', {
                zoom: 13,
                center: [parseFloat(this.station.longitude) || 116.397428, parseFloat(this.station.latitude) || 39.90923]
            });
            // 添加点击事件获取位置
            this.editMap.on('click', (e) => {
                const lng = e.lnglat.getLng();
                const lat = e.lnglat.getLat();
                // 更新输入框
                this.longitude = lng.toString();
                this.latitude = lat.toString();
                // 添加标记
                const marker = new AMap.Marker({
                    position: [lng, lat]
                });
                this.editMap.clearMap();
                this.editMap.add(marker);
            });
        },
        getStatusClass(status) {
            const classMap = {
                0: 'stopped',    // 关停
                1: 'normal',     // 正常
                2: 'maintenance' // 运维中
            };
            return classMap[status] || '';
        },
        viewDetails() {
            this.$message.success('查看详情功能');
        },
        startCharging() {
            this.$message.success('启动充电功能');
        },
        maintenance() {
            this.$message.success('进入维护模式');
        },
        emergencyStop() {
            this.$confirm('确定要执行紧急停止吗？', '警告', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.$message.success('紧急停止执行中');
            }).catch(() => {
                this.$message.info('已取消紧急停止');
            });
        },
        hasService(serviceName) {
            if (!this.station.serviceContent) return false;
            return this.station.serviceContent.includes(serviceName);
        },
        getCurrentPeriod() {
            const now = new Date();
            const hour = now.getHours();
            // 简化处理，实际应该根据时段配置
            if (hour >= 8 && hour < 11) {
                return '08:00-11:00';
            } else if (hour >= 11 && hour < 14) {
                return '11:00-14:00';
            } else if (hour >= 14 && hour < 18) {
                return '14:00-18:00';
            } else if (hour >= 18 && hour < 22) {
                return '18:00-22:00';
            } else {
                return '22:00-08:00';
            }
        },
        getTerminalStatus(type) {
            // 这里应该从实际数据获取，暂时使用示例数据
            if (type === 'DC') {
                return '18 空闲/20总';
            }
            return '0 空闲/0总';
        },
        viewPriceDetail() {
            this.$message.info('查看价格详情');
        },
        viewLicense() {
            this.$message.info('查看营业执照');
        },
        scanToCharge() {
            this.$message.success('扫码充电功能');
        },
        updateTime() {
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes();
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12;
            const minutesStr = minutes < 10 ? '0' + minutes : minutes;
            this.currentTime = `${hours}:${minutesStr} ${ampm}`;
        }
    }
}
</script>

<style lang="scss" scoped>
.content {
    width: 100%;
}

.editboxleft {
    // padding: 0px 20px;

    .toptitle {
        font-weight: 500;
        font-size: 16px;
        color: #F56D1C;
        line-height: 50px;
    }

    .infobox {
        // width: 1000px;
        border-radius: 4px;
        border: 1px solid #C9C9C9;
        padding: 0px 27px;
        box-sizing: border-box;
        padding-bottom: 20px;
        .toprdit {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 50px;

            strong {
                font-weight: 500;
                font-size: 14px;
                color: #333333;
            }

            span {
                height: 28px;
                padding: 0px 10px;
                border-radius: 4px;
                font-size: 14px;
                line-height: 28px;
                display: block;
                margin-left: auto;
                color: #F56D1C;
                cursor: pointer;
                border: 1px solid #F56D1C;
            }
        }
        .liststyle{
            display: flex;
            margin-top: 6px;
            .t1{
                font-weight: 500;
                font-size: 12px;
                color: #7E7E7E;
                width: 108px;
            }
            .tright{
                flex: 1;
            }
            .mapbox{
                display: flex;
                .spanbox{
                    display: block;
                    margin-left: 15px;
                    span{
                        display: block;
                        font-weight: 500;
font-size: 14px;
color: #333333;
line-height: 30px;
                    }
                    .colorsty{
                        color: #F56D1C;
                        margin-top: 20px;
                    }
                }
            }
            .t3{
                height: 60px;
                width: auto;
            }
            .t2{
                font-weight: 500;
                font-size: 12px;
                color: #333333;
            }
        }
    
    }
    .ops-section {
        margin-top: 16px;
        border: 1px solid #C9C9C9;
        border-radius: 4px;
        padding: 16px;
        background: #FFFFFF;
        .ops-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 12px;
            strong {
                font-weight: 600;
                font-size: 14px;
                color: #333333;
            }
            .ops-detail-link {
                font-size: 14px;
                color: #F56D1C;
                font-weight: 500;
                cursor: pointer;
            }
        }
        .ops-energy {
            display: flex;
            align-items: baseline;
            gap: 8px;
            margin-bottom: 12px;
            .ops-energy-label {
                font-size: 12px;
                color: #f56d1c;
                background: #f6f7f6;
                padding: 2px 6px;
                border-radius: 2px;
                font-weight: 600;
            }
            .ops-energy-value {
                font-size: 28px;
                font-weight: 600;
                color: #333333;
            }
            .ops-energy-unit {
                font-size: 12px;
                color: #999999;
                font-weight: bold;
            }
        }
        .ops-metrics {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 16px 24px;
            .ops-item {
                min-height: 64px;
                .ops-item-title {
                    font-size: 12px;
                    color: #999999;
                    margin-bottom: 6px;
                    font-weight: bold;
                }
                .ops-item-value {
                    display: flex;
                    align-items: center;
                    font-size: 20px;
                    font-weight: 600;
                    color: #333333;
                    margin-bottom: 6px;
                }
                .ops-item-sub {
                    font-size: 12px;
                    color: #F56D1C;
                    font-weight: 500;
                    .dot {
                        display: inline-block;
                        width: 6px;
                        height: 6px;
                        background: #F56D1C;
                        border-radius: 50%;
                        margin-right: 6px;
                        position: relative;
                        top: -1px;
                    }
                }
                .ops-item-sub-gray {
                    font-size: 12px;
                    color: #999999;
                }
            }
        }
    }
    .terminal-section {
        margin-top: 16px;
        border: 1px solid #C9C9C9;
        border-radius: 4px;
        padding: 16px;
        background: #FFFFFF;
        .terminal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 12px;
            strong {
                font-weight: 600;
                font-size: 14px;
                color: #333333;
            }
            .monitor-title {
                font-size: 14px;
                color: #F56D1C;
                font-weight: 500;
            }
        }
        .terminal-grid {
            display: flex;
            gap: 24px;
            .terminal-block {
                flex: 1;
                .terminal-title {
                    font-size: 14px;
                    font-weight: 600;
                    color: #F56D1C;
                    margin-bottom: 16px;
                }
                .terminal-status-row {
                    display: flex;
                    justify-content: space-between;
                    color: #999999;
                    font-size: 12px;
                    margin-bottom: 8px;
                    font-weight: bold;
                    .terminal-status-label {
                        flex: 1;
                        text-align: left;
                    }
                }
                .terminal-count-row {
                    display: flex;
                    justify-content: space-between;
                    font-size: 18px;
                    font-weight: 600;
                    color: #333333;
                    .terminal-count {
                        flex: 1;
                        text-align: left;
                    }
                    .terminal-count:nth-child(1) {
                        color: #F56D1C;
                    }
                }
            }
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
.elinputbox{
    width: 100%;
    display: flex;
    >div{
        width: 50%;
        padding-right: 10px;
        box-sizing: border-box;
        position: relative;
        .elname{
            position: absolute;
            left:8px;
            top: 0px;
            z-index: 1;
            display: block;
            width: 64px;
            line-height: 36px;
            font-weight: 500;
font-size: 14px;
color: #7E7E7E;
        }
        .mapbtn{
            font-weight: 500;
font-size: 14px;
cursor: pointer;
color: #F56D1C;
        }
    }
}
.el-cascader--medium{
    width: 100%;
}
.el-select,.el-date-editor{
    width: 100%;
}
::v-deep .elinputbox .el-input__inner{
    padding-left: 72px !important;
}

.showleftbox {
    flex: 1;
    padding: 0px 20px;

    .showleftbox-content {
        padding: 16px 20px;
        border: 1px solid #C9C9C9
    }

    .toptitle {
        font-weight: 500;
        font-size: 16px;
        color: #F56D1C;
        line-height: 50px;
        display: block;
    }

    .info-display {
        border-radius: 4px;
        background: #f6f6f6;
        padding: 0;
        overflow: hidden;
        box-shadow: 4px 4px 4px #e7e6e7;
        .station-image-container {
            width: 100%;
            height: 200px;
            overflow: hidden;
            background: #F5F5F5;

            .station-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .station-image-placeholder {
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #999999;
                font-size: 14px;
            }
        }

        .info-card {
            background: #FFFFFF;
            margin: 12px 16px;
            border-radius: 4px;
            padding: 12px;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

            &.station-header-card {
                margin-top: -8px;
                position: relative;
                z-index: 1;
            }

            .station-title-row {
                display: flex;
                align-items: center;
                margin-bottom: 8px;

                .station-title {
                    font-size: 16px;
                    font-weight: 600;
                    color: #333333;
                    margin: 0;
                    flex: 1;
                }

                .star-icon {
                    font-size: 18px;
                    margin-left: 8px;
                }
            }

            .station-location-type {
                font-size: 14px;
                color: #999999;
                margin-bottom: 16px;
            }

            .service-icons {
                display: flex;
                flex-wrap: wrap;
                gap: 16px;
                margin-bottom: 16px;

                .service-icon-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 4px;

                    .service-icon {
                        font-size: 20px;
                    }

                    .service-text {
                        font-size: 10px;
                        color: #666666;
                    }
                }
            }

            .address-info {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 14px;
                color: #333333;

                .address-text {
                    flex: 1;
                    margin-right: 8px;
                    line-height: 1.5;
                }

                .distance-badge {
                    background: #f0f2f2;
                    color: #5c5b5c;
                    padding: 2px 4px;
                    border-radius: 2px;
                    white-space: nowrap;
                    font-weight: bold;
                    margin: 1px;
                }
            }

            .section-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 12px;

                .section-title {
                    font-size: 12px;
                    font-weight: 600;
                    color: #333333;
                    margin-bottom: 0;
                }
            }

            .section-title {
                font-size: 12px;
                font-weight: 600;
                color: #333333;
                margin-bottom: 12px;
                display: block;
            }

            .price-detail-link {
                font-size: 12px;
                color: #6e6f6f;
                cursor: pointer;
                font-weight: bold;
            }

            .fee-content {
                .current-period {
                    display: inline-block;
                    background-color: #f6f7f6;
                    font-size: 10px;
                    color: #818082;
                    margin-bottom: 10px;
                    font-weight: bold;
                    padding: 4px 8px;
                    background-origin: 2px;
                }

                .price-main {
                    display: flex;
                    align-items: center;
                    font-size: 20px;
                    font-weight: 600;
                    color: #F56D1C;
                }

                .vip-info {
                    display: inline-flex;
                    align-items: center;
                    height: 16px;
                    font-size: 12px;
                    line-height: 16px;
                    // margin-bottom: 12px;

                    .vip-badge {
                        display: inline-flex;
                        align-items: center;
                        height: 16px;
                        padding: 0 4px;
                        background: #2F2F2F;
                        color: #E8C97A;
                        border-radius: 2px 0 0 2px;
                        font-size: 12px;
                        font-weight: 700;
                        letter-spacing: 0.4px;
                    }

                    .vip-content {
                        display: inline-flex;
                        align-items: center;
                        height: 16px;
                        padding: 0 10px;
                        background: linear-gradient(45deg, #F6E7C8 0%, #FFFFFF 100%);
                        color: #2F2F2F;
                        border-radius: 0 11px 11px 0;
                        font-weight: 500;
                        white-space: nowrap;
                    }

                    .vip-price {
                        color: #F56D1C;
                        font-weight: 700;
                        margin: 0 1px;
                    }

                    .vip-unit {
                        color: #5C5B5C;
                    }
                }

                .free-info {
                    .free-label {
                        font-size: 14px;
                        color: #999999;
                        display: block;
                        margin-bottom: 4px;
                    }

                    .free-detail {
                        font-size: 12px;
                        color: #818082;
                        line-height: 1.5;
                        font-weight: bold;
                    }
                }
            }

            .terminal-content {
                background: url('../../../assets/images/charge.png') no-repeat center center;
                background-color: #f4f5f7;
                background-size: contain;
                padding: 12px;
                .terminal-type {
                    display: flex;
                    align-items: center;
                    font-size: 14px;
                    color: #333333;
                    gap: 8px;

                    .terminal-label {
                        font-weight: bold;
                        color: #424245;
                    }

                    .terminal-icon {
                        font-size: 18px;
                    }

                    .terminal-status {
                        margin-left: auto;
                        color: #333333;
                        display: flex;
                        align-items: center;
                        .available-count {
                            color: #F56D1C;
                            font-weight: 500;
                        }

                        .total-count {
                            color: #333333;
                        }
                    }
                }
            }

            .basic-info-content {
                .info-item {
                    display: flex;
                    align-items: flex-start;
                    margin-bottom: 12px;
                    font-size: 12px;
                    line-height: 1.5;
                    align-items: center;

                    &:last-child {
                        margin-bottom: 0;
                    }
                    
                    .info-label {
                        color: #7a7a7a;
                        min-width: 70px;
                        flex-shrink: 0;
                        font-weight: 900;
                    }

                    .info-value {
                        color: #7a7a7a;
                        flex: 1;
                        font-weight: 900;
                    }

                    .license-link {
                        color: #7a7a7a;
                        cursor: pointer;
                        margin-left: auto;
                        font-weight: 900;
                    }

                    &.remarks {
                        flex-direction: column;
                        align-items: start;
                        .info-value {
                            margin-top: 4px;
                            word-break: break-all;
                            font-size: 12px;
                            color: #666666;
                        }
                    }
                }
            }

            .service-phone {
                font-size: 16px;
                color: #333333;
                font-weight: 500;
            }

            .charging-record-content {
                .record-item {
                    display: flex;
                    align-items: center;
                    font-size: 14px;

                    .record-label {
                        color: #999999;
                        margin-right: 8px;
                    }

                    .record-value {
                        color: #333333;
                    }
                }
            }
        }

        .bottom-action-bar {
            background: #FFFFFF;
            padding: 12px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 8px;

            .action-left {
                display: flex;
                align-items: center;
                gap: 8px;
                flex: 1;

                .service-icon-small {
                    font-size: 16px;
                    color: #999999;
                }

                .service-text-small {
                    font-size: 10px;
                    color: #999999;
                    font-weight: bold;
                }

                .price-info {
                    display: flex;
                    gap: 2px;
                    align-items: flex-end;
                    .current-price {
                        font-size: 20px;
                        font-weight: 600;
                        color: #F56D1C;
                        line-height: 1.2;
                    }

                    .original-price {
                        font-size: 12px;
                        color: #999999;
                        font-size: 10px;
                        font-weight: bold;
                    }
                }
            }

            .scan-button {
                background: #000000;
                border-color: #000000;
                color: #FFFFFF;
                font-size: 12px;
                font-weight: 500;
                padding: 10px;
                border-radius: 4px;
                height: auto;

                &:hover {
                    background: #333333;
                    border-color: #333333;
                }
            }
        }
    }
}
</style>
