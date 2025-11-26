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