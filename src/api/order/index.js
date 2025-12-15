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
    url: '/station/list',
    method: 'get',
    params: data
  })
}
//抢列表

export function gunList(data) {
  return request({
    url: '/gun/list',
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
    url: '/order/chargeOrderDetail',
    method: 'post',
    data: data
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