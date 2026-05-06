<template>
    <div class="map-container001">
      <!-- 搜索框 -->
      <div class="search-box">
        <el-input
          v-model="searchKey"
          placeholder="输入地点关键词"
          @keyup.enter="handleSearch"
        >
          <template #append>
            <el-button icon="el-icon-search" @click="handleSearch" />
          </template>
        </el-input>
      </div>
  
      <!-- 地图容器 -->
      <div id="map-container001" style="height: 60vh; width: 100%"></div>
  
      <!-- 选点信息 -->
      <div v-if="selectedLocation" class="location-info">
        <div>
          <h3>选点位置信息</h3>
          <p>地址：{{ selectedLocation.address }}</p>
          <p>经纬度：{{ selectedLocation.position.join(', ') }}</p>
        </div>
        <el-button style="height: 50px;" size="mini" type="primary" @click.native="handleConfirm">确认选点</el-button>
        
      </div>
  
      <!-- 搜索结果列表 -->
      <div v-if="searchResults.length" class="result-list">
        <div
          v-for="(item, index) in searchResults"
          :key="item.id"
          class="result-item"
          :class="{ 'selected-item': selectedResultIndex === index }"
          @click="handleResultClick(index)"
        >
          <div class="title">{{ item.name }}</div>
          <div class="address">{{ item.address }}</div>
          <div class="distance">距离：{{ item.distance }}米</div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        map: null,
        placeSearch: null,
        geocoder: null,
        searchKey: '',
        searchResults: [],
        markers: [],
        infoWindow: null,
        selectedLocation: null,
        selectedResultIndex: -1,
        clickMarker: null,
        chooseInfo:{
          latitude: 0,
          longitude: 0,
          address: ''
        }
      };
    },
    mounted() {
      console.log('mounted');
      this.initMap();
    },
    methods: {
      initMap() {
        const key = 'c384b521eb4ed118f22430c0927b29f7';
        const script = document.createElement('script');
        script.src = `https://webapi.amap.com/maps?v=2.0&key=${key}`;
        script.onload = () => {
          this.$nextTick(() => {
            // 初始化地图
            this.map = new AMap.Map('map-container001', {
              zoom: 13,
              center: [116.397428, 39.90923]
            });
            /**
             * 定位当前位置，并将地图中心点移动到定位点
             */
            AMap.plugin('AMap.Geolocation', ()=> {
              var geolocation = new AMap.Geolocation({
                  enableHighAccuracy: true, // 是否使用高精度定位
                  timeout: 10000,           // 定位超时时间
                  zoomToAccuracy: true,     // 定位成功后自动调整地图视野
                  showMarker: true,         // 定位成功后显示标记
                  showCircle: true,         // 显示定位精度范围
                  panToLocation: true       // 定位成功后将地图中心移动到定位点
              });
 
              this.map.addControl(geolocation); // 将定位控件添加到地图
              geolocation.getCurrentPosition(function(status, result) {
                  if (status === 'complete') {
                      console.log('定位成功', result);
                      // 可以在这里处理定位成功后的逻辑，例如设置地图中心点
                      this.map.setCenter(result.position);
                  } else {
                      console.error('定位失败', result);
                  }
              });
            });
  
            // 初始化地理编码服务
            AMap.plugin('AMap.Geocoder',  ()=> {
            this.geocoder = new AMap.Geocoder({
              city: "全国",
              radius: 1000
            });
          });
          
  
            // 初始化地点搜索
            AMap.plugin(['AMap.PlaceSearch', 'AMap.AutoComplete'], () => {
              console.log('初始化地点搜索')
              this.placeSearch = new AMap.PlaceSearch({
                pageSize: 10,
                //加上map即标记搜索结果
                //map: this.map,
                panel: 'result-list',
                autoFitView: true // 自动调整视野
              });
  
  
              // 绑定事件
              AMap.Event.addListener(this.placeSearch, 'complete', this.handleSearchComplete);
            });
  
            // 绑定地图点击事件
            this.map.on('click', this.handleMapClick);
          });
        };
        document.head.appendChild(script);
      },
  
      /**
       * 点击搜索后触发
       */
      handleSearch() {
        console.log('搜索按钮点击');
        if (!this.searchKey.trim()) return;
        console.log('搜索按钮点击1');
        this.clearMarkers();
        this.selectedResultIndex = -1;
        this.placeSearch.search(this.searchKey);
      },
  
      handleSearchComplete(data) {
        console.log('搜索完成', data);
        this.searchResults = data.poiList.pois.map(poi => ({
          id: poi.id,
          name: poi.name,
          address: poi.address,
          location: poi.location,
          distance: Math.round(poi.distance)
        }));
      },
  
      handleResultClick(index) {
        this.selectedResultIndex = index;
        const target = this.searchResults[index];
        this.map.setCenter(target.location);
        this.addMarker(target, true);
        this.showInfoWindow(target);
        console.log('选中的地点：', target);
        //触发地图点击事件
        this.handleMapClick({lnglat:target.location});
      },
  
      handleMapClick(e) {
        console.log('地图点击事件', e);
        //this.searchKey= '';
        this.clearMarkers();
        this.selectedResultIndex = -1;
        this.selectedLocation = null;
  
        // 添加点击标记
        this.addClickMarker(e.lnglat);
  
        // 逆地理编码
        this.geocoder.getAddress(e.lnglat, (status, result) => {
          if (status === 'complete' && result.regeocode) {
            this.selectedLocation = {
              position: [e.lnglat.lng, e.lnglat.lat],
              address: result.regeocode.formattedAddress
            };
          }
          this.map.setCenter([e.lnglat.lng, e.lnglat.lat]);
       
  
        });
        
      },
  
      addMarker(poi, isSearchResult = false) {
        const marker = new AMap.Marker({
          position: poi.location,
          content: isSearchResult ? 
            '<div class="result-marker">📍</div>' :
            '<div class="click-marker">📍</div>',
          offset: new AMap.Pixel(-10, -30)
        });
  
        marker.on('click', () => {
          this.showInfoWindow(poi);
        });
  
        this.map.add(marker);
        this.markers.push(marker);
      },
  
      addClickMarker(lnglat) {
        this.clickMarker = new AMap.Marker({
          position: lnglat,
          content: '<div class="click-marker">📍</div>',
          offset: new AMap.Pixel(-10, -30)
        });
        this.map.add(this.clickMarker);
        this.markers.push(this.clickMarker);
      },
  
      showInfoWindow(poi) {
        if (this.infoWindow) this.infoWindow.close();
        
        this.infoWindow = new AMap.InfoWindow({
          content: `<div class="info-window">
                      <h4>${poi.name}</h4>
                      <p>${poi.address}</p>
                      ${poi.distance ? `<p>距离：${poi.distance}米</p>` : ''}
                    </div>`,
          offset: new AMap.Pixel(0, -30)
        });
        
        this.infoWindow.open(this.map, poi.location);
      },
  
      clearMarkers() {
        // 清除所有标记
        this.markers.forEach(marker => this.map.remove(marker));
        this.markers = [];
        if (this.clickMarker) {
          this.map.remove(this.clickMarker);
          this.clickMarker = null;
        }
      },
 
       //确认选点
        handleConfirm() {
            console.log("点击确认按钮")
            this.$emit('confirmAddress', {
                address: this.selectedLocation.address,
                lat: this.selectedLocation.position[1],
                lng: this.selectedLocation.position[0],
            });
        }
    },
    beforeDestroy() {
      if (this.map) {
        this.map.destroy();
        this.map = null;
      }
    },
  
   
  };
  </script>
  
  <style scoped>
  .map-container001 {
    display: flex;
    flex-direction: column;
    height: 100vh;
  }
  
  .search-box {
    padding: 20px;
    background: #fff;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    z-index: 999;
  }
  
  #map-container001 {
    flex: 1;
    min-height: 400px;
  }
  
  .location-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 6px;
    background: #f8f9fa;
    border-top: 1px solid #eee;
  }
  
  .result-list {
    max-height: 40vh;
    overflow-y: auto;
    background: white;
    box-shadow: 0 -2px 8px rgba(0,0,0,0.05);
  }
  
  .result-item {
    padding: 6px;
    border-bottom: 1px solid #eee;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .result-item:hover {
    background: #f8f9fa;
  }
  
  .selected-item {
    background: #e6f7ff !important;
    border-left: 4px solid #1890ff;
  }
  
  .title {
    font-weight: 500;
    color: #333;
    margin-bottom: 4px;
  }
  
  .address {
    color: #666;
    font-size: 0.9em;
    margin-bottom: 4px;
  }
  
  .distance {
    color: #1890ff;
    font-size: 0.85em;
  }
  
  /* 信息窗口样式 */
  .info-window {
    padding: 8px;
    min-width: 200px;
  }
  
  .info-window h4 {
    margin: 0 0 8px;
    color: #333;
  }
  
  .info-window p {
    margin: 4px 0;
    color: #666;
  }
  
  /* 标记样式 */
  .result-marker {
    font-size: 24px;
    color: #1890ff;
    text-shadow: 0 2px 4px rgba(24,144,255,0.3);
  }
  
  .click-marker {
    font-size: 24px;
    color: #ff4d4f;
    text-shadow: 0 2px 4px rgba(255,77,79,0.3);
  }
  </style>