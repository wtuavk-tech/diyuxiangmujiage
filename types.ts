export interface OrderEntry {
  id: number;
  creator: string;           // 录入人
  createTime: string;        // 录入时间
  updateTime: string;        // 修改时间
  region: string;            // 地域
  systemProject: string;     // 系统项目
  subProject1: string;       // 子项目一
  subProject2: string;       // 子项目二
  priceType: string;         // 价格类型
  priceDetail: string;       // 价格明细
  status: boolean;           // 入表状态
  address: string;           // 地址
  remark: string;            // 备注
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
}