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
                        <div class="edit-actions" v-if="iseditshow">
                            <span class="save-btn" @click="toggleEdit">完成</span>
                            <span class="cancel-btn" @click="cancelEdit">取消</span>
                        </div>
                        <span v-else @click="toggleEdit">编辑</span>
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
                                        :props="cascaderProps"
                                        @change="handleChange"
                                        placeholder="请选择省市区">
                                    </el-cascader>
                                </div>
                                <div>
                                    <span class="elname">详细地址</span>
                                    <el-input v-model="input" placeholder="请输入内容">
                                        <template slot="append"><span class="mapbtn" @click="openMapLocationPicker">地图定位</span></template>
                                    </el-input>
                                </div>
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
                        <span class="t2"  v-if="!iseditshow">{{ station.stationModeName }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="editStationMode">
                                <el-radio :label="301">地上电站</el-radio>
                                <el-radio :label="311">地下电站</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">独立増容：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ independenceText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="editIndependence">
                                <el-radio :label="411">增容</el-radio>
                                <el-radio :label="412">不增容</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">可用电容：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ station.availableCapacitors }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                    <el-input v-model="availableCapacitorsInput" placeholder="请输入内容">
                                        <template slot="append"><span class="mapbtn">KV.A</span></template>
                                    </el-input></div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">场站道闸：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ stationBarrierGateText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="editStationBarrierGate">
                                <el-radio :label="422">有道闸</el-radio>
                                <el-radio :label="421">无道闸</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">车位地锁：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ stationGroundLockText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="editStationGroundLock">
                                <el-radio :label="432">有地锁</el-radio>
                                <el-radio :label="431">无地锁</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">特殊车位：</strong>
                        <span class="t2" v-if="!iseditshow">{{ specialParkingText }}</span>
                        <div class="tright" v-else>
                            <el-radio-group v-model="editSpecialParking">
                                <el-radio :label="3">有</el-radio>
                                <el-radio :label="6">无</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">停车收费类型：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.parkFeeName || getParkFeeTypeName(station.parkFee) }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="editParkFee" placeholder="请选择">
                                <el-option v-for="option in parkFeeOptions" :key="option.value" :label="option.name"
                                :value="option.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">停车说明：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.parkInfo }}</span>
                        <div class="tright" v-else>
                            <div >
                                <el-input v-model="parkInfoInput" placeholder="请输入内容" type="textarea" :rows="4">
                                    </el-input>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">开放时间说明：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.stationOpenTime }}</span>
                        <div class="tright" v-else>
                        <!--
                            <div style="max-width: 400px;">
                                <el-select v-model="editStationOpenTime" placeholder="请选择">
                                <el-option v-for="dict in (dict.type && dict.type.order_day_type ? dict.type.order_day_type : [])" :key="dict.value" :label="dict.label"
                                :value="dict.value" />
                            </el-select>
                            </div>
                            -->
                            <div >
                                <el-input v-model="editStationOpenTime" placeholder="请输入内容" type="textarea" :rows="4"></el-input>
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
                                    v-model="businessHoursRange"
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
                            <el-radio-group v-model="editVenueAttributes">
                                <el-radio :label="3">独立场站</el-radio>
                                <el-radio :label="6">混合场站</el-radio>
                            </el-radio-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站类型：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.stationTypeName || getStationTypeName(station.stationType) }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="editStationType" placeholder="请选择">
                                <el-option v-for="option in stationTypeOptions" :key="option.value" :label="option.name"
                                :value="option.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">电站子类型：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.subStationTypeName || getSubStationTypeName(station.subStationType) }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="editSubStationType" placeholder="请选择">
                                <el-option v-for="option in subStationTypeOptions" :key="option.value" :label="option.name"
                                :value="option.value" />
                            </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">建设场所：</strong>
                        <span class="t2" v-if="!iseditshow">{{ station.constructionSiteName || getConstructionSiteName(station.constructionSite) }}</span>
                        <div class="tright" v-else>
                            <div style="max-width: 400px;">
                                <el-select v-model="editConstructionSite" placeholder="请选择">
                                    <el-option v-for="option in constructionSiteOptions" :key="option.value" :label="option.name"
                                    :value="option.value" />
                                </el-select>
                            </div>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">站点服务设施：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ station.serviceContentName || getServiceFacilitiesText(station.serviceContent) }}</span>
                        <div class="tright" v-else>
                            <el-checkbox-group v-model="editServiceContent">
                                <el-checkbox v-for="option in serviceFacilitiesOptions" :key="option.value" :label="option.value" :value="option.value">{{ option.name }}</el-checkbox>
                            </el-checkbox-group>
                        </div>
                    </div>
                    <div class="liststyle">
                        <strong class="t1">周边基础设施：</strong>
                        <span class="t2"  v-if="!iseditshow">{{ station.surroundingFacilitiesName || getSurroundingFacilitiesText(station.surroundingFacilities) }}</span>
                        <div class="tright" v-else>
                            <el-checkbox-group v-model="editsurroundingFacilities">
                                <el-checkbox v-for="option in surroundingFacilitiesOptions" :key="option.value" :label="option.value">{{ option.name }}</el-checkbox>
                                <!-- <el-checkbox v-for="option in surroundingFacilitiesOptions" :key="option.value" :label="option.value" v-if="!station.surroundingFacilitiesName.includes(option.name)">{{ option.name }}</el-checkbox> -->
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
                                <el-input v-model="remarksInput" placeholder="请输入内容" type="textarea" :rows="4"></el-input>
                            </div>
                        </div>
                    </div>
                </div>
                <div  class="ops-section" style="padding: 15px 5px;">
                    <div class="titleboxlist" style="padding-bottom: 0px;">
            <span class="t1">经营数据</span>
            <span class="t2" @click="tomanage" style="cursor: pointer;">查看详情</span>
          </div>
                    <chargedata :homeData="homeindex" @getdateFun="getdateFun" ref="chargedata" type="1"></chargedata>
                </div>
                <div class="ops-section" style="padding: 15px 5px;">
        <div class="boxlist">
          <div class="titleboxlist">
            <span class="t1">终端状态</span>
            <span class="t2" @click="tomonitoring" style="cursor: pointer;">电站监控</span>
          </div>
         <div style="display: flex;">
          <div class="datalistbox">
            <div class="datalistlable">直流</div>
            <el-row :gutter="20">
              <el-col :span="5" v-for="(item, index) in chargedata1" :key="index">
                <div class="datalistnum">
                  <span class="t1">{{item.name}}</span>
                  <span class="t2">{{item.number}}</span>
                </div>
              </el-col>
              <el-col :span="4">
                <div class="datalistnum">
                  <span class="t1">已插枪</span>
                  <span class="t2">{{homeindex.zhiLiuList && homeindex.zhiLiuList.chaGunNumber ? homeindex.zhiLiuList.chaGunNumber : '0'}}</span>
                </div>
              </el-col>
            </el-row>
          </div>
          
          <div class="datalistbox">
            <div class="datalistlable">交流</div>
            <el-row :gutter="10">
              <el-col :span="5" v-for="(item, index) in chargedata2" :key="index">
                <div class="datalistnum">
                  <span class="t1">{{item.name}}</span>
                  <span class="t2">{{item.number}}</span>
                </div>
              </el-col>
              <el-col :span="4">
                <div class="datalistnum">
                  <span class="t1">已插枪</span>
                  <span class="t2">{{homeindex.jiaoLiuList && homeindex.jiaoLiuList.chaGunNumber ? homeindex.jiaoLiuList.chaGunNumber : '0'}}</span>
                </div>
              </el-col>
            </el-row>
          </div>
         </div>
        </div>
                </div>
                <!-- <div class="ops-section">
                    <div class="ops-header">
                        <strong>经营数据</strong>
                        <span class="ops-detail-link" style="cursor: pointer;" @click="tomanage">查看详情</span>
                    </div>
                    <div class="ops-energy">
                        <span class="ops-energy-label" style="display: block;">充电电量</span>
                        <span class="ops-energy-value">{{ station.business ? station.business.degree : '0' }}</span>
                        <span class="ops-energy-unit">度</span>
                    </div>
                    <div class="ops-metrics">
                        <div class="ops-item">
                            <div class="ops-item-title">用户支付金额</div>
                            <div class="ops-item-value">
                                {{ station.business ? station.business.chargePrice : '0' }} 
                            </div>
                            <div class="ops-item-sub-gray">软昨日 持平</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">成交订单数</div>
                            <div class="ops-item-value">
                                {{ station.business ? station.business.chargeOrderId : '0' }}
                            </div>
                            <div class="ops-item-sub-gray">软昨日 - 62.50%</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">平均客单价</div>
                            <div class="ops-item-value">{{ station.business ? station.business.avgChargePrice : '0' }}</div>
                            <div class="ops-item-sub-gray">软昨日 + 2.50%</div>
                            <div class="ops-item-sub-gray">同比基准值 2.3</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">分润比例</div>
                            <div class="ops-item-value">{{ station.business && station.business.sharingValue ? (station.business.sharingValue * 100).toFixed(0) + '%' : '-' }}</div>
                            <div class="ops-item-sub-gray">分润方式 服务费分润</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">订单电费</div>
                            <div class="ops-item-value">{{ station.business ? station.business.costElectricity : '0' }}</div>
                            <div class="ops-item-sub-gray">软昨日 + 2.50%</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">订单服务费</div>
                            <div class="ops-item-value">{{ station.business ? station.business.costService : '0' }}</div>
                            <div class="ops-item-sub-gray">+ 2.50%</div>
                        </div>
                        <div class="ops-item">
                            <div class="ops-item-title">分润金额</div>
                            <div class="ops-item-value">{{ station.business ? station.business.perCostService : '0' }}</div>
                        </div>
                    </div>
                </div> -->
                <!-- <div class="terminal-section">
                    <div class="terminal-header">
                        <strong>终端管理</strong>
                        <span class="monitor-title" style="cursor: pointer;" @click="tomonitoring">电站监控</span>
                    </div>
                    <div class="terminal-grid">
                        <div class="terminal-block">
                            <div class="terminal-title">直流</div>
                            <div class="terminal-status-row">
                                <span class="terminal-status-label" v-for="(item, index) in station.terminalList" :key="index" v-if="item.method == 0">{{ item.operateStateName }}中</span>
                            </div>
                            <div class="terminal-count-row">
                                <span class="terminal-count" v-for="(item, index) in station.terminalList" :key="index" v-if="item.method == 0">{{ item.quantity }}</span>
                               
                            </div>
                        </div>
                        <div class="terminal-block">
                            <div class="terminal-title">交流</div>
                            <div class="terminal-status-row">
                                <span class="terminal-status-label" v-for="(item, index) in station.terminalList" :key="index" v-if="item.method == 1">{{ item.operateStateName }}中</span>
                                
                            </div>
                            <div class="terminal-count-row">
                                <span class="terminal-count" v-for="(item, index) in station.terminalList" :key="index" v-if="item.method == 1">{{ item.quantity }}</span>
                               
                            </div>
                        </div>
                    </div>
                </div> -->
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
                                <div class="service-icon-item" v-for="(value, index) in (station.serviceContents && station.serviceContents.content ? station.serviceContents.content : [])" :key="index">
                                    <!-- <span class="service-icon">📶</span> -->
                                     <!-- <i :class="station.serviceContents.icon[index]"></i> -->
                                    <span class="service-icon">
                                        <div style="background: #f3f4f6;border-radius: 60px;width: 28px;height: 28px;display: flex;align-items: center;justify-content: center;">
                                            <i class="el-icon-s-ticket" style="font-size: 16px;" />
                                        </div>                                        
                                    </span>
                                    <span class="service-text" style="font-weight: bold;">{{ value }}</span>
                                </div>
                                <!-- <div class="service-icon-item" v-if="hasService('免费WiFi')">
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
                                </div> -->
                            </div>
                            <hr style="border: none; border-top: 1px solid rgb(237 236 237);"/>
                            <!-- 地址信息 -->
                            <div class="address-info">
                                <span class="address-text" style="font-size: 13px;font-weight: bold;color: #737473;">{{ station.address }}</span>
                                <div style="background-color: #343434; border-radius: 3px; padding: 0.5px; display: flex; align-items: center;">
                                    <i class="el-icon-s-promotion" style="color: #FFFFFF; padding: 0px 2px; font-size: 18px;"></i>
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
                                <div class="current-period">当前计费时段 {{ chargePrice && chargePrice.length > 0 ? chargePrice[0].periodTime : '暂无' }}</div>
                                <div style="display: flex; align-items: center;margin-bottom: 6px;">
                                    <div class="price-row">
                                        <span class="price-main">{{ chargePrice && chargePrice.length > 0 ? chargePrice[0].chargePrice.toFixed(2) : '0' }}<span style="font-size: 11px;color: rgb(145,145,146);margin: 0px 8px;">元/度</span></span>
                                    </div>
                                    <div class="vip-info">
                                        <span class="vip-badge">VIP</span>
                                        <span class="vip-content">开通会员享<span class="vip-price">0.85</span><span class="vip-unit">元/度</span></span>
                                    </div>
                                </div>
                                
                                <div class="free-info">
                                    <div class="current-period">{{ station.parkFeeName }}</div>
                                    <div class="free-detail">{{ station.parkInfo }}</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- 终端明细卡片 -->
                        <div class="info-card">
                            <div class="section-title">终端明细</div>
                            <div class="terminal-content">
                                <div class="terminal-type">
                                    <span class="terminal-label" v-if="station.method == 0">直流</span>
                                    <span class="terminal-label" v-if="station.method == 1">交流</span>
                                    <span class="terminal-status">
                                        <span class="available-count" style="font-size: 14px;font-weight: bold;margin-right: 4px;">{{ station.idleQuantity}}</span>
                                        <span class="total-count" style="font-size: 10px;font-weight: bold;">空闲/{{station.charge}}总</span>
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
                                     <div class="info-value" style="text-align: right;">{{ station.remarks }}</div>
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
                                    <span class="info-value" style="text-align: right;">{{ station.lastTime }}</span>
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
                                    <span class="current-price">{{ chargePrice && chargePrice.length > 0 ? chargePrice[0].chargePrice.toFixed(2) : '0' }}
                                        <span style="font-size: 12px;color: #515151;">元/度 </span>
                                        <span class="original-price" style="text-decoration: line-through;">优惠前{{ chargePrice && chargePrice.length > 0 ? chargePrice[0].chargePrice.toFixed(2) : '0' }}元/度</span>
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
        
        <!-- 地图定位选择器弹窗 -->
        <el-dialog 
            title="地图定位选择" 
            :visible.sync="mapLocationDialog" 
            width="800px"
            :before-close="closeMapLocationPicker">
            <div class="map-location-picker">
                <div class="picker-instructions">
                    <p>请在地图上点击选择准确位置，或拖拽标记到目标位置</p>
                </div>
                <div id="location-picker-map" style="width: 100%; height: 400px; margin: 10px 0;"></div>
                <div class="location-info" v-if="selectedLocation.address">
                    <p><strong>选中地址：</strong>{{ selectedLocation.address }}</p>
                    <p><strong>经纬度：</strong>{{ selectedLocation.lng ? selectedLocation.lng.toFixed(6) : '' }}, {{ selectedLocation.lat ? selectedLocation.lat.toFixed(6) : '' }}</p>
                    
                    <!-- 地区选择更新选项 -->
                    <div class="region-update-option">
                        <el-checkbox v-model="updateRegionFromAddress">
                            根据选中地址自动更新所在地区
                        </el-checkbox>
                        <p class="option-hint">勾选后将根据地址自动更新上方的"所在地区"选择</p>
                    </div>
                    
                    <!-- 地址解析失败时显示手动输入选项 -->
                    <div v-if="selectedLocation.address.includes('地址解析失败')" class="manual-address-input">
                        <p class="address-note">
                            <i class="el-icon-warning" style="color: #E6A23C;"></i>
                            自动地址解析失败，您可以：
                        </p>
                        <div class="address-options">
                            <el-button size="small" @click="retryAddressResolution">
                                <i class="el-icon-refresh"></i> 重试解析
                            </el-button>
                            <span style="margin: 0 10px;">或</span>
                            <span>手动输入地址：</span>
                        </div>
                        <el-input 
                            v-model="manualAddress" 
                            placeholder="请输入详细地址，如：山西省太原市小店区某某街道某某号"
                            type="textarea"
                            :rows="2"
                            @input="onManualAddressChange"
                            style="margin-top: 8px;">
                        </el-input>
                    </div>
                    
                    <p class="address-note" v-else-if="selectedLocation.address.includes('位置:') || selectedLocation.address.includes('获取地址中')">
                        <i class="el-icon-warning" style="color: #E6A23C;"></i>
                        地址信息可能不完整，确认后请手动补充详细地址
                    </p>
                </div>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="closeMapLocationPicker">取消</el-button>
                <el-button 
                    type="primary" 
                    @click="confirmMapLocation" 
                    :disabled="!selectedLocation.lng || !isValidAddress(selectedLocation.address)">
                    确定
                </el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { stationList,stationDetail,chargeList,stationTerminalList,stationBusinessList,stationEdit,dictData,home_index } from "@/api/order/index"

import chargedata from '../../components/chargedata'
export default {
    name: 'period',
    dicts: ['order_day_type'],
    components: {
        chargedata
    },
    data() {
        return {
            homeindex:{},
            
      chargedata1: [{name:'充电中',number:0,},{name:'空闲中',number:0,},{name:'离线中',number:0,},{name:'故障中',number:0,}],
      chargedata2: [{name:'充电中',number:0,},{name:'空闲中',number:0,},{name:'离线中',number:0,},{name:'故障中',number:0,}],
            // 高德地图API配置
            mapConfig: {
                displayKey: '28209b20f10a921b9b40116f242d5f7e',  // 地理位置显示专用key
                districtKey: 'da7943ef86982861e0e97f18afe66555'   // 行政区划查询专用key
            },
            cavalue:null,
            checkList:[],
            input: '',
            availableCapacitorsInput: '',
            parkInfoInput: '',
            remarksInput: '',
            longitude: '',
            latitude: '',
            iseditshow:false,
            // 电站类型数据
            stationTypeOptions: [],
            // 电站子类型数据
            subStationTypeOptions: [],
            // 建设场所数据
            constructionSiteOptions: [],
            // 站点服务设施数据
            serviceFacilitiesOptions: [],
            // 周边基础设施数据
            surroundingFacilitiesOptions: [],
            // 停车收费类型数据
            parkFeeOptions: [],
            editStationMode: null,
            editIndependence: null,
            editStationBarrierGate: null,
            editStationGroundLock: null,
            editSpecialParking: null,
            editParkFee: null,
            editStationOpenTime: '',
            businessHoursRange: [],
            editVenueAttributes: null,
            editStationType: '',
            editSubStationType: '',
            editConstructionSite: '',
            editServiceContent: [],
            editsurroundingFacilities: [],
            map: null, // 高德地图实例
            editMap: null, // 编辑模式地图实例
            options: [],
            // 级联选择器配置
            cascaderProps: {
                lazy: true,
                value: 'value',
                label: 'label',
                children: 'children',
                leaf: 'leaf'
            },
            station: { 
                terminalList: [],
                business: {
                    degree: 0,
                    chargePrice: 0,
                    chargeOrderId: 0,
                    avgChargePrice: 0,
                    sharingValue: 0,
                    costElectricity: 0,
                    costService: 0,
                    perCostService: 0
                },
                serviceContents: {
                    content: [],
                    icon: []
                }
            },
            chargePrice: [],
            currentTime: '4:21 PM',
            timeInterval: null,
            districtSearch: null,
            geocoder: null,
            adcodeMap: {},
            adcodePathMap: {},
            selectedAdcode: null,
            _geoTimer: null,
            // 地图定位选择器相关
            mapLocationDialog: false,
            locationPickerMap: null,
            locationPickerMarker: null,
            selectedLocation: {
                lng: null,
                lat: null,
                address: ''
            },
            manualAddress: '',
            updateRegionFromAddress: false  // 是否根据地址更新地区选择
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
        venueAttributesText() {
            const map = { 401: '独立场站', 402: '混合场站' };
            return map[this.station.venueAttributes] || '';
        },
        sharingTypeText() {
            const map = { 1: '服务费分润' }; // 根据实际调整
            return map[this.station.sharingType] || '';
        }
    },
    watch: {
        input() {
            this.scheduleGeocode()
        }
    },
        mounted() {
            this.getindex()
        // 设置级联选择器的懒加载方法
        this.cascaderProps.lazyLoad = this.handleCascaderLazyLoad
        
        // 显示API key配置提示
        this.showApiKeyInfo()
        
        // 加载电站类型数据
        this.loadStationTypes()
        
        // 加载电站子类型数据
        this.loadSubStationTypes()
        
        // 加载建设场所数据
        this.loadConstructionSites()
        
        // 加载站点服务设施数据
        this.loadServiceFacilities()
        
        // 加载周边基础设施数据
        this.loadSurroundingFacilities()
        
        // 加载停车收费类型数据
        this.loadParkFeeTypes()
        
        stationDetail({stationId: this.$route.params.id})
            .then(res => {
                this.station = res.data
                
                // 确保serviceContents存在并正确设置
                if (this.station.serviceContentName) {
                    this.station.serviceContents = {
                        content: this.station.serviceContentName.split(',').filter(item => item.trim()),
                        icon: this.station.serviceContentIcon ? this.station.serviceContentIcon.split(',').filter(item => item.trim()) : []
                    }
                } else {
                    this.station.serviceContents = {
                        content: [],
                        icon: []
                    }
                }
                
                console.log('Station data loaded:', this.station)
                console.log('Service contents:', this.station.serviceContents)
                
                // 根据station中的地区信息设置级联选择器的初始值
                this.setInitialRegionSelection()
                
                // 加载终端数据
                stationTerminalList(this.station)
                .then(res => {
                    this.$set(this.station, 'terminalList', res.data || [])
                    console.log('Terminal data:', this.station.terminalList)
                })
                .catch(err => {
                    console.error('获取终端数据失败:', err)
                    this.$set(this.station, 'terminalList', [])
                })
                
                // 加载经营数据
                stationBusinessList(this.station)
                .then(res => {
                    // 确保business是一个对象而不是数组
                    const businessData = res.data || {}
                    this.$set(this.station, 'business', businessData)
                    console.log('Business data:', this.station.business)
                })
                .catch(err => {
                    console.error('获取经营数据失败:', err)
                    // 设置默认的business数据
                    this.$set(this.station, 'business', {
                        degree: 0,
                        chargePrice: 0,
                        chargeOrderId: 0,
                        avgChargePrice: 0,
                        sharingValue: 0,
                        costElectricity: 0,
                        costService: 0,
                        perCostService: 0
                    })
                })
                
                this.initMap()
            })
            .catch(err => {
                console.error('获取电站详情失败:', err)
                this.$message.error('获取电站详情失败')
                
                // 设置默认数据以防止渲染错误
                this.station = {
                    terminalList: [],
                    business: {
                        degree: 0,
                        chargePrice: 0,
                        chargeOrderId: 0,
                        avgChargePrice: 0,
                        sharingValue: 0,
                        costElectricity: 0,
                        costService: 0,
                        perCostService: 0
                    },
                    serviceContents: {
                        content: [],
                        icon: []
                    }
                }
            })
        chargeList({stationId: this.$route.params.id})
        .then(result => {
            let now = new Date()
            let hour = now.getHours().toString().padStart(2, '0')
            let minute = now.getMinutes().toString().padStart(2, '0')
            let nowSeconds = this.timeStrToSeconds(hour + ':' + minute)
            let chargePrice = result.rows || []
            chargePrice.forEach(item => {
                item.startTime = this.timeStrToSeconds(item.startTime)
                item.endTime = this.timeStrToSeconds(item.endTime)
                item.chargePrice = item.costElectricity + item.costService
            })
            this.chargePrice = chargePrice.filter(item => nowSeconds >= item.startTime && nowSeconds <= item.endTime)
            console.log('Charge price data:', this.chargePrice)
        })
        .catch(err => {
            console.error('获取价格数据失败:', err)
            this.chargePrice = []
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
        
        // 清理地图资源
        if (this.map) {
            this.map.destroy()
        }
        if (this.editMap) {
            this.editMap.destroy()
        }
        if (this.locationPickerMap) {
            this.locationPickerMap.destroy()
        }
    },
    methods: {
        //获取首页数据
        getindex(){
            // {stationId: this.$route.params.id,timeType:1}
            home_index({stationId: null,timeType:1}).then(response => {
                this.homeindex = response.data
                this.$refs.chargedata.initEcharts(response.data)
                this.$refs.chargedata.initEcharts1(response.data)
                this.chargedata1[0].number = this.homeindex.zhiLiuList.chargingGunNumber
                this.chargedata1[1].number = this.homeindex.zhiLiuList.idleGunNumber
                this.chargedata1[2].number = this.homeindex.zhiLiuList.offlineGunNumber
                this.chargedata1[3].number = this.homeindex.zhiLiuList.faultGunNumber
                this.chargedata2[0].number = this.homeindex.jiaoLiuList.chargingGunNumber
                this.chargedata2[1].number = this.homeindex.jiaoLiuList.idleGunNumber
                this.chargedata2[2].number = this.homeindex.jiaoLiuList.offlineGunNumber
                this.chargedata2[3].number = this.homeindex.jiaoLiuList.faultGunNumber
            })
        },
        getdateFun(){

        },
        handleChange(value) {
            console.log('地区选择变化:', value)
            
            if (!Array.isArray(value) || value.length === 0) {
                this.selectedAdcode = null
                return
            }
            
            const last = value[value.length - 1]
            this.selectedAdcode = last
            
            // 更新station中的地区信息
            this.updateStationRegionInfo(value)
            
            // 设置地理编码器的城市
            if (this.geocoder && last) {
                if (this.geocoder.setCity) this.geocoder.setCity(last)
            }
            
            // 如果在编辑模式且有地图，更新地图中心点
            const node = this.adcodeMap[last]
            if (node && node.center && this.editMap) {
                const c = node.center.split(',').map(parseFloat)
                this.editMap.setCenter(c)
                this.updateEditMapMarker(c[0], c[1])
                this.longitude = c[0].toString()
                this.latitude = c[1].toString()
            }
        },
        //跳转
        tomanage(){
            this.$router.push({path:'/statistics/manage', query:{id:this.station.stationId}})
        },
        //电站监控
        tomonitoring(){
            this.$router.push({path:'/charging/monitoring', query:{id:this.station.stationId}})
        },
        
        // 更新station中的地区信息
        updateStationRegionInfo(regionCodes) {
            if (!Array.isArray(regionCodes) || regionCodes.length === 0) return
            
            // 根据选择的层级更新对应的地区信息
            if (regionCodes.length >= 1) {
                const provinceCode = regionCodes[0]
                const provinceNode = this.adcodeMap[provinceCode]
                if (provinceNode) {
                    this.station.provinceCode = provinceCode
                    this.station.province = provinceNode.name
                }
            }
            
            if (regionCodes.length >= 2) {
                const cityCode = regionCodes[1]
                const cityNode = this.adcodeMap[cityCode]
                if (cityNode) {
                    this.station.cityCode = cityCode
                    this.station.city = cityNode.name
                }
            }
            
            if (regionCodes.length >= 3) {
                const countyCode = regionCodes[2]
                const countyNode = this.adcodeMap[countyCode]
                if (countyNode) {
                    this.station.countyCode = countyCode
                    this.station.county = countyNode.name
                }
            }
            
            console.log('更新地区信息:', {
                province: this.station.province,
                city: this.station.city,
                county: this.station.county,
                codes: regionCodes
            })
        },
        
        // 加载电站类型数据
        loadStationTypes() {
            dictData({ pid: 329 })
                .then(res => {
                    if (res.code === 200 && res.data) {
                        this.stationTypeOptions = res.data
                        console.log('电站类型数据加载成功:', this.stationTypeOptions)
                    } else {
                        console.error('电站类型数据加载失败:', res.msg)
                        this.$message.error('电站类型数据加载失败')
                    }
                })
                .catch(err => {
                    console.error('电站类型数据加载出错:', err)
                    this.$message.error('电站类型数据加载出错')
                })
        },
        
        // 根据电站类型值获取名称
        getStationTypeName(value) {
            if (!value || !this.stationTypeOptions.length) return value || '-'
            const option = this.stationTypeOptions.find(item => item.value === value)
            return option ? option.name : value
        },
        
        // 加载电站子类型数据
        loadSubStationTypes() {
            dictData({ pid: 330 })
                .then(res => {
                    if (res.code === 200 && res.data) {
                        this.subStationTypeOptions = res.data
                        console.log('电站子类型数据加载成功:', this.subStationTypeOptions)
                    } else {
                        console.error('电站子类型数据加载失败:', res.msg)
                        this.$message.error('电站子类型数据加载失败')
                    }
                })
                .catch(err => {
                    console.error('电站子类型数据加载出错:', err)
                    this.$message.error('电站子类型数据加载出错')
                })
        },
        
        // 根据电站子类型值获取名称
        getSubStationTypeName(value) {
            if (!value || !this.subStationTypeOptions.length) return value || '-'
            const option = this.subStationTypeOptions.find(item => item.value === value)
            return option ? option.name : value
        },
        
        // 加载建设场所数据
        loadConstructionSites() {
            dictData({ pid: 213 })
                .then(res => {
                    if (res.code === 200 && res.data) {
                        this.constructionSiteOptions = res.data
                        console.log('建设场所数据加载成功:', this.constructionSiteOptions)
                    } else {
                        console.error('建设场所数据加载失败:', res.msg)
                        this.$message.error('建设场所数据加载失败')
                    }
                })
                .catch(err => {
                    console.error('建设场所数据加载出错:', err)
                    this.$message.error('建设场所数据加载出错')
                })
        },
        
        // 根据建设场所值获取名称
        getConstructionSiteName(value) {
            if (!value || !this.constructionSiteOptions.length) return value || '-'
            const option = this.constructionSiteOptions.find(item => item.value === value)
            return option ? option.name : value
        },
        
        // 加载站点服务设施数据
        loadServiceFacilities() {
            dictData({ pid: 259 })
                .then(res => {
                    if (res.code === 200 && res.data) {
                        this.serviceFacilitiesOptions = res.data
                        console.log('站点服务设施数据加载成功:', this.serviceFacilitiesOptions)
                    } else {
                        console.error('站点服务设施数据加载失败:', res.msg)
                        this.$message.error('站点服务设施数据加载失败')
                    }
                })
                .catch(err => {
                    console.error('站点服务设施数据加载出错:', err)
                    this.$message.error('站点服务设施数据加载出错')
                })
        },
        
        // 根据站点服务设施值获取显示文本
        getServiceFacilitiesText(value) {
            if (!value || !this.serviceFacilitiesOptions.length) return value || '-'
            
            // 如果value是字符串，按逗号分割
            const values = typeof value === 'string' ? value.split(',').map(v => v.trim()) : []
            if (values.length === 0) return '-'
            
            // 根据值找到对应的名称
            const names = values.map(val => {
                const option = this.serviceFacilitiesOptions.find(item => item.value === val)
                return option ? option.name : val
            }).filter(name => name)
            
            return names.length > 0 ? names.join(', ') : '-'
        },
        
        // 加载周边基础设施数据
        loadSurroundingFacilities() {
            dictData({ pid: 345 })
                .then(res => {
                    if (res.code === 200 && res.data) {
                        this.surroundingFacilitiesOptions = res.data
                        console.log('周边基础设施数据加载成功:', this.surroundingFacilitiesOptions)
                    } else {
                        console.error('周边基础设施数据加载失败:', res.msg)
                        this.$message.error('周边基础设施数据加载失败')
                    }
                })
                .catch(err => {
                    console.error('周边基础设施数据加载出错:', err)
                    this.$message.error('周边基础设施数据加载出错')
                })
        },
        
        // 根据周边基础设施值获取显示文本
        getSurroundingFacilitiesText(value) {
            if (!value || !this.surroundingFacilitiesOptions.length) return value || '-'
            
            // 如果value是字符串，按逗号分割
            const values = typeof value === 'string' ? value.split(',').map(v => v.trim()) : []
            if (values.length === 0) return '-'
            
            // 根据值找到对应的名称
            const names = values.map(val => {
                const option = this.surroundingFacilitiesOptions.find(item => item.value === val)
                return option ? option.name : val
            }).filter(name => name)
            
            return names.length > 0 ? names.join(', ') : '-'
        },
        
        // 加载停车收费类型数据
        loadParkFeeTypes() {
            dictData({ pid: 324 })
                .then(res => {
                    if (res.code === 200 && res.data) {
                        this.parkFeeOptions = res.data
                        console.log('停车收费类型数据加载成功:', this.parkFeeOptions)
                    } else {
                        console.error('停车收费类型数据加载失败:', res.msg)
                        this.$message.error('停车收费类型数据加载失败')
                    }
                })
                .catch(err => {
                    console.error('停车收费类型数据加载出错:', err)
                    this.$message.error('停车收费类型数据加载出错')
                })
        },
        
        // 根据停车收费类型值获取名称
        getParkFeeTypeName(value) {
            if (!value || !this.parkFeeOptions.length) return value || '-'
            const option = this.parkFeeOptions.find(item => item.value === value)
            return option ? option.name : value
        },
        
        toggleEdit() {
            this.iseditshow = !this.iseditshow;
            if (this.iseditshow) {
                console.log(this.station)
                this.longitude = this.station.longitude || '';
                this.latitude = this.station.latitude || '';
                this.editStationMode = this.station.stationMode || null;
                this.editIndependence = this.station.independence || null;
                this.availableCapacitorsInput = this.station.availableCapacitors || '';
                this.editStationBarrierGate = this.station.stationBarrierGate || null;
                this.editStationGroundLock = this.station.stationGroundLock || null;
                this.editSpecialParking = this.station.specialParking || null;
                this.editParkFee = this.station.parkFee || null;
                this.parkInfoInput = this.station.parkInfo || '';
                this.editStationOpenTime = this.station.stationOpenTime || '';
                this.businessHoursRange = [];
                this.editVenueAttributes = this.station.venueAttributes || null;
                this.editStationType = this.station.stationType || '';
                this.editSubStationType = this.station.subStationType || '';
                this.editConstructionSite = this.station.constructionSite || '';
                this.editServiceContent = this.station.serviceContent ? this.station.serviceContent.split(',').map(item => item.trim()) : [];
                this.editsurroundingFacilities = this.station.surroundingFacilities ? this.station.surroundingFacilities.split(',').map(item => item.trim()) : [];
                this.remarksInput = this.station.introduce || this.station.remarks || '';
                this.$nextTick(() => {
                    this.initMap();
                });
            } else {
                this.saveEdit();
            }
        },
        initLocationServices() {
            if (!window.AMap) {
                console.error('高德地图 AMap 对象未加载')
                return
            }
            const that = this
            
            // 先尝试加载静态省市区数据（最可靠的方案）
            this.loadStaticDistrictData()
            
            // 使用Web API加载省级数据
            this.loadProvincesViaWebAPI()
            
            // 同时初始化Geocoder用于地址解析
            window.AMap.plugin(['AMap.Geocoder'], function() {
                console.log('Geocoder插件加载完成')
                // 创建专门用于地址解析的Geocoder实例
                that.geocoder = new window.AMap.Geocoder({ 
                    city: '全国', 
                    extensions: 'all'
                })
            })
        },
        
        // 使用Web API加载省级数据
        loadProvincesViaWebAPI() {
            const that = this
            const url = `https://restapi.amap.com/v3/config/district`
            const params = new URLSearchParams({
                key: this.mapConfig.districtKey,
                keywords: '中国',
                subdistrict: '1',  // 只返回省级
                extensions: 'base'
            })
            
            console.log('使用Web API加载省级数据...')
            console.log(`请求URL: ${url}?${params.toString()}`)
            
            fetch(`${url}?${params.toString()}`)
                .then(response => response.json())
                .then(data => {
                    console.log('Web API省级数据查询结果:', data)
                    
                    if (data.status === '1' && data.districts && data.districts.length > 0) {
                        const china = data.districts[0]
                        const provinces = china.districts || []
                        
                        if (provinces.length > 0) {
                            const opts = provinces.map(prov => {
                                that.adcodeMap[prov.adcode] = { 
                                    name: prov.name, 
                                    center: prov.center || '', 
                                    level: prov.level 
                                }
                                that.adcodePathMap[prov.adcode] = [prov.adcode]
                                
                                return {
                                    label: prov.name,
                                    value: prov.adcode,
                                    level: prov.level,
                                    center: prov.center ? prov.center.split(',') : [],
                                    leaf: false  // 省级数据标记为非叶子节点，支持懒加载
                                }
                            })
                            
                            that.options = opts
                            console.log('通过Web API加载省级数据成功:', that.options.length, '个省份')
                            
                            // 数据加载完成后，尝试设置初始地区选择
                            if (that.station && that.station.province) {
                                that.findRegionCodesByName()
                            }
                        }
                    } else {
                        console.warn('Web API省级数据查询失败，使用静态数据')
                        console.warn('错误信息:', data.info || 'Unknown error')
                    }
                })
                .catch(error => {
                    console.error('Web API省级数据查询出错:', error)
                    console.log('将使用静态省级数据')
                    
                    // 即使使用静态数据，也要尝试设置初始选择
                    if (that.station && that.station.province) {
                        setTimeout(() => {
                            that.findRegionCodesByName()
                        }, 500)
                    }
                })
        },
        // 加载静态省市区数据（备用方案）
        loadStaticDistrictData() {
            // 使用 element-ui 的省市区数据或者自定义数据
            // 这里先使用简化的省份数据作为示例
            const staticProvinces = [
                { name: '北京市', adcode: '110000', center: '116.405285,39.904989', level: 'province' },
                { name: '天津市', adcode: '120000', center: '117.190182,39.125596', level: 'province' },
                { name: '河北省', adcode: '130000', center: '114.502461,38.045474', level: 'province' },
                { name: '山西省', adcode: '140000', center: '112.549248,37.857014', level: 'province' },
                { name: '内蒙古自治区', adcode: '150000', center: '111.670801,40.818311', level: 'province' },
                { name: '辽宁省', adcode: '210000', center: '123.429096,41.796767', level: 'province' },
                { name: '吉林省', adcode: '220000', center: '125.3245,43.886841', level: 'province' },
                { name: '黑龙江省', adcode: '230000', center: '126.642464,45.756967', level: 'province' },
                { name: '上海市', adcode: '310000', center: '121.472644,31.231706', level: 'province' },
                { name: '江苏省', adcode: '320000', center: '118.767413,32.041544', level: 'province' },
                { name: '浙江省', adcode: '330000', center: '120.153576,30.287459', level: 'province' },
                { name: '安徽省', adcode: '340000', center: '117.283042,31.86119', level: 'province' },
                { name: '福建省', adcode: '350000', center: '119.306239,26.075302', level: 'province' },
                { name: '江西省', adcode: '360000', center: '115.892151,28.676493', level: 'province' },
                { name: '山东省', adcode: '370000', center: '117.000923,36.675807', level: 'province' },
                { name: '河南省', adcode: '410000', center: '113.665412,34.757975', level: 'province' },
                { name: '湖北省', adcode: '420000', center: '114.298572,30.584355', level: 'province' },
                { name: '湖南省', adcode: '430000', center: '112.982279,28.19409', level: 'province' },
                { name: '广东省', adcode: '440000', center: '113.280637,23.125178', level: 'province' },
                { name: '广西壮族自治区', adcode: '450000', center: '108.320004,22.82402', level: 'province' },
                { name: '海南省', adcode: '460000', center: '110.33119,20.031971', level: 'province' },
                { name: '重庆市', adcode: '500000', center: '106.504962,29.533155', level: 'province' },
                { name: '四川省', adcode: '510000', center: '104.065735,30.659462', level: 'province' },
                { name: '贵州省', adcode: '520000', center: '106.713478,26.578343', level: 'province' },
                { name: '云南省', adcode: '530000', center: '102.712251,25.040609', level: 'province' },
                { name: '西藏自治区', adcode: '540000', center: '91.132212,29.660361', level: 'province' },
                { name: '陕西省', adcode: '610000', center: '108.948024,34.263161', level: 'province' },
                { name: '甘肃省', adcode: '620000', center: '103.823557,36.058039', level: 'province' },
                { name: '青海省', adcode: '630000', center: '101.778916,36.623178', level: 'province' },
                { name: '宁夏回族自治区', adcode: '640000', center: '106.278179,38.46637', level: 'province' },
                { name: '新疆维吾尔自治区', adcode: '650000', center: '87.617733,43.792818', level: 'province' },
                { name: '台湾省', adcode: '710000', center: '121.509062,25.044332', level: 'province' },
                { name: '香港特别行政区', adcode: '810000', center: '114.173355,22.320048', level: 'province' },
                { name: '澳门特别行政区', adcode: '820000', center: '113.54909,22.198951', level: 'province' }
            ]
            
            const opts = staticProvinces.map(prov => {
                this.adcodeMap[prov.adcode] = { 
                    name: prov.name, 
                    center: prov.center, 
                    level: prov.level 
                }
                this.adcodePathMap[prov.adcode] = [prov.adcode]
                return {
                    label: prov.name,
                    value: prov.adcode,
                    level: prov.level,
                    center: prov.center.split(','),
                    leaf: false  // 省级数据标记为非叶子节点，支持懒加载
                }
            })
            
            this.options = opts
            console.log('已加载静态省份数据（支持懒加载市区）:', this.options.length, '个省份')
        },
        // 使用Web服务API查询行政区划（更稳定的方式）
        loadChildDistrictsViaWebAPI(parentAdcode, callback) {
            const that = this
            const url = `https://restapi.amap.com/v3/config/district`
            const params = new URLSearchParams({
                key: this.mapConfig.districtKey,
                keywords: parentAdcode,
                subdistrict: '1',  // 只返回下一级
                extensions: 'base'  // 不需要边界坐标
            })
            
            console.log(`使用Web API查询 ${parentAdcode} 的下级行政区划...`)
            console.log(`请求URL: ${url}?${params.toString()}`)
            
            fetch(`${url}?${params.toString()}`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`)
                    }
                    return response.json()
                })
                .then(data => {
                    console.log(`Web API查询 ${parentAdcode} 结果:`, data)
                    
                    if (data.status === '1' && data.districts && data.districts.length > 0) {
                        const district = data.districts[0]
                        const children = district.districts || []
                        
                        if (children.length === 0) {
                            console.log(`${parentAdcode} 没有下级行政区划`)
                            if (callback) callback([])
                            return
                        }
                        
                        const childOptions = children.map(child => {
                            // 存储节点信息
                            that.adcodeMap[child.adcode] = { 
                                name: child.name, 
                                center: child.center || '', 
                                level: child.level 
                            }
                            
                            // 更新路径映射
                            const parentPath = that.adcodePathMap[parentAdcode] || [parentAdcode]
                            that.adcodePathMap[child.adcode] = parentPath.concat([child.adcode])
                            
                            return {
                                label: child.name,
                                value: child.adcode,
                                level: child.level,
                                center: child.center,
                                // 根据级别判断是否为叶子节点
                                leaf: child.level === 'street' || 
                                      (!child.districts || child.districts.length === 0)
                            }
                        })
                        
                        console.log(`Web API加载 ${parentAdcode} 的子级数据成功:`, childOptions.length, '个')
                        if (callback) callback(childOptions)
                    } else {
                        console.warn(`Web API查询失败:`, data.info || 'Unknown error')
                        
                        // 尝试使用备用数据
                        const backupData = that.getBackupCityData(parentAdcode)
                        if (backupData.length > 0) {
                            console.log(`使用备用数据为 ${parentAdcode} 提供 ${backupData.length} 个下级区划`)
                            
                            const backupOptions = backupData.map(item => {
                                // 存储节点信息
                                that.adcodeMap[item.adcode] = { 
                                    name: item.name, 
                                    center: '', 
                                    level: item.level 
                                }
                                
                                // 更新路径映射
                                const parentPath = that.adcodePathMap[parentAdcode] || [parentAdcode]
                                that.adcodePathMap[item.adcode] = parentPath.concat([item.adcode])
                                
                                return {
                                    label: item.name,
                                    value: item.adcode,
                                    level: item.level,
                                    center: '',
                                    leaf: item.level === 'district' || item.level === 'street'
                                }
                            })
                            
                            if (callback) callback(backupOptions)
                        } else {
                            if (callback) callback([])
                        }
                    }
                })
                .catch(error => {
                    console.error(`Web API查询 ${parentAdcode} 出错:`, error)
                    
                    // 网络错误时使用备用数据
                    const backupData = that.getBackupCityData(parentAdcode)
                    if (backupData.length > 0) {
                        console.log(`网络错误，使用备用数据为 ${parentAdcode} 提供 ${backupData.length} 个下级区划`)
                        
                        const backupOptions = backupData.map(item => {
                            // 存储节点信息
                            that.adcodeMap[item.adcode] = { 
                                name: item.name, 
                                center: '', 
                                level: item.level 
                            }
                            
                            // 更新路径映射
                            const parentPath = that.adcodePathMap[parentAdcode] || [parentAdcode]
                            that.adcodePathMap[item.adcode] = parentPath.concat([item.adcode])
                            
                            return {
                                label: item.name,
                                value: item.adcode,
                                level: item.level,
                                center: '',
                                leaf: item.level === 'district' || item.level === 'street'
                            }
                        })
                        
                        if (callback) callback(backupOptions)
                    } else {
                        if (callback) callback([])
                    }
                })
        },
        loadChildDistricts(parentAdcode, callback) {
            if (!window.AMap) {
                console.warn('高德地图 AMap 对象未加载')
                if (callback) callback([])
                return
            }
            
            const that = this
            
            // 检查行政区划查询专用key是否配置
            if (!this.mapConfig.districtKey) {
                console.error('行政区划查询key未配置')
                if (callback) callback([])
                return
            }
            
            console.log(`使用行政区划查询key: ${this.mapConfig.districtKey}`)
            console.log(`开始加载 ${parentAdcode} 的下级行政区划...`)
            
            // 创建新的DistrictSearch实例用于查询子级
            const childSearch = new window.AMap.DistrictSearch({ 
                level: 'district',
                subdistrict: 1,  // 只查询下一级
                extensions: 'all'
                // 注意：key参数可能不在这里设置，而是通过全局配置
            })
            
            // 尝试通过URL参数方式重新加载脚本来使用正确的key
            if (!window._districtKeyLoaded || window._currentDistrictKey !== this.mapConfig.districtKey) {
                console.log('重新加载高德地图脚本以使用行政区划查询key...')
                this.loadMapScriptWithDistrictKey(() => {
                    this.performDistrictSearch(parentAdcode, callback)
                })
                return
            }
            
            this.performDistrictSearch(parentAdcode, callback)
        },
        
        // 使用行政区划查询key加载地图脚本
        loadMapScriptWithDistrictKey(callback) {
            // 移除现有的脚本
            const existingScript = document.querySelector('script[src*="webapi.amap.com"]')
            if (existingScript) {
                existingScript.remove()
            }
            
            // 加载新的脚本，使用行政区划查询key
            const script = document.createElement('script')
            script.src = `https://webapi.amap.com/maps?v=1.4.15&key=${this.mapConfig.districtKey}&plugin=AMap.DistrictSearch,AMap.Geocoder`
            script.onload = () => {
                console.log('行政区划查询脚本加载完成')
                window._districtKeyLoaded = true
                window._currentDistrictKey = this.mapConfig.districtKey
                if (callback) callback()
            }
            script.onerror = () => {
                console.error('行政区划查询脚本加载失败')
                if (callback) callback()
            }
            document.head.appendChild(script)
        },
        
        // 执行行政区划查询
        performDistrictSearch(parentAdcode, callback) {
            const that = this
            
            // 重新创建DistrictSearch实例
            const childSearch = new window.AMap.DistrictSearch({ 
                level: 'district',
                subdistrict: 1,
                extensions: 'all'
            })
            
            childSearch.search(parentAdcode, function(status, result) {
                console.log(`查询 ${parentAdcode} 结果:`, status, result)
                
                if (status === 'complete' && result && result.districtList && result.districtList.length) {
                    const district = result.districtList[0]
                    const children = district.districtList || []
                    
                    if (children.length === 0) {
                        console.log(`${parentAdcode} 没有下级行政区划`)
                        if (callback) callback([])
                        return
                    }
                    
                    const childOptions = children.map(child => {
                        // 存储节点信息
                        that.adcodeMap[child.adcode] = { 
                            name: child.name, 
                            center: child.center || '', 
                            level: child.level 
                        }
                        
                        // 更新路径映射
                        const parentPath = that.adcodePathMap[parentAdcode] || [parentAdcode]
                        that.adcodePathMap[child.adcode] = parentPath.concat([child.adcode])
                        
                        return {
                            label: child.name,
                            value: child.adcode,
                            level: child.level,
                            center: child.center,
                            // 根据级别判断是否为叶子节点
                            leaf: child.level === 'street' || child.level === 'village' || 
                                  (!child.districtList || child.districtList.length === 0)
                        }
                    })
                    
                    console.log(`加载 ${parentAdcode} 的子级数据成功:`, childOptions.length, '个')
                    if (callback) callback(childOptions)
                } else {
                    // 处理各种错误情况
                    let errorMsg = `加载下级行政区划失败: ${status} ${parentAdcode}`
                    
                    if (status === 'no_data') {
                        errorMsg = `${parentAdcode} 暂无下级行政区划数据，可能是API key权限不足或该区域确实无下级数据`
                        console.warn(errorMsg)
                        console.warn('请检查以下几点：')
                        console.warn('1. API key是否开通了"行政区查询"服务')
                        console.warn('2. API key是否有足够的调用配额')
                        console.warn('3. 当前使用的key:', that.mapConfig.districtKey)
                        
                        // 尝试使用备用数据
                        const backupData = that.getBackupCityData(parentAdcode)
                        if (backupData.length > 0) {
                            console.log(`使用备用数据为 ${parentAdcode} 提供 ${backupData.length} 个下级区划`)
                            
                            const backupOptions = backupData.map(item => {
                                // 存储节点信息
                                that.adcodeMap[item.adcode] = { 
                                    name: item.name, 
                                    center: '', 
                                    level: item.level 
                                }
                                
                                // 更新路径映射
                                const parentPath = that.adcodePathMap[parentAdcode] || [parentAdcode]
                                that.adcodePathMap[item.adcode] = parentPath.concat([item.adcode])
                                
                                return {
                                    label: item.name,
                                    value: item.adcode,
                                    level: item.level,
                                    center: '',
                                    leaf: item.level === 'district' || item.level === 'street'
                                }
                            })
                            
                            if (callback) callback(backupOptions)
                            return
                        }
                    } else if (status === 'error') {
                        errorMsg = `查询 ${parentAdcode} 时发生错误，请检查网络连接和API key权限`
                    } else if (status === 'invalid_request') {
                        errorMsg = `查询 ${parentAdcode} 的请求参数无效，可能是API key问题`
                    }
                    
                    console.warn(errorMsg)
                    
                    // 对于no_data错误，标记该节点为叶子节点
                    if (status === 'no_data') {
                        // 更新该节点在options中的leaf状态
                        that.markNodeAsLeaf(parentAdcode)
                    }
                    
                    if (callback) callback([])
                }
            })
        },
        
        // 显示API key配置信息
        showApiKeyInfo() {
            console.log('=== 高德地图API配置信息 ===')
            console.log('地图显示key:', this.mapConfig.displayKey)
            console.log('行政区划查询key:', this.mapConfig.districtKey)
            console.log('========================')
            
            if (this.mapConfig.displayKey === this.mapConfig.districtKey) {
                console.warn('⚠️  注意：当前使用同一个key进行地图显示和行政区划查询')
                console.warn('建议：为不同功能使用不同的key以便更好地管理权限和配额')
            }
        },
        checkDistrictApiPermission() {
            if (!this.mapConfig.districtKey) {
                console.error('无法检测API权限：行政区划查询key未配置')
                return
            }
            
            console.log('开始检测行政区划查询API权限...')
            console.log('当前使用的行政区划查询key:', this.mapConfig.districtKey)
            
            // 使用Web API测试权限
            const url = `https://restapi.amap.com/v3/config/district`
            const params = new URLSearchParams({
                key: this.mapConfig.districtKey,
                keywords: '110000',  // 测试查询北京市
                subdistrict: '1',
                extensions: 'base'
            })
            
            fetch(`${url}?${params.toString()}`)
                .then(response => response.json())
                .then(data => {
                    console.log('API权限检测结果:', data)
                    
                    if (data.status === '1') {
                        console.log('✅ API key权限正常，支持行政区划查询')
                        if (data.districts && data.districts.length > 0) {
                            const districts = data.districts[0].districts || []
                            console.log(`✅ 成功获取到 ${districts.length} 个下级区划`)
                        }
                    } else {
                        console.warn('⚠️  API权限检测失败:', data.info)
                        
                        if (data.infocode === '10001') {
                            console.warn('❌ API key无效或已过期')
                        } else if (data.infocode === '10002') {
                            console.warn('❌ 没有权限使用相应的服务或者请求接口的路径拼写错误')
                        } else if (data.infocode === '10003') {
                            console.warn('❌ 访问已超出日访问量')
                        } else if (data.infocode === '10004') {
                            console.warn('❌ 单位时间内访问过于频繁')
                        } else if (data.infocode === '10005') {
                            console.warn('❌ IP白名单出错，发送请求的服务器IP不在IP白名单内')
                        } else if (data.infocode === '10006') {
                            console.warn('❌ 绑定域名出错，发送请求的域名不在绑定域名内')
                        }
                        
                        // 显示解决方案提示
                        console.log('🔧 解决方案：')
                        console.log('1. 登录高德开放平台控制台：https://console.amap.com/')
                        console.log('2. 找到对应的API key配置')
                        console.log('3. 确保已勾选"行政区查询"服务')
                        console.log('4. 检查调用配额是否充足')
                        console.log('5. 检查IP白名单和域名绑定设置')
                    }
                })
                .catch(error => {
                    console.error('❌ API权限检测网络错误:', error)
                    console.log('可能的原因：')
                    console.log('1. 网络连接问题')
                    console.log('2. CORS跨域问题（如果在浏览器中直接调用）')
                    console.log('3. 防火墙或代理设置问题')
                })
        },
        getBackupCityData(provinceAdcode) {
            const backupData = {
                '110000': [ // 北京市
                    { name: '东城区', adcode: '110101', level: 'district' },
                    { name: '西城区', adcode: '110102', level: 'district' },
                    { name: '朝阳区', adcode: '110105', level: 'district' },
                    { name: '丰台区', adcode: '110106', level: 'district' },
                    { name: '石景山区', adcode: '110107', level: 'district' },
                    { name: '海淀区', adcode: '110108', level: 'district' },
                    { name: '门头沟区', adcode: '110109', level: 'district' },
                    { name: '房山区', adcode: '110111', level: 'district' },
                    { name: '通州区', adcode: '110112', level: 'district' },
                    { name: '顺义区', adcode: '110113', level: 'district' },
                    { name: '昌平区', adcode: '110114', level: 'district' },
                    { name: '大兴区', adcode: '110115', level: 'district' },
                    { name: '怀柔区', adcode: '110116', level: 'district' },
                    { name: '平谷区', adcode: '110117', level: 'district' },
                    { name: '密云区', adcode: '110118', level: 'district' },
                    { name: '延庆区', adcode: '110119', level: 'district' }
                ],
                '310000': [ // 上海市
                    { name: '黄浦区', adcode: '310101', level: 'district' },
                    { name: '徐汇区', adcode: '310104', level: 'district' },
                    { name: '长宁区', adcode: '310105', level: 'district' },
                    { name: '静安区', adcode: '310106', level: 'district' },
                    { name: '普陀区', adcode: '310107', level: 'district' },
                    { name: '虹口区', adcode: '310109', level: 'district' },
                    { name: '杨浦区', adcode: '310110', level: 'district' },
                    { name: '闵行区', adcode: '310112', level: 'district' },
                    { name: '宝山区', adcode: '310113', level: 'district' },
                    { name: '嘉定区', adcode: '310114', level: 'district' },
                    { name: '浦东新区', adcode: '310115', level: 'district' },
                    { name: '金山区', adcode: '310116', level: 'district' },
                    { name: '松江区', adcode: '310117', level: 'district' },
                    { name: '青浦区', adcode: '310118', level: 'district' },
                    { name: '奉贤区', adcode: '310120', level: 'district' },
                    { name: '崇明区', adcode: '310151', level: 'district' }
                ],
                '140000': [ // 山西省
                    { name: '太原市', adcode: '140100', level: 'city' },
                    { name: '大同市', adcode: '140200', level: 'city' },
                    { name: '阳泉市', adcode: '140300', level: 'city' },
                    { name: '长治市', adcode: '140400', level: 'city' },
                    { name: '晋城市', adcode: '140500', level: 'city' },
                    { name: '朔州市', adcode: '140600', level: 'city' },
                    { name: '晋中市', adcode: '140700', level: 'city' },
                    { name: '运城市', adcode: '140800', level: 'city' },
                    { name: '忻州市', adcode: '140900', level: 'city' },
                    { name: '临汾市', adcode: '141000', level: 'city' },
                    { name: '吕梁市', adcode: '141100', level: 'city' }
                ],
                '150000': [ // 内蒙古自治区
                    { name: '呼和浩特市', adcode: '150100', level: 'city' },
                    { name: '包头市', adcode: '150200', level: 'city' },
                    { name: '乌海市', adcode: '150300', level: 'city' },
                    { name: '赤峰市', adcode: '150400', level: 'city' },
                    { name: '通辽市', adcode: '150500', level: 'city' },
                    { name: '鄂尔多斯市', adcode: '150600', level: 'city' },
                    { name: '呼伦贝尔市', adcode: '150700', level: 'city' },
                    { name: '巴彦淖尔市', adcode: '150800', level: 'city' },
                    { name: '乌兰察布市', adcode: '150900', level: 'city' },
                    { name: '兴安盟', adcode: '152200', level: 'city' },
                    { name: '锡林郭勒盟', adcode: '152500', level: 'city' },
                    { name: '阿拉善盟', adcode: '152900', level: 'city' }
                ],
                '440000': [ // 广东省主要城市
                    { name: '广州市', adcode: '440100', level: 'city' },
                    { name: '韶关市', adcode: '440200', level: 'city' },
                    { name: '深圳市', adcode: '440300', level: 'city' },
                    { name: '珠海市', adcode: '440400', level: 'city' },
                    { name: '汕头市', adcode: '440500', level: 'city' },
                    { name: '佛山市', adcode: '440600', level: 'city' },
                    { name: '江门市', adcode: '440700', level: 'city' },
                    { name: '湛江市', adcode: '440800', level: 'city' },
                    { name: '茂名市', adcode: '440900', level: 'city' },
                    { name: '肇庆市', adcode: '441200', level: 'city' },
                    { name: '惠州市', adcode: '441300', level: 'city' },
                    { name: '梅州市', adcode: '441400', level: 'city' },
                    { name: '汕尾市', adcode: '441500', level: 'city' },
                    { name: '河源市', adcode: '441600', level: 'city' },
                    { name: '阳江市', adcode: '441700', level: 'city' },
                    { name: '清远市', adcode: '441800', level: 'city' },
                    { name: '东莞市', adcode: '441900', level: 'city' },
                    { name: '中山市', adcode: '442000', level: 'city' },
                    { name: '潮州市', adcode: '445100', level: 'city' },
                    { name: '揭阳市', adcode: '445200', level: 'city' },
                    { name: '云浮市', adcode: '445300', level: 'city' }
                ]
            }
            
            return backupData[provinceAdcode] || []
        },
        markNodeAsLeaf(adcode) {
            const markLeafInOptions = (options) => {
                for (let option of options) {
                    if (option.value === adcode) {
                        option.leaf = true
                        return true
                    }
                    if (option.children && option.children.length > 0) {
                        if (markLeafInOptions(option.children)) {
                            return true
                        }
                    }
                }
                return false
            }
            
            markLeafInOptions(this.options)
        },
        
        // 处理级联选择器的懒加载
        handleCascaderLazyLoad(node, resolve) {
            const { value, level, label } = node
            
            console.log(`懒加载请求: ${label} (${value}), level: ${level}`)
            
            // 如果已经是街道级别，直接返回空数组
            if (level === 'street') {
                console.log(`${label} 已是最末级，无需加载子级`)
                resolve([])
                return
            }
            
            // 使用Web API动态加载子级数据
            this.loadChildDistrictsViaWebAPI(value, (children) => {
                resolve(children)
            })
        },
        convertDistrictNode(node, parentPath) {
            const path = parentPath.concat([node.adcode])
            const opt = { 
                label: node.name, 
                value: node.adcode,
                level: node.level
            }
            
            if (node.center) opt.center = node.center
            
            // 存储节点信息
            this.adcodeMap[node.adcode] = { 
                name: node.name, 
                center: node.center || '', 
                level: node.level 
            }
            this.adcodePathMap[node.adcode] = path
            
            const children = node.districtList || []
            
            // 如果有子级数据，直接添加
            if (children.length) {
                opt.children = children.map(child => this.convertDistrictNode(child, path).opt)
            } else {
                // 如果是省、市、区级别，标记为可能有子级（用于懒加载）
                if (node.level === 'province' || node.level === 'city' || node.level === 'district') {
                    opt.leaf = false  // 标记为非叶子节点，支持懒加载
                } else {
                    opt.leaf = true   // 标记为叶子节点
                }
            }
            
            return { opt, path }
        },
        updateCavalueByAdcode(adcode) {
            console.log('尝试通过adcode更新地区选择:', adcode)
            
            // 如果没有adcode，不做任何操作，保持当前选择
            if (!adcode) {
                console.log('adcode为空，保持当前地区选择')
                return
            }
            
            // 首先检查adcodePathMap中是否有这个路径
            let path = this.adcodePathMap[adcode]
            
            if (path && path.length) {
                this.cavalue = path
                console.log('通过adcodePathMap设置地区选择:', path)
                return
            }
            
            // 如果没有找到路径，保存当前选择，然后尝试通过Web API查询
            const currentSelection = this.cavalue
            console.log('保存当前地区选择，准备查询新的路径:', currentSelection)
            
            this.getRegionPathByAdcode(adcode, currentSelection)
        },
        
        // 通过adcode获取完整的行政区划路径
        getRegionPathByAdcode(adcode, fallbackSelection = null) {
            const url = 'https://restapi.amap.com/v3/config/district'
            const params = new URLSearchParams({
                key: this.mapConfig.districtKey,
                keywords: adcode,
                subdistrict: '0',  // 不需要下级
                extensions: 'base'
            })
            
            const that = this
            
            fetch(`${url}?${params.toString()}`)
                .then(response => response.json())
                .then(data => {
                    if (data.status === '1' && data.districts && data.districts.length > 0) {
                        const district = data.districts[0]
                        
                        // 构建路径数组
                        const path = []
                        
                        // 解析层级关系
                        if (district.level === 'province') {
                            path.push(district.adcode)
                        } else if (district.level === 'city') {
                            // 需要查询省级信息
                            const provinceCode = district.adcode.substring(0, 2) + '0000'
                            path.push(provinceCode, district.adcode)
                        } else if (district.level === 'district') {
                            // 需要查询省市信息
                            const provinceCode = district.adcode.substring(0, 2) + '0000'
                            const cityCode = district.adcode.substring(0, 4) + '00'
                            path.push(provinceCode, cityCode, district.adcode)
                        }
                        
                        if (path.length > 0) {
                            that.adcodePathMap[adcode] = path
                            that.cavalue = path
                            console.log('通过API查询设置地区选择:', path)
                        } else {
                            // 如果无法构建路径，恢复原有选择
                            if (fallbackSelection) {
                                that.cavalue = fallbackSelection
                                console.log('无法构建路径，恢复原有地区选择:', fallbackSelection)
                            }
                        }
                    } else {
                        // API查询失败，恢复原有选择
                        if (fallbackSelection) {
                            that.cavalue = fallbackSelection
                            console.log('API查询失败，恢复原有地区选择:', fallbackSelection)
                        }
                    }
                })
                .catch(error => {
                    console.error('查询行政区划路径失败:', error)
                    // 网络错误，恢复原有选择
                    if (fallbackSelection) {
                        that.cavalue = fallbackSelection
                        console.log('网络错误，恢复原有地区选择:', fallbackSelection)
                    }
                })
        },
        scheduleGeocode() {
            if (this._geoTimer) {
                clearTimeout(this._geoTimer)
                this._geoTimer = null
            }
            const that = this
            this._geoTimer = setTimeout(() => {
                that.geocodeInput()
            }, 400)
        },
        geocodeInput() {
            if (!this.geocoder || !this.input) return
            const that = this
            // 使用行政区划查询专用key进行地理编码
            this.geocoder.getLocation(this.input, function(status, result) {
                if (status === 'complete' && result && result.geocodes && result.geocodes.length) {
                    const g = result.geocodes[0]
                    if (g.location) {
                        const lng = g.location.lng
                        const lat = g.location.lat
                        that.longitude = lng.toString()
                        that.latitude = lat.toString()
                        if (that.editMap) {
                            that.editMap.setCenter([lng, lat])
                            that.updateEditMapMarker(lng, lat)
                        }
                    }
                    if (g.adcode) {
                        that.updateCavalueByAdcode(g.adcode)
                        that.selectedAdcode = g.adcode
                        if (that.geocoder.setCity) that.geocoder.setCity(g.adcode)
                    }
                }
            })
        },
        updateEditMapMarker(lng, lat) {
            if (!this.editMap || !window.AMap) return
            const marker = new window.AMap.Marker({ position: [lng, lat] })
            this.editMap.clearMap()
            this.editMap.add(marker)
        },
        formatTimeVal(val) {
            if (!val) return '';
            if (val instanceof Date) {
                const h = String(val.getHours()).padStart(2, '0');
                const m = String(val.getMinutes()).padStart(2, '0');
                return `${h}:${m}`;
            }
            return val;
        },
        buildStationPayload() {
            console.log('构建充电站提交数据...',this.editConstructionSite);
            const s = this.station || {};
            const priceFromPeriod = Array.isArray(this.chargePrice) && this.chargePrice.length ? this.chargePrice[0].chargePrice : undefined;
            return {
                address: this.input || s.address,
                appIsShow: s.appIsShow !== undefined ? s.appIsShow : 1,
                availableCapacitors: this.availableCapacitorsInput || s.availableCapacitors,
                brandId: s.brandId,
                businessHours: (Array.isArray(this.businessHoursRange) && this.businessHoursRange.length === 2)
                    ? `${this.formatTimeVal(this.businessHoursRange[0])}-${this.formatTimeVal(this.businessHoursRange[1])}`
                    : s.businessHours,
                businessLicense: s.businessLicense,
                charge: s.charge,
                chargePrice: priceFromPeriod !== undefined ? priceFromPeriod : s.chargePrice,
                checkStatus: s.checkStatus || 451,
                city: s.city,
                cityCode: s.cityCode,
                code: s.code,
                constructionSite: this.editConstructionSite || s.constructionSite,
                contactPerson: s.contactPerson,
                contactTel: s.contactTel,
                coordinate: (this.longitude && this.latitude) ? `${this.longitude},${this.latitude}` : s.coordinate,
                county: s.county,
                countyCode: s.countyCode,
                coverPhoto: s.coverPhoto,
                createTime: s.createTime,
                del: s.del,
                dutyNum: s.dutyNum,
                endTime: s.endTime,
                fastCharge: s.fastCharge,
                freeOccupy: s.freeOccupy,
                freePark: s.freePark,
                idleQuantity: s.idleQuantity,
                independence: this.editIndependence !== null ? this.editIndependence : s.independence,
                introduce: s.introduce,
                invoicing: s.invoicing,
                lastTime: s.lastTime,
                latitude: this.latitude || s.latitude,
                longitude: this.longitude || s.longitude,
                merchantId: s.merchantId,
                merchantName: s.merchantName,
                method: s.method,
                name: s.name,
                operateState: s.operateState,
                operationMode: s.operationMode,
                operationTime: s.operationTime,
                parkFee: this.editParkFee !== null ? this.editParkFee : s.parkFee,
                parkInfo: this.parkInfoInput || s.parkInfo,
                power: s.power,
                protocolId: s.protocolId,
                province: s.province,
                provinceCode: s.provinceCode,
                remarks: this.remarksInput || s.remarks,
                ruleOccupy: s.ruleOccupy,
                rulePark: s.rulePark,
                score: s.score,
                serverUrl: s.serverUrl,
                serviceContent: Array.isArray(this.editServiceContent) && this.editServiceContent.length ? this.editServiceContent.join(',') : s.serviceContent,
                serviceContentIcon: s.serviceContentIcon,
                serviceProvider: s.serviceProvider,
                serviceProviderRemarks: s.serviceProviderRemarks,
                sharingPrice: s.sharingPrice,
                sharingRate: s.sharingRate,
                sharingType: s.sharingType,
                sharingValue: s.sharingValue,
                sitePhotos: s.sitePhotos,
                slowCharge: s.slowCharge,
                smerchantName: s.smerchantName,
                space: s.space,
                specialParking: this.editSpecialParking !== null ? this.editSpecialParking : s.specialParking,
                startTime: s.startTime,
                stationBarrierGate: this.editStationBarrierGate !== null ? this.editStationBarrierGate : s.stationBarrierGate,
                stationDuty: s.stationDuty,
                stationGroundLock: this.editStationGroundLock !== null ? this.editStationGroundLock : s.stationGroundLock,
                stationId: s.stationId,
                stationMode: this.editStationMode !== null ? this.editStationMode : s.stationMode,
                stationModeName: s.stationModeName,
                stationOpenTime: this.editStationOpenTime || s.stationOpenTime,
                stationSpecial: s.stationSpecial,
                stationType: this.editStationType || s.stationType,
                subStationType: this.editSubStationType || s.subStationType,
                surroundingFacilities: Array.isArray(this.editsurroundingFacilities) && this.editsurroundingFacilities.length ? this.editsurroundingFacilities.join(',') : s.surroundingFacilities,
                thirdAreaCode: s.thirdAreaCode,
                thirdStationId: s.thirdStationId,
                updateTime: s.updateTime,
                venueAttributes: this.editVenueAttributes !== null ? this.editVenueAttributes : s.venueAttributes,
                voltage: s.voltage
            };
        },
        cancelEdit() {
            this.longitude = this.station.longitude || '';
            this.latitude = this.station.latitude || '';
            this.editStationMode = this.station.stationMode || null;
            this.editIndependence = this.station.independence || null;
            this.availableCapacitorsInput = this.station.availableCapacitors || '';
            this.editStationBarrierGate = this.station.stationBarrierGate || null;
            this.editStationGroundLock = this.station.stationGroundLock || null;
            this.editSpecialParking = this.station.specialParking || null;
            this.editParkFee = this.station.parkFee || null;
            this.parkInfoInput = this.station.parkInfo || '';
            this.editStationOpenTime = this.station.stationOpenTime || '';
            this.businessHoursRange = [];
            this.editVenueAttributes = this.station.venueAttributes || null;
            this.editStationType = this.station.stationType || '';
            this.editSubStationType = this.station.subStationType || '';
            this.editConstructionSite = this.station.constructionSite || '';
            this.editServiceContent = this.station.serviceContent ? this.station.serviceContent.split(',').map(item => item.trim()) : [];
            this.editsurroundingFacilities = this.station.surroundingFacilities ? this.station.surroundingFacilities.split(',').map(item => item.trim()) : [];
            this.remarksInput = this.station.introduce || this.station.remarks || '';
            this.iseditshow = false;
            this.voltage = this.station.voltage || '';
        },
        saveEdit() {
            const payload = this.buildStationPayload();
            console.log(payload)
            stationEdit(payload).then(() => {
                this.$message.success('保存成功');
                this.station = Object.assign({}, this.station, payload);
            }).catch(() => {
                this.$message.error('保存失败');
            });
        },
        initMap() {
            if (this.station.longitude && this.station.latitude && !this.map) {
                // 设置安全密钥
                window._AMapSecurityConfig = {
                    securityJsCode: 'b9fd3ca08a3ff1ce4f8167dd86e64f0a'
                };
                // 动态加载高德地图脚本 - 使用地理位置显示key
                const script = document.createElement('script');
                script.src = `https://webapi.amap.com/maps?v=1.4.15&key=${this.mapConfig.displayKey}&plugin=AMap.DistrictSearch,AMap.Geocoder`;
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
                    this.initLocationServices()
                    
                    // 检测API权限
                    setTimeout(() => {
                        this.checkDistrictApiPermission()
                    }, 1000)  // 延迟1秒执行，确保AMap完全加载
                };
                document.head.appendChild(script);
            } else if (this.iseditshow && !this.editMap) {
                this.initEditMap();
                this.initLocationServices()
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
                this.updateEditMapMarker(lng, lat);
                if (this.geocoder) {
                    this.geocoder.getAddress([lng, lat], (status, result) => {
                        if (status === 'complete' && result && result.regeocode) {
                            const ad = result.regeocode.addressComponent
                            if (result.regeocode.formattedAddress) {
                                this.input = result.regeocode.formattedAddress
                            }
                            if (ad && ad.adcode) {
                                this.updateCavalueByAdcode(ad.adcode)
                                this.selectedAdcode = ad.adcode
                                if (this.geocoder.setCity) this.geocoder.setCity(ad.adcode)
                            }
                        }
                    })
                }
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
            if (!this.station.serviceContentName) return false;
            return this.station.serviceContentName.includes(serviceName);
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
            // this.$message.info('查看价格详情');
        },
        viewLicense() {
            // this.$message.info('查看营业执照');
        },
        scanToCharge() {
            // this.$message.success('扫码充电功能');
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
        },
        
        // 地图定位选择器相关方法
        openMapLocationPicker() {
            this.mapLocationDialog = true
            this.$nextTick(() => {
                this.initLocationPickerMap()
            })
        },
        
        closeMapLocationPicker() {
            this.mapLocationDialog = false
            this.manualAddress = '' // 清理手动输入的地址
            this.updateRegionFromAddress = false // 重置地区更新选项
            if (this.locationPickerMap) {
                this.locationPickerMap.destroy()
                this.locationPickerMap = null
                this.locationPickerMarker = null
            }
        },
        
        initLocationPickerMap() {
            if (!window.AMap) {
                this.$message.error('地图组件未加载完成，请稍后重试')
                return
            }
            
            // 获取初始中心点
            let center = [116.397428, 39.90923] // 默认北京
            
            // 如果已有经纬度，使用现有位置
            if (this.longitude && this.latitude) {
                center = [parseFloat(this.longitude), parseFloat(this.latitude)]
            } else if (this.station.longitude && this.station.latitude) {
                center = [parseFloat(this.station.longitude), parseFloat(this.station.latitude)]
            }
            
            // 创建地图实例
            this.locationPickerMap = new window.AMap.Map('location-picker-map', {
                zoom: 15,
                center: center,
                mapStyle: 'amap://styles/normal'
            })
            
            // 添加初始标记
            this.locationPickerMarker = new window.AMap.Marker({
                position: center,
                draggable: true,
                cursor: 'move'
            })
            
            this.locationPickerMap.add(this.locationPickerMarker)
            
            // 初始化选中位置
            this.selectedLocation.lng = center[0]
            this.selectedLocation.lat = center[1]
            this.selectedLocation.address = '正在获取地址...'
            
            // 获取初始位置的地址
            this.getAddressFromLocation(center[0], center[1])
            
            const that = this
            
            // 地图点击事件
            this.locationPickerMap.on('click', function(e) {
                const lng = e.lnglat.getLng()
                const lat = e.lnglat.getLat()
                
                // 更新标记位置
                that.locationPickerMarker.setPosition([lng, lat])
                
                // 更新选中位置
                that.selectedLocation.lng = lng
                that.selectedLocation.lat = lat
                
                // 获取地址信息
                that.getAddressFromLocation(lng, lat)
            })
            
            // 标记拖拽事件
            this.locationPickerMarker.on('dragend', function(e) {
                const lng = e.lnglat.getLng()
                const lat = e.lnglat.getLat()
                
                // 更新选中位置
                that.selectedLocation.lng = lng
                that.selectedLocation.lat = lat
                
                // 获取地址信息
                that.getAddressFromLocation(lng, lat)
            })
            
            // 添加定位控件
            this.locationPickerMap.plugin(['AMap.Geolocation'], function() {
                const geolocation = new window.AMap.Geolocation({
                    enableHighAccuracy: true,
                    timeout: 10000,
                    offset: [10, 20],
                    zoomToAccuracy: true,
                    position: 'RB'
                })
                
                that.locationPickerMap.addControl(geolocation)
                
                geolocation.on('complete', function(data) {
                    const lng = data.position.getLng()
                    const lat = data.position.getLat()
                    
                    // 更新标记位置
                    that.locationPickerMarker.setPosition([lng, lat])
                    that.locationPickerMap.setCenter([lng, lat])
                    
                    // 更新选中位置
                    that.selectedLocation.lng = lng
                    that.selectedLocation.lat = lat
                    
                    // 优先使用定位返回的格式化地址
                    if (data.formattedAddress) {
                        that.selectedLocation.address = data.formattedAddress
                    } else {
                        // 如果定位没有返回地址，通过逆地理编码获取
                        that.getAddressFromLocation(lng, lat)
                    }
                    
                    that.$message.success('定位成功')
                })
                
                geolocation.on('error', function(data) {
                    that.$message.warning('定位失败：' + data.message)
                })
            })
        },
        
        // 根据经纬度获取地址信息
        getAddressFromLocation(lng, lat) {
            const that = this
            
            // 首先尝试使用Web API进行逆地理编码
            this.getAddressViaWebAPI(lng, lat, function(success, address) {
                if (success) {
                    that.selectedLocation.address = address
                    console.log('Web API地址解析成功:', address)
                } else {
                    // Web API失败，尝试使用JavaScript API
                    that.getAddressViaJSAPI(lng, lat)
                }
            })
        },
        
        // 使用Web API进行逆地理编码
        getAddressViaWebAPI(lng, lat, callback) {
            const url = 'https://restapi.amap.com/v3/geocode/regeo'
            const params = new URLSearchParams({
                key: this.mapConfig.districtKey,
                location: `${lng},${lat}`,
                poitype: '',
                radius: '1000',
                extensions: 'all',
                batch: 'false',
                roadlevel: '0'
            })
            
            console.log(`使用Web API进行逆地理编码: ${lng}, ${lat}`)
            
            fetch(`${url}?${params.toString()}`)
                .then(response => response.json())
                .then(data => {
                    console.log('Web API逆地理编码结果:', data)
                    
                    if (data.status === '1' && data.regeocode) {
                        const regeocode = data.regeocode
                        let detailAddress = ''
                        
                        if (regeocode.formatted_address) {
                            detailAddress = regeocode.formatted_address
                        } else {
                            // 手动拼接地址
                            const addressComponent = regeocode.addressComponent
                            if (addressComponent) {
                                const parts = []
                                if (addressComponent.province) parts.push(addressComponent.province)
                                if (addressComponent.city && addressComponent.city !== addressComponent.province) {
                                    parts.push(addressComponent.city)
                                }
                                if (addressComponent.district) parts.push(addressComponent.district)
                                if (addressComponent.township) parts.push(addressComponent.township)
                                
                                // 添加道路信息
                                if (regeocode.roads && regeocode.roads.length > 0) {
                                    parts.push(regeocode.roads[0].name)
                                }
                                
                                detailAddress = parts.join('')
                            }
                        }
                        
                        if (detailAddress) {
                            callback(true, detailAddress)
                            
                            // 根据用户选择决定是否更新行政区划选择
                            if (this.updateRegionFromAddress) {
                                const addressComponent = regeocode.addressComponent
                                if (addressComponent && addressComponent.adcode) {
                                    console.log('用户选择更新地区，执行地区更新:', addressComponent.adcode)
                                    this.updateCavalueByAdcode(addressComponent.adcode)
                                }
                            } else {
                                console.log('用户未选择更新地区，保持当前地区选择')
                            }
                        } else {
                            callback(false, null)
                        }
                    } else {
                        console.warn('Web API逆地理编码失败:', data.info)
                        callback(false, null)
                    }
                })
                .catch(error => {
                    console.error('Web API逆地理编码网络错误:', error)
                    callback(false, null)
                })
        },
        
        // 使用JavaScript API进行逆地理编码（备用方案）
        getAddressViaJSAPI(lng, lat) {
            if (!this.geocoder) {
                console.warn('Geocoder未初始化，无法进行地址解析')
                this.selectedLocation.address = `地址解析失败 (${lng.toFixed(6)}, ${lat.toFixed(6)})`
                return
            }
            
            const that = this
            this.geocoder.getAddress([lng, lat], function(status, result) {
                console.log('JavaScript API逆地理编码结果:', status, result)
                
                if (status === 'complete' && result && result.regeocode) {
                    const regeocode = result.regeocode
                    let detailAddress = ''
                    
                    if (regeocode.formattedAddress) {
                        detailAddress = regeocode.formattedAddress
                    } else {
                        // 手动拼接地址
                        const addressComponent = regeocode.addressComponent
                        if (addressComponent) {
                            const parts = []
                            if (addressComponent.province) parts.push(addressComponent.province)
                            if (addressComponent.city && addressComponent.city !== addressComponent.province) {
                                parts.push(addressComponent.city)
                            }
                            if (addressComponent.district) parts.push(addressComponent.district)
                            if (addressComponent.township) parts.push(addressComponent.township)
                            if (addressComponent.street) parts.push(addressComponent.street)
                            if (addressComponent.streetNumber) parts.push(addressComponent.streetNumber)
                            
                            detailAddress = parts.join('')
                        }
                    }
                    
                    if (detailAddress) {
                        that.selectedLocation.address = detailAddress
                        
                        // 根据用户选择决定是否更新行政区划选择
                        if (that.updateRegionFromAddress) {
                            const addressComponent = regeocode.addressComponent
                            if (addressComponent && addressComponent.adcode) {
                                console.log('用户选择更新地区，执行地区更新:', addressComponent.adcode)
                                that.updateCavalueByAdcode(addressComponent.adcode)
                            }
                        } else {
                            console.log('用户未选择更新地区，保持当前地区选择')
                        }
                    } else {
                        that.selectedLocation.address = `地址解析失败 (${lng.toFixed(6)}, ${lat.toFixed(6)})`
                    }
                } else {
                    console.warn('JavaScript API地址解析失败:', status)
                    that.selectedLocation.address = `地址解析失败 (${lng.toFixed(6)}, ${lat.toFixed(6)})`
                }
            })
        },
        
        // 确认选择的地图位置
        confirmMapLocation() {
            if (!this.selectedLocation.lng || !this.selectedLocation.lat) {
                this.$message.warning('请先选择一个位置')
                return
            }
            
            // 检查是否已获取到有效的详细地址
            if (!this.isValidAddress(this.selectedLocation.address)) {
                this.$message.warning('正在获取地址信息，请稍等...')
                
                // 重新尝试获取地址
                this.getAddressFromLocation(this.selectedLocation.lng, this.selectedLocation.lat)
                
                // 延迟重试确认
                setTimeout(() => {
                    this.confirmMapLocation()
                }, 2000)
                return
            }
            
            // 更新表单数据
            this.longitude = this.selectedLocation.lng.toString()
            this.latitude = this.selectedLocation.lat.toString()
            this.input = this.selectedLocation.address
            
            // 更新编辑地图
            if (this.editMap) {
                this.editMap.setCenter([this.selectedLocation.lng, this.selectedLocation.lat])
                this.updateEditMapMarker(this.selectedLocation.lng, this.selectedLocation.lat)
            }
            
            this.$message.success('位置已更新')
            this.closeMapLocationPicker()
        },
        
        // 验证地址是否有效
        isValidAddress(address) {
            if (!address) return false
            
            // 如果是手动输入的地址且不为空，认为是有效的
            if (this.manualAddress && this.manualAddress.trim() && address === this.manualAddress.trim()) {
                return true
            }
            
            // 排除无效的地址格式
            const invalidPatterns = [
                '获取地址中',
                '地址解析失败',
                '位置:',
                '未知地址'
            ]
            
            return !invalidPatterns.some(pattern => address.includes(pattern))
        },
        
        // 手动地址输入变化处理
        onManualAddressChange() {
            // 当用户手动输入地址时，更新选中地址
            if (this.manualAddress.trim()) {
                this.selectedLocation.address = this.manualAddress.trim()
            }
        },
        
        // 重试地址解析
        retryAddressResolution() {
            if (this.selectedLocation.lng && this.selectedLocation.lat) {
                this.selectedLocation.address = '正在重新获取地址...'
                this.getAddressFromLocation(this.selectedLocation.lng, this.selectedLocation.lat)
            }
        },
        
        // 根据station数据设置初始的地区选择
        setInitialRegionSelection() {
            // 确保 station 对象存在
            if (!this.station) {
                console.warn('Station 对象未初始化，跳过地区选择设置')
                return
            }
            
            // 如果station中有地区代码信息，尝试设置级联选择器的值
            if (this.station.provinceCode || this.station.cityCode || this.station.countyCode) {
                const regionCodes = []
                
                if (this.station.provinceCode) {
                    regionCodes.push(this.station.provinceCode)
                }
                if (this.station.cityCode && this.station.cityCode !== this.station.provinceCode) {
                    regionCodes.push(this.station.cityCode)
                }
                if (this.station.countyCode && this.station.countyCode !== this.station.cityCode) {
                    regionCodes.push(this.station.countyCode)
                }
                
                if (regionCodes.length > 0) {
                    this.cavalue = regionCodes
                    console.log('设置初始地区选择:', regionCodes, {
                        province: this.station.province,
                        city: this.station.city,
                        county: this.station.county
                    })
                }
            }
            
            // 如果没有地区代码但有地区名称，尝试通过名称查找
            else if (this.station.province) {
                this.findRegionCodesByName()
            }
        },
        
        // 通过地区名称查找对应的代码
        findRegionCodesByName() {
            // 确保 station 对象存在
            if (!this.station) {
                console.warn('Station 对象未初始化，跳过地区名称查找')
                return
            }
            
            // 在options中查找匹配的省份
            if (this.options && this.options.length > 0) {
                const province = this.options.find(opt => opt.label === this.station.province)
                if (province) {
                    const regionCodes = [province.value]
                    
                    // 如果有市级信息，继续查找
                    if (this.station.city && province.children) {
                        const city = province.children.find(opt => opt.label === this.station.city)
                        if (city) {
                            regionCodes.push(city.value)
                            
                            // 如果有区县信息，继续查找
                            if (this.station.county && city.children) {
                                const county = city.children.find(opt => opt.label === this.station.county)
                                if (county) {
                                    regionCodes.push(county.value)
                                }
                            }
                        }
                    }
                    
                    this.cavalue = regionCodes
                    console.log('通过名称设置地区选择:', regionCodes)
                }
            } else {
                // 如果options还没有加载完成，延迟重试
                setTimeout(() => {
                    this.findRegionCodesByName()
                }, 1000)
            }
        },
        
        /**
         * 将"HH:mm"格式字符串转换为当日总秒数
         * @param {string} timeStr - 时间字符串，格式为"HH:mm"
         * @returns {number} 当日总秒数，异常格式返回-1
         */
        timeStrToSeconds(timeStr) {
            // 步骤1：拆分字符串（按冒号分割）
            const timeParts = timeStr.trim().split(':');
            // 步骤2：校验格式是否合法（必须是长度为2的数组）
            if (timeParts.length !== 2) {
                console.error("无效的时间格式，需为HH:mm");
                return -1;
            }
            // 步骤3：提取并转换为数字，复用方案一的换算逻辑
            const hours = Number(timeParts[0]);
            const minutes = Number(timeParts[1]);
            // 合法性校验：确保为非负数字，且分钟不超过59、小时不超过23
            const h = Math.floor(Number(hours));
            const m = Math.floor(Number(minutes));
            if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) {
                console.error("无效的时间参数");
                return -1;
            }
            // 核心换算公式
            return h * 3600 + m * 60;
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
    flex: 1;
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
            .edit-actions {
                margin-left: auto;
                display: flex;
                gap: 8px;
                .save-btn {
                    color: #F56D1C;
                    border: 1px solid #F56D1C;
                }
                .cancel-btn {
                    color: #666666;
                    border: 1px solid #C9C9C9;
                }
                span {
                    margin-left: 0;
                }
            }
        }
        .liststyle{
            display: flex;
            margin-top: 8px;
            .t1{
                font-weight: bold;
                font-size: 14px;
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
                        font-size: 12px;
                        color: #333333;
                        line-height: 20px;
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
                font-size: 14px;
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
    width: 400px;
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
        box-shadow: 4px 4px 8px #E9E9E9;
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
                gap: 8px;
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
                    font-size: 10px;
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

/* 地图定位选择器样式 */
.map-location-picker {
    .picker-instructions {
        background: #f0f9ff;
        border: 1px solid #bfdbfe;
        border-radius: 4px;
        padding: 12px;
        margin-bottom: 10px;
        
        p {
            margin: 0;
            color: #1e40af;
            font-size: 14px;
        }
    }
    
    .location-info {
        background: #f9fafb;
        border: 1px solid #e5e7eb;
        border-radius: 4px;
        padding: 12px;
        margin-top: 10px;
        
        p {
            margin: 0 0 8px 0;
            font-size: 14px;
            color: #374151;
            
            &:last-child {
                margin-bottom: 0;
            }
            
            strong {
                color: #111827;
            }
        }
        
        .address-note {
            color: #D97706 !important;
            font-size: 13px !important;
            background: #FEF3C7;
            padding: 8px;
            border-radius: 4px;
            border: 1px solid #F59E0B;
            
            i {
                margin-right: 4px;
            }
        }
        
        .region-update-option {
            margin-top: 12px;
            padding: 12px;
            background: #f8f9fa;
            border: 1px solid #e9ecef;
            border-radius: 4px;
            
            .el-checkbox {
                margin-bottom: 6px;
            }
            
            .option-hint {
                margin: 0;
                font-size: 12px;
                color: #6c757d;
                line-height: 1.4;
            }
        }
        
        .manual-address-input {
            margin-top: 12px;
            
            .address-options {
                margin: 8px 0;
                display: flex;
                align-items: center;
                
                .el-button {
                    margin-right: 0;
                }
            }
            
            .el-textarea {
                margin-top: 8px;
            }
        }
    }
}

.boxlist{
  height: 222px;
  margin-top: 10px;
background: #FFFFFF;
border-radius: 4px;

}
.titleboxlist{
  width: 100%;
        padding: 0px 20px 25px 20px;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        .t1{
            font-weight: 500;
            font-size: 18px;
            color: #000000;
        }
        .t2{
          font-size: 14px;
          color: #F56D1C;
            margin-left: auto;
        }
        }
.datalistbox{
  width: 50%;
  height: 130px;
  padding-left: 20px;
  box-sizing: border-box;
  border-right: 1px solid #f5f5f5;
  .datalistlable{
    width: 100%;
    font-weight: 500;
    font-size: 16px;
    color: #F56D1C;
  }
  .datalistnum{
    span{
      display: block;
    }
    .t1{
      font-weight: 500;
font-size: 14px;
color: #7E7E7E;
margin-top: 30px;
    }
    .t2{
      font-family: FZZhengHeiS-DB-GB;
font-weight: 400;
font-size: 28px;
margin-top: 10px;
color: #333333;
    }
    }
}
::v-deep .el-dialog__body {
    padding: 20px;
}

::v-deep .dialog-footer {
    text-align: right;
    
    .el-button {
        margin-left: 10px;
    }
}
</style>
