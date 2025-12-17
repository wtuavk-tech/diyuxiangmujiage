import { OrderEntry } from './types';

const CREATORS = ['陈清平', '吴会东', '管理员', '张三'];
const REGIONS = ['上海市崇明区', '新疆维吾尔自治区昌吉回族自治州奇台县', '山西省长治市潞城区', '江苏省南京市鼓楼区', '天津市河东区'];
const PROJECTS = ['专利申请', '跑道翻新', '消杀白蚁', '家电回收', '地毯清洗', '空调回收'];
const PRICE_TYPES = ['内部价', '公示价'];
const DETAILS = ['Udh大宝贝', '哈哈一点心意', '还不够格', '哈哈哈', '也好', '给个红包', '不对的', '脚后跟'];

export const MOCK_DATA: OrderEntry[] = Array.from({ length: 15 }).map((_, index) => ({
  id: index + 1,
  creator: CREATORS[index % CREATORS.length],
  createTime: `2025-12-${16 - index} 11:47:05`,
  updateTime: `2025-12-${16 - index} 11:47:05`,
  region: REGIONS[index % REGIONS.length],
  systemProject: PROJECTS[index % PROJECTS.length],
  subProject1: '',
  subProject2: '',
  priceType: PRICE_TYPES[index % PRICE_TYPES.length],
  priceDetail: DETAILS[index % DETAILS.length],
  status: index % 5 === 0, // Mostly false to match screenshot
  address: '',
  remark: '',
}));