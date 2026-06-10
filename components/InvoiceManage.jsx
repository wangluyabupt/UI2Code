import React, { useState, useEffect } from 'react';

function InvoiceManage({ initialQuery = '' }) {
  const [searchText, setSearchText] = useState(initialQuery);
  const [inputValue, setInputValue] = useState(initialQuery);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    setSearchText(initialQuery);
    setInputValue(initialQuery);
  }, [initialQuery]);

  const mockInvoices = [
    { 
      id: 'JD20260528000326', 
      date: '2026-05-28 14:30',
      status: '已开票', 
      statusColor: 'text-[#52C41A]',
      canDownload: true
    },
    { 
      id: 'JD20260527000218', 
      date: '2026-05-27 09:15',
      status: '未开票', 
      statusColor: 'text-[#999999]',
      canDownload: false
    },
    { 
      id: 'JD20260525000165', 
      date: '2026-05-25 16:45',
      status: '部分开票', 
      statusColor: 'text-[#1890FF]',
      canDownload: true
    },
    { 
      id: 'JD20260520000156', 
      date: '2026-05-20 11:20',
      status: '发票冲红', 
      statusColor: 'text-[#F5222D]',
      canDownload: false
    },
    { 
      id: 'JD20260515000088', 
      date: '2026-05-15 08:00',
      status: '已冲红/作废', 
      statusColor: 'text-[#F5222D]',
      canDownload: false
    }
  ];

  const filteredInvoices = mockInvoices.filter(item => {
    const matchText = item.id.toLowerCase().includes(searchText.toLowerCase());
    let matchDate = true;
    const orderDate = item.date.substring(0, 10);
    if (startDate && orderDate < startDate) matchDate = false;
    if (endDate && orderDate > endDate) matchDate = false;
    return matchText && matchDate;
  });

  return (
    <div className="flex-1 h-full bg-[#F5F6F8] p-[24px] flex flex-col overflow-hidden" data-ai-alt="发票管理主容器">
      <div className="bg-white rounded-[12px] p-[20px] shadow-sm flex flex-col flex-1 overflow-hidden min-w-0" data-ai-alt="发票面板内容" data-ai-clip="true">
        <div className="mb-[20px]" data-ai-alt="搜索栏区域">
          <div className="flex flex-wrap items-center justify-between gap-[12px] mb-[12px]">
            <div className="text-[14px] font-bold text-[#333333]">订单编号检索</div>
            <div className="flex items-center gap-[8px]" data-ai-alt="时间筛选区域">
              <span className="text-[13px] text-[#666666]">下单时间：</span>
              <div className="flex items-center border-[1px] border-gray-300 rounded-[4px] focus-within:border-[#E2231A] transition-colors bg-white px-[4px]">
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border-none outline-none py-[6px] px-[4px] text-[13px] text-[#333333] bg-transparent cursor-pointer w-[110px]"
                  data-ai-alt="开始日期选择框"
                />
                <span className="text-[#999999] text-[12px] px-[4px]">至</span>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border-none outline-none py-[6px] px-[4px] text-[13px] text-[#333333] bg-transparent cursor-pointer w-[110px]"
                  data-ai-alt="结束日期选择框"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center border-[1px] border-gray-300 rounded-[4px] overflow-hidden focus-within:border-[#E2231A] transition-colors">
            <div className="px-[12px] text-[#999999]">
              <i className="fas fa-search"></i>
            </div>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="输入订单编号查询"
              className="flex-1 py-[10px] text-[14px] outline-none text-[#333333] placeholder-[#B0B0B0]"
              data-ai-alt="订单搜索框"
            />
            <button 
              onClick={() => setSearchText(inputValue)}
              className="px-[24px] py-[10px] text-[#E2231A] font-medium border-l-[1px] border-gray-300 hover:bg-[#FEECEB] transition-colors"
            >
              查询
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-auto relative min-w-0" data-ai-alt="发票列表区域" data-knowledge-citationId="kg://1968161163836211202/2064181455527153665/2064181498770427905/2#1780974197335235_f13905b10cf43813_202606091128_3">
          <div className="w-full min-w-[680px] flex flex-col pb-[20px]" data-ai-list="true">
            {/* 表头 */}
            <div className="flex items-center px-[16px] py-[12px] text-[13px] text-[#666666] font-medium bg-[#FAFAFA] rounded-[6px] mb-[12px]">
              <div className="flex-1 min-w-[190px]">订单编号</div>
              <div className="w-[144px] shrink-0">下单时间</div>
              <div className="w-[132px] shrink-0">发票状态</div>
              <div className="w-[88px] text-right shrink-0">操作</div>
            </div>
            
            {/* 列表项 */}
            {filteredInvoices.map(item => (
              <div key={item.id} className="flex items-center px-[16px] py-[16px] text-[14px] text-[#333333] border-[1px] border-gray-200 rounded-[8px] bg-white hover:shadow-md transition-shadow mb-[12px] min-w-0" data-ai-alt="发票卡片">
                <div className="flex-1 min-w-[190px] font-medium truncate pr-[8px]">{item.id}</div>
                <div className="w-[144px] text-[#666666] shrink-0">{item.date}</div>
                <div className="w-[132px] shrink-0">
                  <span className={`${item.statusColor} font-medium bg-[#FAFAFA] px-[8px] py-[4px] rounded-[4px] text-[12px]`}>
                    {item.status}
                  </span>
                </div>
                <div className="w-[88px] flex items-center justify-end shrink-0">
                  <button 
                    className={`p-[6px] rounded-[4px] transition-colors ${item.canDownload ? 'text-[#E2231A] hover:bg-[#FEECEB] cursor-pointer' : 'text-[#CCCCCC] bg-[#F5F6F8] cursor-not-allowed'}`}
                    title={item.canDownload ? "下载发票" : "不可下载"} 
                    data-ai-alt="下载按钮"
                    disabled={!item.canDownload}
                  >
                    <i className="fas fa-download"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceManage;
