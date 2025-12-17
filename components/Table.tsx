import React from 'react';
import { OrderEntry } from '../types';
import { ArrowUpDown } from 'lucide-react';

interface TableProps {
  data: OrderEntry[];
}

export const Table: React.FC<TableProps> = ({ data }) => {
  // Helper to render sortable header
  const SortableHeader = ({ label }: { label: string }) => (
    <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 group">
      {label}
      <ArrowUpDown className="w-3 h-3 text-gray-300 group-hover:text-blue-500" />
    </div>
  );

  return (
    <div className="bg-white rounded-sm shadow-sm border border-gray-200 min-h-[500px] flex flex-col">
      
      {/* Top Toolbar */}
      <div className="px-4 py-3 flex items-center gap-3 border-b border-gray-100">
        <button className="bg-[#1890FF] hover:bg-[#096DD9] text-white text-xs px-4 py-1.5 rounded shadow-sm">
            新增市场价
        </button>
        <button className="bg-[#1890FF] hover:bg-[#096DD9] text-white text-xs px-4 py-1.5 rounded shadow-sm">
            新增内部价
        </button>
      </div>

      <div className="overflow-x-auto flex-1 pb-4 w-full">
        <table className="min-w-full divide-y divide-gray-200 text-xs text-gray-600">
          <thead className="bg-[#f7f8fa]">
            <tr>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100 w-16">序号</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">录入人</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100"><SortableHeader label="录入时间" /></th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100"><SortableHeader label="修改时间" /></th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">地域</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">系统项目</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">子项目一</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">子项目二</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">价格类型</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">价格明细</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">入表状态</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">地址</th>
              <th className="px-4 py-3 text-left font-medium whitespace-nowrap border-r border-gray-100">备注</th>
              <th className="px-4 py-3 text-center font-medium whitespace-nowrap w-24">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.length > 0 ? (
              data.map((row, index) => (
                <tr key={row.id} className={`${index % 2 !== 0 ? 'bg-[#e6f7ff]' : 'bg-white'} hover:bg-blue-50 transition-colors`}>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.id}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.creator}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.createTime}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.updateTime}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap max-w-[150px] truncate" title={row.region}>{row.region}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.systemProject}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.subProject1}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.subProject2}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.priceType}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.priceDetail}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">
                    <div className={`w-8 h-4 rounded-full relative ${row.status ? 'bg-blue-500' : 'bg-gray-200'} cursor-pointer`}>
                        <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${row.status ? 'left-4.5' : 'left-0.5'}`}></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.address}</td>
                  <td className="px-4 py-3 border-r border-gray-100 whitespace-nowrap">{row.remark}</td>
                  <td className="px-4 py-3 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                        <button className="text-blue-500 hover:text-blue-700">修改</button>
                        <button className="text-red-500 hover:text-red-700">删除</button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
                <tr>
                    <td colSpan={14} className="h-96 text-center">
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <span>暂无数据</span>
                        </div>
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};