import request from '@/utils/request'
import { parseStrEmpty } from "@/utils/ruoyi";

// 查询历史订单列表
export function historyList(data) {
  return request({
    url: '/order/history/list',
    method: 'get',
    params: data
  })
}
//查看电站列表
export function stationList(data) {
  return request({
    // url: '/station/list',
    url: '/platform/station/list',
    method: 'get',
    params: data
  })
}
//查看电站列表
export function platformstationList(data) {
  return request({
    url: '/platform/station/list',
    method: 'get',
    params: data
  })
}
export function platformindex(data) {
  return request({
    url: '/platform/index',
    method: 'post',
    data: data
  })
}
//抢列表

export function gunList(data) {
  return request({
    // url: '/gun/list',
    url: '/platform/gun/list',
    method: 'get',
    params: data
  })
}
//企业列表
export function companyList(data) {
  return request({
    url: '/company/list',
    method: 'get',
    params: data
  })
}
//获取历史订单统计

export function historystatistics(data) {
  return request({
    url: '/order/history/statistics',
    method: 'get',
    params: data
  })
}
//获取shishi订单统计

export function realorderstatistics(data) {
  return request({
    url: '/order/realorder/statistics',
    method: 'get',
    params: data
  })
}
//获取实时订单
export function stationorderlist(data) {
  return request({
    url: '/order/realorder/list',
    method: 'get',
    params: data
  })
}
//财务总览
export function financeData(data) {
  return request({
    url: '/finance/index',
    method: 'post',
    data: data
  })
}
//财务总览底部
export function financeDatabottom(data) {
  return request({
    url: '/finance/indexBottom',
    method: 'post',
    data: data
  })
}
//订单导出
export function historyexport(data) {
  return request({
    url: '/order/export',
    method: 'post',
    data: data
  })
}
//提现账单统计
export function withdrawStatics(data) {
  return request({
    url: '/withdraw/statics',
    method: 'post',
    data: data
  })
}
//提现列表
export function withdrawlist(data) {
  return request({
    url: '/withdraw/list',
    method: 'get',
    params: data
  })
}
//提现申请
export function withdrawsq(data) {
  return request({
    url: '/withdraw/withdraw',
    method: 'post',
    data: data
  })
}
//结算统计
export function plastatics(data) {
  return request({
    url: '/platformSettlement/statics',
    method: 'get',
    params: data
  })
}
//结算统计列表
export function plalist(data) {
  return request({
    url: '/platformSettlement/list',
    method: 'get',
    params: data
  })
}
//开票统计
export function invoicestatics(data) {
  return request({
    url: '/invoice/statics',
    method: 'get',
    params: data
  })
}
//开票列表
export function invoicelist(data) {
  return request({
    url: '/invoice/list',
    method: 'get',
    params: data
  })
}
//订单详情
export function chargeOrderDetail(data) {
  return request({
    url: '/order/chargeOrderDetail/'+data.chargeOrderId,
    method: 'get',
    params: data
  })
}
//用户详情
export function usercustomerDetail(data) {
  return request({
    url: '/consumption/customer/detail/'+data.Id,
    method: 'get',
    params: data
  })
}
//本月新增用户
export function monthlystatistics(data) {
  return request({
    url: '/patron/monthly-registration-statistics',
    method: 'get',
    params: data
  })
}

//机构用户详情
export function usertenantDetail(data) {
  return request({
    url: '/tenant/'+data.Id,
    method: 'get',
    params: data
  })
}
//商户用户详情
export function userfranchiseDetail(data) {
  return request({
    url: '/franchise/'+data.Id,
    method: 'get',
    params: data
  })
}
//商户电站数量

export function userfranchisestatistics(data) {
  return request({
    url: '/franchise/statistics/'+data.Id,
    method: 'get',
    params: data
  })
}
//经营总览header
export function busheader(data) {
  return request({
    url: '/business/overview/header',
    method: 'get',
    params: data
  })
}
//经营总览top
export function bustop(data) {
  return request({
    url: '/business/overview/top',
    method: 'get',
    params: data
  })
}
//周期报表
export function buslist(data) {
  return request({
    url: '/business/overview/list',
    method: 'get',
    params: data
  })
}
//时期统计
export function statistics_periodStatistics(data) {
  return request({
    url: '/statistics/periodStatistics',
    method: 'get',
    params: data
  })
}
//小时统计
export function statistics_hourStatistics(data) {
  return request({
    url: '/statistics/hourStatistics',
    method: 'get',
    params: data
  })
}
//电站统计
export function statistics_stationStatistics(data) {
  return request({
    url: '/statistics/stationStatistics',
    method: 'get',
    params: data
  })
} 
//终端统计
export function statistics_gunStatistics(data) {
  return request({
    url: '/statistics/gunStatistics',
    method: 'get',
    params: data
  })
}
//峰谷日表
export function statistics_peakDayStatistics(data) {
  return request({
    url: '/statistics/peakDayStatistics',
    method: 'get',
    params: data
  })
}
//峰谷月表
export function statistics_peakMonthStatistics(data) {
  return request({
    url: '/statistics/peakMonthStatistics',
    method: 'get',
    params: data
  })
}
//站点维度统计
export function statistics_stationCompareStatistics(data) {
  return request({
    url: '/statistics/stationCompareStatistics',
    method: 'get',
    params: data
  })
}
//统计时间
export function statistics_compareStatisticsDate(data) {
  return request({
    url: '/statistics/compareStatisticsDate',
    method: 'get',
    params: data
  })
}
//终端维度统计
export function statistics_gunCompareStatistics(data) {
  return request({
    url: '/statistics/gunCompareStatistics',
    method: 'get',
    params: data
  })
}
//账号管理
export function account_index(data) {
  return request({
    url: '/account/index',
    method: 'post',
    data: data
  })
}
//员工管理
export function account_userlist(data) {
  return request({
    url: '/account/user/list',
    method: 'post',
    data: data
  })
}
//开票
export function invoicekp(data) {
  return request({
    url: '/invoice/invoice',
    method: 'post',
    data: data
  })
}
//消息列表
export function notice_list(data) {
  return request({
    url: '/notice/list',
    method: 'post',
    data: data
  })
}
//电站列表
export function station_list(data) {
  return request({
    url: '/station/page/list',
    method: 'get',
    params: data
  })
}
//编辑电站信息
export function station_edit(data) {
  return request({
    url: '/station/edit',
    method: 'post',
    data: data
  })
}
//终端管理-终端列表
export function terminal_list(data) {
  return request({
    url: '/gun/terminal/list',
    method: 'get',
    params: data
  })
}
//电站监控-终端列表
export function monitor_list(data) {
  return request({
    url: '/gun/monitor/list',
    method: 'get',
    params: data
  })
}
//首页数据
export function home_index(data) {
  return request({
    url: '/home/index',
    method: 'post',
    data: data
  })
}
//充电价格展示
export function charge_price(data) {
  return request({
    url: '/charge/price/list/'+data.stationId,
    method: 'get',
    params: data
  })
}
//充电价格标准资费列表
export function charge_list(data) {
  return request({
    url: '/charge/list/'+data.stationId,
    method: 'get',
    params: data
  })
}
//电站详情信息
export function stationDetail(data) {
  return request({
    url: '/station/detail/'+ parseStrEmpty(data.stationId),
    method: 'get',
    params: data
  })
}
//修改充电资费

export function charge_standardedit(data) {
  return request({
    url: '/charge/standard/edit',
    method: 'post',
    data: data
  })
}
//更新价格标准

export function charge_priceedit(data) {
  return request({
    url: '/charge/price/edit',
    method: 'post',
    data: data
  })
}
//新增充电限制
export function charge_limitadd(data) {
  return request({
    url: '/charge/limit/add',
    method: 'post',
    data: data
  })
}

//电站费用信息
export function chargeList(data) {
  return request({
    url: '/charge/list/'+parseStrEmpty(data.stationId),
    method: 'get',
    params: data
  })
}

//充电经营数据
export function stationBusinessList(data) {
  return request({
    url: '/station/business/'+parseStrEmpty(data.stationId)+'/'+parseStrEmpty(data.merchantId),
    method: 'get',
    params: data
  })
}


//充电终端信息
export function stationTerminalList(data) {
  return request({
    url: '/station/terminal/'+parseStrEmpty(data.stationId)+'/'+parseStrEmpty(data.merchantId),
    method: 'get',
    params: data
  })
}

//充电站信息编辑
export function stationEdit(data) {
  return request({
    url: '/station/edit',
    method: 'post',
    data: data
  })
}

//充电站信息编辑
export function dictData(data) {
  return request({
    url: '/dict/data',
    method: 'get',
    params: data
  })
}
//终端明细
export function terminaldata(data) {
  return request({
    url: '/station/terminal',
    method: 'get',
    params: data
  })
}
//终端修改
export function gunteredit(data) {
  return request({
    url: '/gun/terminal/edit',
    method: 'post',
    data: data
  })
}
 
//员工删除

export function accountuserdel(data) {
  return request({
    url: '/account/user/delete',
    method: 'post',
    data: data
  })
}
//账号编辑
export function accountedit(data) {
  return request({
    url: '/account/edit',
    method: 'post',
    data: data
  })
}
export function accountdelete(data) {
  return request({
    url: '/account/delete',
    method: 'post',
    data: data
  })
}
//月度渠道电量排行
export function monthchannel(data) {
  return request({
    url: '/order/month/channel',
    method: 'get',
    params: data
  })
}
//月度渠道电量排行首页
export function platformchannel(data) {
  return request({
    url: '/platform/channel',
    method: 'post',
    data: data
  })
}
//运营商列表

export function merchantlist(data) {
  return request({
    url: '/platform/merchant/list',
    method: 'get',
    params: data
  })
}

//渠道排行 接口地址
export function monthchannelsort(data) {
  return request({
    url: '/order/channel/sort',
    method: 'get',
    params: data
  })
}
//告警中心

export function reportcentre(data) {
  return request({
    url: '/order/report/centre',
    method: 'get',
    params: data
  })
}
//占用订单
export function occupyorder(data) {
  return request({
    url: '/order/occupy/order',
    method: 'get',
    params: data
  })
}
//占用订单
export function occupystatistics(data) {
  return request({
    url: '/order/today/occupy/statistics',
    method: 'get',
    params: data
  })
}
//图表

export function getpowerStatistics(data) {
  return request({
    url: '/statistics/powerStatistics',
    method: 'get',
    params: data
  })
}
export function getpriceStatistics(data) {
  return request({
    url: '/statistics/priceStatistics',
    method: 'get',
    params: data
  })
}
//对比图


export function overviewcompare(data) {
  return request({
    url: '/business/overview/compare',
    method: 'post',
    data: data
  })
}
//新增用户
export function accountuseradd(data) {
  return request({
    url: '/account/user/add',
    method: 'post',
    data: data
  })
}
//分润接口
export function profitSharinglist(data) {
  return request({
    url: '/profitSharing/list',
    method: 'get',
    params: data
  })
}

export function profitSharingadd(data) {
  return request({
    url: '/profitSharing/add',
    method: 'put',
    data: data
  })
}

export function profitSharingupdate(data) {
  return request({
    url: '/profitSharing/update',
    method: 'put',
    data: data
  })
}

//删除
export function profitSharingdelete(data) {
  return request({
    url: '/profitSharing/delete/'+ parseStrEmpty(data.id),
    method: 'DELETE'
  })
}
//详情
export function profitdetail(data) {
  return request({
    url: '/profitSharing/info/'+ parseStrEmpty(data.profitId),
    method: 'get',
    params: data
  })
}
//jigou消费详情
export function tenantbalance(data) {
  return request({
    url: '/tenant/balance/'+ data.companyId,
    method: 'get',
    params: data
  })
}
//新增商户
export function franchiseadd(data) {
  return request({
    url: '/franchise',
    method: 'post',
    data: data
  })
}
//
export function profitstatistics(data) {
  return request({
    url: '/profitSharing/statistics',
    method: 'get',
    params: data
  })
}
//用户接口
//用户列表
export function patronlist(data) {
  return request({
    url: '/patron/list',
    method: 'get',
    params: data
  })
}
//机构列表
export function patroncompanylist(data) {
  return request({
    url: '/patron/company-list',
    method: 'get',
    params: data
  })
}

//首页用户总览信息
export function patronstatistics(data) {
  return request({
    url: '/patron/statistics',
    method: 'get',
    params: data
  })
}
//首页用户性别
export function patronsex(data) {
  return request({
    url: '/patron/sex-statistics',
    method: 'get',
    params: data
  })
}
//首页用户年龄
export function patronage(data) {
  return request({
    url: '/patron/age-group-statistics',
    method: 'get',
    params: data
  })
}
//首页用户占比
export function patronsource(data) {
  return request({
    url: '/patron/source-statistics',
    method: 'get',
    params: data
  })
}
//首页用户系统
export function patronsystem(data) {
  return request({
    url: '/patron/system-source-statistics',
    method: 'get',
    params: data
  })
}
//查询会员等级数量
export function patronlevelusers(data) {
  return request({
    url: '/patron/star-level-users',
    method: 'get',
    params: data
  })
}
//查询机构列表
export function tenantlist(data) {
  return request({
    url: '/tenant/list',
    method: 'get',
    params: data
  })
}
//机构列表账户余额
export function patronbalance(data) {
  return request({
    url: '/patron/institution-balance',
    method: 'get',
    params: data
  })
}
//商户列表查询
export function franchiselist(data) {
  return request({
    url: '/franchise/list',
    method: 'get',
    params: data
  })
}
//统计商户数量
export function franchiseview(data) {
  return request({
    url: '/franchise',
    method: 'get',
    params: data
  })
}
//统计商户数量
export function franchiseviewtype(data) {
  return request({
    url: '/franchise/statistics/all',
    method: 'get',
    params: data
  })
}
//查询机构总数
export function institutiontotal(data) {
  return request({
    url: '/patron/institution-total',
    method: 'get',
    params: data
  })
}





